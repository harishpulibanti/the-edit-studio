"""Builds TES from web/src into:
  dist/web/  - browser version (libraries from CDN), for GitHub Pages or Claude
  desktop/app/ - offline version packaged into the Windows app
Run from the repo root: python scripts/build.py
"""
import base64, json, os, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'web', 'src')
AST = os.path.join(ROOT, 'web', 'assets')

def rd(*p, mode='r'):
    with open(os.path.join(*p), mode, **({} if 'b' in mode else {'encoding': 'utf-8'})) as f:
        return f.read()

def b64(*p):
    return base64.b64encode(rd(*p, mode='rb')).decode()

LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
LATIN_EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
FONTS = [
    ('Instrument Sans', 'normal', '400 700', 'instrument-sans-latin-wght-normal.woff2', LATIN),
    ('Instrument Sans', 'normal', '400 700', 'instrument-sans-latin-ext-wght-normal.woff2', LATIN_EXT),
    ('Instrument Sans', 'italic', '400 700', 'instrument-sans-latin-wght-italic.woff2', None),
    ('Instrument Serif', 'normal', '400', 'instrument-serif-latin-400-normal.woff2', None),
    ('Instrument Serif', 'italic', '400', 'instrument-serif-latin-400-italic.woff2', None),
    ('Geist Mono', 'normal', '400 700', 'geist-mono-latin-wght-normal.woff2', None),
]

def font_css():
    out = ''
    for fam, style, weight, f, rng in FONTS:
        out += "@font-face{font-family:'%s';font-style:%s;font-weight:%s;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')%s}\n" % (
            fam, style, weight, b64(AST, 'fonts', f), (';unicode-range:' + rng) if rng else '')
    return out

def page():
    js = rd(SRC, 'app.js')
    js = js.replace('%%DIAGRAMS%%', rd(SRC, 'diagrams.js').replace('%%MINI%%', rd(AST, 'mini_icons.json')))
    js = js.replace('%%FRAMES%%', rd(SRC, 'frames.js'))
    js = js.replace('%%EXTRAS%%', rd(SRC, 'extras.js'))
    js = js.replace('%%FONTS%%', rd(SRC, 'fonts.js').replace('%%RANGES%%', rd(AST, 'gfont_ranges.json')))
    html = rd(SRC, 'src.html')
    html = html.replace('%%FONTCSS%%', font_css())
    html = html.replace('%%PHOTO%%', 'data:image/jpeg;base64,' + b64(AST, 'photo.jpg'))
    html = html.replace('%%SIP%%', 'data:image/jpeg;base64,' + b64(AST, 'sip.jpg'))
    return html.replace('%%APPJS%%', js)

CDN = {
    'html-to-image': '<script src="https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js"></script>',
    'jspdf': '<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>',
    'jszip': '<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>',
    'qrcode': '<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script>',
}
LOCAL = {
    'html-to-image': ('html-to-image/dist/html-to-image.js', 'html-to-image.js'),
    'jspdf': ('jspdf/dist/jspdf.umd.min.js', 'jspdf.umd.min.js'),
    'jszip': ('jszip/dist/jszip.min.js', 'jszip.min.js'),
    'qrcode': ('qrcode-generator/qrcode.js', 'qrcode.js'),
}
CSP = ('<meta http-equiv="Content-Security-Policy" content="default-src \'self\' data: blob:; script-src \'self\' \'unsafe-inline\'; '
       'style-src \'self\' file: \'unsafe-inline\'; img-src \'self\' data: blob:; font-src \'self\' file: data:; connect-src \'self\' data: blob:">\n')

def main():
    html = page()
    for tag in CDN.values():
        assert tag in html, tag
    # browser build
    web = os.path.join(ROOT, 'dist', 'web')
    os.makedirs(web, exist_ok=True)
    with open(os.path.join(web, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)
    shutil.copy(os.path.join(AST, 'icons.json'), web)
    shutil.rmtree(os.path.join(web, 'iconsets'), ignore_errors=True)
    shutil.copytree(os.path.join(AST, 'iconsets'), os.path.join(web, 'iconsets'))
    shutil.rmtree(os.path.join(web, 'fonts'), ignore_errors=True)
    shutil.copytree(os.path.join(AST, 'gfonts'), os.path.join(web, 'fonts'))
    if '--web-only' in sys.argv:
        print('Built dist/web/index.html (%d KB)' % (len(html) // 1024))
        return
    # desktop build (offline)
    app = os.path.join(ROOT, 'desktop', 'app')
    shutil.rmtree(app, ignore_errors=True)
    os.makedirs(os.path.join(app, 'lib'))
    nm = os.path.join(ROOT, 'desktop', 'node_modules')
    off = html
    for k, tag in CDN.items():
        srcp, name = LOCAL[k]
        shutil.copy(os.path.join(nm, *srcp.split('/')), os.path.join(app, 'lib', name))
        off = off.replace(tag, '<script src="lib/%s"></script>' % name)
    off = off.replace('<meta name="viewport"', CSP + '<meta name="viewport"', 1)
    off = off.replace('</head>', '<script src="icons.js"></script>\n</head>', 1)
    with open(os.path.join(app, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(off)
    with open(os.path.join(app, 'icons.js'), 'w', encoding='utf-8') as f:
        f.write('window.__ICONS=' + rd(AST, 'icons.json') + ';')
    shutil.copy(os.path.join(ROOT, 'desktop', 'build', 'icon.png'), os.path.join(app, 'icon.png'))
    shutil.copytree(os.path.join(AST, 'iconsets'), os.path.join(app, 'iconsets'))
    shutil.copytree(os.path.join(AST, 'gfonts'), os.path.join(app, 'fonts'))
    print('Built dist/web/index.html (%d KB) and desktop/app/' % (len(html) // 1024))

if __name__ == '__main__':
    main()

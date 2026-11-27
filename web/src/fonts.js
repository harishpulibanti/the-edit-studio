/* ============ 1,000 Google Fonts: catalogue, picker, export embedding ============ */
const FONT_RANGES=%%RANGES%%;
let FONTCAT=null;const FONTMAP={};
async function loadFontCat(){if(FONTCAT)return FONTCAT;try{FONTCAT=await loadAsset('fonts/catalog.json');FONTCAT.forEach(f=>FONTMAP[f[0]]=f);}catch{FONTCAT=[];}return FONTCAT;}
/* Pack mode (Claude-hosted copy): fonts arrive in packs of base64 woff2 instead of one file each. */
const FONT_B64={};const PACKS={map:null,got:{}};
async function ensureFont(fam){
 if(!window.__FONTPACKS||!FONTMAP[fam])return;
 if(!PACKS.map)PACKS.map=await loadAsset('fonts/packs.json');
 const id=PACKS.map[fam];if(id==null)return;
 if(!PACKS.got[id])PACKS.got[id]=(async()=>{const pk=await loadAsset('fonts/p/'+id+'.json');
  for(const [f,faces] of Object.entries(pk.fams))for(const [fn,w,st,sub] of faces){const b=pk.b64[fn];if(!b)continue;FONT_B64[fn]=b;
   const bin=Uint8Array.from(atob(b),c=>c.charCodeAt(0));
   try{const ff=new FontFace(f,bin.buffer,{style:st,weight:String(w),unicodeRange:FONT_RANGES[sub]||'U+0-10FFFF'});document.fonts.add(ff);ff.load().catch(()=>{});}catch{}}})().catch(()=>{delete PACKS.got[id];});
 return PACKS.got[id];
}
async function ensureFonts(list){await loadFontCat();await Promise.all([...new Set(list)].map(f=>ensureFont(f).catch(()=>{})));}
const FONT_FALLBACK={serif:"Georgia,serif",mono:"ui-monospace,monospace",hand:"cursive",display:"sans-serif",sans:"sans-serif"};
const FONT_SETS={
 brand:['Instrument Sans','Instrument Serif','Geist Mono'],
 cinematic:['Bebas Neue','Anton','Cinzel','Cinzel Decorative','Oswald','League Gothic','Six Caps','Teko','Staatliches','Antonio','Pathway Gothic One','Smooch Sans','Alumni Sans','Big Shoulders','Fjalla One','Bodoni Moda','Playfair Display','Playfair Display SC','Abril Fatface','DM Serif Display','Yeseva One','Marcellus','Marcellus SC','Forum','Italiana','Cormorant','Cormorant SC','Gloock','Fraunces','Gilda Display','Prata','Orbitron','Audiowide','Michroma','Syncopate','Russo One','Black Ops One','Oxanium','Chakra Petch','Rajdhani','Zen Dots','Wallpoet','Major Mono Display','Monoton','Faster One','Bungee','Bungee Shade','Bungee Inline','Rubik Mono One','Bowlby One','Unbounded','Syne','Climate Crisis','Creepster','Nosifer','Butcherman','Eater','Metal Mania','Pirata One','UnifrakturMaguntia','New Rocker','Rye','Ultra','Sancreek','Diplomata','Holtwood One SC','Shrikhand','Luckiest Guy','Bangers','Righteous','Lobster','Monofett','Ewert','Rubik Glitch','Press Start 2P','VT323','Silkscreen'],
 system:['Georgia','Arial','Verdana','Trebuchet MS','Times New Roman','Courier New']
};
const FONT_TABS=[['all','All'],['recent','Recent'],['brand','Brand'],['cinematic','Cinematic'],['sans','Sans'],['serif','Serif'],['display','Display'],['hand','Handwriting'],['mono','Mono'],['indian','Hindi & Tamil'],['system','System']];
let fontTab='all',fontQ='';
const recentFonts=()=>{try{return JSON.parse(localStorage.getItem('rmstudio:recentFonts')||'[]');}catch{return [];}};
const pushRecent=f=>{try{const r=[f,...recentFonts().filter(x=>x!==f)].slice(0,16);localStorage.setItem('rmstudio:recentFonts',JSON.stringify(r));}catch{}};
function fontList(){
 const all=FONTCAT||[],q=fontQ.trim().toLowerCase();let list;
 const byName=n=>FONTMAP[n]||(FONT_SETS.brand.includes(n)||FONT_SETS.system.includes(n)?[n,n==='Instrument Serif'?'serif':n==='Geist Mono'||n==='Courier New'?'mono':n==='Georgia'||n==='Times New Roman'?'serif':'sans',[400,700],true,[]]:null);
 if(fontTab==='recent')list=recentFonts().map(byName).filter(Boolean);
 else if(FONT_SETS[fontTab])list=FONT_SETS[fontTab].map(byName).filter(Boolean);
 else if(fontTab==='indian')list=all.filter(f=>f[4].length);
 else if(fontTab==='all')list=[...FONT_SETS.brand.map(byName),...all];
 else list=all.filter(f=>f[1]===fontTab);
 if(q)list=(fontTab==='all'?[...FONT_SETS.brand.map(byName),...all,...FONT_SETS.system.map(byName)]:list).filter(f=>f&&f[0].toLowerCase().includes(q));
 return list.filter(Boolean);
}
let fontPop=null,fontIO=null;
function closeFontPicker(){fontPop?.remove();fontPop=null;fontIO?.disconnect();document.removeEventListener('pointerdown',fontOutside,true);}
function fontOutside(e){if(fontPop&&!fontPop.contains(e.target)&&!e.target.closest('.fontbtn'))closeFontPicker();}
async function openFontPicker(btn,key){
 if(fontPop){closeFontPicker();return;}
 const cur=btn.dataset.cur;
 fontPop=document.createElement('div');fontPop.className='fontpop';
 fontPop.innerHTML=`<input class="fld" id="fontq" placeholder="Search 1,000 fonts" value="${esc(fontQ)}" spellcheck="false"><div class="chips ftabs">${FONT_TABS.map(([k,l])=>`<button class="chip${k===fontTab?' on':''}" data-ftab="${k}">${l}</button>`).join('')}</div><div class="flist"><div class="hint">Loading fonts…</div></div>`;
 document.body.appendChild(fontPop);
 const r=btn.getBoundingClientRect(),H=Math.min(520,innerHeight-40);fontPop.style.height=H+'px';
 fontPop.style.left=Math.max(8,Math.min(r.right-330,innerWidth-340))+'px';fontPop.style.top=Math.max(8,Math.min(r.bottom+6,innerHeight-H-8))+'px';
 document.addEventListener('pointerdown',fontOutside,true);
 await loadFontCat();
 const box=$('.flist',fontPop);
 const draw=()=>{const list=fontList();fontIO?.disconnect();
  box.innerHTML=list.length?list.map(f=>`<button class="frow${f[0]===cur?' on':''}" data-fam="${esc(f[0])}"><span class="fn">${esc(f[0])}</span><small>${{sans:'Sans',serif:'Serif',display:'Display',hand:'Script',mono:'Mono'}[f[1]]||''}${f[4]&&f[4].length?' · '+f[4].map(s=>s==='devanagari'?'हिंदी':'தமிழ்').join(' '):''}</small></button>`).join(''):'<div class="hint">No fonts match.</div>';
  fontIO=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const n=$('.fn',en.target),fam=en.target.dataset.fam;ensureFont(fam);n.style.fontFamily=`'${fam}',${FONT_FALLBACK[(FONTMAP[fam]||[])[1]]||'sans-serif'}`;fontIO.unobserve(en.target);}}),{root:box,rootMargin:'120px'});
  $$('.frow',box).forEach(x=>fontIO.observe(x));};
 draw();
 const q=$('#fontq',fontPop);q.focus();q.addEventListener('input',()=>{fontQ=q.value;if(fontQ&&fontTab!=='all'&&!FONT_TABS.some(t=>t[0]===fontTab&&['sans','serif','display','hand','mono','indian'].includes(t[0]))){}draw();});
 fontPop.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();closeFontPicker();}});
 fontPop.addEventListener('click',e=>{const t=e.target.closest('[data-ftab]');if(t){fontTab=t.dataset.ftab;$$('[data-ftab]',fontPop).forEach(b=>b.classList.toggle('on',b===t));draw();return;}
  const row=e.target.closest('[data-fam]');if(!row)return;const fam=row.dataset.fam;
  ensureFont(fam).catch(()=>{}).then(()=>document.fonts.load(`400 24px '${fam}'`)).catch(()=>{}).finally(()=>{applyProp(key,fam);commit();pushRecent(fam);closeFontPicker();renderProps();setTimeout(()=>{measureTexts();renderOverlays();},300);});});
}
function fontBtn(k,v){v=v||'Instrument Sans';return `<button class="fld fontbtn" data-fontk="${k}" data-cur="${esc(v)}" style="font-family:${esc(fstack(v))}">${esc(v)}</button>`;}
document.fonts&&document.fonts.addEventListener('loadingdone',()=>{clearTimeout(window._fmt);window._fmt=setTimeout(()=>{if(!editing&&!drag){measureTexts();renderOverlays();}},120);});

/* ---- embed the fonts a design uses into exports ---- */
async function fileB64(p){if(window.__FONTPACKS){const fn=p.replace(/^fonts\//,'');if(FONT_B64[fn])return FONT_B64[fn];throw new Error('missing font');}if(window.__readAssetB64)return window.__readAssetB64(p);const b=await (await fetch(p)).blob();return await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(b);});}
function usedFonts(els){const s=new Set();els.forEach(e=>[e.font,e.acc&&e.acc.font,e.lfont].forEach(f=>{if(f&&FONTMAP[f])s.add(f);}));return [...s];}
async function fontEmbedCSS(els){
 await loadFontCat();let css=FONT_CSS;
 const uf=usedFonts(els);if(window.__FONTPACKS)await ensureFonts(uf);
 for(const f of uf){for(const [fn,w,st,sub] of FONTMAP[f][5]){try{if(!FONT_B64[fn])FONT_B64[fn]=await fileB64('fonts/'+fn);css+=`@font-face{font-family:'${f}';font-style:${st};font-weight:${w};src:url(data:font/woff2;base64,${FONT_B64[fn]}) format('woff2');unicode-range:${FONT_RANGES[sub]||''}}\n`;}catch{}}
  try{await document.fonts.load(`400 20px '${f}'`);}catch{}}
 return css;
}

/* load fonts a design uses (pack mode) whenever pages render */
if(window.__FONTPACKS){const _rp=renderPages;renderPages=function(){const r=_rp.apply(this,arguments);
 (async()=>{await loadFontCat();const u=usedFonts(P.pages.flatMap(pg=>pg.els));if(!u.some(f=>!PACKS.map||!PACKS.got[PACKS.map[f]]))return;await ensureFonts(u);await document.fonts.ready;if(!editing&&!drag){measureTexts();renderOverlays();}})().catch(()=>{});return r;};}

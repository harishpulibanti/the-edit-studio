/* ============ page backgrounds: solid, gradients, light glows, image, pattern, grain ============ */
function normBg(b){
 b=b||{};if(!b.type)b.type='solid';if(!b.color)b.color='#ffffff';
 if(!b.glows){b.glows=b.glow?[{c:b.glow,x:b.gx??80,y:b.gy??0,s:b.gs??55,o:1}]:[];delete b.glow;}
 return b;
}
const MESH=g=>`radial-gradient(circle at ${g.x}% ${g.y}%,${rgba(g.c,g.o??1)} 0,${rgba(g.c,0)} ${g.s}%)`;
function bgBase(b){b=normBg(b);
 if(b.type==='linear')return `linear-gradient(${b.ang??160}deg,${b.color},${b.c2||b.color})`;
 if(b.type==='radial')return `radial-gradient(circle at ${b.cx??50}% ${b.cy??40}%,${b.color},${b.c2||b.color})`;
 return b.color;}
function bgLayersHTML(b,P2){b=normBg(b);let h='';
 const src=b.img&&(P2||P).images[b.img];
 if(src)h+=`<div class="pbg" style="position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:${b.imgO??1}"><img src="${src}" alt="" style="position:absolute;inset:${-(b.imgBlur||0)*2}px;width:calc(100% + ${(b.imgBlur||0)*4}px);height:calc(100% + ${(b.imgBlur||0)*4}px);object-fit:cover;object-position:${b.imgX??50}% ${b.imgY??50}%;${b.imgBlur?`filter:blur(${b.imgBlur}px);`:''}"></div>${b.dim?`<div class="pbg" style="position:absolute;inset:0;pointer-events:none;background:${rgba(b.dimC||'#060b16',b.dim)}"></div>`:''}`;
 if(b.glows.length)h+=`<div class="pbg" style="position:absolute;inset:0;pointer-events:none;background:${b.glows.map(MESH).join(',')}"></div>`;
 if(b.pat&&b.pat.k&&b.pat.k!=='none'){const p=b.pat,f=p.fade&&p.fade!=='none'?fadeMask(p.fade,p.fadeA??.6):'';
  h+=`<div class="pbg" style="position:absolute;inset:0;pointer-events:none;opacity:${p.o??.3};${f?`-webkit-mask-image:${f};mask-image:${f};`:''}background:${patCSS(p,PW,PH)}"></div>`;}
 if(b.grain>0)h+=`<div class="pbg" style="position:absolute;inset:0;pointer-events:none;opacity:${b.grain};background:url(&quot;${GRAIN}&quot;)"></div>`;
 return h;}
const GRAIN="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .9 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`);
function updatePageBg(pi){const pn=pageNode(pi);if(!pn)return;const b=normBg(P.pages[pi].bg);pn.style.background=bgBase(b);$$('.pbg',pn).forEach(x=>x.remove());pn.insertAdjacentHTML('afterbegin',bgLayersHTML(b));}

/* ---- pattern tiles ---- */
const PAT_KINDS=[['dots','Dots'],['dotsm','Fine dots'],['grid','Grid'],['lines','Lines'],['stripes','Diagonal stripes'],['cross','Plus signs'],['xcross','Crosses'],['checks','Checks'],['waves','Waves'],['zigzag','Zigzag'],['rings','Rings'],['triangles','Triangles'],['diamonds','Diamonds'],['squiggle','Squiggles'],['confetti','Confetti'],['echo','Echo circles'],['echosq','Echo squares']];
function patTile(k,c,s,w){
 const S=`stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"`,h=s/2;
 switch(k){
  case 'dots':return [s,s,`<circle cx="${h}" cy="${h}" r="${w*1.4}" fill="${c}"/>`];
  case 'dotsm':return [s,s,`<circle cx="${h}" cy="${h}" r="${Math.max(.6,w*.6)}" fill="${c}"/>`];
  case 'grid':return [s,s,`<path d="M${s} 0V${s}M0 ${s}H${s}" ${S}/>`];
  case 'lines':return [s,s,`<path d="M0 ${h}H${s}" ${S}/>`];
  case 'stripes':return [s,s,`<path d="M${-h} ${h}L${h} ${-h}M0 ${s}L${s} 0M${h} ${s+h}L${s+h} ${h}" ${S}/>`];
  case 'cross':return [s,s,`<path d="M${h-w*2.2} ${h}H${h+w*2.2}M${h} ${h-w*2.2}V${h+w*2.2}" ${S}/>`];
  case 'xcross':return [s,s,`<path d="M${h-w*1.6} ${h-w*1.6}L${h+w*1.6} ${h+w*1.6}M${h+w*1.6} ${h-w*1.6}L${h-w*1.6} ${h+w*1.6}" ${S}/>`];
  case 'checks':return [s,s,`<rect width="${h}" height="${h}" fill="${c}"/><rect x="${h}" y="${h}" width="${h}" height="${h}" fill="${c}"/>`];
  case 'waves':return [s*2,s,`<path d="M0 ${h}Q${h} ${h-s*.35} ${s} ${h}T${s*2} ${h}" ${S}/>`];
  case 'zigzag':return [s,s,`<path d="M0 ${s*.65}L${h} ${s*.35}L${s} ${s*.65}" ${S}/>`];
  case 'rings':return [s,s,`<circle cx="${h}" cy="${h}" r="${s*.28}" ${S}/>`];
  case 'triangles':return [s,s,`<path d="M${h} ${s*.22}L${s*.78} ${s*.72}H${s*.22}Z" fill="${c}"/>`];
  case 'diamonds':return [s,s,`<path d="M${h} ${s*.12}L${s*.88} ${h}L${h} ${s*.88}L${s*.12} ${h}Z" ${S}/>`];
  case 'squiggle':return [s*2,s*2,`<path d="M${s*.2} ${s*.6}q${s*.25} -${s*.4} ${s*.5} 0t${s*.5} 0M${s*1.1} ${s*1.6}q${s*.25} -${s*.4} ${s*.5} 0t${s*.5} 0" ${S}/>`];
  case 'confetti':{let o='';const r=n=>{const x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x);};for(let i=0;i<9;i++){const x=r(i+1)*s*3,y=r(i+11)*s*3,a=r(i+21)*180;o+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w*3}" height="${w*1.2}" rx="${w*.5}" fill="${c}" transform="rotate(${a.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;}return [s*3,s*3,o];}
 }
 return [s,s,''];
}
function patCSS(p,W,H){
 const c=p.c||'#2fdc98',s=Math.max(4,p.s||24),w=p.w??2;
 if(p.k==='echo')return `repeating-radial-gradient(circle at ${p.x??100}% ${p.y??0}%,${c} 0 ${w}px,transparent ${w}px ${s}px)`;
 if(p.k==='echosq'){const id='e'+Math.round(s)+Math.round(w);let o='';const cx=(p.x??100)/100*W,cy=(p.y??0)/100*H,n=Math.ceil(Math.hypot(W,H)/s);for(let i=1;i<=n;i++){const r=i*s;o+=`<rect x="${cx-r}" y="${cy-r}" width="${r*2}" height="${r*2}" fill="none" stroke="${c}" stroke-width="${w}"/>`;}
  return `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${o}</svg>`)}') 0 0/100% 100%`;}
 const [tw,th,t]=patTile(p.k,c,s,w);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><pattern id="p" width="${tw}" height="${th}" patternUnits="userSpaceOnUse" patternTransform="rotate(${p.a||0})">${t}</pattern></defs><rect width="100%" height="100%" fill="url(#p)"/></svg>`;
 return `url('data:image/svg+xml,${encodeURIComponent(svg)}') 0 0/100% 100%`;
}

/* ---- background presets ---- */
const BG_PRESETS=[
 ['RupeeMetrics night',{type:'solid',color:'#060b16',glows:[{c:'#0f3a33',x:92,y:2,s:55,o:1}]}],
 ['Mint corner glow',{type:'solid',color:'#060b16',glows:[{c:'#2fdc98',x:100,y:0,s:45,o:.35}]}],
 ['Two-corner glow',{type:'solid',color:'#060b16',glows:[{c:'#2fdc98',x:0,y:100,s:45,o:.28},{c:'#3b6cff',x:100,y:0,s:45,o:.28}]}],
 ['Aurora',{type:'solid',color:'#070b1a',glows:[{c:'#2fdc98',x:20,y:10,s:45,o:.45},{c:'#7a5cff',x:80,y:25,s:45,o:.4},{c:'#1fb5ff',x:50,y:90,s:50,o:.3}]}],
 ['Deep ocean',{type:'linear',color:'#06223a',c2:'#020611',ang:180,glows:[{c:'#1fb5ff',x:50,y:0,s:55,o:.35}]}],
 ['Sunset',{type:'linear',color:'#ff7a59',c2:'#7a2e8e',ang:160}],
 ['Peach and lilac',{type:'solid',color:'#fff6f0',glows:[{c:'#ffb38a',x:10,y:10,s:55,o:.7},{c:'#c9b6ff',x:90,y:80,s:60,o:.7}]}],
 ['Mint and sky',{type:'solid',color:'#f5fffb',glows:[{c:'#9ff0cf',x:0,y:0,s:60,o:.8},{c:'#a9d8ff',x:100,y:100,s:60,o:.8}]}],
 ['Soft mint wash',{type:'linear',color:'#ffffff',c2:'#e3f8ee',ang:180}],
 ['Paper',{type:'solid',color:'#faf7f1',grain:.35}],
 ['Clean white',{type:'solid',color:'#ffffff'}],
 ['Navy',{type:'solid',color:'#0a1a33'}],
 ['Gold glow',{type:'solid',color:'#140f05',glows:[{c:'#ddaf54',x:50,y:110,s:65,o:.55}]}],
 ['Spotlight',{type:'radial',color:'#1b2638',c2:'#05080f',cx:50,cy:30}],
 ['Dot grid, dark',{type:'solid',color:'#060b16',pat:{k:'dots',c:'#2fdc98',s:24,w:1.4,o:.35,fade:'edges',fadeA:.45}}],
 ['Dot grid, light',{type:'solid',color:'#ffffff',pat:{k:'dots',c:'#0a1a33',s:22,w:1.3,o:.22}}],
 ['Blueprint grid',{type:'solid',color:'#0b2545',pat:{k:'grid',c:'#7fb2ff',s:32,w:1,o:.25}}],
 ['Notebook lines',{type:'solid',color:'#fbfcfe',pat:{k:'lines',c:'#7fb2ff',s:28,w:1,o:.35}}],
 ['Diagonal stripes',{type:'solid',color:'#f4faf7',pat:{k:'stripes',c:'#10a26a',s:18,w:2,o:.12}}],
 ['Echo corner',{type:'solid',color:'#060b16',glows:[{c:'#2fdc98',x:100,y:0,s:40,o:.25}],pat:{k:'echo',c:'#2fdc98',s:36,w:1.2,x:100,y:0,o:.3,fade:'edges',fadeA:.3}}],
 ['Echo squares',{type:'solid',color:'#0a1a33',pat:{k:'echosq',c:'#7fb2ff',s:40,w:1.2,x:0,y:100,o:.22}}],
 ['Waves',{type:'solid',color:'#f5fffb',pat:{k:'waves',c:'#10a26a',s:26,w:1.6,o:.25}}],
 ['Plus pattern',{type:'solid',color:'#060b16',pat:{k:'cross',c:'#ddaf54',s:40,w:1.6,o:.3}}],
 ['Confetti',{type:'solid',color:'#ffffff',pat:{k:'confetti',c:'#2fdc98',s:40,w:2,o:.6}}],
 ['Grainy gradient',{type:'linear',color:'#2fdc98',c2:'#14305e',ang:135,grain:.45}]
];
function bgThumb(b){const pg={bg:clone(b),els:[]};const s=120/PW;return `<div class="bgthumb" style="height:${Math.round(PH*s)}px"><div style="position:absolute;left:0;top:0;transform:scale(${s});transform-origin:0 0">${pageHTML(pg,P,false)}</div></div>`;}
function bgDrawer(){
 const ims=Object.entries(P.images);
 return `<h3>Page background</h3><div class="hint">Click to apply to page ${cur+1}. Fine-tune it on the right with nothing selected.</div>
 <div class="bggrid">${BG_PRESETS.map((p,i)=>`<button class="tpl" data-bgp="${i}">${bgThumb(p[1])}<span>${p[0]}</span></button>`).join('')}</div>
 <button class="btn" data-act="bgall" style="width:100%;margin-top:10px">Use page ${cur+1}'s background on every page</button>
 <h3>Photo as background</h3>${ims.length?`<div class="uploads">${ims.map(([k,v])=>`<button data-bgimg="${k}"><img src="${v}" alt=""></button>`).join('')}</div>`:''}<div class="hint">Or right-click any photo on a page and choose <b>Set as background</b>.</div>`;
}
function pagePanelHTML(pg){
 const b=normBg(pg.bg),K=s=>s.replace(/data-k=/g,'data-pk=').replace(/data-sw=/g,'data-psw=');
 let h=`<h3>Page ${cur+1}</h3><div class="row"><label>Name</label><div class="f"><input class="fld" data-pk="name" value="${esc(pg.name||'')}"></div></div>
 <h3>Background</h3><div class="row"><label>Type</label><div class="seg">${[['solid','Solid'],['linear','Gradient'],['radial','Radial']].map(([v,l])=>`<button data-bgt="${v}" class="${b.type===v?'on':''}">${l}</button>`).join('')}</div></div>
 ${K(colorRow('bg.color',b.type==='solid'?'Colour':b.type==='radial'?'Centre':'From',b.color))}${b.type!=='solid'?K(colorRow('bg.c2',b.type==='radial'?'Edge':'To',b.c2||b.color)):''}
 ${b.type==='linear'?K(rng('bg.ang','Direction',b.ang??160,0,360,5)):''}${b.type==='radial'?K(rng('bg.cx','Light across',b.cx??50,0,100,1))+K(rng('bg.cy','Light down',b.cy??40,0,100,1)):''}
 <h3>Light glows</h3><div class="hint">Soft coloured light, like the mint corner on your newsletter. Up to four.</div>`;
 b.glows.forEach((g,i)=>{h+=`<div class="gbox"><div class="row"><label>Glow ${i+1}</label><div class="f" style="justify-content:flex-end"><button class="ib" data-gdel="${i}" title="Remove glow">${svgI('trash')}</button></div></div>${K(colorRow(`bg.glows.${i}.c`,'Colour',g.c))}${K(rng(`bg.glows.${i}.x`,'Across',g.x,-20,120,1))}${K(rng(`bg.glows.${i}.y`,'Down',g.y,-20,120,1))}${K(rng(`bg.glows.${i}.s`,'Size',g.s,5,120,1))}${K(rng(`bg.glows.${i}.o`,'Strength',g.o??1,0,1,.05))}</div>`;});
 if(b.glows.length<4)h+=`<button class="btn" data-act="gadd" style="width:100%">+ Add a glow</button>`;
 const p=b.pat||{k:'none'};
 h+=`<h3>Pattern</h3><div class="row"><label>Pattern</label><div class="f"><select class="fld" data-pk="bg.pat.k"><option value="none">None</option>${PAT_KINDS.map(([v,l])=>`<option value="${v}" ${p.k===v?'selected':''}>${l}</option>`).join('')}</select></div></div>`;
 if(p.k&&p.k!=='none')h+=K(colorRow('bg.pat.c','Colour',p.c||'#2fdc98'))+K(rng('bg.pat.s','Spacing',p.s||24,6,160,1))+K(rng('bg.pat.w','Thickness',p.w??2,.5,10,.25))+K(rng('bg.pat.o','Strength',p.o??.3,0,1,.02))+(['echo','echosq'].includes(p.k)?K(rng('bg.pat.x','Centre across',p.x??100,-20,120,1))+K(rng('bg.pat.y','Centre down',p.y??0,-20,120,1)):K(rng('bg.pat.a','Angle',p.a||0,0,180,5)))
  +`<div class="row"><label>Fade</label><div class="f"><select class="fld" data-pk="bg.pat.fade">${[['none','None'],['top','Fade to top'],['bottom','Fade to bottom'],['left','Fade to left'],['right','Fade to right'],['edges','Soft oval']].map(([v,l])=>`<option value="${v}" ${(p.fade||'none')===v?'selected':''}>${l}</option>`).join('')}</select></div></div>`;
 h+=`<h3>Photo</h3>${b.img&&P.images[b.img]?K(rng('bg.imgO','Opacity',b.imgO??1,0,1,.05))+K(rng('bg.imgBlur','Blur',b.imgBlur||0,0,40,1))+K(rng('bg.dim','Darken',b.dim||0,0,.9,.05))+K(rng('bg.imgX','Focus across',b.imgX??50,0,100,1))+K(rng('bg.imgY','Focus down',b.imgY??50,0,100,1))+'<button class="btn" data-act="bgimgdel" style="width:100%">Remove background photo</button>':'<div class="hint">Pick one in the Backgrounds tab, or right-click a photo and choose Set as background.</div>'}
 <h3>Texture</h3>${K(rng('bg.grain','Film grain',b.grain||0,0,.8,.05))}
 <button class="btn" data-act="bgall" style="width:100%;margin-top:6px">Use this background on every page</button>`;
 return h;
}

/* ============ pattern and decor elements, in any shape ============ */
const DECOR_KINDS=[['halftone','Halftone dots'],['dotring','Dot circle'],['echo','Echo outlines'],['wavelines','Wave lines'],['zigzags','Zigzag lines'],['rays','Sunburst'],['grain','Grain'],...PAT_KINDS.filter(k=>!['echo','echosq'].includes(k[0]))];
const PATH_OF=(k,W,H)=>k==='circle'?`M${W/2} 0A${W/2} ${H/2} 0 1 1 ${W/2-.01} 0Z`:k==='round'?`M${Math.min(W,H)*.18} 0H${W-Math.min(W,H)*.18}Q${W} 0 ${W} ${Math.min(W,H)*.18}V${H-Math.min(W,H)*.18}Q${W} ${H} ${W-Math.min(W,H)*.18} ${H}H${Math.min(W,H)*.18}Q0 ${H} 0 ${H-Math.min(W,H)*.18}V${Math.min(W,H)*.18}Q0 0 ${Math.min(W,H)*.18} 0Z`:SHAPES[k]?null:`M0 0H${W}V${H}H0Z`;
function patternSVG(el){
 const W=Math.max(4,el.w),H=Math.max(4,el.h),id='pt'+el.id,c=esc(el.color||'#2fdc98'),s=Math.max(3,el.s||20),w=el.sw??2,k=el.kind||'dots',sh=el.shape||'rect';
 const pth=PATH_OF(sh,W,H),shapeEl=pth?`<path d="${pth}"/>`:`<path transform="scale(${W/100} ${H/100})" d="${SHAPES[sh][1]}"/>`;
 let body='';
 if(k==='halftone'){const dir=el.dir||'left';for(let y=s/2;y<H;y+=s)for(let x=s/2;x<W;x+=s){let f=dir==='left'?1-x/W:dir==='right'?x/W:dir==='top'?1-y/H:dir==='bottom'?y/H:dir==='corner'?1-Math.hypot(x,y)/Math.hypot(W,H):1-Math.hypot(x-W/2,y-H/2)/Math.hypot(W/2,H/2);f=Math.max(0,Math.min(1,f));const r=s*.48*f;if(r>.35)body+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}"/>`;}body=`<g fill="${c}">${body}</g>`;}
 else if(k==='dotring'){const n=el.count||8,cx=W/2,cy=H/2;let o='';for(let i=1;i<=n;i++){const R=Math.min(W,H)/2*i/n,m=Math.max(6,Math.round(2*Math.PI*R/s));for(let j=0;j<m;j++){const a=j/m*2*Math.PI;o+=`<circle cx="${(cx+R*Math.cos(a)).toFixed(1)}" cy="${(cy+R*Math.sin(a)).toFixed(1)}" r="${w}"/>`;}}body=`<g fill="${c}">${o}</g>`;}
 else if(k==='echo'){const n=el.count||6,min=el.min??.15;let o='';for(let i=0;i<n;i++){const t=1-i*(1-min)/(Math.max(1,n-1)),tx=W/2*(1-t),ty=H/2*(1-t);o+=pth?`<path d="${pth}" transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${t.toFixed(3)})"/>`:`<path d="${SHAPES[sh][1]}" transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${(t*W/100).toFixed(4)} ${(t*H/100).toFixed(4)})"/>`;}
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><g fill="none" stroke="${c}" stroke-width="${w}" vector-effect="non-scaling-stroke" stroke-linejoin="round">${o.replace(/\/>/g,' vector-effect="non-scaling-stroke"/>')}</g></svg>`;}
 else if(k==='wavelines'||k==='zigzags'){const n=el.count||6,amp=el.amp??10,L=s*2;let o='';for(let i=0;i<n;i++){const y=H*(i+.5)/n;let d=`M0 ${y.toFixed(1)}`;if(k==='wavelines'){for(let x=0;x<W;x+=L)d+=`Q${x+L/4} ${y-amp} ${x+L/2} ${y}T${x+L} ${y}`;}else{for(let x=0;x<W;x+=L/2)d+=`L${x+L/4} ${y-amp}L${x+L/2} ${y}`;}o+=`<path d="${d}"/>`;}body=`<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${o}</g>`;}
 else if(k==='rays'){const n=(el.count||12)*2,cx=W/2,cy=H/2,R=Math.hypot(W,H);let o='';for(let i=0;i<n;i+=2){const a1=i/n*2*Math.PI,a2=(i+1)/n*2*Math.PI;o+=`<path d="M${cx} ${cy}L${cx+R*Math.cos(a1)} ${cy+R*Math.sin(a1)}L${cx+R*Math.cos(a2)} ${cy+R*Math.sin(a2)}Z"/>`;}body=`<g fill="${c}">${o}</g>`;}
 else if(k==='grain'){body=`<filter id="${id}n"><feTurbulence type="fractalNoise" baseFrequency="${(1/s*12).toFixed(3)}" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1 0"/></filter><rect width="${W}" height="${H}" filter="url(#${id}n)"/>`;}
 else{const [tw,th,t]=patTile(k,c,s,w);body=`<defs><pattern id="${id}p" width="${tw}" height="${th}" patternUnits="userSpaceOnUse" patternTransform="rotate(${el.a||0})">${t}</pattern></defs><rect width="${W}" height="${H}" fill="url(#${id}p)"/>`;}
 return `<svg viewBox="0 0 ${W} ${H}"><defs><clipPath id="${id}c">${shapeEl}</clipPath></defs><g clip-path="url(#${id}c)">${el.bg?`<rect width="${W}" height="${H}" fill="${esc(el.bg)}"/>`:''}${body}</g></svg>`;
}
const PAT=(kind,x,y,w,h,o={})=>base('pattern',x,y,w,h,{kind,shape:'rect',color:C.green,s:20,sw:2,count:6,amp:10,a:0,bg:'',dir:'left',...o});
const PAT_PRESETS=[
 ['Dot grid',t=>PAT('dots',0,0,220,160,{color:t.acc,s:18,sw:1.6})],
 ['Halftone fade',t=>PAT('halftone',0,0,260,180,{color:t.acc,s:14,dir:'left'})],
 ['Halftone corner',t=>PAT('halftone',0,0,240,240,{color:t.acc,s:16,dir:'corner'})],
 ['Halftone circle',t=>PAT('halftone',0,0,220,220,{shape:'circle',color:t.acc,s:12,dir:'radial'})],
 ['Dot circle',t=>PAT('dotring',0,0,220,220,{color:t.acc,s:16,sw:2.2,count:6})],
 ['Dots in a blob',t=>PAT('dots',0,0,240,220,{shape:'blob',color:t.acc,s:16,sw:2})],
 ['Wave lines',t=>PAT('wavelines',0,0,320,140,{color:t.acc,s:26,sw:2,count:6,amp:9})],
 ['Single wave',t=>PAT('wavelines',0,0,320,40,{color:t.acc,s:34,sw:4,count:1,amp:12})],
 ['Zigzag lines',t=>PAT('zigzags',0,0,300,120,{color:t.acc3,s:24,sw:3,count:4,amp:9})],
 ['Waves pattern',t=>PAT('waves',0,0,240,180,{color:t.acc,s:24,sw:2})],
 ['Echo circles',t=>PAT('echo',0,0,240,240,{shape:'circle',color:t.acc,sw:1.5,count:8})],
 ['Echo squares',t=>PAT('echo',0,0,240,240,{shape:'rect',color:t.acc2,sw:1.5,count:8})],
 ['Echo rounded',t=>PAT('echo',0,0,260,200,{shape:'round',color:t.acc,sw:1.5,count:7})],
 ['Echo triangle',t=>PAT('echo',0,0,240,210,{shape:'triangle',color:t.acc3,sw:1.5,count:7})],
 ['Echo hexagon',t=>PAT('echo',0,0,240,240,{shape:'hexagon',color:t.acc,sw:1.5,count:7})],
 ['Echo star',t=>PAT('echo',0,0,240,240,{shape:'star',color:t.acc3,sw:1.5,count:7})],
 ['Echo heart',t=>PAT('echo',0,0,240,230,{shape:'heart',color:'#e0507a',sw:1.5,count:7})],
 ['Echo diamond',t=>PAT('echo',0,0,220,240,{shape:'diamond',color:t.acc2,sw:1.5,count:7})],
 ['Echo blob',t=>PAT('echo',0,0,260,240,{shape:'blob',color:t.acc,sw:1.5,count:8})],
 ['Diagonal stripes',t=>PAT('stripes',0,0,220,160,{color:t.acc,s:16,sw:2})],
 ['Stripes in a circle',t=>PAT('stripes',0,0,200,200,{shape:'circle',color:t.acc,s:14,sw:3,bg:t.soft})],
 ['Grid',t=>PAT('grid',0,0,240,180,{color:t.line,s:24,sw:1})],
 ['Plus signs',t=>PAT('cross',0,0,220,160,{color:t.acc3,s:28,sw:2})],
 ['Crosses',t=>PAT('xcross',0,0,220,160,{color:t.acc2,s:28,sw:2})],
 ['Rings',t=>PAT('rings',0,0,220,160,{color:t.acc,s:30,sw:2})],
 ['Triangles',t=>PAT('triangles',0,0,220,160,{color:t.acc,s:26})],
 ['Diamonds',t=>PAT('diamonds',0,0,220,160,{color:t.acc2,s:26,sw:2})],
 ['Checks',t=>PAT('checks',0,0,200,200,{color:t.acc,s:40})],
 ['Squiggles',t=>PAT('squiggle',0,0,240,180,{color:t.acc3,s:30,sw:2.5})],
 ['Confetti',t=>PAT('confetti',0,0,260,180,{color:t.acc,s:30,sw:2})],
 ['Sunburst',t=>PAT('rays',0,0,280,280,{shape:'circle',color:t.dark?'rgba(47,220,152,0.15)':'rgba(16,162,106,0.12)',count:14})],
 ['Grain texture',t=>({...PAT('grain',0,0,300,200,{s:20,shape:'round'}),op:.35})]
];
function patDrawer(){
 const t=TH();
 return `<h3>Patterns and decor</h3><div class="hint">Dots, halftones, waves, echoes and more. Each one can be reshaped into any shape, recoloured and resized on the right.</div>
 <div class="grid2">${PAT_PRESETS.map((p,i)=>`<button class="tpl" data-patp="${i}"><div class="dprev" style="background:${esc(normBg(page().bg).color)}">${(()=>{const e=p[1](t);const sc=Math.min(120/e.w,78/e.h);return `<div style="position:absolute;left:50%;top:50%;width:${e.w}px;height:${e.h}px;transform:translate(-50%,-50%) scale(${sc})">${elHTML({...e,x:0,y:0},P,false)}</div>`;})()}</div><span>${p[0]}</span></button>`).join('')}</div>`;
}
function patternProps(e){
 const shapes=[['rect','Rectangle'],['round','Rounded'],['circle','Circle'],...Object.entries(SHAPES).map(([k,v])=>[k,v[0]])];
 let h=`<hr class="s"><div class="row"><label>Pattern</label><div class="f"><select class="fld" data-k="kind">${DECOR_KINDS.map(([v,l])=>`<option value="${v}" ${e.kind===v?'selected':''}>${l}</option>`).join('')}</select></div></div>
 <div class="row"><label>Shape</label><div class="f"><select class="fld" data-k="shape">${shapes.map(([v,l])=>`<option value="${v}" ${e.shape===v?'selected':''}>${l}</option>`).join('')}</select></div></div>
 ${e.kind!=='grain'?colorRow('color','Colour',e.color):''}${colorRow('bg','Fill behind',e.bg||'')}<div class="hint" style="margin-left:84px">Leave empty for see-through.</div>`;
 if(!['echo','rays'].includes(e.kind))h+=rng('s','Spacing',e.s||20,4,120,1);
 if(!['halftone','rays','checks','triangles','grain'].includes(e.kind))h+=rng('sw','Thickness',e.sw??2,.25,12,.25);
 if(['echo','dotring','wavelines','zigzags','rays'].includes(e.kind))h+=rng('count',e.kind==='rays'?'Rays':e.kind==='dotring'?'Rings':'Lines',e.count||6,1,30,1);
 if(e.kind==='echo')h+=rng('min','Inner size',e.min??.15,0,.9,.05);
 if(['wavelines','zigzags'].includes(e.kind))h+=rng('amp','Height',e.amp??10,1,60,1);
 if(e.kind==='halftone')h+=`<div class="row"><label>Fade from</label><div class="f"><select class="fld" data-k="dir">${[['left','Left'],['right','Right'],['top','Top'],['bottom','Bottom'],['corner','Corner'],['radial','Centre']].map(([v,l])=>`<option value="${v}" ${(e.dir||'left')===v?'selected':''}>${l}</option>`).join('')}</select></div></div>`;
 if(PAT_KINDS.some(k=>k[0]===e.kind))h+=rng('a','Angle',e.a||0,0,180,5);
 return h;
}

/* ============ text effects (Canva set) ============ */
const TFX=[['none','None'],['shadow','Shadow'],['lift','Lift'],['hollow','Hollow'],['splice','Splice'],['outline','Outline'],['echo','Echo'],['glitch','Glitch'],['neon','Neon'],['bg','Background']];
function textFx(el){
 const t=el.tfx||{},k=t.k,st=[],ts=[],col=el.color||'#000',d=t.d??4,ec=t.c||'';
 if(k==='shadow')ts.push(`${(Math.cos((t.a??45)*Math.PI/180)*d).toFixed(1)}px ${(Math.sin((t.a??45)*Math.PI/180)*d).toFixed(1)}px ${t.b??6}px ${rgba(ec||'#000000',t.o??.45)}`);
 if(k==='lift')ts.push(`0 ${d*1.5}px ${d*4}px ${rgba('#000000',t.o??.4)}`);
 if(k==='outline')st.push(`-webkit-text-stroke:${t.w??2}px ${ec||C.green}`,'paint-order:stroke fill');
 if(k==='echo')[1,2,3].forEach(i=>ts.push(`${d*i}px ${d*i}px 0 ${rgba(ec||col,.5/i)}`));
 if(k==='glitch')ts.push(`${-d}px 0 0 ${t.c||'#00e5ff'}`,`${d}px 0 0 ${t.c2||'#ff2bd6'}`);
 if(k==='neon'){const c=ec||col;ts.push(`0 0 ${d}px ${c}`,`0 0 ${d*3}px ${c}`,`0 0 ${d*7}px ${c}`);}
 if(k==='bg')st.push(`background:${t.c||'#2fdc98'}`,`padding:${t.p??8}px ${Math.round((t.p??8)*1.5)}px`,`border-radius:${t.r??8}px`);
 if(el.tg&&k!=='bg'&&k!=='hollow'&&k!=='splice')st.push(`background:linear-gradient(${el.tg.a??90}deg,${el.tg.c1},${el.tg.c2})`,'-webkit-background-clip:text','background-clip:text','color:transparent');
 return {st,ts};
}
function hollowWrap(el,inner){
 const t=el.tfx||{},k=t.k;if(k!=='hollow'&&k!=='splice')return inner;
 const id='hl'+el.id,w=Math.max(.5,(t.w??2)),c=esc(k==='hollow'?(t.c||el.color):el.color),d=t.d??4,sc=esc(t.c||'#ddaf54');
 const f=`<filter id="${id}" x="-20%" y="-30%" width="140%" height="160%" color-interpolation-filters="sRGB"><feMorphology operator="dilate" radius="${(w/2).toFixed(2)}" in="SourceAlpha" result="out"/><feMorphology operator="erode" radius="${(w/2).toFixed(2)}" in="SourceAlpha" result="inn"/><feComposite in="out" in2="inn" operator="out" result="ringA"/><feFlood flood-color="${c}"/><feComposite in2="ringA" operator="in" result="ring"/>${k==='splice'?`<feOffset in="SourceAlpha" dx="${d}" dy="${d}" result="off"/><feFlood flood-color="${sc}"/><feComposite in2="off" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="ring"/></feMerge>`:''}</filter>`;
 return `<svg width="0" height="0" style="position:absolute"><defs>${f}</defs></svg><div style="filter:url(#${id})">${inner}</div>`;
}
function curveSVG(el){
 const txt=esc(String(el.text||'').replace(/\*/g,'').replace(/\s*\n\s*/g,' ')),fs=el.size||16,W=Math.max(20,el.w),a=Math.max(-100,Math.min(100,el.curve||0))/100,hh=Math.abs(a)*W*.45,H=Math.ceil(fs*1.35+hh+4);
 const up=a>0,y0=up?H-fs*.3:fs*1.05,cy=up?y0-hh*2:y0+hh*2;
 const fill=el.tg?`url(#cg${el.id})`:esc(el.color);
 return `<svg viewBox="0 0 ${W} ${H}" style="width:${W}px;height:${H}px;overflow:visible"><defs><path id="cp${el.id}" d="M0 ${y0.toFixed(1)}Q${W/2} ${cy.toFixed(1)} ${W} ${y0.toFixed(1)}"/>${el.tg?`<linearGradient id="cg${el.id}" gradientTransform="rotate(${(el.tg.a??90)-90} .5 .5)"><stop offset="0" stop-color="${esc(el.tg.c1)}"/><stop offset="1" stop-color="${esc(el.tg.c2)}"/></linearGradient>`:''}</defs><text font-family="${esc(fstack(el.font))}" font-size="${fs}" font-weight="${el.weight}" font-style="${el.italic?'italic':'normal'}" letter-spacing="${(el.ls||0)*fs}" fill="${fill}" text-anchor="middle" ${el.upper?'style="text-transform:uppercase"':''}><textPath href="#cp${el.id}" startOffset="50%">${txt}</textPath></text></svg>`;
}
function textFxPanel(e){
 const t=e.tfx||{},k=t.k||'none';
 let h=`<h3>Text effects</h3><div class="chips" style="margin-bottom:10px">${TFX.map(([v,l])=>`<button class="chip${k===v?' on':''}" data-tfx="${v}">${l}</button>`).join('')}</div>`;
 if(['shadow','splice','echo','glitch','neon','lift'].includes(k))h+=rng('tfx.d',k==='neon'?'Glow size':'Offset',t.d??4,0,30,.5);
 if(k==='shadow')h+=rng('tfx.a','Direction',t.a??45,0,360,5)+rng('tfx.b','Blur',t.b??6,0,40,1)+rng('tfx.o','Strength',t.o??.45,0,1,.05);
 if(k==='lift')h+=rng('tfx.o','Strength',t.o??.4,0,1,.05);
 if(['hollow','splice','outline'].includes(k))h+=rng('tfx.w','Line width',t.w??2,.5,10,.5);
 if(['shadow','hollow','splice','outline','echo','neon','bg','glitch'].includes(k))h+=colorRow('tfx.c',k==='bg'?'Box colour':k==='glitch'?'Colour 1':'Effect colour',t.c||(k==='bg'?'#2fdc98':k==='glitch'?'#00e5ff':k==='splice'?'#ddaf54':''));
 if(k==='glitch')h+=colorRow('tfx.c2','Colour 2',t.c2||'#ff2bd6');
 if(k==='bg')h+=rng('tfx.p','Padding',t.p??8,0,40,1)+rng('tfx.r','Roundness',t.r??8,0,40,1);
 h+=`<h3>Curve</h3>${rng('curve','Curve',e.curve||0,-100,100,1)}<div class="hint">Curved text sits on one line. Set it back to 0 for normal text.</div>
 <h3>Gradient text</h3>${chk('tgOn','Fill the letters with a gradient',!!e.tg)}${e.tg?colorRow('tg.c1','From',e.tg.c1)+colorRow('tg.c2','To',e.tg.c2)+rng('tg.a','Direction',e.tg.a??90,0,360,5):''}`;
 return h;
}

/* ============ QR codes ============ */
const QR=(data,x,y,s,o={})=>base('qr',x,y,s,s,{data,fg:'#0a1a33',bg:'#ffffff',ecl:'M',margin:2,round:false,...o});
function qrSVG(el){
 if(!window.qrcode)return '<div style="width:100%;height:100%;display:grid;place-items:center;background:#eee;font:12px sans-serif;color:#555">QR tools not loaded</div>';
 let q;try{q=qrcode(0,el.ecl||'M');q.addData(String(el.data||' ').slice(0,1200));q.make();}catch(e){return '<div style="width:100%;height:100%;display:grid;place-items:center;background:#fee;font:12px sans-serif;color:#933">Too much text for a QR code</div>';}
 const n=q.getModuleCount(),m=el.margin??2,t=n+2*m;let d='';
 for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=el.round?`M${c+m+.5} ${r+m+.08}a.42 .42 0 1 1 -.01 0z`:`M${c+m} ${r+m}h1v1h-1z`;
 return `<svg viewBox="0 0 ${t} ${t}" shape-rendering="${el.round?'auto':'crispEdges'}"><rect width="${t}" height="${t}" fill="${esc(el.bg||'transparent')}" rx="${el.round?1.2:0}"/><path d="${d}" fill="${esc(el.fg)}"/></svg>`;
}

/* ============ view: grid, margins, snap ============ */
let VIEW={grid:false,gs:20,margins:false,mg:48,snap:false,bleed:false};
try{Object.assign(VIEW,JSON.parse(localStorage.getItem('rmstudio:view')||'{}'));}catch{}
const saveView=()=>{try{localStorage.setItem('rmstudio:view',JSON.stringify(VIEW));}catch{}};
function guidesHTML(){let h='';const bw=1/z;
 if(VIEW.grid)h+=`<div style="position:absolute;inset:0;background-image:linear-gradient(to right,rgba(127,140,160,.28) ${bw}px,transparent ${bw}px),linear-gradient(to bottom,rgba(127,140,160,.28) ${bw}px,transparent ${bw}px);background-size:${VIEW.gs}px ${VIEW.gs}px"></div>`;
 if(VIEW.margins)h+=`<div style="position:absolute;left:${VIEW.mg}px;top:${VIEW.mg}px;right:${VIEW.mg}px;bottom:${VIEW.mg}px;border:${bw*1.5}px dashed rgba(255,79,163,.7)"></div>`;
 return h;}
function viewMenu(btn){const r=btn.getBoundingClientRect();
 showMenu(r.left,r.bottom+6,[['vgrid',(VIEW.grid?'✓ ':'')+'Show grid','Ctrl \''],['vsnap',(VIEW.snap?'✓ ':'')+'Snap to grid',''],['vgs','Grid size: '+VIEW.gs+' px',''],'-',['vmar',(VIEW.margins?'✓ ':'')+'Show margins',''],['vmg','Margin: '+VIEW.mg+' px',''],'-',['vpres','Present full screen','F5']]);
 menuEl.onclick=ev=>{const b=ev.target.closest('[data-mi]');if(!b)return;hideMenu();const k=b.dataset.mi;
  if(k==='vgrid')VIEW.grid=!VIEW.grid;else if(k==='vsnap')VIEW.snap=!VIEW.snap;else if(k==='vmar')VIEW.margins=!VIEW.margins;
  else if(k==='vgs')VIEW.gs=[10,20,24,40,50][([10,20,24,40,50].indexOf(VIEW.gs)+1)%5];else if(k==='vmg')VIEW.mg=[24,32,48,58,72,96][([24,32,48,58,72,96].indexOf(VIEW.mg)+1)%6];
  else if(k==='vpres'){present();return;}
  saveView();renderOverlays();};
}

/* ============ copy and paste style ============ */
let styleClip=null;
const NOT_STYLE=['id','type','x','y','w','h','rot','g','locked','hidden','name','text','src','data','labels','cells','lt','icon','svg','kind'];
function copyStyle(){const e=selEls()[0];if(!e)return;styleClip={type:e.type,s:clone(Object.fromEntries(Object.entries(e).filter(([k])=>!NOT_STYLE.includes(k))))};toast('Style copied. Select something and press Ctrl Alt V to paste it.');}
function pasteStyle(){if(!styleClip)return toast('Copy a style first with Ctrl Alt C.');const els=selEls();if(!els.length)return;
 els.forEach(el=>{const s=clone(styleClip.s);if(el.type===styleClip.type)Object.assign(el,s);else{['op','blend','ef'].forEach(k=>{if(k in s)el[k]=s[k];});if(s.color&&'color' in el)el.color=s.color;if(s.fill&&'fill' in el){el.fill=s.fill;el.fill2=s.fill2||'';}}refreshEl(el);});
 commit();renderOverlays();renderProps();toast('Style pasted');}

/* ============ find and replace ============ */
function findReplace(){
 modal(`<h2>Find and replace</h2><p>Searches text, words inside shapes and table cells on every page.</p>
 <div class="row"><label>Find</label><div class="f"><input class="fld" id="frf" spellcheck="false"></div></div><div class="row"><label>Replace with</label><div class="f"><input class="fld" id="frr" spellcheck="false"></div></div>
 <label class="chk"><input type="checkbox" id="frc">Match capitals</label><div class="hint" id="frn">Type something to find.</div>
 <div class="acts"><button class="btn" data-close>Close</button><button class="btn pri" data-go>Replace all</button></div>`,(e,close,m)=>{
  if(!e.target.closest('[data-go]'))return;const f=$('#frf',m).value;if(!f)return;const re=new RegExp(f.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),$('#frc',m).checked?'g':'gi'),r=$('#frr',m).value;let n=0;
  P.pages.forEach(pg=>pg.els.forEach(el=>['text','lt','cells'].forEach(k=>{if(typeof el[k]==='string'){const c=(el[k].match(re)||[]).length;if(c){n+=c;el[k]=el[k].replace(re,r);}}})));
  close();if(n){commit();renderPages();renderProps();}toast(n?`Replaced ${n} time${n>1?'s':''}`:'Nothing found');});
 setTimeout(()=>{const f=$('#frf'),m=f&&f.closest('.modal');if(!f)return;f.focus();const upd=()=>{const v=f.value;if(!v){$('#frn',m).textContent='Type something to find.';return;}const re=new RegExp(v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),$('#frc',m).checked?'g':'gi');let n=0;P.pages.forEach(pg=>pg.els.forEach(el=>['text','lt','cells'].forEach(k=>{if(typeof el[k]==='string')n+=(el[k].match(re)||[]).length;})));$('#frn',m).textContent=`${n} match${n===1?'':'es'} across ${P.pages.length} page${P.pages.length>1?'s':''}`;};f.addEventListener('input',upd);$('#frc',m).addEventListener('change',upd);},30);
}

/* ============ present mode ============ */
function present(){
 if(editing)finishEdit();let i=cur;const o=document.createElement('div');o.id='present';o.tabIndex=0;
 o.innerHTML=`<div class="pstage"></div><div class="pbar"><button data-p="prev" aria-label="Previous">‹</button><span></span><button data-p="next" aria-label="Next">›</button><button data-p="exit">Exit</button></div>`;
 document.body.appendChild(o);const stg=$('.pstage',o);
 const show=()=>{const s=Math.min(innerWidth/PW,innerHeight/PH);stg.innerHTML=`<div style="width:${PW*s}px;height:${PH*s}px;position:relative"><div style="position:absolute;left:0;top:0;transform:scale(${s});transform-origin:0 0">${pageHTML(P.pages[i],P,false)}</div></div>`;$('.pbar span',o).textContent=`${i+1} / ${P.pages.length}`;};
 const end=()=>{document.removeEventListener('keydown',key,true);removeEventListener('resize',show);o.remove();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});};
 const key=e=>{if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();e.stopPropagation();if(i<P.pages.length-1){i++;show();}}else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();e.stopPropagation();if(i>0){i--;show();}}else if(e.key==='Escape'){e.stopPropagation();end();}};
 o.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){if(b.dataset.p==='exit')end();else if(b.dataset.p==='prev'){if(i>0){i--;show();}}else if(i<P.pages.length-1){i++;show();}return;}if(i<P.pages.length-1){i++;show();}});
 document.addEventListener('keydown',key,true);addEventListener('resize',show);show();o.focus();
 try{o.requestFullscreen?.().catch(()=>{});}catch{}
 document.addEventListener('fullscreenchange',function f(){if(!document.fullscreenElement&&document.body.contains(o)){}else if(!document.body.contains(o))document.removeEventListener('fullscreenchange',f);});
}

/* ============ frames, collages, photo layouts ============ */
const FRAME_KINDS=['circle','rounded','square','squircle','arch','star','heart','hexagon','octagon','blob','leaf','drop','shield','diamond','triangle','pentagon','seal','burst','stamp','bubble','para','ring','semi','tag'];
const ph=(x,y,w,h,o={})=>IMG('',x,y,w,h,o);
function grid(cells,W,H,gap,r){return cells.map(([x,y,w,h])=>ph(Math.round(x*W+gap/2),Math.round(y*H+gap/2),Math.round(w*W-gap),Math.round(h*H-gap),{r}));}
const GRIDS=[
 ['Two side by side',[[0,0,.5,1],[.5,0,.5,1]]],
 ['Two stacked',[[0,0,1,.5],[0,.5,1,.5]],600,520],
 ['Three columns',[[0,0,1/3,1],[1/3,0,1/3,1],[2/3,0,1/3,1]]],
 ['Big left, two right',[[0,0,.6,1],[.6,0,.4,.5],[.6,.5,.4,.5]]],
 ['Two left, big right',[[0,0,.4,.5],[0,.5,.4,.5],[.4,0,.6,1]]],
 ['Big top, two below',[[0,0,1,.6],[0,.6,.5,.4],[.5,.6,.5,.4]],600,520],
 ['Grid of four',[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]],520,520],
 ['Big plus three',[[0,0,.66,1],[.66,0,.34,1/3],[.66,1/3,.34,1/3],[.66,2/3,.34,1/3]]],
 ['Mosaic of five',[[0,0,.5,.6],[.5,0,.5,.4],[.5,.4,.25,.6],[.75,.4,.25,.6],[0,.6,.5,.4]]],
 ['Grid of six',[[0,0,1/3,.5],[1/3,0,1/3,.5],[2/3,0,1/3,.5],[0,.5,1/3,.5],[1/3,.5,1/3,.5],[2/3,.5,1/3,.5]]],
 ['Grid of nine',[0,1,2].flatMap(r=>[0,1,2].map(c=>[c/3,r/3,1/3,1/3])),540,540],
 ['Wide strip of four',[[0,0,.25,1],[.25,0,.25,1],[.5,0,.25,1],[.75,0,.25,1]],680,240],
 ['Story, three stacked',[[0,0,1,1/3],[0,1/3,1,1/3],[0,2/3,1,1/3]],360,640]
];
const polaroid=(x,y,rot,cap,t)=>{const o=[{...R(x,y,220,260,{fill:'#ffffff',r:4,name:'Polaroid',ef:{sh:{d:12,a:90,b:26,c:'#060b16',o:.25}}}),rot},{...ph(x+14,y+14,192,188),rot},{...T(cap,x+14,y+214,192,{font:'Instrument Serif',italic:true,size:20,color:'#3b4658',align:'center'}),rot}];
 if(rot){const cx=x+110,cy=y+130,a=rot*Math.PI/180;o.forEach(e=>{const ex=e.x+e.w/2-cx,ey=e.y+(e.h||24)/2-cy;e.x=Math.round(cx+ex*Math.cos(a)-ey*Math.sin(a)-e.w/2);e.y=Math.round(cy+ex*Math.sin(a)+ey*Math.cos(a)-(e.h||24)/2);});}return o;};
const FRAMES={
 collage:['Collage grids',[...GRIDS.map(([n,c,W=600,H=400])=>[n,`${c.length} photos`,t=>grid(c,W,H,8,6)]),
  ['Polaroid scatter','Three tilted prints',t=>[...polaroid(0,20,-8,'Goa, 2025',t),...polaroid(190,0,4,'First SIP day',t),...polaroid(380,24,-3,'Family',t)]],
  ['Film strip','Three frames on film',t=>{const o=[R(0,0,600,200,{fill:'#111318',r:6,name:'Film'})];for(let i=0;i<14;i++){o.push(R(10+i*42,8,22,12,{fill:'#e9ecf1',r:3}),R(10+i*42,180,22,12,{fill:'#e9ecf1',r:3}));}[0,1,2].forEach(i=>o.push(ph(14+i*192,30,184,140,{r:2})));return o;}],
  ['Photo with tape','Pinned-up look',t=>[{...ph(20,24,300,220,{stroke:'#ffffff',sw:10,ef:{sh:{d:10,a:90,b:22,c:'#060b16',o:.25}}}),rot:-2},{...R(50,8,90,28,{fill:'rgba(240,230,200,0.75)',r:2,name:'Tape'}),rot:-14},{...R(220,12,90,28,{fill:'rgba(240,230,200,0.75)',r:2,name:'Tape'}),rot:12}]]
 ]],
 device:['Devices and prints',[
  ['Phone','Portrait screen',t=>[R(0,0,240,480,{fill:'#0b0f17',r:40,stroke:'#2a3346',sw:2,name:'Phone body',ef:{sh:{d:20,a:90,b:44,c:'#000000',o:.35}}}),ph(12,12,216,456,{r:30,name:'Phone screen'}),R(88,22,64,18,{fill:'#0b0f17',r:9,name:'Camera notch'})]],
  ['Laptop','Screen and base',t=>[R(40,0,520,330,{fill:'#0b0f17',r:16,stroke:'#2a3346',sw:2,name:'Laptop lid'}),ph(56,16,488,298,{r:4,name:'Laptop screen'}),R(0,330,600,22,{fill:'#c9ced6',fill2:'#9aa3ae',gAng:180,r:10,name:'Laptop base'}),R(250,330,100,8,{fill:'#8a929d',r:4})]],
  ['Tablet','Landscape screen',t=>[R(0,0,520,370,{fill:'#0b0f17',r:28,stroke:'#2a3346',sw:2,name:'Tablet body',ef:{sh:{d:16,a:90,b:36,c:'#000000',o:.3}}}),ph(20,20,480,330,{r:10,name:'Tablet screen'})]],
  ['Browser window','For website shots',t=>[R(0,0,560,360,{fill:t.dark?'#1b2433':'#ffffff',stroke:t.bc,sw:1,r:12,ef:{sh:{d:14,a:90,b:36,c:'#060b16',o:.2}}}),R(0,0,560,36,{fill:t.dark?'#232d40':'#eef1f5',r:12}),R(0,24,560,12,{fill:t.dark?'#232d40':'#eef1f5'}),E(14,13,10,10,{fill:'#ff6159'}),E(30,13,10,10,{fill:'#ffbd2e'}),E(46,13,10,10,{fill:'#28c941'}),R(130,8,300,20,{fill:t.dark?'#1b2433':'#ffffff',r:10,lt:'rupeemetrics.com',lcol:t.sub,lsz:10,lwt:400}),ph(0,36,560,324,{name:'Page shot'})]],
  ['Polaroid','Instant print with caption',t=>polaroid(0,0,0,'Write a caption',t)],
  ['Tilted polaroid','Print at an angle',t=>polaroid(0,0,-6,'Our first meet-up',t)],
  ['Framed print','White mat and shadow',t=>[R(0,0,300,380,{fill:'#ffffff',r:2,stroke:'#e3e7ee',sw:1,name:'Mat',ef:{sh:{d:14,a:90,b:30,c:'#060b16',o:.22}}}),ph(30,30,240,320)]],
  ['Postage stamp','Perforated edge',t=>[IMG('',0,0,240,300,{mask:'stamp',stroke:'#ffffff',sw:0,name:'Stamp',ef:{ol:{w:8,c:'#ffffff'},sh:{d:8,a:90,b:16,c:'#060b16',o:.25}}})]],
  ['Sticker','Cut-out with white edge',t=>[IMG('',0,0,260,260,{mask:'blob',name:'Sticker',ef:{ol:{w:10,c:'#ffffff'},sh:{d:10,a:90,b:18,c:'#060b16',o:.3}}})]],
  ['Ring portrait','Circle with a coloured ring',t=>[E(0,0,240,240,{fill:t.acc,fill2:t.acc2,gType:'linear',gAng:135,name:'Ring'}),ph(10,10,220,220,{round:true,stroke:t.dark?'#060b16':'#ffffff',sw:6})]]
 ]],
 layouts:['Photo layouts',[
  ['Headline on photo','Dark fade with text',t=>[ph(0,0,600,380,{r:14}),R(0,140,600,240,{fill:'rgba(6,11,22,0)',fill2:'rgba(6,11,22,0.88)',gAng:180,r:14,name:'Shade'}),T('Can one person be *worth a trillion?*',28,250,540,{size:34,weight:700,color:'#ffffff',lh:1.08,acc:{color:C.green}}),T('The big debate, page 3',28,336,400,{size:13,color:'#c9d2e0'})]],
  ['Quote on photo','Centred words over a photo',t=>[ph(0,0,560,360,{r:14,adj:{br:70}}),R(0,0,560,360,{fill:'rgba(6,11,22,0.45)',r:14,name:'Shade'}),T('*Spend what is left after saving.*',40,130,480,{size:34,color:'#ffffff',align:'center',lh:1.15,acc:{color:'#ffffff'}}),T('— A rule worth repeating',40,230,480,{size:13,color:'#dfe5ef',align:'center'})]],
  ['Photo with caption','Card under a picture',t=>[R(0,0,320,330,{fill:t.card,stroke:t.cardS,sw:1,r:14}),ph(0,0,320,200,{r:14}),R(0,186,320,14,{fill:t.card}),T('Caption title',18,214,280,{size:16,weight:700,color:t.ink}),T('One or two lines that explain what the reader is looking at.',18,242,284,{size:13,color:t.sub,lh:1.45})]],
  ['Split screen','Photo half, words half',t=>[ph(0,0,320,380,{r:0}),R(320,0,320,380,{fill:t.dark?'#0f141e':'#f4faf7'}),T('Label',350,40,260,{font:'Geist Mono',size:11,color:t.acc,upper:true,ls:.14}),T('Half photo, *half story.*',350,66,260,{size:30,weight:700,color:t.ink,lh:1.1,acc:{color:t.acc}}),T('Use the right side for a short explanation and one action.',350,170,260,{size:14,color:t.sub,lh:1.5})]],
  ['Portrait with name','Round photo and title',t=>[ph(70,0,160,160,{round:true,stroke:t.acc,sw:4}),T('Your name',0,176,300,{size:18,weight:700,color:t.ink,align:'center'}),T('Role or one-line bio',0,202,300,{size:13,color:t.sub,align:'center'})]],
  ['Before and after','Two photos with labels',t=>[ph(0,0,290,300,{r:12}),ph(300,0,290,300,{r:12}),R(12,12,80,26,{fill:'rgba(6,11,22,0.7)',r:13,lt:'Before',lcol:'#ffffff',lsz:12}),R(312,12,70,26,{fill:t.acc,r:13,lt:'After',lcol:t.accInk,lsz:12})]],
  ['Photo with stat','Big number on a badge',t=>[ph(0,0,460,320,{r:16}),E(330,210,150,150,{fill:t.acc,lt:'**₹11.6L**\nafter 10 years',lcol:t.accInk,lsz:15,lwt:400,ef:{sh:{d:12,a:90,b:24,c:'#060b16',o:.3}}})]],
  ['Arch feature','Arch photo with a title',t=>[IMG('',0,0,240,320,{mask:'arch'}),T('Plan for the *long run.*',270,120,300,{size:32,weight:700,color:t.ink,lh:1.1,acc:{color:t.acc}}),T('A sentence to go with the picture.',270,210,280,{size:14,color:t.sub})]],
  ['Faded photo banner','Photo fading into the page',t=>[IMG('',0,0,700,300,{adj:{fade:'bottom',fadeA:.6}}),T('Money, made *clear.*',30,200,600,{size:44,weight:700,color:t.ink,lh:1.05,acc:{color:t.acc}})]]
 ]]
};
let frCat='shapes';
function framesDrawer(){
 const cats=[['shapes','Shape frames'],...Object.entries(FRAMES).map(([k,v])=>[k,v[0]])];
 let h=`<h3>Frames</h3><div class="hint">Frames hold photos. Drag a photo from your computer or from Uploads onto a frame, or double-click an empty frame to pick one. Photos stay movable inside: select one, then use Zoom and Focus.</div>
 <div class="chips" style="margin-bottom:12px">${cats.map(([k,l])=>`<button class="chip${k===frCat?' on':''}" data-frcat="${k}">${l}</button>`).join('')}</div>`;
 if(frCat==='shapes'){
  const pv=k=>k==='circle'?'<i style="display:block;width:62%;height:62%;border-radius:50%;background:var(--shape)"></i>':k==='rounded'?'<i style="display:block;width:66%;height:50%;border-radius:8px;background:var(--shape)"></i>':k==='square'?'<i style="display:block;width:60%;height:60%;background:var(--shape)"></i>':`<svg viewBox="-4 -4 108 108" style="width:62%;height:62%"><path d="${SHAPES[k][1]}" fill="var(--shape)" fill-rule="evenodd"/></svg>`;
  h+=`<div class="shapes">${FRAME_KINDS.map(k=>`<button data-frk="${k}" title="${k==='circle'||k==='rounded'||k==='square'?k[0].toUpperCase()+k.slice(1):SHAPES[k][0]} frame">${pv(k)}</button>`).join('')}</div>`;
 }else h+=`<div class="grid2">${FRAMES[frCat][1].map((d,i)=>`<button class="tpl" data-frm="${frCat}:${i}">${diagPreview(d[2])}<span><b style="display:block;font-weight:600">${d[0]}</b><small style="color:var(--muted)">${d[1]}</small></span></button>`).join('')}</div>`;
 return h;
}

/* ============ app light / dark mode ============ */
const UI_ICON={dark:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'};
function setUI(mode,save){
 if(mode==='light')document.documentElement.dataset.ui='light';else delete document.documentElement.dataset.ui;
 $('#uiicon').innerHTML=UI_ICON[mode==='light'?'dark':'light'];$('#uitheme').title=mode==='light'?'Switch to dark mode':'Switch to light mode';
 if(save)try{localStorage.setItem('rmstudio:ui',mode);}catch{}
}
{let m=null;try{m=localStorage.getItem('rmstudio:ui');}catch{}
 if(!m){const vt=document.documentElement.dataset.theme;m=vt==='light'||vt==='dark'?vt:(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');}
 setUI(m,false);}
$('#uitheme').onclick=()=>{setUI(document.documentElement.dataset.ui==='light'?'dark':'light',true);if(tab==='frames'||tab==='elements'||tab==='diagrams')renderDrawer();};

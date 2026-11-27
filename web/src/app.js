{
/* ============ basics ============ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const uid=()=>Math.random().toString(36).slice(2,10);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
let PW=794,PH=1123;
const FONT_CSS=$('#fontcss').textContent;
const C={bg:'#060b16',ink:'#eaf0fb',muted:'#9aa4b5',green:'#2fdc98',greenD:'#10a26a',gold:'#ddaf54',navy:'#0a1a33',card:'#10151f',line:'rgba(255,255,255,0.12)',slate:'#5f697a',body:'#3b4658'};
const FONTS=['Instrument Sans','Instrument Serif','Geist Mono','Georgia','Arial','Verdana','Trebuchet MS','Times New Roman','Courier New'];
const STACK={'Instrument Sans':"'Instrument Sans',system-ui,sans-serif",'Instrument Serif':"'Instrument Serif',Georgia,serif",'Geist Mono':"'Geist Mono',ui-monospace,monospace"};
const fstack=f=>STACK[f]||`'${f}',${(typeof FONTMAP!=='undefined'&&FONTMAP[f]&&FONT_FALLBACK[FONTMAP[f][1]])||'sans-serif'}`;
const DEF_PALETTE=['#060b16','#0a1a33','#10151f','#ffffff','#eaf0fb','#9aa4b5','#5f697a','#2fdc98','#10a26a','#ddaf54','#c0304a','#e0911b'];
const ICON={
 up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',plus:'<path d="M12 5v14M5 12h14"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
 al:'<path d="M4 3v18M8 7h10M8 15h6"/>',ac:'<path d="M12 3v18M6 7h12M8 15h8"/>',ar:'<path d="M20 3v18M6 7h10M10 15h6"/>',
 at:'<path d="M3 4h18M7 8v10M15 8v6"/>',am:'<path d="M3 12h18M7 6v12M15 8v8"/>',ab:'<path d="M3 20h18M7 6v10M15 10v6"/>',
 front:'<rect x="9" y="9" width="11" height="11" rx="2" fill="currentColor"/><path d="M15 5V4H4v11h1"/>',back:'<rect x="4" y="4" width="11" height="11" rx="2" fill="currentColor"/><path d="M9 20h11V9h-1"/>',
 fwd:'<path d="m12 5-6 6M12 5l6 6M12 5v14"/>',bwd:'<path d="m12 19-6-6M12 19l6-6M12 19V5"/>',
 dh:'<path d="M4 4v16M20 4v16"/><rect x="9" y="8" width="6" height="8" rx="1"/>',dv:'<path d="M4 4h16M4 20h16"/><rect x="8" y="9" width="8" height="6" rx="1"/>',
 group:'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><path d="M3 15v4a2 2 0 0 0 2 2h4M21 9V5a2 2 0 0 0-2-2h-4"/>',
 tl:'<path d="M4 6h16M4 12h10M4 18h13"/>',tc:'<path d="M4 6h16M7 12h10M5 18h14"/>',tr:'<path d="M4 6h16M10 12h10M7 18h13"/>'
};
const svgI=k=>`<svg viewBox="0 0 24 24">${ICON[k]}</svg>`;

/* ============ element factories ============ */
const base=(type,x,y,w,h,o={})=>({id:uid(),type,x,y,w,h,rot:0,op:1,locked:false,hidden:false,...o});
const T=(text,x,y,w,o={})=>base('text',x,y,w,24,{text,font:'Instrument Sans',size:16,weight:400,italic:false,color:C.ink,align:'left',lh:1.4,ls:0,upper:false,acc:{font:'Instrument Serif',italic:true,color:C.green,weight:400},...o,...(o.acc?{acc:{font:'Instrument Serif',italic:true,color:C.green,weight:400,...o.acc}}:{})});
const R=(x,y,w,h,o={})=>base('rect',x,y,w,h,{fill:C.card,fill2:'',gAng:135,stroke:'#000000',sw:0,r:0,shadow:false,...o});
const E=(x,y,w,h,o={})=>({...R(x,y,w,h,o),type:'ellipse'});
const L=(x,y,w,o={})=>base('line',x,y,w,o.sw||1,{stroke:C.line,sw:1,dash:false,...o});
const IMG=(src,x,y,w,h,o={})=>base('image',x,y,w,h,{src,fit:'cover',r:0,round:false,stroke:'#ffffff',sw:0,fx:50,fy:50,...o});
const CH=(x,y,w,h,o={})=>base('chart',x,y,w,h,{kind:'area',data:'8, 10, 9, 14, 13, 19, 18, 25, 23, 30, 28',color:C.green,fillOp:.28,lw:3,dots:false,...o});
const ICO=(name,svg,x,y,o={})=>base('icon',x,y,64,64,{name:name,icon:name,svg,color:C.green,sw:2,...o});
const SH=(kind,x,y,w,h,o={})=>base('shape',x,y,w,h,{kind,fill:C.green,fill2:'',gType:'linear',gAng:135,gx:50,gy:50,stroke:'#ffffff',sw:0,...o});
const ARW=(x,y,w,h,o={})=>base('arrow',x,y,w,h,{style:'straight',orient:'h',head:'end',stroke:'#8d98ab',sw:2,dash:false,flx:false,fly:false,...o});
const TBL=(cells,x,y,w,o={})=>base('table',x,y,w,100,{cells,fs:13,pad:10,head:true,zebra:true,hb:C.navy,hc:'#ffffff',bg1:'#ffffff',bg2:'#f4f7fa',tc:C.body,bc:'#dfe5ee',r:10,align:'left',...o});
const LOGO=(x,y,variant='dark',o={})=>base('logo',x,y,168,35,{variant,...o});
const grp=(els)=>{const g=uid();els.forEach(e=>e.g=g);return els;};

/* ============ templates (from the November 2026 issue) ============ */
const pill=(t,x,y,w,dark)=>grp([R(x,y,w,28,{fill:'transparent',stroke:dark?'rgba(255,255,255,0.28)':'#cfd6e0',sw:1,r:14,name:'Section pill'}),T(t,x,y+7,w,{font:'Geist Mono',size:10,color:dark?'#b9c2d0':C.slate,align:'center',ls:.12,upper:true,lh:1.2})]);
const footer=(issue,n)=>[T(`RupeeMetrics Monthly · Issue ${issue}`,58,1080,400,{size:11,color:'#8a94a6'}),T(n,636,1080,100,{size:11,color:'#8a94a6',align:'right'})];
const bgDark=(gx=85,gy=0)=>({color:C.bg,glow:'#0f3a33',gx,gy,gs:55});
const bgLight=()=>({color:'#ffffff',glow:'',gx:50,gy:0,gs:50});

function tplCover(o){
 const toc=['Hello, and welcome to RupeeMetrics','The Big Debate: Jensen Huang is back. Should he be?','What it means for your own money','Tool of the month, and where to find us'];
 const els=[LOGO(58,56,'dark'),...pill(`Issue ${o.issue} · ${o.month}`,520,58,216,true),
  T('The RupeeMetrics Monthly',58,150,400,{font:'Geist Mono',size:11,color:C.green,ls:.16,upper:true,lh:1.2}),
  T('Can one person be\nworth *a trillion dollars?*',58,252,690,{size:66,weight:700,lh:1.0,ls:-.02,color:'#f2f5fb'}),
  T('The first issue: a big debate from global finance, told as a story. Plus who we are, what we have built for you, and one tool to try today.',58,408,560,{size:19,lh:1.45,color:'#c9d2e0'}),
  R(58,540,680,176,{fill:'#0f141e',stroke:'rgba(255,255,255,0.12)',sw:1,r:14,name:'Contents card'})];
 toc.forEach((t,i)=>{const y=560+i*38;els.push(T('0'+(i+1),80,y+2,30,{font:'Geist Mono',size:12,color:C.green,weight:600}),T(t,118,y,600,{size:14,color:'#dfe5ef'}));if(i<3)els.push(L(80,y+29,636,{stroke:'rgba(255,255,255,0.1)'}));});
 els.push(CH(-6,800,806,215,{name:'Growth line'}),
  ...grp([R(58,1040,252,46,{fill:C.green,fill2:'#1fb57c',gAng:90,r:23,name:'Button'}),T('Subscribe to the monthly →',58,1053,252,{size:15,weight:600,color:'#04140d',align:'center',lh:1.3})]),
  T('Free forever · rupeemetrics.com',440,1056,296,{font:'Geist Mono',size:10,color:'#7f8a9d',align:'right',ls:.12,upper:true,lh:1.2}));
 return {id:uid(),name:'Cover',bg:bgDark(92,2),els};
}
function tplHello(o){
 const cards=[['17','Calculators','SIP, EMI, retirement, tax and more, with the formula shown.'],['15','Question risk quiz','Asks how you feel about losing money, not just how much you have.'],['9','Guides + 60 terms','The basics without hype, plus a plain-English glossary.'],['163','Careers','CareerMetrics: exams, skills and indicative pay across ten streams.'],['0','Sign-ups needed','Calculators run in your browser. Your numbers stay with you.'],['₹','Markets in context','Long-run index and rupee charts, built to understand, not to trade.']];
 const els=[LOGO(58,56,'light'),...pill('01 · Hello',618,58,118,false),
  T('Money, made *clear.*',58,118,680,{size:44,weight:700,color:C.navy,lh:1.05,ls:-.02,acc:{color:C.greenD}}),
  T('Learn better. Plan smarter. Grow with financial confidence. That is the promise behind everything we build.',58,180,640,{size:17,color:C.body,lh:1.45}),
  IMG('img_photo',58,262,124,124,{round:true,stroke:'#2fdc98',sw:3,fy:28,name:'Founder photo'}),
  T("**Hi, I'm Harish.** I'm a financial planner, and I started RupeeMetrics after seeing the same thing again and again: people don't struggle because they are bad with money. They struggle because good tools hide behind sign-ups, jargon and sales pitches. So I built the guide I wished everyone had. Free. Plain English. Honest about its limits.",206,262,532,{size:15,color:C.body,lh:1.5})];
 cards.forEach(([n,t,d],i)=>{const x=58+(i%3)*232,y=410+Math.floor(i/3)*126;els.push(...grp([R(x,y,216,112,{fill:'#f4faf7',fill2:'#ffffff',gAng:180,stroke:'#d5ebdf',sw:1,r:12,name:'Stat card'}),T(n,x+14,y+8,190,{font:'Instrument Serif',size:36,color:C.greenD,lh:1.1}),T(t,x+14,y+52,190,{size:14,weight:600,color:C.navy,lh:1.3}),T(d,x+14,y+72,190,{size:11,color:C.slate,lh:1.4})]));});
 els.push(IMG('img_sip',58,672,680,322,{r:12,stroke:'#dfe5ee',sw:1,fy:0,name:'Screenshot'}),
  T('**Tool of the month: the SIP calculator.** Drag the sliders and watch ₹5,000 a month grow. Try it at rupeemetrics.com/calculators/sip-calculator',58,1006,680,{size:13,color:C.body,lh:1.45}),...footer(o.issue,'02'));
 return {id:uid(),name:'Founder note',bg:bgLight(),els};
}
function tplStory(o){
 const stats=[['$1.16T','Market value lost around his resignation','#c0304a','#8d1c36'],['$952B','Regained by Monday, 23 Nov','#1f9d63','#137a4b'],['+31%','One-day jump on his return','#14305e','#0b1f42'],['-5%','Given back the next day*','#e39a1f','#c87a0c']];
 const tl=[['12 Nov','Huang resigns','The board chair says he disclosed personal conduct inconsistent with the company\'s code of conduct. CFO Colette Kress steps in as interim CEO.','#c0304a'],['17 Nov','"No intention to reinstate"','On the earnings call the chair says the board accepted the resignation unanimously. A search firm is hired for a permanent CEO.','#c0304a'],['23 Nov','Unanimous U-turn','The board reinstates him as President, CEO and director. It says it consulted senior US government officials and sees no national security risk.','#1f9d63'],['Still open','The questions that remain','An independent-directors committee continues to investigate reports he was the target of a foreign intelligence effort. A new national security and export control committee and a new Chief Compliance Officer search have been announced.','#1f9d63']];
 const els=[LOGO(58,56,'light'),...pill('02 · The big debate',586,58,150,false),
  ...grp([R(58,112,300,24,{fill:C.navy,r:4,name:'Label'}),T('Global finance · story still developing',58,118,300,{font:'Geist Mono',size:10,color:'#ffffff',align:'center',ls:.12,upper:true,lh:1.2})]),
  T('Jensen Huang is back. *Should he be?*',58,148,690,{size:38,weight:700,color:C.navy,lh:1.08,ls:-.02,acc:{color:C.greenD}}),
  T('In eleven days, the CEO of the world\'s most-watched chip company resigned, was told he would not return, and was then reinstated. Nvidia\'s market value swung by hundreds of billions of dollars along the way.',58,200,680,{size:15,color:C.body,lh:1.5})];
 stats.forEach(([n,l,c1,c2],i)=>{const x=58+i*173;els.push(...grp([R(x,278,160,92,{fill:c1,fill2:c2,gAng:135,r:10,name:'Stat card'}),T(n,x+12,284,140,{font:'Instrument Serif',size:36,color:'#ffffff',lh:1.1}),T(l,x+12,328,140,{size:11,color:'rgba(255,255,255,0.9)',lh:1.35})]));});
 els.push(R(76,404,2,380,{fill:'#e3e7ee',name:'Timeline line'}));
 tl.forEach(([d,t,b,c],i)=>{const y=398+i*100;els.push(...grp([E(69,y,16,16,{fill:'#ffffff',stroke:c,sw:3,name:'Timeline dot'}),T(d,100,y+1,200,{font:'Geist Mono',size:10,color:'#6b7587',ls:.12,upper:true,lh:1.3}),T(t,100,y+20,620,{size:15,weight:600,color:C.navy,lh:1.3}),T(b,100,y+42,636,{size:13,color:C.body,lh:1.5})]));});
 const cs=[[58,'The case for bringing him back','#ebf7f0','#a6dcbf','• Founder-led companies rarely have a close substitute.\n• The market voted instantly: +31% in a day.\n• The board adds oversight and says it is satisfied after meeting him.'],[408,'The case for caution','#fdf0f2','#f1bcc6','• A conduct breach, then a reversal in 11 days: what does that say about governance?\n• Investigations are still running.\n• Critics ask how independent a board is when the stakes are this large.']];
 cs.forEach(([x,t,f,s,b])=>els.push(...grp([R(x,832,330,170,{fill:f,stroke:s,sw:1,r:12,name:'Case card'}),T(t,x+18,848,294,{size:15,weight:600,color:C.navy,lh:1.3}),T(b,x+18,876,294,{size:12,color:C.body,lh:1.55})])));
 els.push(T('Facts as of 25 Nov 2026 from the company\'s SEC filing of 23 Nov and press reports (Al Jazeera, TweakTown). *Reported decline of more than 5% on 24 Nov; the move was linked in reports to wider chip-sector news. Educational discussion, not investment advice.',58,1016,680,{size:10,color:'#6b7587',lh:1.45,acc:{font:'Instrument Sans',italic:false,color:'#6b7587'}}),...footer(o.issue,'03'));
 return {id:uid(),name:'Big story',bg:bgLight(),els};
}
function tplMoney(o){
 const pts=[['Key-person risk is real.','When a company\'s story rests on one name, news about that person moves the whole price. Look at the top ten holdings of any global or US-tech fund you own.'],['Governance is a risk too.','Who sits on the board, how decisions get made, and how they get reversed all shape the risk behind a share price.'],['Headlines are not a plan.','A 31% jump and a 5% drop in two days is why long-term investing works best when it does not react to every headline. Know your risk profile first: take our 15-question quiz.']];
 const els=[LOGO(58,56,'dark'),...pill('03 · Your money',600,58,136,true),
  T('What this means for *your money.*',58,112,690,{size:38,weight:700,color:'#f2f5fb',lh:1.08,ls:-.02})];
 pts.forEach(([t,b],i)=>{const y=176+i*96;els.push(...grp([R(58,y,680,84,{fill:'#0f141e',stroke:'rgba(255,255,255,0.12)',sw:1,r:12,name:'Point card'}),E(78,y+24,34,34,{fill:C.green,name:'Number dot'}),T(String(i+1),78,y+32,34,{size:15,weight:700,color:'#04140d',align:'center',lh:1.2}),T(t,130,y+14,590,{size:14,weight:600,color:'#f2f5fb',lh:1.3}),T(b,130,y+36,590,{size:12,color:'#aeb7c6',lh:1.5})]));});
 els.push(...grp([R(58,474,680,112,{fill:'#11305c',fill2:'#0b1d3a',gAng:120,r:14,name:'Your turn card'}),T('*Your turn.*',80,490,400,{size:30,color:C.green,lh:1.1}),T('Is a founder-CEO an irreplaceable genius or a risk to price in? Reply to this issue, or message us, and tell us what you think. The best answers feature next month.',80,532,630,{size:14,color:'#e6ecf6',lh:1.5})]));
 const links=[['rupeemetrics.com','Calculators, guides, markets','◎'],['CareerMetrics','163 careers, one clear path','◎'],['RupeeMetrics on LinkedIn','Company page','in'],['@rupeemetrics','Instagram','◉'],['Harish Kumar Pulibanti','Founder on LinkedIn','in'],['@harish_is_online','Founder on Instagram','◉']];
 links.forEach(([t,s,ic],i)=>{const x=58+(i%2)*350,y=610+Math.floor(i/2)*62;els.push(...grp([R(x,y,330,50,{fill:'#0f141e',stroke:'rgba(255,255,255,0.12)',sw:1,r:10,name:'Link card'}),T(ic,x+12,y+15,22,{size:13,weight:700,color:C.green,align:'center',lh:1.3}),T(t,x+44,y+8,270,{size:13,weight:600,color:'#eef2f8',lh:1.3}),T(s,x+44,y+27,270,{size:10,color:'#8d98ab',lh:1.3})]));});
 els.push(...grp([R(58,812,680,190,{fill:'#0e2b27',fill2:'#0b1620',gAng:160,stroke:'rgba(47,220,152,0.35)',sw:1,r:16,name:'Subscribe card'}),T('Never miss an issue',58,836,680,{font:'Geist Mono',size:10,color:C.green,align:'center',ls:.16,upper:true,lh:1.2}),T('*One story. One idea. One tool. Every month.*',58,860,680,{size:32,color:'#f2f5fb',align:'center',lh:1.1,acc:{color:'#f2f5fb'}}),R(318,912,160,42,{fill:C.green,fill2:'#1fb57c',gAng:90,r:21,name:'Button'}),T('Subscribe free →',318,924,160,{size:14,weight:600,color:'#04140d',align:'center',lh:1.3}),T('contact@rupeemetrics.com',58,968,680,{size:12,color:'#aeb7c6',align:'center'})]),
  T('RupeeMetrics provides educational information and illustrative financial tools. Nothing here is personalised financial, investment, tax or legal advice, and it is not a recommendation to buy or sell any security. Mutual fund investments are subject to market risks. © 2026 RupeeMetrics.',58,1052,680,{size:10,color:'#7f8a9d',lh:1.45}));
 return {id:uid(),name:'Your money',bg:bgDark(8,92),els};
}
const tplBlankDark=()=>({id:uid(),name:'Blank dark',bg:bgDark(),els:[LOGO(58,56,'dark')]});
const tplBlankLight=()=>({id:uid(),name:'Blank light',bg:bgLight(),els:[LOGO(58,56,'light')]});
const TEMPLATES=[['Cover',tplCover],['Founder note',tplHello],['Big story',tplStory],['Your money',tplMoney],['Blank dark',tplBlankDark],['Blank light',tplBlankLight]];
const TPL_OPTS={issue:'01',month:'November 2026'};

function newProject(kind='issue',opts=TPL_OPTS,size){
 const pages=kind==='issue'?[tplCover(opts),tplHello(opts),tplStory(opts),tplMoney(opts)]:kind==='dark'?[tplBlankDark()]:[tplBlankLight()];
 return {v:1,id:uid(),w:size?size[0]:794,h:size?size[1]:1123,name:kind==='issue'?`RupeeMetrics Monthly · ${opts.month}`:'Untitled newsletter',issue:opts.issue,pages,palette:[...DEF_PALETTE],images:kind==='issue'?{img_photo:SEED_IMG.photo,img_sip:SEED_IMG.sip}:{}};
}

/* ============ shapes, colour maths, effects ============ */
const polyD=(n,inner,rot=-90)=>{const p=[];const m=inner?n*2:n;for(let i=0;i<m;i++){const r=inner&&i%2?inner:1,a=(rot+i*360/m)*Math.PI/180;p.push(`${(50+50*r*Math.cos(a)).toFixed(2)} ${(50+50*r*Math.sin(a)).toFixed(2)}`);}return 'M'+p.join('L')+'Z';};
const SHAPES={
 triangle:['Triangle','M50 0L100 100H0Z'],rtri:['Right triangle','M0 0L100 100H0Z'],diamond:['Diamond','M50 0L100 50L50 100L0 50Z'],
 pentagon:['Pentagon',polyD(5)],hexagon:['Hexagon',polyD(6,0,0)],octagon:['Octagon',polyD(8,0,-67.5)],
 star:['Star',polyD(5,.42)],star6:['6-point star',polyD(6,.55)],burst:['Starburst',polyD(14,.8)],seal:['Seal',polyD(24,.9)],
 arrow:['Arrow','M0 30H60V0L100 50L60 100V70H0Z'],arrowl:['Arrow left','M100 30H40V0L0 50L40 100V70H100Z'],arrowu:['Arrow up','M30 100V40H0L50 0L100 40H70V100Z'],chevron:['Chevron','M0 0H65L100 50L65 100H0L35 50Z'],
 para:['Parallelogram','M25 0H100L75 100H0Z'],trap:['Trapezoid','M20 0H80L100 100H0Z'],plus:['Plus','M35 0H65V35H100V65H65V100H35V65H0V35H35Z'],
 heart:['Heart','M50 96C20 74 0 54 0 30C0 13 13 2 28 2C39 2 46 9 50 18C54 9 61 2 72 2C87 2 100 13 100 30C100 54 80 74 50 96Z'],
 bubble:['Speech bubble','M10 0H90Q100 0 100 10V65Q100 75 90 75H42L20 100V75H10Q0 75 0 65V10Q0 0 10 0Z'],
 shield:['Shield','M50 0L96 14V48C96 74 76 92 50 100C24 92 4 74 4 48V14Z'],
 ring:['Ring','M50 0A50 50 0 1 1 49.99 0ZM50 24A26 26 0 1 0 50.01 24Z'],semi:['Half circle','M0 100A50 100 0 0 1 100 100Z'],
 blob:['Blob','M52 2C74 0 96 14 98 38C100 60 90 80 70 94C52 104 26 98 12 82C-2 66 0 40 12 22C22 8 36 3 52 2Z'],
 tag:['Label tag','M0 0H75L100 50L75 100H0Z'],arch:['Arch','M0 100V50A50 50 0 0 1 100 50V100Z'],squircle:['Squircle','M50 0C90 0 100 10 100 50C100 90 90 100 50 100C10 100 0 90 0 50C0 10 10 0 50 0Z'],leaf:['Leaf','M0 100C0 40 40 0 100 0C100 60 60 100 0 100Z'],drop:['Drop','M50 0C62 22 92 48 92 66A42 34 0 0 1 8 66C8 48 38 22 50 0Z'],stamp:['Stamp',polyD(44,.95,0)],doc:['Document','M0 0H100V84C76 70 58 100 30 92C18 89 8 84 0 86Z'],delay:['Delay','M0 0H55A45 50 0 0 1 55 100H0Z'],manual:['Manual input','M0 25L100 0V100H0Z'],offpage:['Off-page link','M0 0H100V68L50 100L0 68Z'],cross:['Cross','M20 0L50 30L80 0L100 20L70 50L100 80L80 100L50 70L20 100L0 80L30 50L0 20Z']
};
const SOLIDS={cube:'Cube',cylinder:'Cylinder',sphere:'Sphere',pyramid:'Pyramid'};
function hexRGB(c){c=String(c||'').trim();let m=c.match(/^#([0-9a-f]{3})$/i);if(m)c='#'+m[1].split('').map(x=>x+x).join('');m=c.match(/^#([0-9a-f]{6})$/i);if(m){const n=parseInt(m[1],16);return [n>>16&255,n>>8&255,n&255,1];}m=c.match(/^rgba?\(([^)]+)\)$/i);if(m){const p=m[1].split(',').map(parseFloat);return [p[0],p[1],p[2],p[3]??1];}return null;}
function shade(c,amt){const r=hexRGB(c);if(!r)return c;const t=amt<0?0:255,k=Math.abs(amt);const f=v=>Math.round(v+(t-v)*k);return r[3]<1?`rgba(${f(r[0])},${f(r[1])},${f(r[2])},${r[3]})`:'#'+[f(r[0]),f(r[1]),f(r[2])].map(v=>v.toString(16).padStart(2,'0')).join('');}
function rgba(c,o){const r=hexRGB(c);if(!r)return c;return `rgba(${r[0]},${r[1]},${r[2]},${+(r[3]*o).toFixed(3)})`;}
function shapeSVG(el){
 const id='s'+el.id,k=el.kind,f=el.ef||{},b=el.fill||'#5d6b84';
 if(SOLIDS[k]){
  const L=shade(b,.28),D=shade(b,-.3),DD=shade(b,-.48);
  if(k==='cube')return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 0L100 25L50 50L0 25Z" fill="${esc(L)}"/><path d="M0 25L50 50V100L0 75Z" fill="${esc(b)}"/><path d="M50 50L100 25V75L50 100Z" fill="${esc(D)}"/><path d="M50 50V100M0 25L50 50L100 25" stroke="rgba(255,255,255,0.18)" stroke-width="1" vector-effect="non-scaling-stroke" fill="none"/></svg>`;
  if(k==='pyramid')return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M50 0L50 100L0 84Z" fill="${esc(shade(b,.12))}"/><path d="M50 0L100 84L50 100Z" fill="${esc(D)}"/></svg>`;
  if(k==='cylinder')return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="${id}c"><stop offset="0" stop-color="${esc(D)}"/><stop offset=".38" stop-color="${esc(shade(b,.2))}"/><stop offset=".7" stop-color="${esc(b)}"/><stop offset="1" stop-color="${esc(DD)}"/></linearGradient></defs><path d="M0 15V85A50 15 0 0 0 100 85V15Z" fill="url(#${id}c)"/><ellipse cx="50" cy="15" rx="50" ry="15" fill="${esc(L)}"/></svg>`;
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><radialGradient id="${id}r" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="${esc(shade(b,.7))}"/><stop offset=".42" stop-color="${esc(b)}"/><stop offset="1" stop-color="${esc(DD)}"/></radialGradient></defs><circle cx="50" cy="50" r="50" fill="url(#${id}r)"/></svg>`;
 }
 const d=(SHAPES[k]||SHAPES.triangle)[1];let defs='',fill=esc(b);
 if(el.fill2){defs+=el.gType==='radial'?`<radialGradient id="${id}f" cx="${(el.gx??50)/100}" cy="${(el.gy??50)/100}" r=".75"><stop offset="0" stop-color="${esc(b)}"/><stop offset="1" stop-color="${esc(el.fill2)}"/></radialGradient>`:`<linearGradient id="${id}f" gradientTransform="rotate(${(el.gAng??135)-90} .5 .5)"><stop offset="0" stop-color="${esc(b)}"/><stop offset="1" stop-color="${esc(el.fill2)}"/></linearGradient>`;fill=`url(#${id}f)`;}
 let body=`<path d="${d}" fill="${fill}" fill-rule="evenodd"${el.sw?` stroke="${esc(el.stroke)}" stroke-width="${el.sw}" stroke-linejoin="round" vector-effect="non-scaling-stroke"`:''}/>`;
 if(f.gloss>0){defs+=`<linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${(.6*f.gloss).toFixed(2)}"/><stop offset=".5" stop-color="#fff" stop-opacity="${(.12*f.gloss).toFixed(2)}"/><stop offset=".52" stop-color="#fff" stop-opacity="0"/></linearGradient>`;body+=`<path d="${d}" fill="url(#${id}g)" fill-rule="evenodd"/>`;}
 return `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${defs?`<defs>${defs}</defs>`:''}${body}</svg>`;
}
const BOXY=t=>t==='rect'||t==='ellipse'||t==='image';
const PH_HTML=`<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:repeating-linear-gradient(45deg,#d6dce5 0 12px,#e2e7ee 12px 24px);color:#6e7b8f;font:600 12px 'Instrument Sans',sans-serif;text-align:center"><svg viewBox="0 0 24 24" style="width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.6;overflow:visible"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>Drop a photo</div>`;
function fadeMask(f,a){const p=Math.round((1-a)*100);return f==='edges'?`radial-gradient(ellipse at center,#000 ${Math.max(10,p-25)}%,transparent ${Math.min(100,p+20)}%)`:`linear-gradient(to ${{bottom:'bottom',top:'top',left:'left',right:'right'}[f]},#000 ${p}%,transparent)`;}
function imgFilter(a){const f=[];if(a.br!=null&&a.br!==100)f.push(`brightness(${a.br}%)`);if(a.ct!=null&&a.ct!==100)f.push(`contrast(${a.ct}%)`);if(a.sat!=null&&a.sat!==100)f.push(`saturate(${a.sat}%)`);if(a.hue)f.push(`hue-rotate(${a.hue}deg)`);if(a.gray)f.push(`grayscale(${a.gray}%)`);if(a.sep)f.push(`sepia(${a.sep}%)`);if(a.inv)f.push(`invert(${a.inv}%)`);if(a.blur)f.push(`blur(${a.blur}px)`);return f.join(' ');}
const IMG_LOOKS=[['orig','Original',{}],['auto','Auto enhance',{br:104,ct:112,sat:118,warm:.1}],['bw','B&W',{gray:100,ct:110}],['vivid','Vivid',{sat:150,ct:110}],['warm','Warm',{warm:.8,sat:110}],['cool','Cool',{warm:-.8,br:103}],['fade','Fade',{ct:80,br:110,sat:80}],['vintage','Vintage',{sep:45,ct:90,br:105,vig:.35}],['drama','Dramatic',{ct:140,br:92,sat:85,vig:.5}],['noir','Noir',{gray:100,ct:150,br:90,vig:.55}],['mint','Brand mint',{tint:'#2fdc98',tintO:.35,tintM:'color'}],['duo','Navy duotone',{gray:100,tint:'#0a1a33',tintO:.6,tintM:'screen'}]];
function fxCSS(el){
 const f=el.ef||{},mode=el.type==='text'?'text':BOXY(el.type)&&!(el.type==='image'&&el.mask)?'box':'filter',box=[],ts=[],flt=[];
 const base=el.fill||el.color||'#334155';
 if(f.bevel>0&&mode==='box'){const v=f.bevel;box.push(`inset 0 ${(1+2*v).toFixed(1)}px ${(1+2*v).toFixed(1)}px rgba(255,255,255,${(.5*v).toFixed(2)})`,`inset 0 -${(4+8*v).toFixed(1)}px ${(8+14*v).toFixed(1)}px rgba(0,0,0,${(.3*v).toFixed(2)})`);}
 if(f.ol&&f.ol.w>0){const w=f.ol.w,c=f.ol.c||'#ffffff';if(mode==='box')box.push(`0 0 0 ${w}px ${c}`);else if(mode==='text'){for(let k=0;k<8;k++){const a=k*Math.PI/4;ts.push(`${(Math.cos(a)*w).toFixed(1)}px ${(Math.sin(a)*w).toFixed(1)}px 0 ${c}`);}}else[[1,0],[-1,0],[0,1],[0,-1]].forEach(([x,y])=>flt.push(`drop-shadow(${x*w/2}px ${y*w/2}px 0 ${c})`));}
 if(f.depth>0){
  const a=(f.dAng??60)*Math.PI/180,c=f.dColor||shade(base,-.45),D=Math.min(80,f.depth);
  if(mode==='filter'){const n=Math.min(Math.ceil(D),10),st=D/n;for(let i=0;i<n;i++)flt.push(`drop-shadow(${(Math.cos(a)*st).toFixed(2)}px ${(Math.sin(a)*st).toFixed(2)}px 0 ${c})`);}
  else{const n=Math.min(Math.ceil(D),40),st=D/n;for(let i=1;i<=n;i++){const v=`${(Math.cos(a)*st*i).toFixed(1)}px ${(Math.sin(a)*st*i).toFixed(1)}px 0 ${c}`;(mode==='text'?ts:box).push(v);}}
 }
 if(f.sh){const s=f.sh,a=(s.a??90)*Math.PI/180,x=(Math.cos(a)*(s.d??10)).toFixed(1),y=(Math.sin(a)*(s.d??10)).toFixed(1),c=rgba(s.c||'#060b16',s.o??.3);
  if(mode==='box')box.push(`${x}px ${y}px ${s.b??24}px ${c}`);else if(mode==='text')ts.push(`${x}px ${y}px ${s.b??24}px ${c}`);else flt.push(`drop-shadow(${x}px ${y}px ${((s.b??24)/2).toFixed(1)}px ${c})`);}
 else if(el.shadow&&mode==='box')box.push('0 12px 30px rgba(6,11,22,.22)');
 if(f.glow){const g=f.glow,c=rgba(g.c||base,g.o??.8),z=g.s??24;
  if(mode==='box')box.push(`0 0 ${z}px ${(z/6).toFixed(1)}px ${c}`);else if(mode==='text')ts.push(`0 0 ${(z/3).toFixed(1)}px ${c}`,`0 0 ${z}px ${c}`);else flt.push(`drop-shadow(0 0 ${(z/4).toFixed(1)}px ${c})`,`drop-shadow(0 0 ${(z/2).toFixed(1)}px ${c})`);}
 if(f.blur>0)flt.push(`blur(${f.blur}px)`);
 const out=[];if(box.length)out.push('box-shadow:'+box.join(','));if(ts.length)out.push('text-shadow:'+ts.join(','));if(flt.length)out.push('filter:'+flt.join(' '));
 return out;
}
const glossDiv=g=>g>0?`<i style="position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(180deg,rgba(255,255,255,${(.55*g).toFixed(2)}) 0,rgba(255,255,255,${(.12*g).toFixed(2)}) 49%,rgba(255,255,255,0) 51%)"></i>`:'';
const fillCSS=el=>!el.fill2?el.fill:el.gType==='radial'?`radial-gradient(circle at ${el.gx??50}% ${el.gy??50}%,${el.fill},${el.fill2})`:`linear-gradient(${el.gAng}deg,${el.fill},${el.fill2})`;

/* ============ rendering ============ */
function markup(el){
 const a=el.acc||{};
 const st=`font-family:${fstack(a.font||'Instrument Serif')};font-style:${a.italic?'italic':'normal'};color:${a.color||C.green};font-weight:${a.weight||400};letter-spacing:0`;
 return esc(el.text).replace(/\*\*([\s\S]+?)\*\*/g,'<b>$1</b>').replace(/\*([^*\n][\s\S]*?)\*/g,`<span style="${st}">$1</span>`)||'&#8203;';
}
const PAL=['#2fdc98','#14305e','#ddaf54','#10a26a','#c0304a','#e39a1f','#7fb2ff','#5d6b84'];
const nums=t=>String(t||'').split(/[,\s]+/).filter(x=>x!=='').map(Number).filter(n=>isFinite(n));
const fmtN=n=>Math.abs(n)>=100?Math.round(n).toLocaleString('en-IN'):String(+n.toFixed(1));
function chartSVG(el){
 const v=nums(el.data),W=Math.max(10,el.w),H=Math.max(10,el.h),k=el.kind||'area';
 const labs=String(el.labels||'').split(',').map(x=>x.trim());const hasL=labs.some(Boolean);
 const cols=String(el.colors||'').split(',').map(x=>x.trim()).filter(Boolean),col=i=>cols.length?cols[i%cols.length]:PAL[i%PAL.length];
 const tc=esc(el.tc||'#8d98ab'),fs=el.fs||11,ff=`font-family="Instrument Sans, sans-serif" font-size="${fs}" fill="${tc}"`,sv=el.showV,pre=esc(el.pre||''),suf=esc(el.suf||'');
 const T=(x,y,t,a='middle',ex='')=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" ${ff} ${ex}>${t}</text>`;
 const open=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">`;
 if(!v.length)return '';
 if(k==='pie'||k==='donut'){
  const tot=v.reduce((a,b)=>a+Math.max(0,b),0)||1,leg=hasL&&el.legend!==false,cw=leg?Math.min(W*.55,H):Math.min(W,H),r=cw/2-2,cx=leg?r+2:W/2,cy=H/2,hole=k==='donut'?(el.hole??.62):0;
  let a0=-Math.PI/2,o=open;
  v.forEach((n,i)=>{const a1=a0+2*Math.PI*Math.max(0,n)/tot,big=a1-a0>Math.PI?1:0,P=(a,rr)=>`${(cx+rr*Math.cos(a)).toFixed(2)} ${(cy+rr*Math.sin(a)).toFixed(2)}`;
   if(a1-a0>=2*Math.PI-1e-6){o+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${esc(col(i))}"/>`;}
   else o+=`<path d="M${P(a0,r)}A${r} ${r} 0 ${big} 1 ${P(a1,r)}${hole?`L${P(a1,r*hole)}A${r*hole} ${r*hole} 0 ${big} 0 ${P(a0,r*hole)}Z`:`L${cx} ${cy}Z`}" fill="${esc(col(i))}" stroke="${esc(el.gap||'transparent')}" stroke-width="2"/>`;
   if(sv&&!leg){const m=(a0+a1)/2,rr=hole?r*(1+hole)/2:r*.62;o+=T(cx+rr*Math.cos(m),cy+rr*Math.sin(m)+fs/3,Math.round(100*n/tot)+'%','middle','fill="#fff" font-weight="700"');}
   a0=a1;});
  if(hole)o+=`<circle cx="${cx}" cy="${cy}" r="${r*hole}" fill="${esc(el.holeC||'transparent')}"/>`;
  if(hole&&el.center)o+=`<text x="${cx}" y="${cy+r*hole*.18}" text-anchor="middle" font-family="Instrument Serif, serif" font-size="${(r*hole*.62).toFixed(1)}" fill="${esc(el.cc||el.tc||'#eaf0fb')}">${esc(el.center)}</text>`;
  if(leg){const x=cx+r+18,rh=Math.min(fs*2.2,(H-8)/v.length),y0=cy-rh*v.length/2;v.forEach((n,i)=>{const y=y0+rh*i+rh/2;o+=`<rect x="${x}" y="${(y-fs*.45).toFixed(1)}" width="${fs*.9}" height="${fs*.9}" rx="2" fill="${esc(col(i))}"/>`+T(x+fs*1.5,y+fs*.35,`${esc(labs[i]||'')}${sv?` · ${Math.round(100*n/tot)}%`:''}`,'start');});}
  return o+'</svg>';
 }
 if(k==='gauge'){
  const mx=v[1]||100,f=Math.max(0,Math.min(1,v[0]/mx)),r=Math.min(W,H)/2-(el.lw||10)/2-1,cx=W/2,cy=H/2,lw=el.lw||10,C2=2*Math.PI*r;
  return open+`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${esc(el.track||'rgba(127,140,160,0.25)')}" stroke-width="${lw}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${esc(el.color)}" stroke-width="${lw}" stroke-linecap="round" stroke-dasharray="${(C2*f).toFixed(1)} ${C2.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/><text x="${cx}" y="${cy+r*.2}" text-anchor="middle" font-family="Instrument Serif, serif" font-size="${(r*.62).toFixed(1)}" fill="${esc(el.cc||el.tc||'#eaf0fb')}">${esc(el.center||Math.round(f*100)+'%')}</text></svg>`;
 }
 if(k==='hbar'){
  const n=v.length,lw2=hasL?Math.min(W*.38,Math.max(...labs.map(l=>l.length))*fs*.56+8):0,vw=sv?fs*4.2:0,mx=Math.max(...v,0)||1,rh=H/n,bh=rh*.62;
  let o=open;v.forEach((x,i)=>{const y=i*rh+(rh-bh)/2,w=Math.max(2,(W-lw2-vw)*Math.max(0,x)/mx);
   if(hasL)o+=T(lw2-8,y+bh/2+fs*.35,esc(labs[i]||''),'end');
   o+=`<rect x="${lw2}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${bh.toFixed(1)}" rx="${Math.min(6,bh/3).toFixed(1)}" fill="${esc(el.vary?col(i):el.color)}"/>`;
   if(sv)o+=T(lw2+w+6,y+bh/2+fs*.35,pre+fmtN(x)+suf,'start','font-weight="600"');});
  return o+'</svg>';
 }
 if(k==='bar'||k==='stack'){
  const n=v.length,bot=hasL?fs+8:0,top=sv?fs+6:0,ch=H-bot-top,lo=Math.min(0,...v),hi=Math.max(...v,0),rg=(hi-lo)||1,slot=W/n,bw=slot*(el.bw??.64);
  let o=open;if(el.grid)for(let g=0;g<=4;g++){const y=top+ch*g/4;o+=`<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="${tc}" stroke-opacity=".2" stroke-width="1"/>`;}
  v.forEach((x,i)=>{const h=Math.max(2,ch*(x-lo)/rg),X=i*slot+(slot-bw)/2,Y=top+ch-h;
   o+=`<rect x="${X.toFixed(1)}" y="${Y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(6,bw/4).toFixed(1)}" fill="${esc(el.vary?col(i):el.color)}" ${el.vary?'':`opacity="${n>1?(.45+.55*i/(n-1)).toFixed(2):1}"`}/>`;
   if(sv)o+=T(X+bw/2,Y-5,pre+fmtN(x)+suf,'middle','font-weight="600"');if(hasL)o+=T(X+bw/2,H-3,esc(labs[i]||''));});
  return o+'</svg>';
 }
 if(v.length<2)return '';
 const p=(el.lw||2)+2,bot=hasL?fs+8:0,top=sv?fs+6:0;
 const mn=Math.min(...v),mx=Math.max(...v),lo=!el.zero?mn-(mx-mn||1)*.35:Math.min(0,mn),rg=(mx-lo)||1;
 const X=i=>p+(W-2*p)*i/(v.length-1),Y=n=>top+p+(H-bot-top-2*p)*(1-(n-lo)/rg);
 const pts=v.map((n,i)=>`${X(i).toFixed(1)},${Y(n).toFixed(1)}`),gid='g'+el.id;
 let o=open+`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${esc(el.color)}" stop-opacity="${el.fillOp??.28}"/><stop offset="1" stop-color="${esc(el.color)}" stop-opacity="0"/></linearGradient></defs>`;
 if(el.grid)for(let g=0;g<=4;g++){const y=top+p+(H-bot-top-2*p)*g/4;o+=`<line x1="0" x2="${W}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${tc}" stroke-opacity=".2" stroke-width="1"/>`;}
 if(k==='area')o+=`<path d="M${X(0).toFixed(1)},${H-bot} L${pts.join(' L')} L${X(v.length-1).toFixed(1)},${H-bot} Z" fill="url(#${gid})"/>`;
 o+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${esc(el.color)}" stroke-width="${el.lw??3}" stroke-linejoin="round" stroke-linecap="round"/>`;
 if(el.dots||sv)o+=v.map((n,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(n).toFixed(1)}" r="${((el.lw??3)*1.4).toFixed(1)}" fill="${esc(el.color)}"/>`).join('');
 if(sv)o+=v.map((n,i)=>T(X(i),Y(n)-9,pre+fmtN(n)+suf,'middle','font-weight="600"')).join('');
 if(hasL)o+=v.map((n,i)=>T(X(i),H-3,esc(labs[i]||''),i===0?'start':i===v.length-1?'end':'middle')).join('');
 return o+'</svg>';
}
/* ---- arrows / connectors ---- */
function arrowSVG(el){
 const W=Math.max(1,el.w),H=Math.max(1,el.h),sw=el.sw||2,c=esc(el.stroke||'#8d98ab'),id='a'+el.id,st=el.style||'straight',v=el.orient==='v';
 let x1=0,y1=0,x2=W,y2=H;if(el.flx)[x1,x2]=[x2,x1];if(el.fly)[y1,y2]=[y2,y1];
 let d;
 if(st==='straight')d=v?`M${W/2} ${y1}V${y2}`:`M${x1} ${H/2}H${x2}`;
 else if(st==='diag')d=`M${x1} ${y1}L${x2} ${y2}`;
 else if(st==='elbow'){const r=Math.min(el.rad??10,Math.abs(x2-x1)/2,Math.abs(y2-y1)/2);if(!v){const m=(x1+x2)/2,sx=Math.sign(x2-x1)||1,sy=Math.sign(y2-y1)||1;d=`M${x1} ${y1}H${m-sx*r}Q${m} ${y1} ${m} ${y1+sy*r}V${y2-sy*r}Q${m} ${y2} ${m+sx*r} ${y2}H${x2}`;}else{const m=(y1+y2)/2,sx=Math.sign(x2-x1)||1,sy=Math.sign(y2-y1)||1;d=`M${x1} ${y1}V${m-sy*r}Q${x1} ${m} ${x1+sx*r} ${m}H${x2-sx*r}Q${x2} ${m} ${x2} ${m+sy*r}V${y2}`;}}
 else if(st==='curve')d=v?`M${x1} ${y1}C${x1} ${(y1+y2)/2} ${x2} ${(y1+y2)/2} ${x2} ${y2}`:`M${x1} ${y1}C${(x1+x2)/2} ${y1} ${(x1+x2)/2} ${y2} ${x2} ${y2}`;
 else if(st==='arc')d=`M${x1} ${y2}Q${W/2} ${2*y1-y2} ${x2} ${y2}`;
 const hd=el.head||'end',mk=`<marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="${el.hs||4}" markerHeight="${el.hs||4}" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs>${mk}</defs><path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${el.dash?`stroke-dasharray="${sw*3} ${sw*2.5}"`:''} ${hd!=='none'?`marker-end="url(#${id})"`:''} ${hd==='both'?`marker-start="url(#${id})"`:''}/></svg>`;
}
/* ---- tables ---- */
function tableHTML(el){
 const rows=String(el.cells||'').split('\n').map(r=>r.split('|'));const nc=Math.max(...rows.map(r=>r.length));
 const fs=el.fs||13,pad=el.pad??10,bc=el.bc||'rgba(127,140,160,0.3)';
 return `<table style="width:100%;border-collapse:separate;border-spacing:0;font-family:${fstack(el.font||'Instrument Sans')};font-size:${fs}px;line-height:1.35;color:${el.tc||'#3b4658'};border-radius:${el.r??10}px;overflow:hidden;${el.outer!==false?`box-shadow:inset 0 0 0 1px ${bc}`:''}">${rows.map((r,ri)=>{const head=el.head!==false&&ri===0;const bg=head?el.hb||'#0a1a33':ri%2===(el.head!==false?0:1)&&el.zebra!==false?el.bg2||'#f4f7fa':el.bg1||'transparent';
  return `<tr>${Array.from({length:nc},(_,ci)=>{const t=(r[ci]??'').trim();const al=ci===0?'left':el.align||'left';const fc=el.firstBold&&ci===0&&!head;return `<td style="padding:${pad}px ${pad+2}px;background:${bg};${head?`color:${el.hc||'#fff'};font-weight:600;`:''}${fc?'font-weight:600;':''}text-align:${al};${ri<rows.length-1?`border-bottom:1px solid ${bc};`:''}">${markup({text:t,acc:el.acc||{color:el.ac||C.greenD,font:'Instrument Sans',italic:false,weight:600}}).replace('&#8203;','')}</td>`;}).join('')}</tr>`;}).join('')}</table>`;
}
function markSVG(gold){
 return `<circle cx="21" cy="21" r="18.5" fill="none" stroke="${gold}" stroke-width="3"/><g fill="none" stroke="${gold}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 12.5h12M11 17h12M14 12.5c4.5 0 6 1.3 6 3.6s-2.2 3.9-6 3.9h-2.4l8 9.2"/><path d="M22.5 27.5 32 15"/><path d="M27.5 14.5H32.2v4.6"/></g><g fill="${gold}"><rect x="25.6" y="25" width="2.6" height="6" rx=".6"/><rect x="29.4" y="21.5" width="2.6" height="9.5" rx=".6"/></g>`;
}
function logoSVG(el){
 const d=el.variant!=='light';
 const gold=d?C.gold:C.navy,ink=d?'#eaf0fb':C.navy,grn=d?C.green:C.greenD;
 return `<svg viewBox="0 0 168 35" preserveAspectRatio="xMinYMid meet"><g transform="translate(0,-3.5) scale(1)">${markSVG(gold)}</g><text x="46" y="25.5" font-family="Instrument Sans, sans-serif" font-weight="700" font-size="21" letter-spacing="-0.4" fill="${ink}">Rupee<tspan fill="${grn}">Metrics</tspan></text></svg>`;
}
const cleanSVG=s=>String(s||'').replace(/<(script|foreignObject|iframe|image|use)[\s\S]*?(<\/\1>|\/>)/gi,'').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi,'').replace(/(href|xlink:href)\s*=/gi,'data-x=');
function labelHTML(el){
 const al=el.lal||'center',va=el.lva||'center';
 return `<div class="lbl" style="position:absolute;inset:0;display:flex;align-items:${va==='top'?'flex-start':va==='bottom'?'flex-end':'center'};justify-content:${al==='left'?'flex-start':al==='right'?'flex-end':'center'};padding:${el.lp??12}px;pointer-events:none"><div class="lbt" style="text-align:${al};font-family:${fstack(el.lfont||'Instrument Sans')};font-size:${el.lsz||15}px;font-weight:${el.lwt||600};color:${el.lcol||'#ffffff'};line-height:1.3;white-space:pre-wrap;overflow-wrap:break-word;max-width:100%">${markup({text:el.lt,acc:{font:'Instrument Serif',italic:true,color:el.lacc||el.lcol||C.green}})}</div></div>`;
}
function elHTML(el,P,editMode){
 const st=[`left:${el.x}px`,`top:${el.y}px`,`width:${el.w}px`];
 if(el.type!=='text')st.push(`height:${el.h}px`);
 if(el.rot)st.push(`transform:rotate(${el.rot}deg)`);
 if(el.op!=null&&el.op<1)st.push(`opacity:${el.op}`);
 if(el.blend&&el.blend!=='normal')st.push(`mix-blend-mode:${el.blend}`);
 if(el.hidden)st.push('display:none');
 let inner='';
 switch(el.type){
  case 'text':st.push(`font-family:${fstack(el.font)}`,`font-size:${el.size}px`,`font-weight:${el.weight}`,`font-style:${el.italic?'italic':'normal'}`,`color:${el.color}`,`text-align:${el.align}`,`line-height:${el.lh}`,`letter-spacing:${el.ls}em`);if(el.upper)st.push('text-transform:uppercase');
   {const tf=textFx(el);st.push(...tf.st);el.__ts=tf.ts;}
   inner=el.curve?curveSVG(el):hollowWrap(el,markup(el));if(el.curve)st.push('white-space:nowrap');break;
  case 'rect':case 'ellipse':st.push(`background:${fillCSS(el)}`,`border-radius:${el.type==='ellipse'?'50%':el.r+'px'}`);if(el.sw)st.push(`border:${el.sw}px solid ${el.stroke}`);inner=glossDiv(el.ef?.gloss);break;
  case 'shape':inner=shapeSVG(el);break;
  case 'line':st.push(`height:${el.sw}px`,el.dash?`background:repeating-linear-gradient(90deg,${el.stroke} 0 ${el.sw*4}px,transparent ${el.sw*4}px ${el.sw*7}px)`:`background:${el.stroke}`);break;
  case 'image':{const mk=el.mask&&SHAPES[el.mask];if(mk){st.push('overflow:visible');}else{st.push(`border-radius:${el.round?'50%':el.r+'px'}`);if(el.sw)st.push(`border:${el.sw}px solid ${el.stroke}`);}
   const src=P.images[el.src],a=el.adj||{},z=a.zoom||1;
   const img=src?`<img src="${src}" alt="" style="object-fit:${el.fit};object-position:${el.fx}% ${el.fy}%;${imgFilter(a)?`filter:${imgFilter(a)};`:''}${z!==1||a.fh||a.fv?`transform:scale(${(a.fh?-1:1)*z},${(a.fv?-1:1)*z});transform-origin:${el.fx}% ${el.fy}%;`:''}">`:PH_HTML;
   const ov=(a.tint&&a.tintO>0?`<i style="position:absolute;inset:0;background:${a.tint};opacity:${a.tintO};mix-blend-mode:${a.tintM||'color'};pointer-events:none"></i>`:'')+(a.warm?`<i style="position:absolute;inset:0;background:${a.warm>0?'#ff9a3c':'#3c8cff'};opacity:${Math.abs(a.warm)*.6};mix-blend-mode:soft-light;pointer-events:none"></i>`:'')+(a.vig>0?`<i style="position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(0,0,0,${a.vig}) 100%);pointer-events:none"></i>`:'')+glossDiv(el.ef?.gloss);
   const fade=a.fade&&a.fade!=='none'?fadeMask(a.fade,a.fadeA??.55):'';const body=fade?`<div style="position:absolute;inset:0;-webkit-mask-image:${fade};mask-image:${fade}">${img}${ov}</div>`:img+ov;
   if(mk){const cid='m'+el.id;inner=`<svg width="0" height="0" style="position:absolute"><defs><clipPath id="${cid}" clipPathUnits="objectBoundingBox"><path transform="scale(0.01)" d="${mk[1]}" clip-rule="evenodd"/></clipPath></defs></svg><div style="position:absolute;inset:0;overflow:hidden;clip-path:url(#${cid});-webkit-clip-path:url(#${cid})">${body}</div>${el.sw?`<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0"><path d="${mk[1]}" fill="none" stroke="${esc(el.stroke)}" stroke-width="${el.sw}" vector-effect="non-scaling-stroke" fill-rule="evenodd"/></svg>`:''}`;}
   else inner=body;break;}
  case 'chart':inner=chartSVG(el);break;
  case 'arrow':inner=arrowSVG(el);break;
  case 'table':st.splice(st.findIndex(x=>x.startsWith('height')),1);inner=tableHTML(el);break;
  case 'logo':inner=logoSVG(el);break;
  case 'pattern':inner=patternSVG(el);if(el.fade&&el.fade!=='none'){const f=fadeMask(el.fade,el.fadeA??.55);st.push(`-webkit-mask-image:${f}`,`mask-image:${f}`);}break;
  case 'qr':inner=qrSVG(el);break;
  case 'icon':st.push(`color:${el.color}`);if(el.fillIcon){inner=`<svg viewBox="${esc(el.vb||'0 0 24 24')}" fill="currentColor" style="color:${esc(el.color)}">${cleanSVG(el.svg)}</svg>`;break;}inner=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" style="color:${esc(el.color)}" stroke-width="${+el.sw||2}" stroke-linecap="round" stroke-linejoin="round">${cleanSVG(el.svg)}</svg>`;break;
 }
 {const fx=fxCSS(el);if(el.__ts&&el.__ts.length){const ti=fx.findIndex(x=>x.startsWith('text-shadow:'));if(ti>=0)fx[ti]+=','+el.__ts.join(',');else fx.push('text-shadow:'+el.__ts.join(','));}delete el.__ts;st.push(...fx);}
 if(el.lt!=null&&el.lt!==''&&['rect','ellipse','shape'].includes(el.type))inner+=labelHTML(el);
 const cls=`el el-${el.type}${el.locked&&editMode?' lk':''}`;
 return `<div class="${cls}" data-id="${el.id}" style="${st.join(';')}">${inner}</div>`;
}
const bgCSS=b=>b.glow?`radial-gradient(circle at ${b.gx}% ${b.gy}%,${b.glow} 0,transparent ${b.gs}%),${b.color}`:b.color;
function pageHTML(pg,P,editMode,pi,scale){
 return `<div class="page" ${pi!=null?`data-pi="${pi}"`:''} style="width:${PW}px;height:${PH}px;background:${bgBase(pg.bg)}${scale?`;transform:scale(${scale})`:''}">${bgLayersHTML(pg.bg,P)}${pg.els.map(e=>elHTML(e,P,editMode)).join('')}${editMode?'<div class="ov"></div>':''}</div>`;
}

/* ============ state ============ */
let P=null,sel=[],cur=0,z=.8,hist=[],fut=[],last='',clip=null,editing=null,drag=null,dirty=false,filePath=null,soloGroup=false;
const snapState=()=>JSON.stringify({name:P.name,issue:P.issue,pages:P.pages,palette:P.palette,w:P.w||794,h:P.h||1123});
function commit(){const s=snapState();if(s===last)return;hist.push(last);if(hist.length>120)hist.shift();last=s;fut=[];dirty=true;updUndo();autosave();}
function restore(s){const o=JSON.parse(s);Object.assign(P,o);applySize();last=s;sel=sel.filter(id=>find(id));if(cur>=P.pages.length)cur=P.pages.length-1;renderAll();dirty=true;autosave();}
function undo(){if(editing)finishEdit();if(!hist.length)return;fut.push(snapState());restore(hist.pop());updUndo();}
function redo(){if(!fut.length)return;hist.push(snapState());restore(fut.pop());updUndo();}
function updUndo(){$('#undo').disabled=!hist.length;$('#redo').disabled=!fut.length;}
function find(id){for(let pi=0;pi<P.pages.length;pi++){const i=P.pages[pi].els.findIndex(e=>e.id===id);if(i>=0)return {el:P.pages[pi].els[i],pi,i};}return null;}
const getEl=id=>find(id)?.el;
const selEls=()=>sel.map(getEl).filter(Boolean);
const page=()=>P.pages[cur];

/* ============ main render ============ */
const pagesBox=$('#pages'),stage=$('#stage');
function renderAll(){renderPages();renderProps();renderDrawer();$('#docname').value=P.name;}
function renderPages(){
 if(editing)return;
 pagesBox.innerHTML=P.pages.map((pg,pi)=>`<section class="pwrap${pi===cur?' cur':''}" data-pi="${pi}"><header><b>Page ${pi+1}</b><span>${esc(pg.name||'')}</span><span class="sp"></span>
  <button class="ib" data-pa="up" title="Move page up" ${pi===0?'disabled':''}>${svgI('up')}</button><button class="ib" data-pa="down" title="Move page down" ${pi===P.pages.length-1?'disabled':''}>${svgI('down')}</button>
  <button class="ib" data-pa="dup" title="Duplicate page">${svgI('copy')}</button><button class="ib" data-pa="add" title="Add blank page after">${svgI('plus')}</button><button class="ib" data-pa="del" title="Delete page" ${P.pages.length<2?'disabled':''}>${svgI('trash')}</button></header>
  <div class="pscale" style="width:${PW*z}px;height:${PH*z}px">${pageHTML(pg,P,true,pi,z)}</div></section>`).join('');
 $$('.pwrap header').forEach(h=>h.style.width=PW*z+'px');
 measureTexts();renderOverlays();
}
function measureTexts(){$$('#pages .el-text,#pages .el-table').forEach(n=>{const el=getEl(n.dataset.id);if(el)el.h=n.offsetHeight;});}
function nodeOf(id){return $(`#pages .el[data-id="${id}"]`);}
function refreshEl(el){const n=nodeOf(el.id);if(!n)return;const t=document.createElement('div');t.innerHTML=elHTML(el,P,true);const nn=t.firstChild;n.replaceWith(nn);if(el.type==='text'||el.type==='table')el.h=nn.offsetHeight;}
function pageNode(pi){return $(`#pages .page[data-pi="${pi}"]`);}
function renderOverlays(guides){
 const gh=(VIEW.grid||VIEW.margins)?guidesHTML():'';$$('#pages .ov').forEach(o=>{o.innerHTML=gh;});
 const ov=$(`#pages .page[data-pi="${cur}"] .ov`);if(!ov)return;
 ov.style.setProperty('--bw',(1.5/z)+'px');ov.style.setProperty('--hs',(11/z)+'px');
 let h='';
 const els=selEls().filter(e=>!e.hidden);
 const box=(e,cls='')=>`<div class="sb ${cls}" style="left:${e.x}px;top:${e.y}px;width:${e.w}px;height:${e.h}px;transform:rotate(${e.rot||0}deg)">`;
 if(els.length===1&&!editing){
  const e=els[0];h+=box(e,e.locked?'lkd':'');
  if(!e.locked){
   let hs=e.type==='text'||e.type==='table'?['e','w','nw','ne','sw','se']:e.type==='line'?['e','w']:['nw','n','ne','e','se','s','sw','w'];
   const pos={nw:[0,0],n:[50,0],ne:[100,0],e:[100,50],se:[100,100],s:[50,100],sw:[0,100],w:[0,50]};
   h+=hs.map(k=>`<div class="hdl" data-h="${k}" style="left:${pos[k][0]}%;top:${pos[k][1]}%"></div>`).join('');
   h+=`<div class="hdl" data-h="rot" style="left:50%;top:calc(100% + ${26/z}px)"></div>`;
  }
  h+='</div>';
 }else if(els.length>1){
  els.forEach(e=>h+=box(e,'thin')+'</div>');
  const b=bbox(els);h+=`<div class="sb dash" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px"></div>`;
 }else if(els.length===1&&editing){const e=els[0];h+=box(e,'thin')+'</div>';}
 if(guides)guides.forEach(g=>h+=g.v?`<div class="guide" style="left:${g.p}px;top:0;width:${1/z}px;height:${PH}px"></div>`:`<div class="guide" style="top:${g.p}px;left:0;height:${1/z}px;width:${PW}px"></div>`);
 if(drag&&drag.mode==='marquee'&&drag.r){const r=drag.r;h+=`<div class="mq" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px"></div>`;}
 ov.innerHTML=gh+h;
}
function bbox(els){let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;els.forEach(e=>{x1=Math.min(x1,e.x);y1=Math.min(y1,e.y);x2=Math.max(x2,e.x+e.w);y2=Math.max(y2,e.y+e.h);});return {x:x1,y:y1,w:x2-x1,h:y2-y1};}
function setCur(pi){if(pi===cur)return;cur=pi;$$('.pwrap').forEach(w=>w.classList.toggle('cur',+w.dataset.pi===pi));}
function select(ids,keepPage){
 ids=[...new Set(ids)].filter(id=>{const f=find(id);return f&&f.pi===cur;});
 sel=ids;soloGroup=false;renderOverlays();renderProps();if(tab==='layers')renderDrawer();
}
function expandGroup(el){if(!el.g)return [el.id];return page().els.filter(e=>e.g===el.g).map(e=>e.id);}

/* ============ pointer interaction ============ */
function toPage(e,pi){const r=pageNode(pi).getBoundingClientRect();return {x:(e.clientX-r.left)/z,y:(e.clientY-r.top)/z};}
pagesBox.addEventListener('pointerdown',e=>{
 hideMenu();if(editing&&e.target.closest('[contenteditable=true]'))return;
 if(e.button!==0)return;
 const pa=e.target.closest('[data-pa]');if(pa){pageAction(pa.dataset.pa,+pa.closest('.pwrap').dataset.pi);return;}
 const pn=e.target.closest('.page');
 if(!pn){if(editing)finishEdit();if(!e.target.closest('header')){select([]);}return;}
 const pi=+pn.dataset.pi;
 if(editing){if(e.target.closest('[contenteditable=true]'))return;finishEdit();}
 if(pi!==cur){setCur(pi);sel=[];}
 const pt=toPage(e,pi);
 const hd=e.target.closest('.hdl');
 if(hd){startHandle(hd.dataset.h,pt,e);return;}
 const node=e.target.closest('.el');
 if(node){
  const el=getEl(node.dataset.id);
  if(e.shiftKey){const ids=expandGroup(el);const on=sel.includes(el.id);select(on?sel.filter(i=>!ids.includes(i)):[...sel,...ids]);return;}
  if(!sel.includes(el.id))select(el.locked?[el.id]:expandGroup(el));
  if(el.locked){return;}
  startMove(pt,e);
 }else{
  if(!e.shiftKey)select([]);
  drag={mode:'marquee',p0:pt,pi,base:[...sel]};hookDrag(e);
 }
 e.preventDefault();
});
pagesBox.addEventListener('dblclick',e=>{
 const node=e.target.closest('.el');if(!node)return;
 const el=getEl(node.dataset.id);if(!el||el.locked)return;
 sel=[el.id];soloGroup=true;
 if(el.type==='text'||['rect','ellipse','shape'].includes(el.type))startEdit(el);else{renderOverlays();renderProps();if(el.type==='image'&&!P.images[el.src])$('#imgin').click();}
});
function hookDrag(e){
 const mv=ev=>onDrag(ev),up=ev=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up);endDrag(ev);};
 window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up);
}
function startMove(pt,e){
 const els=selEls().filter(x=>!x.locked);
 drag={mode:'move',p0:pt,moved:false,starts:els.map(x=>({el:x,x:x.x,y:x.y})),b0:bbox(els)};hookDrag(e);
}
function startHandle(h,pt,e){
 const el=selEls()[0];if(!el)return;
 const n=nodeOf(el.id);if(el.type==='text'&&n)el.h=n.offsetHeight;
 drag={mode:h==='rot'?'rot':'resize',h,p0:pt,el,s:{x:el.x,y:el.y,w:el.w,h:el.h,size:el.size,fs:el.fs,rot:el.rot||0},moved:false};hookDrag(e);
}
function snapMove(b){
 const th=6/z,others=page().els.filter(e=>!sel.includes(e.id)&&!e.hidden);
 const xs=[0,PW/2,PW,58,PW-58],ys=[0,PH/2,PH];
 others.forEach(o=>{xs.push(o.x,o.x+o.w/2,o.x+o.w);ys.push(o.y,o.y+o.h/2,o.y+o.h);});
 let dx=0,dy=0,gx=null,gy=null,best=th;
 [b.x,b.x+b.w/2,b.x+b.w].forEach(v=>xs.forEach(t=>{const d=t-v;if(Math.abs(d)<best){best=Math.abs(d);dx=d;gx=t;}}));
 best=th;[b.y,b.y+b.h/2,b.y+b.h].forEach(v=>ys.forEach(t=>{const d=t-v;if(Math.abs(d)<best){best=Math.abs(d);dy=d;gy=t;}}));
 const g=[];if(gx!=null)g.push({v:1,p:gx});if(gy!=null)g.push({v:0,p:gy});return {dx,dy,g};
}
function onDrag(e){
 if(!drag)return;
 const pt=toPage(e,drag.pi??cur);
 let dx=pt.x-drag.p0.x,dy=pt.y-drag.p0.y;
 if(drag.mode==='move'){
  if(!drag.moved&&Math.hypot(dx,dy)*z<3)return;drag.moved=true;
  if(e.shiftKey){if(Math.abs(dx)>Math.abs(dy))dy=0;else dx=0;}
  let g=[];
  if(VIEW.snap&&!e.altKey){const G=VIEW.gs;dx=Math.round((drag.b0.x+dx)/G)*G-drag.b0.x;dy=Math.round((drag.b0.y+dy)/G)*G-drag.b0.y;}
  else if(!e.altKey){const s=snapMove({...drag.b0,x:drag.b0.x+dx,y:drag.b0.y+dy});dx+=s.dx;dy+=s.dy;g=s.g;}
  drag.starts.forEach(s=>{s.el.x=Math.round((s.x+dx)*10)/10;s.el.y=Math.round((s.y+dy)*10)/10;const n=nodeOf(s.el.id);if(n){n.style.left=s.el.x+'px';n.style.top=s.el.y+'px';}});
  renderOverlays(g);
 }else if(drag.mode==='resize'){
  drag.moved=true;const el=drag.el,S=drag.s,h=drag.h,a=-S.rot*Math.PI/180;
  const lx=dx*Math.cos(a)-dy*Math.sin(a),ly=dx*Math.sin(a)+dy*Math.cos(a);
  let w=S.w,hh=S.h;
  if(h.includes('e'))w=S.w+lx;if(h.includes('w'))w=S.w-lx;if(h.includes('s'))hh=S.h+ly;if(h.includes('n'))hh=S.h-ly;
  const corner=h.length===2,keep=corner&&(['image','logo','text','ellipse','icon','qr'].includes(el.type)!==e.shiftKey);
  if(keep){const r=S.w/S.h;if(Math.abs(w/S.w)>Math.abs(hh/S.h))hh=w/r;else w=hh*r;}
  w=Math.max(8,w);hh=Math.max(el.type==='line'?el.sw:6,hh);
  el.w=Math.round(w);
  if(el.type==='text'){if(corner)el.size=Math.max(4,Math.round(S.size*w/S.w));}
  else if(el.type==='table'){if(corner)el.fs=Math.max(6,Math.round((S.fs||13)*w/S.w));}
  else if(el.type!=='line'&&el.type!=='table')el.h=Math.round(hh);
  el.x=Math.round(h.includes('w')?S.x+(S.w-el.w):S.x);
  if(el.type!=='text'&&el.type!=='table')el.y=Math.round(h.includes('n')?S.y+(S.h-el.h):S.y);
  else if(h.includes('n')){refreshEl(el);el.y=Math.round(S.y+S.h-el.h);}
  refreshEl(el);renderOverlays();
 }else if(drag.mode==='rot'){
  drag.moved=true;const el=drag.el,cx=el.x+el.w/2,cy=el.y+el.h/2;
  let ang=Math.atan2(pt.y-cy,pt.x-cx)*180/Math.PI+90;
  if(e.shiftKey)ang=Math.round(ang/15)*15;else{const r=Math.round(ang/90)*90;if(Math.abs(ang-r)<4)ang=r;}
  ang=((Math.round(ang)%360)+540)%360-180;el.rot=ang;
  const n=nodeOf(el.id);if(n)n.style.transform=`rotate(${ang}deg)`;renderOverlays();
 }else if(drag.mode==='marquee'){
  drag.r={x:Math.min(pt.x,drag.p0.x),y:Math.min(pt.y,drag.p0.y),w:Math.abs(dx),h:Math.abs(dy)};renderOverlays();
 }
}
function endDrag(){
 const d=drag;drag=null;if(!d)return;
 if(d.mode==='marquee'){
  if(d.r&&d.r.w*z>3){const r=d.r;const hit=page().els.filter(e=>!e.hidden&&!e.locked&&e.x<r.x+r.w&&e.x+e.w>r.x&&e.y<r.y+r.h&&e.y+e.h>r.y);let ids=[...d.base];hit.forEach(e=>ids.push(...expandGroup(e)));select(ids);}
  else renderOverlays();
  return;
 }
 if(d.moved){commit();renderOverlays();renderProps();}
}

/* ============ text editing ============ */
let editNode=null;
function startEdit(el){
 if(!el)return;
 if(el.type!=='text'){if(!['rect','ellipse','shape'].includes(el.type))return;if(el.lt==null||el.lt===''){el.lt='Text';if(!el.lcol){const lt=hexRGB(el.fill);el.lcol=lt&&(lt[0]*.3+lt[1]*.59+lt[2]*.11)>150?'#0a1a33':'#ffffff';}refreshEl(el);}}
 const n0=nodeOf(el.id);if(!n0)return;const n=el.type==='text'?n0:n0.querySelector('.lbt');if(!n)return;
 editing=el.id;editNode=n;if(el.type!=='text'){n.style.pointerEvents='auto';n.parentElement.style.pointerEvents='auto';n.style.minWidth='20px';}
 n.contentEditable='true';n.textContent=el.type==='text'?el.text:el.lt;n.focus();
 const r=document.createRange();r.selectNodeContents(n);const sl=getSelection();sl.removeAllRanges();sl.addRange(r);
 n.addEventListener('input',()=>{if(el.type==='text')el.h=n.offsetHeight;renderOverlays();});
 n.addEventListener('paste',ev=>{ev.preventDefault();const t=ev.clipboardData.getData('text/plain');document.execCommand('insertText',false,t);});
 renderOverlays();renderProps();
}
function finishEdit(){
 if(!editing)return;const id=editing,n=editNode;editing=null;editNode=null;
 const el=getEl(id);
 if(n&&el){const t=n.innerText.replace(/\n$/,'');if(el.type==='text')el.text=t;else el.lt=t;n.contentEditable='false';refreshEl(el);}
 getSelection().removeAllRanges();commit();renderOverlays();renderProps();
}

/* ============ element ops ============ */
function addEls(els,{select:s=true}={}){
 page().els.push(...els);commit();renderPages();if(s)select(els.map(e=>e.id));
}
function placeNew(els){
 const b=bbox(els);const st=stage.getBoundingClientRect(),pn=pageNode(cur);
 let cy=PH/2;
 if(pn){const r=pn.getBoundingClientRect();cy=((st.top+st.height/2)-r.top)/z;cy=Math.max(b.h/2+20,Math.min(PH-b.h/2-20,cy));}
 const dx=(PW-b.w)/2-b.x,dy=cy-b.h/2-b.y;els.forEach(e=>{e.x=Math.round(e.x+dx);e.y=Math.round(e.y+dy);});
 const g={};els.forEach(e=>{if(e.g){g[e.g]=g[e.g]||uid();e.g=g[e.g];}e.id=uid();});
 addEls(els);
}
function delSel(){if(!sel.length)return;const pg=page();pg.els=pg.els.filter(e=>!sel.includes(e.id)||e.locked);sel=[];commit();renderPages();renderProps();renderDrawerIf();}
function dupSel(off=16){
 const els=selEls();if(!els.length)return;const pg=page(),gm={};
 const cl=els.map(e=>{const c=clone(e);c.id=uid();c.x+=off;c.y+=off;c.locked=false;if(c.g){gm[c.g]=gm[c.g]||uid();c.g=gm[c.g];}return c;});
 pg.els.push(...cl);commit();renderPages();select(cl.map(c=>c.id));
}
function copySel(){const els=selEls();if(els.length)clip={els:clone(els),images:Object.fromEntries(els.filter(e=>e.type==='image').map(e=>[e.src,P.images[e.src]]))};toast(els.length?`Copied ${els.length} item${els.length>1?'s':''}`:'');}
function pasteClip(){
 if(!clip)return;Object.entries(clip.images).forEach(([k,v])=>{if(v&&!P.images[k])P.images[k]=v;});
 const gm={},cl=clone(clip.els).map(c=>{c.id=uid();c.x+=16;c.y+=16;if(c.g){gm[c.g]=gm[c.g]||uid();c.g=gm[c.g];}return c;});
 clip.els.forEach(e=>{e.x+=16;e.y+=16;});
 page().els.push(...cl);commit();renderPages();select(cl.map(c=>c.id));
}
function order(kind){
 const pg=page(),ids=new Set(sel);if(!ids.size)return;
 const inS=pg.els.filter(e=>ids.has(e.id)),out=pg.els.filter(e=>!ids.has(e.id));
 if(kind==='front')pg.els=[...out,...inS];
 else if(kind==='back')pg.els=[...inS,...out];
 else{
  const a=pg.els;const idx=a.map((e,i)=>ids.has(e.id)?i:-1).filter(i=>i>=0);
  if(kind==='fwd'){const hi=Math.max(...idx);if(hi>=a.length-1)return;const nx=a[hi+1];pg.els=a.filter(e=>e!==nx);pg.els.splice(Math.min(...idx),0,nx);}
  else{const lo=Math.min(...idx);if(lo<=0)return;const pv=a[lo-1];pg.els=a.filter(e=>e!==pv);const hiNow=pg.els.findIndex(e=>e.id===a[Math.max(...idx)].id);pg.els.splice(hiNow+1,0,pv);}
 }
 commit();renderPages();renderDrawerIf();
}
function units(){const m=new Map();selEls().forEach(e=>{const k=(!soloGroup&&e.g)||e.id;if(!m.has(k))m.set(k,[]);m.get(k).push(e);});return [...m.values()];}
function align(k){
 const us=units();if(!us.length)return;
 const ref=us.length===1?{x:0,y:0,w:PW,h:PH}:bbox(selEls());
 us.forEach(u=>{const b=bbox(u);let dx=0,dy=0;
  if(k==='al')dx=ref.x-b.x;if(k==='ac')dx=ref.x+ref.w/2-(b.x+b.w/2);if(k==='ar')dx=ref.x+ref.w-(b.x+b.w);
  if(k==='at')dy=ref.y-b.y;if(k==='am')dy=ref.y+ref.h/2-(b.y+b.h/2);if(k==='ab')dy=ref.y+ref.h-(b.y+b.h);
  u.forEach(e=>{e.x=Math.round(e.x+dx);e.y=Math.round(e.y+dy);});});
 commit();renderPages();renderProps();
}
function distribute(axis){
 const us=units().map(u=>({u,b:bbox(u)}));if(us.length<3)return;
 const k=axis==='h'?'x':'y',s=axis==='h'?'w':'h';us.sort((a,b)=>a.b[k]-b.b[k]);
 const tot=us.reduce((t,o)=>t+o.b[s],0),span=us[us.length-1].b[k]+us[us.length-1].b[s]-us[0].b[k],gap=(span-tot)/(us.length-1);
 let p=us[0].b[k];us.forEach(o=>{const d=p-o.b[k];o.u.forEach(e=>e[k]=Math.round(e[k]+d));p+=o.b[s]+gap;});
 commit();renderPages();
}
function groupSel(){if(sel.length<2)return;const g=uid();selEls().forEach(e=>e.g=g);soloGroup=false;commit();renderProps();toast('Grouped');}
function ungroupSel(){selEls().forEach(e=>delete e.g);commit();renderProps();toast('Ungrouped');}
function toggleLock(){const els=selEls();const v=!els.every(e=>e.locked);els.forEach(e=>e.locked=v);commit();renderPages();renderProps();renderDrawerIf();}
function nudge(dx,dy){selEls().filter(e=>!e.locked).forEach(e=>{e.x+=dx;e.y+=dy;const n=nodeOf(e.id);if(n){n.style.left=e.x+'px';n.style.top=e.y+'px';}});renderOverlays();clearTimeout(nudge.t);nudge.t=setTimeout(()=>{commit();renderProps();},350);}

/* ============ pages ============ */
function pageAction(a,pi){
 if(editing)finishEdit();
 const ps=P.pages;
 if(a==='up'&&pi>0){[ps[pi-1],ps[pi]]=[ps[pi],ps[pi-1]];cur=pi-1;}
 else if(a==='down'&&pi<ps.length-1){[ps[pi+1],ps[pi]]=[ps[pi],ps[pi+1]];cur=pi+1;}
 else if(a==='dup'){const c=clone(ps[pi]);c.id=uid();const gm={};c.els.forEach(e=>{e.id=uid();if(e.g){gm[e.g]=gm[e.g]||uid();e.g=gm[e.g];}});ps.splice(pi+1,0,c);cur=pi+1;}
 else if(a==='add'){const dark=ps[pi].bg.color.toLowerCase()!=='#ffffff';ps.splice(pi+1,0,dark?tplBlankDark():tplBlankLight());cur=pi+1;}
 else if(a==='del'&&ps.length>1){ps.splice(pi,1);cur=Math.min(pi,ps.length-1);}
 else return;
 sel=[];commit();renderPages();renderProps();renderDrawerIf();
 requestAnimationFrame(()=>pageNode(cur)?.closest('.pwrap').scrollIntoView({block:'nearest',behavior:'smooth'}));
}
function insertTemplate(fn){
 const pg=fn({issue:P.issue||'01',month:TPL_OPTS.month});
 pg.els.forEach(e=>{if(e.type==='image'&&!P.images[e.src]&&SEED_IMG[e.src.replace('img_','')])P.images[e.src]=SEED_IMG[e.src.replace('img_','')];});
 P.pages.splice(cur+1,0,pg);cur=Math.min(cur+1,P.pages.length-1);sel=[];commit();renderPages();renderProps();
 requestAnimationFrame(()=>pageNode(cur)?.closest('.pwrap').scrollIntoView({block:'start',behavior:'smooth'}));
 toast(`Added “${pg.name}” as page ${cur+1}`);
}

/* ============ zoom ============ */
function setZoom(v){
 const old=z;z=Math.max(.2,Math.min(3,Math.round(v*100)/100));$('#zoomlbl').textContent=Math.round(z*100)+'%';
 const cy=(stage.scrollTop+stage.clientHeight/2)/old;
 renderPages();stage.scrollTop=cy*z-stage.clientHeight/2;
}
function fitZoom(){setZoom(Math.min(1.2,(stage.clientWidth-90)/PW));}
$('#zin').onclick=()=>setZoom(z+.1);$('#zout').onclick=()=>setZoom(z-.1);$('#zoomlbl').onclick=fitZoom;
stage.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZoom(z*(e.deltaY<0?1.08:1/1.08));}},{passive:false});

/* ============ drawer (left) ============ */
let tab='templates';
$('#rail').addEventListener('click',e=>{const t=e.target.closest('.tab');if(!t)return;
 if(t.dataset.tab===tab&&!$('#main').classList.contains('nodrawer')){$('#main').classList.add('nodrawer');t.classList.remove('on');return;}
 $('#main').classList.remove('nodrawer');tab=t.dataset.tab;$$('.tab').forEach(b=>b.classList.toggle('on',b===t));renderDrawer();});
const renderDrawerIf=()=>{if(tab==='layers')renderDrawer();};
let blurCol='#2fdc98',blurAmt=22;
const BLUR_KINDS=['circle','card',...Object.keys(SHAPES)];
const blurEl=(k,size=200)=>{const o={name:'Blur '+(SHAPES[k]?.[0]||k).toLowerCase(),ef:{blur:blurAmt},op:.9};return k==='circle'?E(0,0,size,size,{fill:blurCol,...o}):k==='card'?R(0,0,size*1.4,size,{fill:blurCol,r:Math.round(size*.22),...o}):SH(k,0,0,size,size,{fill:blurCol,...o});};
async function blurZip(){
 if(!window.JSZip||!window.htmlToImage){toast('The export tools did not load. Check your internet connection.');return;}
 const zip=new JSZip();let i=0;
 for(const k of BLUR_KINDS){toast(`Rendering ${++i} of ${BLUR_KINDS.length}…`);const u=await shotSel([blurEl(k,300)]);zip.file(`blur-${k}.png`,u.split(',')[1],{base64:true});}
 host.innerHTML='';await deliver(`blur shapes ${blurCol.replace('#','')}.zip`,await zip.generateAsync({type:'blob'}),{folder:'Assets'});
}
const LIGHTS=[
 ['Glow orb','Soft coloured light',()=>[E(0,0,320,320,{fill:'rgba(47,220,152,0.9)',fill2:'rgba(47,220,152,0)',gType:'radial',gx:50,gy:50,name:'Glow orb',ef:{blur:30}})]],
 ['Spotlight','Beam of white light',()=>[{...R(0,0,260,520,{fill:'rgba(255,255,255,0.35)',fill2:'rgba(255,255,255,0)',gAng:180,r:130,name:'Spotlight',ef:{blur:22}}),rot:-18}]],
 ['Light streak','Thin flare line',()=>[E(0,0,560,6,{fill:'rgba(255,255,255,0.9)',fill2:'rgba(255,255,255,0)',gType:'radial',gx:50,gy:50,name:'Light streak',ef:{glow:{s:22,c:'#2fdc98',o:.7}}})]],
 ['Frosted card','Glass panel on dark pages',()=>[R(0,0,320,200,{fill:'rgba(255,255,255,0.10)',fill2:'rgba(255,255,255,0.03)',gAng:160,stroke:'rgba(255,255,255,0.28)',sw:1,r:18,name:'Frosted card',ef:{bevel:.35,sh:{d:20,a:90,b:50,c:'#000000',o:.35}}})]],
 ['3D button','Raised pill with depth',()=>grp([R(0,0,240,52,{fill:C.green,fill2:'#1fb57c',gAng:180,r:26,name:'3D button',ef:{depth:6,dAng:90,dColor:'#0d7a52',bevel:.6,sh:{d:14,a:90,b:22,c:'#060b16',o:.3}}}),T('Get started →',0,15,240,{size:15,weight:700,color:'#04140d',align:'center',lh:1.3})])],
 ['Neon text','Glowing headline',()=>[T('Every month.',0,0,420,{font:'Instrument Serif',italic:true,size:52,color:'#bfffe6',lh:1.1,name:'Neon text',ef:{glow:{s:26,c:C.green,o:1}}})]],
 ['3D headline','Extruded letters',()=>[T('₹1 CRORE',0,0,520,{size:64,weight:700,color:'#ffd66b',lh:1,ls:-.01,name:'3D headline',ef:{depth:8,dAng:60,dColor:'#a8741a',sh:{d:16,a:70,b:20,c:'#060b16',o:.35}}})]],
 ['Shiny coin','Glossy gold sphere',()=>[SH('sphere',0,0,140,140,{fill:'#ddaf54',name:'Coin',ef:{sh:{d:16,a:90,b:26,c:'#060b16',o:.35}}})]]
];
const BLOCKS=[
 ['Stat card','Big number, title, line',()=>grp([R(0,0,216,112,{fill:'#f4faf7',fill2:'#ffffff',gAng:180,stroke:'#d5ebdf',sw:1,r:12}),T('17',14,8,190,{font:'Instrument Serif',size:36,color:C.greenD,lh:1.1}),T('Calculators',14,52,190,{size:14,weight:600,color:C.navy,lh:1.3}),T('One short line that explains the number.',14,72,190,{size:11,color:C.slate,lh:1.4})])],
 ['Colour stat','White figure on a gradient',()=>grp([R(0,0,160,92,{fill:'#14305e',fill2:'#0b1f42',r:10}),T('+31%',12,6,140,{font:'Instrument Serif',size:36,color:'#ffffff',lh:1.1}),T('What the number means',12,50,140,{size:11,color:'rgba(255,255,255,0.9)',lh:1.35})])],
 ['Timeline step','Date, heading and detail',()=>grp([E(0,0,16,16,{fill:'#ffffff',stroke:'#1f9d63',sw:3}),T('24 Nov',31,1,200,{font:'Geist Mono',size:10,color:'#6b7587',ls:.12,upper:true,lh:1.3}),T('What happened',31,20,600,{size:15,weight:600,color:C.navy,lh:1.3}),T('One or two sentences on why it matters.',31,42,600,{size:13,color:C.body,lh:1.5})])],
 ['Numbered point (dark)','For takeaways',()=>grp([R(0,0,680,84,{fill:'#0f141e',stroke:'rgba(255,255,255,0.12)',sw:1,r:12}),E(20,24,34,34,{fill:C.green}),T('1',20,32,34,{size:15,weight:700,color:'#04140d',align:'center',lh:1.2}),T('The takeaway in one line.',72,14,590,{size:14,weight:600,color:'#f2f5fb',lh:1.3}),T('Explain it in plain English, with one thing the reader can do.',72,36,590,{size:12,color:'#aeb7c6',lh:1.5})])],
 ['Two-sided case','For and against cards',()=>[...grp([R(0,0,330,150,{fill:'#ebf7f0',stroke:'#a6dcbf',sw:1,r:12}),T('The case for',18,16,294,{size:15,weight:600,color:C.navy,lh:1.3}),T('• First point\n• Second point\n• Third point',18,44,294,{size:12,color:C.body,lh:1.55})]),...grp([R(350,0,330,150,{fill:'#fdf0f2',stroke:'#f1bcc6',sw:1,r:12}),T('The case for caution',368,16,294,{size:15,weight:600,color:C.navy,lh:1.3}),T('• First point\n• Second point\n• Third point',368,44,294,{size:12,color:C.body,lh:1.55})])]],
 ['Reader question','“Your turn” card',()=>grp([R(0,0,680,112,{fill:'#11305c',fill2:'#0b1d3a',gAng:120,r:14}),T('*Your turn.*',22,16,400,{size:30,color:C.green,lh:1.1}),T('Ask readers one question and tell them how to reply.',22,58,630,{size:14,color:'#e6ecf6',lh:1.5})])],
 ['Button','Pill call to action',()=>grp([R(0,0,252,46,{fill:C.green,fill2:'#1fb57c',gAng:90,r:23}),T('Subscribe to the monthly →',0,13,252,{size:15,weight:600,color:'#04140d',align:'center',lh:1.3})])],
 ['Link card','Website or social handle',()=>grp([R(0,0,330,50,{fill:'#0f141e',stroke:'rgba(255,255,255,0.12)',sw:1,r:10}),T('◎',12,15,22,{size:13,weight:700,color:C.green,align:'center',lh:1.3}),T('rupeemetrics.com',44,8,270,{size:13,weight:600,color:'#eef2f8',lh:1.3}),T('Calculators, guides, markets',44,27,270,{size:10,color:'#8d98ab',lh:1.3})])],
 ['Section pill','Top-right page label',()=>pill('04 · Section',0,0,140,false)],
 ['Page footer','Issue name and page number',()=>footer(P.issue||'01','05').map(e=>(e.y-=1080,e))],
 ['Disclaimer','Standard small print',()=>[T('RupeeMetrics provides educational information and illustrative financial tools. Nothing here is personalised financial, investment, tax or legal advice, and it is not a recommendation to buy or sell any security. Mutual fund investments are subject to market risks.',0,0,680,{size:10,color:'#7f8a9d',lh:1.45})]],
];
const TEXTS=[
 ['Add a heading',()=>T('Your headline *goes here.*',0,0,680,{size:44,weight:700,color:C.navy,lh:1.05,ls:-.02,acc:{color:C.greenD}}),'font:700 22px Instrument Sans'],
 ['Add a subheading',()=>T('A clear subheading',0,0,500,{size:22,weight:600,color:C.navy,lh:1.25}),'font:600 17px Instrument Sans'],
 ['Add body text',()=>T('Write in plain English. One idea per paragraph, and say what the reader should do next.',0,0,560,{size:15,color:C.body,lh:1.5}),'font:400 14px Instrument Sans'],
 ['Serif accent',()=>T('*One story. One idea.*',0,0,500,{size:32,color:C.navy,lh:1.1,acc:{color:C.greenD}}),"font:italic 400 20px 'Instrument Serif'"],
 ['Label · mono caps',()=>T('Global finance · developing',0,0,360,{font:'Geist Mono',size:11,color:C.greenD,ls:.16,upper:true,lh:1.2}),"font:500 11px 'Geist Mono';letter-spacing:.14em;text-transform:uppercase"],
 ['Big number',()=>T('$1.16T',0,0,240,{font:'Instrument Serif',size:56,color:C.navy,lh:1}),"font:400 28px 'Instrument Serif'"],
 ['Small print',()=>T('Facts as of today from the source you checked. Educational discussion, not investment advice.',0,0,680,{size:10,color:'#6b7587',lh:1.45}),'font:400 11px Instrument Sans']
];
function thumbHTML(pg,P2){const a=PW,b=PH;PW=794;PH=1123;const h=`<div class="thumb" data-thumb>${pageHTML(pg,P2,false)}</div>`;PW=a;PH=b;return h;}
function renderDrawer(){
 const d=$('#drawer');let h='';
 if(tab==='templates'){
  h+=`<h3>Start a new issue</h3><button class="blk" data-act="newissue"><b>New issue from the November layout</b><small>Cover, founder note, big story, your money — with your issue number and month</small></button>
  <h3>Add a page layout</h3><div class="hint">Adds after the selected page. Everything on it stays editable.</div><div class="grid2">`;
  const tp={images:{img_photo:SEED_IMG.photo,img_sip:SEED_IMG.sip}};
  TEMPLATES.forEach(([n,fn],i)=>h+=`<button class="tpl" data-tpl="${i}">${thumbHTML(fn({issue:P.issue||'01',month:TPL_OPTS.month}),tp)}<span>${n}</span></button>`);
  h+='</div>';
 }else if(tab==='elements'){
  const pv=d=>`<svg viewBox="-4 -4 108 108" style="width:62%;height:62%"><path d="${d}" fill="#6f7f9b" fill-rule="evenodd"/></svg>`;
  const pv3=k=>{const t=document.createElement('div');t.innerHTML=shapeSVG({id:'pv'+k,kind:k,fill:'#2fdc98'});return t.firstChild.outerHTML.replace('<svg ','<svg style="width:62%;height:62%" ');};
  h+=`<h3>Shapes</h3><div class="shapes">
   <button data-add="rect" title="Rectangle"><i style="border-radius:3px"></i></button><button data-add="rrect" title="Rounded card"><i style="border-radius:10px"></i></button><button data-add="ellipse" title="Circle"><i style="border-radius:50%"></i></button><button data-add="line" title="Line"><i style="height:3px"></i></button>
   ${Object.entries(SHAPES).map(([k,v])=>`<button data-shape="${k}" title="${v[0]}">${pv(v[1])}</button>`).join('')}</div>
  <h3>Soft blur shapes</h3><div class="hint">Glowing, blurred versions of every shape. Add one, or download them all as transparent PNGs.</div>
  <div class="row"><label>Colour</label><div class="f"><input type="color" id="blurcol" value="${blurCol}"><input type="range" id="bluramt" min="4" max="60" value="${blurAmt}" title="Blur strength"></div></div>
  <div class="shapes blurg">${BLUR_KINDS.map(k=>`<button data-blurk="${k}" title="Blurred ${(SHAPES[k]?.[0]||k).toLowerCase()}"><span style="display:block;width:60%;height:60%;filter:blur(${Math.max(1.5,blurAmt/9)}px)">${k==='circle'?`<i style="display:block;width:100%;height:100%;border-radius:50%;background:${blurCol}"></i>`:k==='card'?`<i style="display:block;width:100%;height:100%;border-radius:22%;background:${blurCol}"></i>`:`<svg viewBox="0 0 100 100" style="width:100%;height:100%"><path d="${SHAPES[k][1]}" fill="${blurCol}" fill-rule="evenodd"/></svg>`}</span></button>`).join('')}</div>
  <button class="btn" data-act="blurzip" style="width:100%;margin-top:10px">Download all ${BLUR_KINDS.length} as transparent PNGs</button>
  <h3>3D shapes</h3><div class="shapes">${Object.entries(SOLIDS).map(([k,v])=>`<button data-shape="${k}" title="${v}">${pv3(k)}</button>`).join('')}</div>
  <h3>Light effects</h3><div class="grid2">${LIGHTS.map((l,i)=>`<button class="blk" data-light="${i}"><b>${l[0]}</b><small>${l[1]}</small></button>`).join('')}</div>
  <h3>Charts and brand</h3><div class="grid2"><button class="blk" data-add="area"><b>Growth line</b><small>Area chart</small></button><button class="blk" data-add="bar"><b>Bars</b><small>Bar chart</small></button><button class="blk" data-add="logod"><b>Logo</b><small>For dark pages</small></button><button class="blk" data-add="logol"><b>Logo</b><small>For light pages</small></button><button class="blk" data-add="qr"><b>QR code</b><small>Links to your website</small></button></div>
  <h3>Newsletter blocks</h3>${BLOCKS.map((b,i)=>`<button class="blk" data-blk="${i}"><b>${b[0]}</b><small>${b[1]}</small></button>`).join('')}`;
 }else if(tab==='text'){
  h+=`<h3>Text styles</h3><div class="hint">Wrap words in *asterisks* for the green serif accent, or **double** for bold.</div>${TEXTS.map((t,i)=>`<button class="txtp" data-txt="${i}" style="${t[2]}">${esc(t[0])}</button>`).join('')}`;
 }else if(tab==='backgrounds'){
  h+=bgDrawer();
 }else if(tab==='patterns'){
  h+=patDrawer();
 }else if(tab==='frames'){
  h+=framesDrawer();
 }else if(tab==='diagrams'){
  h+=diagDrawer();
 }else if(tab==='icons'){
  h+=`<h3>Icons</h3><div class="row" style="margin-bottom:8px"><select class="fld" id="iconset"><option value="lucide" ${iconSet==='lucide'?'selected':''}>Lucide · line icons</option><option value="all" ${iconSet==='all'?'selected':''}>Search every set · 33,000+ icons</option>${ICON_SETS.map(s=>`<option value="${s[0]}" ${iconSet===s[0]?'selected':''}>${s[1]} · ${s[3].toLocaleString('en-IN')}</option>`).join('')}</select></div>
  <input class="fld" id="iconq" placeholder="${iconSet==='all'?'Search all sets: rupee, chart, home…':'Search: rupee, chart, home…'}" value="${esc(iconQ)}" spellcheck="false"><div class="hint" id="iconlic">${iconSetHint()}</div><div class="icongrid" id="icongrid"><div class="hint">Loading icons…</div></div>`;
 }else if(tab==='photos'){
  h+=photoPanelHTML();
 }else if(tab==='uploads'){
  const imgs=Object.entries(P.images);
  h+=`<h3>Your images</h3><div class="drop">Drop images here or on a page,<br>or paste with Ctrl+V<br><br><button class="btn pri" data-act="upload">Upload images</button></div>
  ${imgs.length?`<div class="hint">${sel.length===1&&getEl(sel[0])?.type==='image'?'Click one to swap it into the selected image.':'Click one to add it to the page.'}</div><div class="uploads">${imgs.map(([k,v])=>`<button data-img="${k}" draggable="true"><img src="${v}" alt="" draggable="false"></button>`).join('')}</div>`:'<div class="hint">No images in this newsletter yet.</div>'}`;
 }else if(tab==='layers'){
  const els=[...page().els].reverse();
  h+=`<h3>Layers · page ${cur+1} · ${els.length}</h3><div class="hint">Top of the list sits in front. Drag to reorder, double-click a name to rename. No limit on layers.</div>${els.map(e=>`<div class="layer${sel.includes(e.id)?' on':''}" data-layer="${e.id}" draggable="true">${e.type==='image'&&P.images[e.src]?`<img class="lth" src="${P.images[e.src]}" alt="">`:`<span class="ty">${e.type}</span>`}${e.g?'<span class="gdot" title="In a group"></span>':''}<span class="nm" data-rn="${e.id}">${esc(e.name||(e.type==='text'?e.text.replace(/\*/g,'').slice(0,40):e.type==='logo'?'RupeeMetrics logo':e.lt?e.lt.slice(0,30):e.type==='shape'?(SHAPES[e.kind]?.[0]||SOLIDS[e.kind]||'shape'):e.type))}</span>
   <button class="ib ${e.hidden?'off':''}" data-lh="${e.id}" title="${e.hidden?'Show':'Hide'}">${svgI('eye')}</button><button class="ib ${e.locked?'':'off'}" data-ll="${e.id}" title="${e.locked?'Unlock':'Lock'}">${svgI(e.locked?'lock':'unlock')}</button></div>`).join('')||'<div class="hint">This page is empty.</div>'}`;
 }else if(tab==='help'){
  h+=`<h3>How it works</h3><div class="hint" style="font-size:13px;line-height:1.6">Pick a layout from Templates, click anything on a page to select it, drag to move, pull the handles to resize, and use the panel on the right to change fonts, colours and sizes. Double-click text to type straight onto the page.</div>
  <h3>Shortcuts</h3><div class="kbd">
  <kbd>Ctrl Z</kbd> undo · <kbd>Ctrl Y</kbd> redo<br><kbd>Ctrl C</kbd> <kbd>Ctrl V</kbd> copy, paste<br><kbd>Ctrl D</kbd> duplicate · <kbd>Del</kbd> delete<br><kbd>Ctrl G</kbd> group · <kbd>Ctrl Shift G</kbd> ungroup<br><kbd>Ctrl A</kbd> select all on page<br><kbd>Arrows</kbd> nudge · <kbd>Shift</kbd> ×10<br><kbd>Ctrl ]</kbd> <kbd>Ctrl [</kbd> forward, backward<br><kbd>Ctrl S</kbd> save · <kbd>Ctrl +/−</kbd> zoom<br><kbd>Shift</kbd> while dragging locks axis · <kbd>Alt</kbd> turns off snapping<br><kbd>Esc</kbd> deselect / stop editing<br><kbd>Ctrl Alt C</kbd> <kbd>Ctrl Alt V</kbd> copy, paste style<br><kbd>Ctrl F</kbd> find and replace<br><kbd>Ctrl '</kbd> grid · <kbd>F5</kbd> present</div>
  <h3>Icon credits</h3><div class="hint" style="font-size:12px;line-height:1.6">Built-in icon sets and their licences:<br>${ICON_SETS.map(s=>`${s[1]} (${s[2]})`).join(', ')}, Lucide (ISC). CC BY 4.0 sets ask for a credit if you publish their icons, for example "Icons: Boxicons, CC BY 4.0".</div>
  <h3>Text tricks</h3><div class="hint" style="font-size:13px;line-height:1.6">*like this* gives the green serif accent from your headlines. **like this** makes bold. Set the accent's font and colour in the panel on the right.</div>`;
 }
 d.innerHTML=h;
 if(tab==='elements'){const bc=$('#blurcol'),ba=$('#bluramt');if(bc){bc.addEventListener('change',()=>{blurCol=bc.value;renderDrawer();});ba.addEventListener('change',()=>{blurAmt=+ba.value;renderDrawer();});}}
 if(tab==='icons'){const q=$('#iconq');let qt;q.addEventListener('input',()=>{iconQ=q.value;clearTimeout(qt);qt=setTimeout(drawIconsAny,iconSet==='lucide'?0:180);});$('#iconset').addEventListener('change',e=>{iconSet=e.target.value;renderDrawer();});drawIconsAny();}
 if(tab==='photos'){const q=$('#photoq');if(q){q.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();photoSearch(true);}});}drawPhotoResults();}
 $$('[data-thumb]',d).forEach(t=>{const pg=t.firstElementChild;pg.style.transform=`scale(${t.clientWidth/794})`;});
}
$('#drawer').addEventListener('click',e=>{
 const t=e.target;let b;
 if(b=t.closest('[data-tpl]'))insertTemplate(TEMPLATES[+b.dataset.tpl][1]);
 else if(b=t.closest('[data-shape]')){const k=b.dataset.shape,solid=SOLIDS[k];const w=solid?160:k==='arrow'||k==='arrowl'||k==='chevron'||k==='tag'||k==='para'?220:k==='bubble'?220:160,h=k==='cylinder'?200:k==='semi'?80:k==='arrow'||k==='arrowl'||k==='tag'?120:k==='para'||k==='bubble'?140:160;
  placeNew([SH(k,0,0,w,h,{fill:solid?'#1f9d63':C.green,ef:solid?{sh:{d:18,a:90,b:30,c:'#060b16',o:.3}}:undefined})]);}
 else if(b=t.closest('[data-blurk]'))placeNew([blurEl(b.dataset.blurk)]);
 else if(b=t.closest('[data-light]'))placeNew(LIGHTS[+b.dataset.light][2]());
 else if(b=t.closest('[data-blk]'))placeNew(BLOCKS[+b.dataset.blk][2]());
 else if(b=t.closest('[data-txt]'))placeNew([TEXTS[+b.dataset.txt][1]()]);
 else if(b=t.closest('[data-add]')){const k=b.dataset.add,dark=page().bg.color.toLowerCase()!=='#ffffff';
  const m={rect:()=>R(0,0,240,160,{fill:'#5d6b84'}),rrect:()=>R(0,0,300,160,{fill:dark?'#0f141e':'#f4faf7',stroke:dark?'rgba(255,255,255,0.12)':'#d5ebdf',sw:1,r:14}),ellipse:()=>E(0,0,140,140,{fill:C.green}),line:()=>L(0,0,400,{stroke:dark?'rgba(255,255,255,0.2)':'#d5dbe5',sw:2}),area:()=>CH(0,0,600,180),bar:()=>CH(0,0,320,180,{kind:'bar',data:'4, 6, 8, 11, 15',color:C.greenD}),logod:()=>LOGO(0,0,'dark'),logol:()=>LOGO(0,0,'light'),qr:()=>QR('https://rupeemetrics.com',0,0,160,{fg:dark?'#eaf0fb':'#0a1a33',bg:dark?'':'#ffffff'})};
  placeNew([m[k]()]);}
 else if(b=t.closest('[data-bgp]')){page().bg=clone(BG_PRESETS[+b.dataset.bgp][1]);commit();updatePageBg(cur);renderProps();if(sel.length===0)renderProps();}
 else if(b=t.closest('[data-bgimg]')){const bg=normBg(page().bg);bg.img=b.dataset.bgimg;commit();updatePageBg(cur);select([]);}
 else if(b=t.closest('[data-patp]'))placeNew([PAT_PRESETS[+b.dataset.patp][1](TH())]);
 else if(b=t.closest('[data-frcat]')){frCat=b.dataset.frcat;renderDrawer();}
 else if(b=t.closest('[data-frk]')){const k=b.dataset.frk;const tall=['arch','drop','shield'].includes(k);placeNew([k==='circle'?IMG('',0,0,260,260,{round:true,name:'Circle frame'}):k==='rounded'?IMG('',0,0,300,220,{r:24,name:'Rounded frame'}):k==='square'?IMG('',0,0,260,260,{name:'Square frame'}):IMG('',0,0,tall?240:260,tall?320:260,{mask:k,name:(SHAPES[k]?.[0]||k)+' frame'})]);}
 else if(b=t.closest('[data-frm]')){const [c,i]=b.dataset.frm.split(':');const d=FRAMES[c][1][+i];const els=d[2](TH());const g=uid();els.forEach(e=>e.g=g);placeNew(els);toast('Drag photos onto the frames, or select the group and click photos in Uploads to fill them in order.');}
 else if(b=t.closest('[data-dcat]')){diagCat=b.dataset.dcat;renderDrawer();}
 else if(b=t.closest('[data-diag]'))insertDiagram(+b.dataset.diag);
 else if(b=t.closest('[data-ficon]')){const [id,ic]=ICON_SHOWN[+b.dataset.ficon]||[];if(ic){const dark=isDark(normBg(page().bg).color);const sz=72,w=ic[2]>=ic[3]?sz:Math.round(sz*ic[2]/ic[3]),h=ic[3]>ic[2]?sz:Math.round(sz*ic[3]/ic[2]);placeNew([base('icon',0,0,w,h,{name:ic[0],icon:ic[0],set:id,svg:partsSVG(ic[4]),vb:`0 0 ${ic[2]} ${ic[3]}`,fillIcon:true,color:dark?C.green:C.greenD,sw:2})]);}}
 else if(b=t.closest('[data-icon]')){const n=b.dataset.icon,ic=ICONS.find(i=>i[0]===n);if(ic){const dark=page().bg.color.toLowerCase()!=='#ffffff';placeNew([ICO(n,ic[1],0,0,{color:dark?C.green:C.greenD})]);}}
 else if(b=t.closest('[data-ph]'))addPhoto(+b.dataset.ph,b);
 else if(b=t.closest('[data-pf]')){photoOpts[b.dataset.pf]=b.dataset.v;renderDrawer();if(photoState.q)photoSearch(true);}
 else if(b=t.closest('[data-img]')){const empt=selEls().filter(x=>x.type==='image'&&!P.images[x.src]);const one=sel.length===1&&getEl(sel[0]);
  if(empt.length){empt[0].src=b.dataset.img;commit();refreshEl(empt[0]);renderOverlays();renderProps();if(empt.length>1)toast(`${empt.length-1} empty frame${empt.length>2?'s':''} left in this selection`);}
  else if(one&&one.type==='image'){one.src=b.dataset.img;commit();refreshEl(one);renderProps();}else addImageEl(b.dataset.img);}
 else if(b=t.closest('[data-lh]')){const el=getEl(b.dataset.lh);el.hidden=!el.hidden;commit();renderPages();renderDrawer();}
 else if(b=t.closest('[data-ll]')){const el=getEl(b.dataset.ll);el.locked=!el.locked;commit();renderPages();renderDrawer();renderProps();}
 else if(b=t.closest('[data-layer]')){select(e.shiftKey?[...sel,b.dataset.layer]:[b.dataset.layer]);soloGroup=true;}
 else if(b=t.closest('[data-act]'))ACT[b.dataset.act]?.();
});

/* ============ properties (right) ============ */
const num=(k,l,v,step=1,min='')=>`<label>${l}<input class="fld" type="number" data-k="${k}" data-t="n" value="${v}" step="${step}" ${min!==''?`min="${min}"`:''}></label>`;
function colorRow(k,l,v){const hex=/^#[0-9a-f]{6}$/i.test(v)?v:'#000000';return `<div class="row"><label>${l}</label><div class="f"><input type="color" data-k="${k}" value="${hex}"><input class="fld" data-k="${k}" value="${esc(v)}" spellcheck="false"></div></div><div class="sw">${P.palette.map(c=>`<button style="background:${c}" data-sw="${k}" data-c="${c}" title="${c}"></button>`).join('')}</div>`;}
const fontSel=(k,v)=>fontBtn(k,v);
const chk=(k,l,v)=>`<label class="chk"><input type="checkbox" data-k="${k}" data-t="b" ${v?'checked':''}>${l}</label>`;
const rng=(k,l,v,min,max,step)=>`<div class="row"><label>${l}</label><div class="f"><input type="range" data-k="${k}" data-t="n" min="${min}" max="${max}" step="${step}" value="${v}"></div></div>`;
let ai=null,dl=null,desk=null,fsOn=false;
function renderProps(){
 const p=$('#props');const els=selEls();
 if(!els.length){
  const pg=page(),b=pg.bg;
  p.innerHTML=pagePanelHTML(pg)+`
  <hr class="s"><h3>Page size</h3><div class="hint">${PW} × ${PH} px${(SIZES.find(z=>z[2]===PW&&z[3]===PH)||[])[1]?' · '+SIZES.find(z=>z[2]===PW&&z[3]===PH)[1]:''}</div><button class="btn" data-act="setsize" style="width:100%">Change page size…</button>
  <hr class="s"><h3>Newsletter</h3><div class="row"><label>Issue no.</label><div class="f"><input class="fld" data-dk="issue" value="${esc(P.issue||'')}"></div></div>
  <h3>Brand colours</h3><div class="hint">Click a swatch to change it. These show under every colour picker.</div>
  <div class="pal">${P.palette.map((c,i)=>`<span class="c" style="background:${c}" title="${c}"><input type="color" value="${/^#[0-9a-f]{6}$/i.test(c)?c:'#000000'}" data-pal="${i}"></span>`).join('')}<button class="ib" data-act="paladd" title="Add colour">${svgI('plus')}</button></div>
  <hr class="s"><div class="hint">Select something on the page to edit it. Shift-click to select several, or drag across empty space.</div>`;
  return;
 }
 const e=els[0],multi=els.length>1,ty=multi&&els.some(x=>x.type!==e.type)?'mixed':e.type;
 const anyG=els.some(x=>x.g),allL=els.every(x=>x.locked);
 let h=`<h3>${multi?els.length+' items selected':({text:'Text',rect:'Rectangle',ellipse:'Circle',line:'Line',image:'Image',chart:'Chart',logo:'Logo',icon:'Icon',arrow:'Arrow / connector',table:'Table',pattern:'Pattern',qr:'QR code',shape:(SHAPES[e.kind]?.[0]||SOLIDS[e.kind]||'Shape')})[e.type]}${soloGroup&&e.g?' · in a group':''}</h3>
 <div class="tools">${['al','ac','ar','at','am','ab'].map(k=>`<button class="ib" data-al="${k}" title="${{al:'Align left',ac:'Align centre',ar:'Align right',at:'Align top',am:'Align middle',ab:'Align bottom'}[k]}${units().length===1?' of page':''}">${svgI(k)}</button>`).join('')}
 <button class="ib" data-act="front" title="Bring to front">${svgI('front')}</button><button class="ib" data-act="fwd" title="Bring forward (Ctrl ])">${svgI('fwd')}</button><button class="ib" data-act="bwd" title="Send backward (Ctrl [)">${svgI('bwd')}</button><button class="ib" data-act="back" title="Send to back">${svgI('back')}</button>
 ${units().length>2?`<button class="ib" data-act="disth" title="Space evenly across">${svgI('dh')}</button><button class="ib" data-act="distv" title="Space evenly down">${svgI('dv')}</button>`:''}</div>
 <div class="tools" style="grid-template-columns:repeat(4,1fr)"><button class="ib" data-act="dup" title="Duplicate (Ctrl D)">${svgI('copy')}</button>
 <button class="ib" data-act="lock" title="${allL?'Unlock':'Lock'}">${svgI(allL?'lock':'unlock')}</button>
 ${multi&&!(anyG&&new Set(els.map(x=>x.g)).size===1&&els.every(x=>x.g))?`<button class="ib" data-act="group" title="Group (Ctrl G)">${svgI('group')}</button>`:anyG?`<button class="ib" data-act="ungroup" title="Ungroup (Ctrl Shift G)" style="color:var(--acc)">${svgI('group')}</button>`:'<span></span>'}
 <button class="ib" data-act="del" title="Delete (Del)" style="color:var(--danger)">${svgI('trash')}</button></div>`;
 if(!multi)h+=`<div class="xy">${num('x','X',Math.round(e.x))}${num('y','Y',Math.round(e.y))}${num('w','W',Math.round(e.w),1,4)}${e.type==='text'||e.type==='line'||e.type==='table'?`<label>H<input class="fld" value="${Math.round(e.h)}" disabled></label>`:num('h','H',Math.round(e.h),1,4)}${num('rot','Turn°',e.rot||0)}${num('op','Opacity',e.op??1,.05,0)}</div>${rng('op','Opacity',e.op??1,0,1,.01)}`;

 else h+=rng('op','Opacity',e.op??1,0,1,.05);
 h+=`<div class="row"><label>Blend</label><div class="f"><select class="fld" data-k="blend">${BLENDS.map(([v,l])=>`<option value="${v}" ${(e.blend||'normal')===v?'selected':''}>${l}</option>`).join('')}</select></div></div>`;
 if(ty==='text'){
  h+=`<hr class="s">${!multi?`<textarea class="fld" data-k="text" rows="4" spellcheck="true">${esc(e.text)}</textarea><div class="hint">*accent* · **bold** · Enter for a new line</div>`:''}
  <div class="row"><label>Font</label><div class="f">${fontSel('font',e.font)}</div></div>
  <div class="row"><label>Size</label><div class="f"><input class="fld" type="number" data-k="size" data-t="n" value="${e.size}" min="4" step="1"><select class="fld" data-k="weight" data-t="n">${[400,500,600,700].map(w=>`<option value="${w}" ${+e.weight===w?'selected':''}>${{400:'Regular',500:'Medium',600:'Semibold',700:'Bold'}[w]}</option>`).join('')}</select></div></div>
  ${colorRow('color','Colour',e.color)}
  <div class="row"><label>Align</label><div class="seg">${['left','center','right'].map((a,i)=>`<button data-set="align" data-v="${a}" class="${e.align===a?'on':''}" title="${a}">${svgI(['tl','tc','tr'][i])}</button>`).join('')}</div></div>
  <div class="xy">${num('lh','Leading',e.lh,.05,.6)}${num('ls','Spacing',e.ls,.01)}</div>
  ${chk('italic','Italic',e.italic)}${chk('upper','All capitals',e.upper)}
  <h3>Accent style for *words*</h3><div class="row"><label>Font</label><div class="f">${fontSel('acc.font',e.acc?.font)}</div></div>${colorRow('acc.color','Colour',e.acc?.color||C.green)}${chk('acc.italic','Italic accent',e.acc?.italic)}`;
  h+=textFxPanel(e);
  if(!multi&&ai)h+=`<h3>Rewrite with Claude</h3><div class="chips">${[['shorter','Shorter'],['plain','Plainer English'],['punchy','Punchier'],['fix','Fix grammar']].map(([k,l])=>`<button class="chip" data-ai="${k}">${l}</button>`).join('')}</div><div class="hint" id="aihint">Replaces this text. Undo with Ctrl Z.</div>`;
 }else if(ty==='rect'||ty==='ellipse'||ty==='shape'){
  const solid=ty==='shape'&&SOLIDS[e.kind];
  if(ty==='shape'&&!multi)h+=`<div class="row" style="margin-top:8px"><label>Shape</label><div class="f"><select class="fld" data-k="kind">${Object.entries(SHAPES).map(([k,v])=>`<option value="${k}" ${e.kind===k?'selected':''}>${v[0]}</option>`).join('')}${Object.entries(SOLIDS).map(([k,v])=>`<option value="${k}" ${e.kind===k?'selected':''}>3D ${v.toLowerCase()}</option>`).join('')}</select></div></div>`;
  if(solid)h+=`<hr class="s">${colorRow('fill','Colour',e.fill)}<div class="hint">Light and dark faces are shaded from this colour automatically.</div>`;
  else{const ft=!e.fill2?'solid':e.gType==='radial'?'radial':'linear';
  h+=`<hr class="s"><div class="row"><label>Fill</label><div class="seg">${[['solid','Solid'],['linear','Gradient'],['radial','Radial']].map(([v,l])=>`<button data-fill="${v}" class="${ft===v?'on':''}">${l}</button>`).join('')}</div></div>
  ${colorRow('fill',ft==='solid'?'Colour':ft==='radial'?'Centre':'From',e.fill)}${ft!=='solid'?colorRow('fill2',ft==='radial'?'Edge':'To',e.fill2):''}
  ${ft==='linear'?rng('gAng','Direction',e.gAng,0,360,5):''}${ft==='radial'?rng('gx','Light across',e.gx??50,0,100,1)+rng('gy','Light down',e.gy??50,0,100,1):''}
  ${ty==='rect'?rng('r','Corners',e.r,0,Math.round(Math.min(e.w,e.h)/2),1):''}${colorRow('stroke','Border',e.stroke)}${rng('sw','Border width',e.sw,0,12,.5)}`;}
 }else if(ty==='line'){
  h+=`<hr class="s">${colorRow('stroke','Colour',e.stroke)}${rng('sw','Thickness',e.sw,.5,12,.5)}${chk('dash','Dashed',e.dash)}`;
 }else if(ty==='image'){
  h+=`<hr class="s"><button class="btn${P.images[e.src]?'':' pri'}" data-act="replaceimg" style="width:100%;margin-bottom:10px">${P.images[e.src]?'Replace image…':'Add a photo to this frame…'}</button>${P.images[e.src]?'':'<div class="hint">Or drag a photo from your computer or from Uploads onto the frame.</div>'}
  <div class="row"><label>Fit</label><div class="seg">${['cover','contain'].map(a=>`<button data-set="fit" data-v="${a}" class="${e.fit===a?'on':''}">${a==='cover'?'Fill frame':'Show whole'}</button>`).join('')}</div></div>
  ${rng('adj.zoom','Zoom',e.adj?.zoom||1,1,4,.05)}${rng('fx','Focus across',e.fx,0,100,1)}${rng('fy','Focus down',e.fy,0,100,1)}
  <div class="row"><label>Flip</label><div class="seg"><button data-act="ifh" class="${e.adj?.fh?'on':''}">Mirror ↔</button><button data-act="ifv" class="${e.adj?.fv?'on':''}">Upside down ↕</button></div></div>
  <div class="row"><label>Fade edges</label><div class="f"><select class="fld" data-k="adj.fade">${[['none','None'],['bottom','Fade bottom'],['top','Fade top'],['left','Fade left'],['right','Fade right'],['edges','Soft oval']].map(([v,l])=>`<option value="${v}" ${(e.adj?.fade||'none')===v?'selected':''}>${l}</option>`).join('')}</select></div></div>
  ${e.adj?.fade&&e.adj.fade!=='none'?rng('adj.fadeA','Fade amount',e.adj?.fadeA??.55,.1,.95,.05):''}
  <div class="row"><label>Crop shape</label><div class="f"><select class="fld" data-k="mask"><option value="">${e.round?'Circle':'Rectangle'}</option>${Object.entries(SHAPES).map(([k,v])=>`<option value="${k}" ${e.mask===k?'selected':''}>${v[0]}</option>`).join('')}</select></div></div>
  ${e.mask?'':chk('round','Circle crop',e.round)+(e.round?'':rng('r','Corners',e.r,0,Math.round(Math.min(e.w,e.h)/2),1))}${colorRow('stroke','Border',e.stroke)}${rng('sw','Border width',e.sw,0,12,.5)}
  <hr class="s"><h3>Adjust colours</h3><div class="chips" style="margin-bottom:12px">${IMG_LOOKS.map(l=>`<button class="chip" data-look="${l[0]}">${l[1]}</button>`).join('')}</div>
  ${rng('adj.br','Brightness',e.adj?.br??100,0,200,1)}${rng('adj.ct','Contrast',e.adj?.ct??100,0,200,1)}${rng('adj.sat','Saturation',e.adj?.sat??100,0,300,1)}${rng('adj.warm','Warmth',e.adj?.warm||0,-1,1,.05)}${rng('adj.hue','Hue shift',e.adj?.hue||0,-180,180,1)}
  ${rng('adj.gray','Black & white',e.adj?.gray||0,0,100,1)}${rng('adj.sep','Sepia',e.adj?.sep||0,0,100,1)}${rng('adj.inv','Invert',e.adj?.inv||0,0,100,1)}${rng('adj.vig','Vignette',e.adj?.vig||0,0,1,.05)}${rng('adj.blur','Photo blur',e.adj?.blur||0,0,40,.5)}
  ${colorRow('adj.tint','Colour wash',e.adj?.tint||'')}${e.adj?.tint?rng('adj.tintO','Wash strength',e.adj?.tintO??.35,0,1,.05)+`<div class="row"><label>Wash mode</label><div class="f"><select class="fld" data-k="adj.tintM">${[['color','Recolour'],['multiply','Darken'],['screen','Lighten'],['overlay','Overlay'],['soft-light','Soft light']].map(([v,l])=>`<option value="${v}" ${(e.adj?.tintM||'color')===v?'selected':''}>${l}</option>`).join('')}</select></div></div>`:''}
  <button class="btn" data-act="iadjreset" style="width:100%">Reset colour adjustments</button>`;
 }else if(ty==='chart'){
  const K=[['area','Area'],['line','Line'],['bar','Columns'],['hbar','Bars'],['pie','Pie'],['donut','Donut'],['gauge','Progress ring']];
  const round=['pie','donut'].includes(e.kind),g=e.kind==='gauge';
  h+=`<hr class="s"><div class="row"><label>Type</label><div class="f"><select class="fld" data-k="kind">${K.map(([a,l])=>`<option value="${a}" ${e.kind===a?'selected':''}>${l}</option>`).join('')}</select></div></div>
  <div class="row"><label>${g?'Value, max':'Values'}</label><div class="f"><input class="fld" data-k="data" value="${esc(e.data)}" spellcheck="false"></div></div>
  ${g?'':`<div class="row"><label>Labels</label><div class="f"><input class="fld" data-k="labels" value="${esc(e.labels||'')}" placeholder="Jan, Feb, Mar" spellcheck="false"></div></div>`}
  <div class="hint">Separate with commas, in the same order.</div>
  ${round||e.vary?`<div class="row"><label>Colours</label><div class="f"><input class="fld" data-k="colors" value="${esc(e.colors||'')}" placeholder="Brand colours if empty" spellcheck="false"></div></div>`:colorRow('color','Colour',e.color)}
  ${colorRow('tc','Text colour',e.tc||'#8d98ab')}${rng('fs','Text size',e.fs||11,7,24,1)}
  ${chk('showV',round?'Show percentages':'Show values',e.showV)}
  ${['bar','hbar'].includes(e.kind)?chk('vary','Different colour per bar',e.vary):''}
  ${['area','line','bar'].includes(e.kind)?chk('grid','Grid lines',e.grid):''}
  ${!round&&!g?`<div class="xy"><label>Before<input class="fld" data-k="pre" value="${esc(e.pre||'')}" placeholder="₹"></label><label>After<input class="fld" data-k="suf" value="${esc(e.suf||'')}" placeholder="%"></label></div>`:''}
  ${['area','line'].includes(e.kind)?rng('lw','Line width',e.lw??3,1,10,.5)+(e.kind==='area'?rng('fillOp','Fill',e.fillOp??.28,0,1,.05):'')+chk('dots','Show points',e.dots):''}
  ${e.kind==='donut'?rng('hole','Hole size',e.hole??.62,.2,.9,.02):''}
  ${e.kind==='donut'||g?`<div class="row"><label>Centre text</label><div class="f"><input class="fld" data-k="center" value="${esc(e.center||'')}" placeholder="${g?'Auto %':'e.g. ₹12L'}"></div></div>`:''}
  ${g?rng('lw','Ring width',e.lw??10,2,40,1)+colorRow('track','Track',e.track||'rgba(127,140,160,0.25)'):''}`;
 }else if(ty==='pattern'){
  h+=patternProps(e)+`<div class="row"><label>Fade</label><div class="f"><select class="fld" data-k="fade">${[['none','None'],['bottom','Fade bottom'],['top','Fade top'],['left','Fade left'],['right','Fade right'],['edges','Soft oval']].map(([v,l])=>`<option value="${v}" ${(e.fade||'none')===v?'selected':''}>${l}</option>`).join('')}</select></div></div>`;
 }else if(ty==='qr'){
  h+=`<hr class="s"><textarea class="fld" data-k="data" rows="2" style="min-height:56px" spellcheck="false">${esc(e.data)}</textarea><div class="hint">A web address, phone number or any text. Test it with your phone camera before printing.</div>
  ${colorRow('fg','Dots',e.fg)}${colorRow('bg','Background',e.bg||'')}${chk('round','Round dots',e.round)}${rng('margin','Quiet border',e.margin??2,0,6,1)}
  <div class="row"><label>Error fix</label><div class="seg">${[['L','Low'],['M','Medium'],['Q','High'],['H','Max']].map(([v,l])=>`<button data-set="ecl" data-v="${v}" class="${(e.ecl||'M')===v?'on':''}">${l}</button>`).join('')}</div></div>`;
 }else if(ty==='arrow'){
  h+=`<hr class="s"><div class="row"><label>Style</label><div class="seg">${[['straight','Straight'],['elbow','Elbow'],['curve','Curve'],['diag','Diagonal'],['arc','Arc']].map(([a,l])=>`<button data-set="style" data-v="${a}" class="${e.style===a?'on':''}">${l}</button>`).join('')}</div></div>
  ${['straight','elbow','curve'].includes(e.style)?`<div class="row"><label>Runs</label><div class="seg">${[['h','Across'],['v','Down']].map(([a,l])=>`<button data-set="orient" data-v="${a}" class="${(e.orient||'h')===a?'on':''}">${l}</button>`).join('')}</div></div>`:''}
  <div class="row"><label>Heads</label><div class="seg">${[['none','None'],['end','End'],['both','Both']].map(([a,l])=>`<button data-set="head" data-v="${a}" class="${(e.head||'end')===a?'on':''}">${l}</button>`).join('')}</div></div>
  <div class="row"><label>Flip</label><div class="seg"><button data-act="flx">Left ↔ right</button><button data-act="fly">Up ↕ down</button></div></div>
  ${colorRow('stroke','Colour',e.stroke)}${rng('sw','Thickness',e.sw,1,12,.5)}${rng('hs','Head size',e.hs||4,2,10,.5)}${e.style==='elbow'?rng('rad','Corner',e.rad??10,0,40,1):''}${chk('dash','Dashed',e.dash)}
  <div class="hint">Stretch the box to change where it starts and ends. Rotate for any angle.</div>`;
 }else if(ty==='table'){
  h+=`<hr class="s">${!multi?`<textarea class="fld" data-k="cells" rows="6" spellcheck="false" style="font:13px/1.5 'Geist Mono',monospace">${esc(e.cells)}</textarea><div class="hint">One row per line. Split cells with |. Use **bold** or *highlight* inside a cell.</div>
  <div class="tools" style="grid-template-columns:repeat(4,1fr)"><button class="btn" data-act="trow">+ Row</button><button class="btn" data-act="tcol">+ Col</button><button class="btn" data-act="trowd">− Row</button><button class="btn" data-act="tcold">− Col</button></div>`:''}
  ${chk('head','Header row',e.head!==false)}${chk('zebra','Striped rows',e.zebra!==false)}${chk('firstBold','Bold first column',e.firstBold)}
  ${colorRow('hb','Header fill',e.hb)}${colorRow('hc','Header text',e.hc)}${colorRow('bg1','Row fill',e.bg1)}${colorRow('bg2','Stripe fill',e.bg2)}${colorRow('tc','Text',e.tc)}${colorRow('bc','Lines',e.bc)}
  <div class="row"><label>Align</label><div class="seg">${['left','center','right'].map((a,i)=>`<button data-set="align" data-v="${a}" class="${(e.align||'left')===a?'on':''}">${svgI(['tl','tc','tr'][i])}</button>`).join('')}</div></div>
  ${rng('fs','Text size',e.fs||13,8,28,1)}${rng('pad','Cell padding',e.pad??10,2,28,1)}${rng('r','Corners',e.r??10,0,24,1)}`;
 }else if(ty==='logo'){
  h+=`<hr class="s"><div class="row"><label>Version</label><div class="seg">${[['dark','Dark page'],['light','Light page']].map(([a,l])=>`<button data-set="variant" data-v="${a}" class="${e.variant===a?'on':''}">${l}</button>`).join('')}</div></div>`;
 }
 if(['rect','ellipse','shape'].includes(ty)&&!multi)h+=`<hr class="s"><h3>Text inside</h3><textarea class="fld" data-k="lt" rows="2" placeholder="Type a label, or double-click the shape" style="min-height:56px">${esc(e.lt||'')}</textarea>
  ${e.lt?`<div class="row"><label>Font</label><div class="f">${fontSel('lfont',e.lfont||'Instrument Sans')}</div></div><div class="row"><label>Size</label><div class="f"><input class="fld" type="number" data-k="lsz" data-t="n" value="${e.lsz||15}" min="6"><select class="fld" data-k="lwt" data-t="n">${[400,500,600,700].map(w=>`<option value="${w}" ${(e.lwt||600)===w?'selected':''}>${{400:'Regular',500:'Medium',600:'Semibold',700:'Bold'}[w]}</option>`).join('')}</select></div></div>${colorRow('lcol','Colour',e.lcol||'#ffffff')}
  <div class="row"><label>Align</label><div class="seg">${['left','center','right'].map((a,i)=>`<button data-set="lal" data-v="${a}" class="${(e.lal||'center')===a?'on':''}">${svgI(['tl','tc','tr'][i])}</button>`).join('')}</div></div>
  <div class="row"><label>Position</label><div class="seg">${[['top','Top'],['center','Middle'],['bottom','Bottom']].map(([a,l])=>`<button data-set="lva" data-v="${a}" class="${(e.lva||'center')===a?'on':''}">${l}</button>`).join('')}</div></div>${rng('lp','Padding',e.lp??12,0,60,1)}`:''}`;
 if(ty!=='line'&&ty!=='arrow'&&ty!=='table')h+=fxPanel(e,ty,multi);
 if(ty==='icon')h+=`<hr class="s">${colorRow('color','Colour',e.color)}${e.fillIcon?`<div class="hint">${esc((ICON_SETS.find(s=>s[0]===e.set)||[,'Icon set'])[1])} icon, ${esc((ICON_SETS.find(s=>s[0]===e.set)||[,,'open'])[2])} licence.</div>`:`${rng('sw','Line weight',e.sw,.5,4,.25)}<div class="hint">Lucide icons, ISC licence: free to use in anything, no credit needed.</div>`}`;
 if(!multi&&e.type==='image'){const cr=(P.credits||{})[e.src];h+=`<hr class="s"><button class="btn" data-act="setbg" style="width:100%;margin-bottom:8px">Set as page background</button><button class="btn" data-act="saveimg" style="width:100%;margin-bottom:8px">Save original image file</button>${cr?`<h3>Credit</h3><div class="hint" style="user-select:text">${esc(creditLine(cr))}</div><button class="btn" data-act="addcredit" style="width:100%">Add credit line under the image</button>`:''}`;}
 h+=`<hr class="s"><button class="btn" data-act="pngsel" style="width:100%">Save ${multi?'selection':'this'} as transparent PNG</button>`;
 if(!multi)h+=`<hr class="s"><div class="row"><label>Layer name</label><div class="f"><input class="fld" data-k="name" value="${esc(e.name||'')}" placeholder="Optional"></div></div>`;
 p.innerHTML=h;
}
const FX_PRESETS=[
 ['none','None',()=>({})],
 ['soft','Soft shadow',()=>({sh:{d:10,a:90,b:28,c:'#060b16',o:.25}})],
 ['lift','Lifted',()=>({sh:{d:26,a:90,b:50,c:'#060b16',o:.35},bevel:.35})],
 ['raised','3D button',e=>({depth:6,dAng:90,bevel:.6,sh:{d:14,a:90,b:22,c:'#060b16',o:.3}})],
 ['extrude','Extruded',()=>({depth:16,dAng:45})],
 ['long','Long shadow',()=>({depth:60,dAng:45,dColor:'rgba(6,11,22,0.07)'})],
 ['gloss','Glossy',()=>({gloss:.9,bevel:.45,sh:{d:8,a:90,b:18,c:'#060b16',o:.25}})],
 ['glow','Glow',e=>({glow:{s:34,c:e.fill||e.color||C.green,o:.75}})],
 ['neon','Neon',e=>({glow:{s:16,c:e.fill||e.color||C.green,o:1},sh:{d:0,a:90,b:42,c:e.fill||e.color||C.green,o:.6}})],
 ['blur','Soft light',()=>({blur:24})]
];
function fxPanel(e,ty,multi){
 const f=e.ef||{},boxy=BOXY(ty),glossOK=boxy||(ty==='shape'&&!SOLIDS[e.kind]);
 let h=`<hr class="s"><h3>Effects · light, shadow, 3D</h3><div class="chips" style="margin-bottom:12px">${FX_PRESETS.map(p=>`<button class="chip" data-fxp="${p[0]}">${p[1]}</button>`).join('')}</div>`;
 const tog=(k,l,on)=>`<label class="chk"><input type="checkbox" data-fxt="${k}" ${on?'checked':''}>${l}</label>`;
 h+=tog('sh','Shadow',!!f.sh);
 if(f.sh)h+=colorRow('ef.sh.c','Colour',f.sh.c||'#060b16')+rng('ef.sh.d','Distance',f.sh.d??10,0,80,1)+rng('ef.sh.a','Direction',f.sh.a??90,0,360,5)+rng('ef.sh.b','Softness',f.sh.b??24,0,100,1)+rng('ef.sh.o','Strength',f.sh.o??.3,0,1,.05);
 h+=tog('ol','Outline · sticker edge',!!f.ol);
 if(f.ol)h+=colorRow('ef.ol.c','Colour',f.ol.c||'#ffffff')+rng('ef.ol.w','Width',f.ol.w??6,1,24,1);
 h+=tog('glow','Glow',!!f.glow);
 if(f.glow)h+=colorRow('ef.glow.c','Colour',f.glow.c||C.green)+rng('ef.glow.s','Size',f.glow.s??24,2,100,1)+rng('ef.glow.o','Strength',f.glow.o??.8,0,1,.05);
 h+=rng('ef.depth','3D depth',f.depth||0,0,60,1);
 if(f.depth>0)h+=rng('ef.dAng','Depth angle',f.dAng??60,0,360,5)+colorRow('ef.dColor','Side colour',f.dColor||'')+'<div class="hint" style="margin-left:84px">Empty uses a darker shade of the fill.</div>';
 if(boxy)h+=rng('ef.bevel','Bevel light',f.bevel||0,0,1,.05);
 if(glossOK)h+=rng('ef.gloss','Gloss shine',f.gloss||0,0,1,.05);
 h+=rng('ef.blur','Blur',f.blur||0,0,60,1);
 return h;
}
function tblEdit(f){const e=selEls()[0];if(!e||e.type!=='table')return;const nc=Math.max(...String(e.cells).split('\n').map(r=>r.split('|').length));const r=String(e.cells).split('\n').map(x=>{const a=x.split('|');while(a.length<nc)a.push('');return a;});f(r);e.cells=r.map(x=>x.join(' | ').replace(/\s+\|\s+/g,' | ').trim()).join('\n');refreshEl(e);commit();renderOverlays();renderProps();}
const BLENDS=[['normal','Normal'],['multiply','Multiply'],['screen','Screen'],['overlay','Overlay'],['soft-light','Soft light'],['hard-light','Hard light'],['darken','Darken'],['lighten','Lighten'],['color-dodge','Colour dodge'],['color-burn','Colour burn'],['difference','Difference'],['exclusion','Exclusion'],['hue','Hue'],['saturation','Saturation'],['color','Colour'],['luminosity','Luminosity']];
function setPath(o,k,v){const ks=k.split('.');let t=o;for(let i=0;i<ks.length-1;i++){t[ks[i]]=t[ks[i]]||{};t=t[ks[i]];}t[ks[ks.length-1]]=v;}
function applyProp(k,v){
 if(k==='tgOn'){selEls().filter(x=>x.type==='text').forEach(el=>{if(v)el.tg={c1:C.green,c2:'#7fb2ff',a:90};else delete el.tg;refreshEl(el);});renderOverlays();return;}
 selEls().forEach(el=>{
  if(['x','y','w','h','rot'].includes(k)&&!isFinite(v))return;
  if(k==='x'||k==='y'||k==='w'||k==='h'||k==='rot'){el[k]=v;}
  else if(k==='size'&&el.type!=='text')return;
  else setPath(el,k,v);
  if(k==='sw'&&el.type==='line')el.h=v;
  refreshEl(el);
 });
 renderOverlays();
}
const readVal=i=>i.dataset.t==='n'?parseFloat(i.value):i.dataset.t==='b'?i.checked:i.value;
const props=$('#props');
props.addEventListener('input',e=>{
 const i=e.target;
 if(i.dataset.k){const v=readVal(i);if(i.dataset.t==='n'&&!isFinite(v))return;applyProp(i.dataset.k,v);syncSib(i);if(i.dataset.k==='name'||i.dataset.k==='text')renderDrawerIf();}
 else if(i.dataset.pk){const pg=page(),k=i.dataset.pk,v=i.type==='range'?+i.value:i.value;if(k==='name'){pg.name=v;}else{normBg(pg.bg);setPath(pg,k,v);}syncSib(i);updatePageBg(cur);}
 else if(i.dataset.dk){P[i.dataset.dk]=i.value;}
 else if(i.dataset.pal!=null){P.palette[+i.dataset.pal]=i.value;i.parentElement.style.background=i.value;}
});
props.addEventListener('change',e=>{const i=e.target;
 if(i.dataset.fxt){const k=i.dataset.fxt;selEls().forEach(el=>{el.ef=el.ef||{};if(i.checked)el.ef[k]=k==='sh'?{d:12,a:90,b:30,c:'#060b16',o:.3}:k==='ol'?{w:6,c:'#ffffff'}:{s:28,c:el.fill||el.color||C.green,o:.8};else delete el.ef[k];if(k==='sh')delete el.shadow;refreshEl(el);});commit();renderOverlays();renderProps();return;}if(i.dataset.k||i.dataset.pk||i.dataset.dk||i.dataset.pal!=null){commit();if(i.type==='checkbox'||i.tagName==='SELECT'||i.dataset.pk==='name'||i.dataset.pal!=null||['fill2','round','kind','ef.depth','lt','vary','showV','head','mask','adj.tint','adj.fade','kind','shape','tgOn','fill2'].includes(i.dataset.k)||String(i.dataset.k).startsWith('tfx'))renderProps();if(i.dataset.pk==='name')renderPages();if(['bg.pat.k','bg.pat.fade'].includes(i.dataset.pk))renderProps();}});
function syncSib(i){const k=i.dataset.k||i.dataset.pk,attr=i.dataset.k?'data-k':'data-pk';$$(`[${attr}="${k}"]`,props).forEach(o=>{if(o!==i&&o.type!=='range'){if(o.type==='color'){if(/^#[0-9a-f]{6}$/i.test(i.value))o.value=i.value;}else o.value=i.value;}});}
props.addEventListener('click',e=>{
 const t=e.target;let b;
 if(b=t.closest('[data-al]'))align(b.dataset.al);
 else if(b=t.closest('[data-set]')){applyProp(b.dataset.set,b.dataset.v);commit();renderProps();}
 else if(b=t.closest('[data-sw]')){applyProp(b.dataset.sw,b.dataset.c);commit();renderProps();}
 else if(b=t.closest('[data-psw]')){normBg(page().bg);setPath(page(),b.dataset.psw,b.dataset.c);commit();updatePageBg(cur);renderProps();}
 else if(b=t.closest('[data-bgt]')){const bg=normBg(page().bg);bg.type=b.dataset.bgt;if(bg.type!=='solid'&&!bg.c2)bg.c2=shade(bg.color,isDark(bg.color)?.25:-.15);commit();updatePageBg(cur);renderProps();}
 else if(b=t.closest('[data-gdel]')){normBg(page().bg).glows.splice(+b.dataset.gdel,1);commit();updatePageBg(cur);renderProps();}
 else if(b=t.closest('[data-tfx]')){const k=b.dataset.tfx;selEls().filter(x=>x.type==='text').forEach(el=>{if(k==='none')delete el.tfx;else el.tfx={...(el.tfx&&el.tfx.k===k?el.tfx:{}),k};refreshEl(el);});commit();renderOverlays();renderProps();}
 else if(b=t.closest('[data-fontk]'))openFontPicker(b,b.dataset.fontk);
 else if(b=t.closest('[data-ai]'))aiRewrite(b.dataset.ai,b);
 else if(b=t.closest('[data-look]')){const l=IMG_LOOKS.find(x=>x[0]===b.dataset.look);selEls().filter(x=>x.type==='image').forEach(el=>{const z=el.adj||{};el.adj={zoom:z.zoom,fh:z.fh,fv:z.fv,...l[2]};refreshEl(el);});commit();renderProps();}
 else if(b=t.closest('[data-fxp]')){const p=FX_PRESETS.find(x=>x[0]===b.dataset.fxp);selEls().forEach(el=>{el.ef=p[2](el);delete el.shadow;refreshEl(el);});commit();renderOverlays();renderProps();}
 else if(b=t.closest('[data-fill]')){const v=b.dataset.fill;selEls().forEach(el=>{if(!('fill' in el))return;if(v==='solid')el.fill2='';else{el.gType=v;if(!el.fill2)el.fill2=v==='radial'?shade(el.fill,-.5):shade(el.fill,-.35);if(v==='radial'&&el.gx==null){el.gx=50;el.gy=50;}}refreshEl(el);});commit();renderOverlays();renderProps();}
 else if(b=t.closest('[data-act]'))ACT[b.dataset.act]?.();
});
props.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.target.blur();}});

/* ============ AI rewrite (Claude) ============ */
const AI_TASK={shorter:'Make it about a third shorter without losing the main point.',plain:'Rewrite it in simpler, plainer English that a first-time investor understands.',punchy:'Make it punchier and more engaging, without hype or exaggeration.',fix:'Fix grammar, spelling and punctuation only. Change nothing else.'};
async function aiRewrite(k,btn){
 const el=selEls()[0];if(!el||el.type!=='text'||!ai)return;
 $$('.chip').forEach(c=>c.classList.add('busy'));const hint=$('#aihint');if(hint)hint.textContent='Claude is rewriting…';
 try{
  const prompt=`You edit copy for RupeeMetrics Monthly, an Indian personal-finance newsletter written by a financial planner. House voice: plain English, warm, honest about limits, no hype, never investment advice.\n\nTask: ${AI_TASK[k]}\nKeep any *single-asterisk* accent markup and **double-asterisk** bold markup around the words where it still fits. Keep line breaks that start bullet points. Return only the rewritten text, with no preamble or quotes.\n\nText:\n${el.text}`;
  const r=await ai(prompt,{modelTier:'quick'});
  const out=(r.text||'').trim();
  if(out){el.text=out;refreshEl(el);commit();renderOverlays();renderProps();toast('Rewritten. Ctrl Z brings back the original.');}
 }catch(err){if(err&&err.code==='not_granted'){ai=null;renderProps();}toast(err?.code==='rate_limited'?'Claude is busy. Try again in a minute.':'Could not rewrite just now.');}
 finally{$$('.chip').forEach(c=>c.classList.remove('busy'));const h2=$('#aihint');if(h2)h2.textContent='Replaces this text. Undo with Ctrl Z.';}
}

/* ============ images ============ */
function loadImageFile(f){
 return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
  const max=2000,sc=Math.min(1,max/Math.max(im.width,im.height));
  if(sc===1&&f.size<1.5e6){res({src:r.result,w:im.width,h:im.height});return;}
  const c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  res({src:f.type==='image/png'?c.toDataURL('image/png'):c.toDataURL('image/jpeg',.88),w:c.width,h:c.height});};im.onerror=rej;im.src=r.result;};r.onerror=rej;r.readAsDataURL(f);});
}
async function addImages(files,at){
 const ids=[];
 for(const f of files){if(!f.type.startsWith('image/'))continue;try{const o=await loadImageFile(f);const id='img_'+uid();P.images[id]=o.src;ids.push([id,o]);}catch{toast('Could not read '+f.name);}}
 if(!ids.length)return;
 const one=sel.length===1&&getEl(sel[0]);
 if(one&&one.type==='image'&&ids.length===1&&!at){one.src=ids[0][0];commit();refreshEl(one);renderDrawerIf();if(tab==='uploads')renderDrawer();return;}
 const made=ids.map(([id,o],i)=>{const w=Math.min(420,o.w),h=Math.round(w*o.h/o.w);const x=at?at.x-w/2:(PW-w)/2+i*20,y=at?at.y-h/2:200+i*20;return IMG(id,Math.round(x),Math.round(y),w,h);});
 page().els.push(...made);commit();renderPages();select(made.map(m=>m.id));if(tab==='uploads')renderDrawer();
}
function addImageEl(id){const im=new Image();im.onload=()=>{const w=Math.min(420,im.width),h=Math.round(w*im.height/im.width);placeNew([IMG(id,0,0,w,h)]);};im.src=P.images[id];}
$('#imgin').addEventListener('change',e=>{addImages([...e.target.files]);e.target.value='';});
const frameAt=e=>{const n=e.target.closest&&e.target.closest('.el');const el=n&&getEl(n.dataset.id);return el&&el.type==='image'?{el,n}:null;};
stage.addEventListener('dragover',e=>{e.preventDefault();const f=frameAt(e);$$('#pages .el.dropin').forEach(x=>(!f||x!==f.n)&&x.classList.remove('dropin'));if(f)f.n.classList.add('dropin');});
stage.addEventListener('dragleave',e=>{if(!stage.contains(e.relatedTarget))$$('#pages .el.dropin').forEach(x=>x.classList.remove('dropin'));});
stage.addEventListener('drop',async e=>{e.preventDefault();$$('#pages .el.dropin').forEach(x=>x.classList.remove('dropin'));
 const pn=e.target.closest('.page');let at=null,pi=cur;if(pn){pi=+pn.dataset.pi;if(pi!==cur){setCur(pi);sel=[];}at=toPage(e,pi);}
 const f=frameAt(e),lib=e.dataTransfer?.getData('application/x-rm-img');
 if(lib){if(f){f.el.src=lib;commit();refreshEl(f.el);select([f.el.id]);}else if(at){const im=new Image();im.onload=()=>{const w=Math.min(420,im.width),h=Math.round(w*im.height/im.width);addEls([IMG(lib,Math.round(at.x-w/2),Math.round(at.y-h/2),w,h)]);};im.src=P.images[lib];}return;}
 const fs=[...(e.dataTransfer?.files||[])].filter(x=>x.type.startsWith('image/'));if(!fs.length)return;
 if(f){const targets=[f.el,...(f.el.g?page().els.filter(x=>x.g===f.el.g&&x.type==='image'&&x!==f.el&&!P.images[x.src]):[])];
  for(let i=0;i<fs.length&&i<targets.length;i++){try{const o=await loadImageFile(fs[i]);const id='img_'+uid();P.images[id]=o.src;targets[i].src=id;refreshEl(targets[i]);}catch{toast('Could not read '+fs[i].name);}}
  commit();select([f.el.id]);if(tab==='uploads')renderDrawer();if(fs.length>targets.length)toast('More photos than empty frames: the extras were skipped.');return;}
 addImages(fs,at);});
$('#drawer').addEventListener('dragover',e=>{e.preventDefault();const r=e.target.closest('.layer');$$('.layer.dropt').forEach(x=>x!==r&&x.classList.remove('dropt'));if(r&&layerDrag)r.classList.add('dropt');});
let layerDrag=null;
$('#drawer').addEventListener('dragstart',e=>{const ib=e.target.closest('[data-img]');if(ib){e.dataTransfer.setData('application/x-rm-img',ib.dataset.img);e.dataTransfer.effectAllowed='copy';return;}const r=e.target.closest('.layer');if(r){layerDrag=r.dataset.layer;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',layerDrag);}catch{}}});
$('#drawer').addEventListener('dragend',()=>{layerDrag=null;$$('.layer.dropt').forEach(x=>x.classList.remove('dropt'));});
$('#drawer').addEventListener('dblclick',e=>{const n=e.target.closest('[data-rn]');if(!n)return;const el=getEl(n.dataset.rn);if(!el)return;const inp=document.createElement('input');inp.className='fld';inp.value=el.name||n.textContent;inp.style.height='28px';n.replaceWith(inp);inp.focus();inp.select();const done=()=>{el.name=inp.value.trim();commit();renderDrawer();renderProps();};inp.addEventListener('keydown',k=>{if(k.key==='Enter')inp.blur();if(k.key==='Escape'){inp.value=el.name||'';inp.blur();}});inp.addEventListener('blur',done);});
$('#drawer').addEventListener('drop',e=>{e.preventDefault();
 if(layerDrag){const r=e.target.closest('.layer');const id=layerDrag;layerDrag=null;if(r&&r.dataset.layer!==id){const pg=page(),from=pg.els.findIndex(x=>x.id===id),el=pg.els[from];pg.els.splice(from,1);const to=pg.els.findIndex(x=>x.id===r.dataset.layer);const rr=r.getBoundingClientRect(),above=e.clientY<rr.top+rr.height/2;pg.els.splice(above?to+1:to,0,el);commit();renderPages();renderDrawer();}return;}
 addImages([...(e.dataTransfer?.files||[])]);});
let pastedImg=false;
window.addEventListener('paste',e=>{
 if(isTyping(e.target))return;
 const fs=[...(e.clipboardData?.files||[])].filter(f=>f.type.startsWith('image/'));
 if(fs.length){pastedImg=true;e.preventDefault();addImages(fs);}
});

%%DIAGRAMS%%
%%FRAMES%%
%%EXTRAS%%
%%FONTS%%
/* ============ icon library (Lucide, ISC) ============ */
let ICONS=null,iconQ='';
const FEATURED='indian-rupee piggy-bank wallet landmark trending-up trending-down chart-line chart-column chart-pie chart-candlestick calculator coins banknote credit-card receipt hand-coins briefcase building-2 shield-check target lightbulb book-open graduation-cap house car plane heart-pulse umbrella scale gem percent calendar clock alarm-clock mail phone globe linkedin instagram youtube twitter facebook message-circle users user star award rocket check circle-check x arrow-right arrow-up-right info triangle-alert sparkles flag gift sprout leaf baby'.split(' ');
async function loadIcons(){
 if(ICONS)return ICONS;
 if(window.__ICONS){ICONS=window.__ICONS;return ICONS;}
 try{const r=await fetch('icons.json');ICONS=await r.json();}catch{ICONS=[];const g=$('#icongrid');if(g)g.innerHTML='<div class="hint">The icon library could not load here.</div>';}
 return ICONS;
}
/* ---- built-in icon sets (from the Figma pack, open licences only) ---- */
const ICON_SETS=[['material','Material Design','Apache 2.0',6595],['tabler','Tabler','MIT',8430],['bootstrap','Bootstrap','MIT',1521],['iconpark','IconPark','Apache 2.0',2437],['unicons','Unicons','Apache 2.0',1900],['lets','Lets Icons','CC BY 4.0 · Leonid Tsvetkov',1693],['boxicons','Boxicons','CC BY 4.0 · Atisa',1634],['lineawesome','Line Awesome','MIT',1544],['coreui','CoreUI','CC BY 4.0 · creativeLabs',1384],['ionicons','Ionicons','MIT',1332],['jam','Jam','MIT',940],['huge','Hugeicons','MIT',519],['icomoon','IcoMoon Free','CC BY 4.0 · Keyamoon',491],['eva','Eva','MIT',490],['coolicons','coolicons','CC BY 4.0 · Kryston Schwarze',442],['feather','Feather','MIT',286],['ikonate','Ikonate','MIT',266],['openiconic','Open Iconic','MIT',223]];
let iconSet='lucide';const SETC={};let SETIDX=null;
async function loadAsset(p){if(window.__readAsset)return JSON.parse(await window.__readAsset(p));const r=await fetch(p);if(!r.ok)throw new Error(r.status);return r.json();}
async function loadSet(id){if(!SETC[id])SETC[id]=loadAsset(`iconsets/${id}.json`).catch(e=>{delete SETC[id];throw e;});return SETC[id];}
function iconSetHint(){if(iconSet==='lucide')return 'Lucide, ISC licence: free for any use. Line icons whose weight you can change.';if(iconSet==='all')return 'Type a word to search all 18 sets at once. The first search downloads the icon data, so it can take a moment.';const s=ICON_SETS.find(x=>x[0]===iconSet);return s?`${s[1]}, ${s[2]} licence. Free to use; credits are listed in Help.`:'';}
const partsSVG=parts=>parts.map(p=>typeof p==='string'?`<path d="${p}"/>`:`<path d="${p[0]}"${p[1]?' fill-rule="evenodd"':''}${p[2]!==1?` opacity="${p[2]}"`:''}/>`).join('');
let ICON_SHOWN=[];
async function drawIconsAny(){
 if(iconSet==='lucide'){await loadIcons();drawIcons();return;}
 const g=$('#icongrid');if(!g)return;const q=iconQ.trim().toLowerCase(),ws=q.split(/\s+/).filter(Boolean);const my=++drawIconsAny.n;
 const match=(nm,cat)=>ws.every(w=>nm.includes(w)||(cat||'').includes(w));
 try{
  let res=[];
  if(iconSet==='all'){
   if(!ws.length){g.innerHTML='<div class="hint" style="grid-column:1/-1">Type what you need, for example <b>rupee</b>, <b>wallet</b>, <b>growth</b> or <b>calendar</b>.</div>';return;}
   g.innerHTML='<div class="hint" style="grid-column:1/-1">Searching…</div>';
   if(!SETIDX)SETIDX=await loadAsset('iconsets/index.json');
   const hits=[];for(const s of SETIDX){s.names.forEach((n,i)=>{const [nm,cat]=n.split('~');if(match(nm,cat))hits.push([s.id,i,nm]);});}
   hits.sort((a,b)=>(b[2].startsWith(ws[0])?1:0)-(a[2].startsWith(ws[0])?1:0));
   const top=hits.slice(0,160);const need=[...new Set(top.map(h=>h[0]))];
   if(need.length)g.innerHTML=`<div class="hint" style="grid-column:1/-1">Loading ${need.length} set${need.length>1?'s':''}…</div>`;
   const sets=Object.fromEntries(await Promise.all(need.map(async id=>[id,await loadSet(id)])));
   res=top.map(([id,i])=>[id,sets[id][i]]);
   if(my!==drawIconsAny.n)return;
   g.innerHTML=hits.length?'':'<div class="hint" style="grid-column:1/-1">No icons match. Try a simpler word.</div>';
   if(hits.length>160)g.insertAdjacentHTML('beforeend',`<div class="hint" style="grid-column:1/-1">Showing 160 of ${hits.length.toLocaleString('en-IN')}. Add a word to narrow it down.</div>`);
  }else{
   g.innerHTML='<div class="hint" style="grid-column:1/-1">Loading set…</div>';
   const set=await loadSet(iconSet);if(my!==drawIconsAny.n)return;
   const all=ws.length?set.filter(ic=>match(ic[0],ic[1])):set;res=all.slice(0,240).map(ic=>[iconSet,ic]);
   g.innerHTML=all.length>240?`<div class="hint" style="grid-column:1/-1">Showing 240 of ${all.length.toLocaleString('en-IN')}${ws.length?'':'. Search to find more'}.</div>`:all.length?'':'<div class="hint" style="grid-column:1/-1">No icons match.</div>';
  }
  ICON_SHOWN=res;
  g.insertAdjacentHTML('beforeend',res.map(([id,ic],i)=>`<button data-ficon="${i}" title="${esc(ic[0])}${ic[1]?' · '+esc(ic[1]):''}${iconSet==='all'?' · '+esc((ICON_SETS.find(s=>s[0]===id)||[])[1]||id):''}"><svg viewBox="0 0 ${ic[2]} ${ic[3]}" fill="currentColor">${partsSVG(ic[4])}</svg></button>`).join(''));
 }catch(e){if(my===drawIconsAny.n)g.innerHTML='<div class="hint" style="grid-column:1/-1">These icons could not load here. They work in the PC app and on the web version.</div>';}
}
drawIconsAny.n=0;
function drawIcons(){
 const g=$('#icongrid');if(!g||!ICONS||!ICONS.length)return;
 const q=iconQ.trim().toLowerCase();let list;
 if(!q)list=FEATURED.map(n=>ICONS.find(i=>i[0]===n)).filter(Boolean);
 else{const ws=q.split(/\s+/);list=ICONS.filter(i=>ws.every(w=>i[0].includes(w)||i[2].includes(w))).sort((a,b)=>(b[0].startsWith(ws[0])?1:0)-(a[0].startsWith(ws[0])?1:0)).slice(0,150);}
 g.innerHTML=(q?'':'<div class="hint" style="grid-column:1/-1">Popular for money newsletters</div>')+(list.map(i=>`<button data-icon="${esc(i[0])}" title="${esc(i[0].replace(/-/g,' '))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${cleanSVG(i[1])}</svg></button>`).join('')||'<div class="hint" style="grid-column:1/-1">No icons match. Try a simpler word.</div>');
}

/* ============ free photo search (Openverse, through the PC app) ============ */
const photoOpts={lic:'safe',size:'large',shape:''};
const photoState={q:'',page:1,results:[],thumbs:{},busy:false,err:'',more:false};
const LIC_NAME=l=>({cc0:'CC0',pdm:'Public Domain'}[l]||('CC '+String(l||'').toUpperCase()));
function creditLine(c){return `Photo: ${c.title?`“${c.title}”`:'Untitled'}${c.creator?` by ${c.creator}`:''}, ${LIC_NAME(c.license)}${c.license_version&&!['cc0','pdm'].includes(c.license)?' '+c.license_version:''}${c.source?`, via ${c.source}`:''}`;}
const canNet=()=>!!desk?.childProcess;
function photoPanelHTML(){
 const seg=(k,opts)=>`<div class="seg" style="margin-bottom:8px">${opts.map(([v,l])=>`<button data-pf="${k}" data-v="${v}" class="${photoOpts[k]===v?'on':''}">${l}</button>`).join('')}</div>`;
 let h=`<h3>Free photos</h3>`;
 if(!canNet()){
  return h+`<div class="hint" style="font-size:13px;line-height:1.6">Search over 600 million openly licensed photos from Wikimedia Commons, Flickr and other collections, and drop them straight onto your pages at full resolution.</div>
  <div class="drop" style="text-align:left">Photo search needs the installed PC app, because this browser view is not allowed to download from other websites.<br><br>${$('#install').hidden?'Open this app in the Claude desktop app and choose Install as PC app.':'<button class="btn pri" data-act="installapp">Install as PC app</button>'}</div>
  <div class="hint">Meanwhile, Icons work everywhere, and you can upload or paste any photo you already have under Uploads.</div>`;
 }
 h+=`<div class="row" style="margin-bottom:8px"><input class="fld" id="photoq" placeholder="Search: Mumbai skyline, coins, family…" value="${esc(photoState.q)}" spellcheck="false"><button class="btn pri" data-act="searchphotos">Go</button></div>
 ${seg('lic',[['safe','OK for business use'],['all','All licences']])}${seg('size',[['large','High-res only'],['','Any size']])}${seg('shape',[['','Any'],['wide','Wide'],['tall','Tall'],['square','Square']])}
 <div id="photores"></div>`;
 return h;
}
function drawPhotoResults(){
 const box=$('#photores');if(!box)return;const st=photoState;
 if(st.err){box.innerHTML=`<div class="hint" style="color:#ffb3bf">${esc(st.err)}</div>`;return;}
 if(!st.results.length){box.innerHTML=st.busy?'<div class="hint">Searching…</div>':st.q?'<div class="hint">Nothing found. Try another word, or switch to All licences.</div>':'<div class="hint">Results come from Openverse, the open-licence search engine run by WordPress.org. Each photo keeps its credit so you can add it under the image.</div>';return;}
 box.innerHTML=`<div class="hint">Click a photo to add it. Hover for its licence.</div><div class="uploads">${st.results.map((r,i)=>`<button data-ph="${i}" title="${esc(creditLine(r))}${r.width?` · ${r.width}×${r.height}px`:''}">${st.thumbs[r.id]?`<img src="${st.thumbs[r.id]}" alt="">`:'<span class="hint">…</span>'}</button>`).join('')}</div>${st.more?`<button class="btn" data-act="morephotos" style="width:100%;margin-top:10px" ${st.busy?'disabled':''}>${st.busy?'Loading…':'More results'}</button>`:''}`;
}
let tmpDir=null,curlBin=null;
async function netPrep(){
 if(!tmpDir){const t=await desk.os.tmpdir();tmpDir=t.replace(/\\/g,'/')+'/rmstudio';await desk.fs.mkdir(tmpDir,{recursive:true});}
 if(!curlBin)curlBin=(await desk.os.platform())==='win32'?'curl.exe':'curl';
}
function curl(url,outPath,maxTime=30){
 return new Promise((res,rej)=>{
  const args=['-sSL','--fail','--max-time',String(maxTime),'-A','TES-TheEditStudio/1.0'];if(outPath)args.push('-o',outPath);args.push(url);
  let out='',err='',done=false;const fin=(ok,v)=>{if(done)return;done=true;ok?res(v):rej(v);};
  let cp;try{cp=desk.childProcess.spawn(curlBin,args);}catch(e){fin(false,e);return;}
  cp.stdout.on('data',c=>out+=c);cp.stderr.on('data',c=>err+=c);
  cp.on('error',e=>fin(false,e));
  const end=code=>code===0?fin(true,out):fin(false,new Error(err.trim()||('download failed ('+code+')')));
  cp.on('close',end);cp.on('exit',c=>setTimeout(()=>end(c),400));
 });
}
const MIME=b=>b.startsWith('/9j/')?'image/jpeg':b.startsWith('iVBOR')?'image/png':b.startsWith('R0lG')?'image/gif':b.startsWith('UklG')?'image/webp':'';
async function fetchImage(url,name){
 const path=`${tmpDir}/${name}`;await curl(url,path,60);
 const b64=await desk.fs.readFile(path,'base64');desk.fs.rm(path,{force:true}).catch(()=>{});
 const m=MIME(b64.slice(0,8));if(!m)throw new Error('That file is not a picture we can use.');
 return `data:${m};base64,${b64}`;
}
async function photoSearch(fresh){
 const st=photoState;if(!canNet()||st.busy)return;
 const qi=$('#photoq');if(qi)st.q=qi.value.trim();if(!st.q)return;
 if(fresh){st.page=1;st.results=[];}else st.page++;
 st.busy=true;st.err='';drawPhotoResults();
 try{
  await netPrep();
  const p=new URLSearchParams({q:st.q.slice(0,120),page:String(st.page),page_size:'20',mature:'false'});
  if(photoOpts.lic==='safe')p.set('license_type','commercial,modification');
  if(photoOpts.size)p.set('size',photoOpts.size);if(photoOpts.shape)p.set('aspect_ratio',photoOpts.shape);
  const raw=await curl('https://api.openverse.org/v1/images/?'+p.toString(),null,25);
  const j=JSON.parse(raw);
  const res=(j.results||[]).filter(r=>r&&r.id&&r.url).map(r=>({id:String(r.id).replace(/[^\w-]/g,''),title:String(r.title||'').slice(0,120),creator:String(r.creator||'').slice(0,80),license:String(r.license||''),license_version:String(r.license_version||''),license_url:String(r.license_url||''),landing:String(r.foreign_landing_url||''),source:String(r.source||r.provider||'').replace(/_/g,' '),url:String(r.url),thumb:String(r.thumbnail||`https://api.openverse.org/v1/images/${r.id}/thumb/`),width:+r.width||0,height:+r.height||0}));
  st.results.push(...res);st.more=(j.page_count||1)>st.page&&res.length>0;
  st.busy=false;drawPhotoResults();
  const todo=res.slice();const worker=async()=>{while(todo.length){const r=todo.shift();try{st.thumbs[r.id]=await fetchImage(r.thumb,r.id+'_t');}catch{st.thumbs[r.id]='';}const b=$(`[data-ph="${st.results.indexOf(r)}"]`);if(b)b.innerHTML=st.thumbs[r.id]?`<img src="${st.thumbs[r.id]}" alt="">`:'<span class="hint">no preview</span>';}};
  await Promise.all([worker(),worker(),worker(),worker()]);
 }catch(e){
  st.busy=false;const m=String(e?.message||e);
  st.err=m.startsWith('EPERM')?'Photo search needs the "full access" permission. Allow it when the app asks, or turn it on in the app’s Permissions.':m.includes('429')?'Openverse is limiting searches right now. Wait a minute and try again.':'Search failed: '+m.slice(0,160);
  drawPhotoResults();
 }
}
async function addPhoto(i,btn){
 const r=photoState.results[i];if(!r||btn.classList.contains('busy'))return;
 btn.classList.add('busy');btn.style.opacity=.4;toast('Downloading full-resolution photo…');
 try{
  await netPrep();
  let src;
  try{src=await fetchImage(r.url,r.id+'_f');}catch(e){if(!photoState.thumbs[r.id])throw e;src=photoState.thumbs[r.id];toast('The original could not be downloaded, so the preview size was used.');}
  const blob=dataURLtoBlob(src),f=new File([blob],r.id,{type:blob.type});
  const o=await loadImageFile(f);
  const id='img_'+uid();P.images[id]=o.src;P.credits=P.credits||{};P.credits[id]=r;
  const w=Math.min(420,o.w),h=Math.round(w*o.h/o.w);
  placeNew([IMG(id,0,0,w,h,{name:r.title||'Photo'})]);
  const needs=!['cc0','pdm'].includes(r.license);
  toast(needs?`${LIC_NAME(r.license)} licence: credit the creator.`:'Added. No credit required for this one.',needs?['Add credit line',()=>ACT.addcredit()]:null);
 }catch(e){toast('Could not add that photo: '+String(e?.message||e).slice(0,120));}
 finally{btn.classList.remove('busy');btn.style.opacity='';}
}

/* ============ keyboard ============ */
const isTyping=t=>t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable);
window.addEventListener('keydown',e=>{
 const mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();
 if(mod&&k==='s'){e.preventDefault();ACT.save();return;}
 if(editing){if(e.key==='Escape'){e.preventDefault();finishEdit();}return;}
 if($('.modal'))return;
 if(isTyping(e.target))return;
 if(mod&&e.altKey&&k==='c'){e.preventDefault();copyStyle();}
 else if(mod&&e.altKey&&k==='v'){e.preventDefault();pasteStyle();}
 else if(mod&&e.key==="'"){e.preventDefault();VIEW.grid=!VIEW.grid;saveView();renderOverlays();}
 else if(mod&&k==='f'){e.preventDefault();findReplace();}
 else if(e.key==='F5'){e.preventDefault();present();}
 else if(mod&&k==='z'&&!e.shiftKey){e.preventDefault();undo();}
 else if(mod&&(k==='y'||(k==='z'&&e.shiftKey))){e.preventDefault();redo();}
 else if(mod&&k==='c'){copySel();}
 else if(mod&&k==='x'){copySel();delSel();}
 else if(mod&&k==='v'){pastedImg=false;setTimeout(()=>{if(!pastedImg)pasteClip();},80);}
 else if(mod&&k==='d'){e.preventDefault();dupSel();}
 else if(mod&&k==='a'){e.preventDefault();select(page().els.filter(x=>!x.locked&&!x.hidden).map(x=>x.id));}
 else if(mod&&k==='g'){e.preventDefault();e.shiftKey?ungroupSel():groupSel();}
 else if(mod&&(e.key===']'||e.key==='[')){e.preventDefault();order(e.key===']'?(e.shiftKey?'front':'fwd'):(e.shiftKey?'back':'bwd'));}
 else if(mod&&(e.key==='='||e.key==='+')){e.preventDefault();setZoom(z+.1);}
 else if(mod&&e.key==='-'){e.preventDefault();setZoom(z-.1);}
 else if(mod&&e.key==='0'){e.preventDefault();fitZoom();}
 else if(e.key==='Delete'||e.key==='Backspace'){if(sel.length){e.preventDefault();delSel();}}
 else if(e.key==='Escape'){hideMenu();select([]);}
 else if(e.key==='Enter'&&sel.length===1){const el=getEl(sel[0]);if(el&&['text','rect','ellipse','shape'].includes(el.type)&&!el.locked){e.preventDefault();startEdit(el);}}
 else if(e.key.startsWith('Arrow')&&sel.length){e.preventDefault();const s=e.shiftKey?10:1;nudge(e.key==='ArrowLeft'?-s:e.key==='ArrowRight'?s:0,e.key==='ArrowUp'?-s:e.key==='ArrowDown'?s:0);}
});

/* ============ context menu ============ */
let menuEl=null;
function hideMenu(){menuEl?.remove();menuEl=null;}
function showMenu(x,y,items){hideMenu();menuEl=document.createElement('div');menuEl.className='menu';
 menuEl.innerHTML=items.map(it=>it==='-'?'<hr>':`<button data-mi="${it[0]}">${it[1]}${it[2]?`<small>${it[2]}</small>`:''}</button>`).join('');
 document.body.appendChild(menuEl);const r=menuEl.getBoundingClientRect();menuEl.style.left=Math.min(x,innerWidth-r.width-8)+'px';menuEl.style.top=Math.min(y,innerHeight-r.height-8)+'px';
 menuEl.onclick=ev=>{const b=ev.target.closest('[data-mi]');if(!b)return;hideMenu();const f={copy:copySel,paste:pasteClip,dup:()=>dupSel(),del:delSel,front:()=>order('front'),back:()=>order('back'),fwd:()=>order('fwd'),bwd:()=>order('bwd'),lock:toggleLock,group:groupSel,ungroup:ungroupSel,edit:()=>startEdit(getEl(sel[0])),selall:()=>select(page().els.filter(x=>!x.locked&&!x.hidden).map(x=>x.id)),pngsel:()=>ACT.pngsel(),cstyle:copyStyle,pstyle:pasteStyle,setbg:()=>ACT.setbg()}[b.dataset.mi];f?.();};
}
pagesBox.addEventListener('contextmenu',e=>{
 const pn=e.target.closest('.page');if(!pn||editing)return;e.preventDefault();
 const pi=+pn.dataset.pi;if(pi!==cur){setCur(pi);sel=[];}
 const node=e.target.closest('.el');
 if(node&&!sel.includes(node.dataset.id)){const el=getEl(node.dataset.id);select(el.locked?[el.id]:expandGroup(el));}
 if(!node){showMenu(e.clientX,e.clientY,[['paste','Paste','Ctrl V'],['selall','Select all','Ctrl A']]);return;}
 const els=selEls(),one=els.length===1?els[0]:null;
 showMenu(e.clientX,e.clientY,[...(one?.type==='text'?[['edit','Edit text','Enter'],'-']:[]),['copy','Copy','Ctrl C'],['paste','Paste','Ctrl V'],['dup','Duplicate','Ctrl D'],'-',['front','Bring to front','Ctrl Shift ]'],['fwd','Bring forward','Ctrl ]'],['bwd','Send backward','Ctrl ['],['back','Send to back','Ctrl Shift ['],'-',...(els.length>1&&!els.every(x=>x.g&&x.g===els[0].g)?[['group','Group','Ctrl G']]:[]),...(els.some(x=>x.g)?[['ungroup','Ungroup','Ctrl Shift G']]:[]),['lock',els.every(x=>x.locked)?'Unlock':'Lock',''],'-',['cstyle','Copy style','Ctrl Alt C'],['pstyle','Paste style','Ctrl Alt V'],...(one?.type==='image'&&P.images[one.src]?[['setbg','Set as background','']]:[]),['pngsel','Save as PNG',''],['del','Delete','Del']]);
});
window.addEventListener('pointerdown',e=>{if(menuEl&&!menuEl.contains(e.target))hideMenu();});

/* ============ modal + toast ============ */
function modal(html,onClick){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="box" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(m);
 const close=()=>{m.remove();document.removeEventListener('keydown',k);};const k=e=>{if(e.key==='Escape')close();};document.addEventListener('keydown',k);
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-close]')){close();return;}onClick?.(e,close,m);});return {m,close};}
let tt;
function toast(msg,act){if(!msg)return;$('#toastmsg').textContent=msg;const b=$('#toastact');if(act){b.hidden=false;b.textContent=act[0];b.onclick=()=>{act[1]();$('#toast').classList.remove('on');};}else b.hidden=true;$('#toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('#toast').classList.remove('on'),act?7000:2800);}
const setStatus=s=>$('#status').textContent=s;

/* ============ saving ============ */
const DIR='~/Documents/TES';
const safeName=s=>(s||'newsletter').replace(/[\\/:*?"<>|]+/g,'-').replace(/\s+/g,' ').trim().slice(0,80)||'newsletter';
const projJSON=()=>JSON.stringify({...P,app:'TES - The Edit Studio',saved:new Date().toISOString()});
function autosave(){
 clearTimeout(autosave.t);
 autosave.t=setTimeout(async()=>{
  let ok=false;try{localStorage.setItem('rmstudio:current',projJSON());ok=true;}catch{}
  if(fsOn&&filePath){try{await desk.fs.writeFile(filePath,projJSON(),'utf8');dirty=false;setStatus('Saved to '+filePath.split('/').pop());return;}catch{}}
  setStatus(ok?'Changes kept in this browser · Save to keep a file':'Unsaved changes');
 },700);
}
async function ensureFs(){
 if(!desk?.fs)return false;
 try{await desk.fs.mkdir(DIR,{recursive:true});fsOn=true;return true;}catch(e){toast('Could not use your Documents folder: '+(e.message||'permission refused'));return false;}
}
async function deliver(filename,data,{folder='Exports'}={}){
 if(await ensureFs()){
  try{const dir=folder?`${DIR}/${folder}`:DIR;await desk.fs.mkdir(dir,{recursive:true});const path=`${dir}/${filename}`;
   if(typeof data==='string')await desk.fs.writeFile(path,data,'utf8');else{const b=data instanceof Blob?new Uint8Array(await data.arrayBuffer()):data;await desk.fs.writeFile(path,b);}
   toast(`Saved ${filename} to Documents › TES${folder?' › '+folder:''}`,['Show in folder',()=>desk.shell.showItemInFolder(path).catch(()=>{})]);return path;}
  catch(e){toast('Could not write the file: '+(e.message||e));return null;}
 }
 if(dl){try{const r=await dl.save({filename,data});if(r.status==='saved')toast('Saved '+filename);return 'dl';}catch(e){if(e?.code!=='declined')toast(e?.code==='rate_limited'?'Another save is still waiting for you.':'That file could not be saved here.');return null;}}
 if(!window.claude){try{const b=data instanceof Blob?data:new Blob([data]);const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Downloaded '+filename);return 'dl';}catch{}}
 toast('Saving files is not available in this view. Open the app in your browser or install it as a PC app.');return null;
}
const ACT={
 async save(){
  if(editing)finishEdit();
  const fn=safeName(P.name)+'.tes.json';
  if(await ensureFs()){const path=filePath||`${DIR}/${fn}`;try{await desk.fs.writeFile(path,projJSON(),'utf8');filePath=path;dirty=false;setStatus('Saved to '+path.split('/').pop());toast('Saved to Documents › TES',['Show in folder',()=>desk.shell.showItemInFolder(path).catch(()=>{})]);}catch(e){toast('Could not save: '+(e.message||e));}return;}
  const r=await deliver(fn,new Blob([projJSON()],{type:'application/json'}));if(r){dirty=false;setStatus('Saved as '+fn);}
 },
 async open(){
  if(desk?.fs&&await ensureFs()){
   let files=[];try{files=(await desk.fs.readdir(DIR)).filter(f=>f.isFile&&/\.json$/i.test(f.name));}catch{}
   const stats=await Promise.all(files.map(f=>desk.fs.stat(`${DIR}/${f.name}`).then(s=>({n:f.name,t:s.mtimeMs})).catch(()=>({n:f.name,t:0}))));
   stats.sort((a,b)=>b.t-a.t);
   modal(`<h2>Open a newsletter</h2><p>From Documents › TES</p>${stats.map(s=>`<button class="opt" data-f="${esc(s.n)}"><span class="ico">RM</span><span><b>${esc(s.n.replace(/\.(rmnews|tes)\.json$|\.json$/i,''))}</b><small>${s.t?new Date(s.t).toLocaleString():''}</small></span></button>`).join('')||'<p>No saved newsletters yet.</p>'}<div class="acts"><button class="btn" data-other>Open another file…</button><button class="btn" data-close>Cancel</button></div>`,
   async(e,close)=>{const b=e.target.closest('[data-f]');if(b){close();try{const s=await desk.fs.readFile(`${DIR}/${b.dataset.f}`,'utf8');loadProject(JSON.parse(s),`${DIR}/${b.dataset.f}`);}catch(err){toast('Could not open that file.');}}else if(e.target.closest('[data-other]')){close();$('#filein').click();}});
   return;
  }
  $('#filein').click();
 },
 newproj(){
  modal(`<h2>Start something new</h2><p>Your current newsletter stays wherever you last saved it.</p>
  <button class="opt" data-k="issue"><span class="ico">4p</span><span><b>Next monthly issue</b><small>The four-page November layout, ready to rewrite</small></span></button>
  <button class="opt" data-k="dark"><span class="ico">1p</span><span><b>Blank dark page</b><small>Night background with the logo</small></span></button>
  <button class="opt" data-k="light"><span class="ico">1p</span><span><b>Blank light page</b><small>White background with the logo</small></span></button>
  <button class="opt" data-k="deck"><span class="ico">16:9</span><span><b>Presentation slides</b><small>1280 × 720, dark, for talks and webinars</small></span></button>
  <button class="opt" data-k="social"><span class="ico">1:1</span><span><b>Social post</b><small>1080 × 1080 for Instagram and LinkedIn</small></span></button>
  <div class="acts"><button class="btn" data-close>Cancel</button></div>`,(e,close)=>{const b=e.target.closest('[data-k]');if(!b)return;close();const k=b.dataset.k;if(k==='issue')ACT.newissue();else if(k==='deck'){const p=newProject('dark',TPL_OPTS,[1280,720]);p.name='RupeeMetrics presentation';p.pages[0].els[0].x=56;p.pages[0].els[0].y=40;loadProject(p,null);}else if(k==='social'){const p=newProject('dark',TPL_OPTS,[1080,1080]);p.name='RupeeMetrics post';loadProject(p,null);}else loadProject(newProject(k),null);});
 },
 newissue(){
  const n=String((parseInt(P?.issue||'0',10)||0)+1).padStart(2,'0');
  const d=new Date();d.setMonth(d.getMonth()+1);const mon=d.toLocaleString('en-IN',{month:'long',year:'numeric'});
  modal(`<h2>New issue</h2><p>Builds the four pages from the November layout with these details on the cover and footers.</p>
  <div class="row"><label>Issue no.</label><div class="f"><input class="fld" id="ni" value="${n}"></div></div><div class="row"><label>Month</label><div class="f"><input class="fld" id="nm" value="${esc(mon)}"></div></div>
  <div class="acts"><button class="btn" data-close>Cancel</button><button class="btn pri" data-go>Create issue</button></div>`,(e,close,m)=>{if(!e.target.closest('[data-go]'))return;const o={issue:$('#ni',m).value.trim()||n,month:$('#nm',m).value.trim()||mon};close();loadProject(newProject('issue',o),null);});
 },
 export(){
  if(editing)finishEdit();
  modal(`<h2>Export</h2><p>${fsOn||desk?.fs?'Files go to Documents › TES › Exports.':'Your browser will ask where to save.'}</p>
  <button class="opt" data-x="pdf"><span class="ico">PDF</span><span><b>PDF, all pages</b><small>A4, ready to email or upload to the website</small></span></button>
  ${desk?.window?'<button class="opt" data-x="print"><span class="ico">PRN</span><span><b>Print or save as vector PDF</b><small>Sharpest text, through the Windows print dialog</small></span></button>':''}
  <button class="opt" data-x="jpg1"><span class="ico">JPG</span><span><b>JPG, page ${cur+1}</b><small>Smaller file for WhatsApp and email</small></span></button>
  <button class="opt" data-x="png1"><span class="ico">PNG</span><span><b>PNG, page ${cur+1}</b><small>High resolution, for social posts</small></span></button>
  ${sel.length?`<button class="opt" data-x="pngsel"><span class="ico">PNG</span><span><b>Selected item${sel.length>1?'s':''} as PNG</b><small>Transparent background, 3× resolution</small></span></button>`:''}
  <button class="opt" data-x="pngall"><span class="ico">ZIP</span><span><b>PNG, every page</b><small>One zip with a picture of each page</small></span></button>
  <button class="opt" data-x="html"><span class="ico">HTML</span><span><b>Web page</b><small>One self-contained .html file for rupeemetrics.com</small></span></button>
  <button class="opt" data-x="json"><span class="ico">RM</span><span><b>Project file</b><small>Open it again in TES to keep editing</small></span></button>
  <div class="acts"><button class="btn" data-close>Close</button></div>`,(e,close)=>{const b=e.target.closest('[data-x]');if(!b)return;close();doExport(b.dataset.x);});
 },
 upload(){$('#imgin').click();},replaceimg(){$('#imgin').click();},
 front:()=>order('front'),back:()=>order('back'),fwd:()=>order('fwd'),bwd:()=>order('bwd'),dup:()=>dupSel(),del:delSel,lock:toggleLock,group:groupSel,ungroup:ungroupSel,disth:()=>distribute('h'),distv:()=>distribute('v'),
 bgall(){const b=page().bg;P.pages.forEach(pg=>pg.bg=clone(b));commit();renderPages();toast('Background applied to every page');},
 paladd(){P.palette.push('#2fdc98');commit();renderProps();},
 pngsel(){if(sel.length)doExport('pngsel');},
 gadd(){const b=normBg(page().bg);if(b.glows.length<4)b.glows.push({c:isDark(b.color)?'#2fdc98':'#9ff0cf',x:[100,0,0,100][b.glows.length],y:[0,100,0,100][b.glows.length],s:50,o:isDark(b.color)?.35:.8});commit();updatePageBg(cur);renderProps();},
 bgimgdel(){const b=normBg(page().bg);delete b.img;commit();updatePageBg(cur);renderProps();},
 setbg(){const e=selEls()[0];if(!e||e.type!=='image'||!P.images[e.src])return;const b=normBg(page().bg);b.img=e.src;b.imgX=e.fx??50;b.imgY=e.fy??50;const pg=page();pg.els=pg.els.filter(x=>x!==e);sel=[];commit();renderPages();renderProps();toast('Photo set as the page background. Adjust it with nothing selected.');},
 copystyle(){copyStyle();},pastestyle(){pasteStyle();},find(){findReplace();},present(){present();},
 ifh(){selEls().filter(e=>e.type==='image').forEach(e=>{e.adj=e.adj||{};e.adj.fh=!e.adj.fh;refreshEl(e);});commit();renderProps();},
 ifv(){selEls().filter(e=>e.type==='image').forEach(e=>{e.adj=e.adj||{};e.adj.fv=!e.adj.fv;refreshEl(e);});commit();renderProps();},
 iadjreset(){selEls().filter(e=>e.type==='image').forEach(e=>{const z=e.adj||{};e.adj={zoom:z.zoom,fh:z.fh,fv:z.fv};refreshEl(e);});commit();renderProps();},
 blurzip(){blurZip();},
 flx(){selEls().forEach(e=>{e.flx=!e.flx;refreshEl(e);});commit();},fly(){selEls().forEach(e=>{e.fly=!e.fly;refreshEl(e);});commit();},
 trow(){tblEdit(r=>{r.push(r[r.length-1].map(()=>''));});},trowd(){tblEdit(r=>{if(r.length>1)r.pop();});},
 tcol(){tblEdit(r=>r.forEach((x,i)=>x.push(i===0?'New':'')));},tcold(){tblEdit(r=>r.forEach(x=>{if(x.length>1)x.pop();}));},
 setsize(){pageSizeDialog();},
 async saveimg(){const e=selEls()[0];if(!e||e.type!=='image')return;const u=P.images[e.src];if(!u)return;const ext=u.startsWith('data:image/png')?'png':u.startsWith('data:image/webp')?'webp':u.startsWith('data:image/gif')?'gif':'jpg';await deliver(`${safeName(e.name||'image')}.${ext}`,dataURLtoBlob(u),{folder:'Images'});},
 addcredit(){const e=selEls()[0];const cr=e&&(P.credits||{})[e.src];if(!cr)return;const dark=page().bg.color.toLowerCase()!=='#ffffff';const t=T(creditLine(cr),e.x,e.y+e.h+6,Math.max(160,e.w),{size:9,color:dark?'#8d98ab':'#6b7587',lh:1.35,name:'Image credit'});addEls([t]);},
 searchphotos(){photoSearch(true);},morephotos(){photoSearch(false);},
 installapp(){$('#install').click();}
};
$('#viewbtn').onclick=e=>viewMenu(e.currentTarget);$('#findbtn').onclick=()=>findReplace();$('#presbtn').onclick=()=>present();
$('#savebtn').onclick=()=>ACT.save();$('#openbtn').onclick=()=>ACT.open();$('#newbtn').onclick=()=>ACT.newproj();$('#exportbtn').onclick=()=>ACT.export();
$('#undo').onclick=undo;$('#redo').onclick=redo;
$('#docname').addEventListener('input',e=>{P.name=e.target.value;});$('#docname').addEventListener('change',()=>commit());
$('#filein').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{loadProject(JSON.parse(await f.text()),null);toast('Opened '+f.name);}catch{toast('That file is not a TES design.');}});
function loadProject(o,path){
 if(!o||!Array.isArray(o.pages)){toast('That file is not a TES design.');return;}
 delete o.app;delete o.saved;o.images=o.images||{};o.credits=o.credits||{};o.palette=o.palette||[...DEF_PALETTE];
 P=o;applySize();filePath=path;sel=[];cur=0;hist=[];fut=[];last=snapState();updUndo();renderAll();fitZoom();stage.scrollTop=0;
 setStatus(path?'Opened '+path.split('/').pop():'Not saved yet');autosave();
}

/* ============ export ============ */
const host=$('#exporthost');
async function renderClean(pi){
 host.innerHTML=pageHTML(P.pages[pi],P,false);const n=host.firstElementChild;
 await document.fonts.ready;await Promise.all($$('img',n).map(i=>i.decode?i.decode().catch(()=>{}):null));return n;
}
async function shot(pi,type='png',ratio=2){
 if(!window.htmlToImage)throw new Error('The image library did not load. Check your internet connection and try again.');
 const n=await renderClean(pi);
 const o={pixelRatio:ratio,fontEmbedCSS:await fontEmbedCSS(P.pages[pi].els),width:PW,height:PH,cacheBust:false};
 return type==='jpeg'?htmlToImage.toJpeg(n,{...o,quality:.92}):htmlToImage.toPng(n,o);
}
async function shotSel(els){
 if(!window.htmlToImage)throw new Error('The image library did not load. Check your internet connection and try again.');
 const fxPad=e=>{const f=e.ef||{};return (f.depth||0)+(f.sh?(f.sh.d||0)+(f.sh.b||0):0)+(f.glow?(f.glow.s||0)*1.2:0)+(f.blur||0)*2+(e.shadow?40:0);};
 const b=bbox(els),pad=Math.ceil(Math.max(...els.map(e=>(e.rot?Math.hypot(e.w,e.h)/2:0)+fxPad(e)),0))+2;
 const W=Math.ceil(b.w+pad*2),H=Math.ceil(b.h+pad*2);
 host.innerHTML=`<div class="page" style="width:${W}px;height:${H}px;background:transparent">${els.map(e=>elHTML({...e,x:e.x-b.x+pad,y:e.y-b.y+pad,hidden:false},P,false)).join('')}</div>`;
 const n=host.firstElementChild;await document.fonts.ready;await Promise.all($$('img',n).map(i=>i.decode?i.decode().catch(()=>{}):null));
 return htmlToImage.toPng(n,{pixelRatio:3,fontEmbedCSS:await fontEmbedCSS(els),width:W,height:H,cacheBust:false});
}
const dataURLtoBlob=u=>{const [h,b]=u.split(',');const bin=atob(b),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:h.match(/:(.*?);/)[1]});};
async function standaloneHTML(){
 const FCSS=await fontEmbedCSS(P.pages.flatMap(pg=>pg.els));
 const css=`*{box-sizing:border-box}body{margin:0;background:#0b0f17;display:flex;flex-direction:column;align-items:center;gap:24px;padding:24px 0}.wrap{width:min(${PW}px,100vw);overflow:hidden}.page{width:${PW}px;height:${PH}px;position:relative;overflow:hidden;transform-origin:0 0;background:#fff}.el{position:absolute;transform-origin:50% 50%}.el-text{white-space:pre-wrap;overflow-wrap:break-word}.el-text b{font-weight:700}.el-image{overflow:hidden}.el-image img{width:100%;height:100%;display:block}.el svg{display:block;width:100%;height:100%;overflow:visible}@media print{@page{size:${PW*.75}pt ${PH*.75}pt;margin:0}body{padding:0;gap:0;background:#fff}.wrap{width:auto;height:auto!important}.page{transform:none!important;break-after:page;-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
 const js=`function f(){document.querySelectorAll('.wrap').forEach(w=>{const s=Math.min(1,w.clientWidth/${PW});w.style.height=${PH}*s+'px';w.firstElementChild.style.transform='scale('+s+')';});}addEventListener('resize',f);f();`;
 return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(P.name)}</title><style>${FCSS}</style><style>${css}</style></head><body>${P.pages.map(pg=>`<div class="wrap">${pageHTML(pg,P,false)}</div>`).join('')}<script>${js}<\/script></body></html>`;
}
async function doExport(kind){
 const nm=safeName(P.name);
 try{
  if(kind==='json'){await deliver(nm+'.tes.json',new Blob([projJSON()],{type:'application/json'}),{folder:''});return;}
  if(kind==='html'){await deliver(nm+'.html',new Blob([await standaloneHTML()],{type:'text/html'}));return;}
  if(kind==='print'){const ph=$('#printhost');ph.innerHTML=`<style>@page{size:${PW*.75}pt ${PH*.75}pt;margin:0}</style>`+P.pages.map(pg=>pageHTML(pg,P,false)).join('');await document.fonts.ready;try{await desk.window.print();}catch(e){toast('Printing is not available right now: '+(e.message||e));}ph.innerHTML='';return;}
  if(kind==='pngsel'){const els=selEls();if(!els.length)return;toast('Rendering…');const u=await shotSel(els);await deliver(`${nm} - ${safeName(els.length===1?(els[0].name||els[0].icon||els[0].type):'selection')}.png`,dataURLtoBlob(u));return;}
  if(kind==='jpg1'){toast('Rendering page '+(cur+1)+'…');const u=await shot(cur,'jpeg',2);await deliver(`${nm} - page ${cur+1}.jpg`,dataURLtoBlob(u));return;}
  if(kind==='png1'){toast('Rendering page '+(cur+1)+'…');const u=await shot(cur);await deliver(`${nm} - page ${cur+1}.png`,dataURLtoBlob(u));return;}
  if(kind==='pngall'){if(!window.JSZip)throw new Error('The zip library did not load.');const zip=new JSZip();for(let i=0;i<P.pages.length;i++){toast(`Rendering page ${i+1} of ${P.pages.length}…`);const u=await shot(i);zip.file(`page-${String(i+1).padStart(2,'0')}.png`,u.split(',')[1],{base64:true});}await deliver(nm+' - pages.zip',await zip.generateAsync({type:'blob'}));return;}
  if(kind==='pdf'){
   if(!window.jspdf)throw new Error('The PDF library did not load. Check your internet connection and try again.');
   const pw=PW*.75,ph=PH*.75,ori=pw>ph?'landscape':'portrait';const doc=new jspdf.jsPDF({unit:'pt',format:[pw,ph],orientation:ori,compress:true});
   for(let i=0;i<P.pages.length;i++){toast(`Rendering page ${i+1} of ${P.pages.length}…`);const u=await shot(i,'jpeg',2.2);if(i)doc.addPage([pw,ph],ori);doc.addImage(u,'JPEG',0,0,pw,ph,undefined,'FAST');}
   doc.setProperties({title:P.name,creator:'TES - The Edit Studio'});
   await deliver(nm+'.pdf',doc.output('blob'));return;
  }
 }catch(e){console.error(e);toast('Export failed: '+(e.message||e));}
 finally{host.innerHTML='';}
}

/* ============ desktop + platform ============ */
function drawIcon(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,256,256);g.addColorStop(0,'#3ff0aa');g.addColorStop(1,'#10a26a');x.fillStyle=g;x.beginPath();x.roundRect(8,8,240,240,58);x.fill();
 x.fillStyle='#04140d';x.font="700 92px 'Instrument Sans', sans-serif";x.textAlign='center';x.textBaseline='middle';x.fillText('TES',128,124);
 x.fillStyle='rgba(4,20,13,0.55)';x.fillRect(64,178,128,8);return c.toDataURL('image/png');}
$('#brandmark').innerHTML=`<defs><linearGradient id="tesg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3ff0aa"/><stop offset="1" stop-color="#10a26a"/></linearGradient></defs><rect x="1" y="1" width="40" height="40" rx="10" fill="url(#tesg)"/><text x="21" y="26.5" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-weight="700" font-size="14.5" fill="#04140d">TES</text>`;
(async()=>{
 if(!window.claude?.use)return;
 claude.use('sample').then(s=>{if(s){ai=s;renderProps();}}).catch(()=>{});
 claude.use('downloads').then(d=>{dl=d;}).catch(()=>{});
 try{
  desk=await claude.use('desktop');
  if(desk?.fs){
   document.fonts.ready.then(()=>desk.app.dock.setIcon(drawIcon())).catch(()=>{});
   const st=await desk.permissions.state('full-access').catch(()=>'unavailable');
   if(st==='granted'){fsOn=true;desk.fs.mkdir(DIR,{recursive:true}).catch(()=>{});setStatus('Saving to Documents › TES');}
  }else if(desk?.install&&(await desk.install.state())==='available'){
   const b=$('#install');b.hidden=false;b.onclick=async()=>{const r=await desk.install.request().catch(()=>'failed');if(r==='installed')toast('Installing. Open it from the Start menu or desktop shortcut.');};
  }
 }catch{}
})();
window.addEventListener('resize',()=>{clearTimeout(window._rt);window._rt=setTimeout(()=>{if(tab==='templates')renderDrawer();},150);});

/* ============ boot ============ */
window.__rms={shot,shotSel,selEls,renderPages,commit,standaloneHTML,get P(){return P},select,get sel(){return sel}};
let saved=null;try{saved=JSON.parse(localStorage.getItem('rmstudio:current')||'null');}catch{}
P=saved&&Array.isArray(saved.pages)?saved:newProject('issue');
delete P.app;delete P.saved;P.palette=P.palette||[...DEF_PALETTE];P.images=P.images||{};
applySize();last=snapState();updUndo();loadFontCat();
document.fonts.ready.then(()=>{renderAll();fitZoom();setStatus(saved?'Picked up where you left off':'Not saved yet');});
renderAll();
}

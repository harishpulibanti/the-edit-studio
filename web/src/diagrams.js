/* ============ page sizes ============ */
const SIZES=[['a4','A4 portrait · newsletter',794,1123],['a4l','A4 landscape',1123,794],['s169','Presentation 16:9',1280,720],['s43','Presentation 4:3',1024,768],['sq','Instagram post 1:1',1080,1080],['ig45','Instagram portrait 4:5',1080,1350],['story','Story / Reel 9:16',1080,1920],['li','LinkedIn / X post',1200,627]];
function applySize(){PW=P.w||794;PH=P.h||1123;}
function pageSizeDialog(){
 const cur=SIZES.find(s=>s[2]===PW&&s[3]===PH);
 modal(`<h2>Page size</h2><p>Applies to every page in this file. Now ${PW} × ${PH}${cur?` · ${cur[1]}`:''}.</p>
 ${SIZES.map(s=>`<button class="opt" data-sz="${s[0]}"><span class="ico" style="font-size:10px">${s[2]>s[3]?'▭':s[2]===s[3]?'▢':'▯'}</span><span><b>${s[1]}</b><small>${s[2]} × ${s[3]} px</small></span></button>`).join('')}
 <div class="row" style="margin-top:6px"><label>Custom</label><div class="f"><input class="fld" id="cw" type="number" value="${PW}" min="200" max="4000"><span>×</span><input class="fld" id="ch" type="number" value="${PH}" min="200" max="4000"><button class="btn" data-custom>Use</button></div></div>
 <label class="chk" style="margin-top:10px"><input type="checkbox" id="scl" checked>Resize what is already on the pages to fit</label>
 <div class="acts"><button class="btn" data-close>Cancel</button></div>`,(e,close,m)=>{
  let w,h;const b=e.target.closest('[data-sz]');
  if(b){const s=SIZES.find(x=>x[0]===b.dataset.sz);w=s[2];h=s[3];}
  else if(e.target.closest('[data-custom]')){w=Math.max(200,Math.min(4000,+$('#cw',m).value||PW));h=Math.max(200,Math.min(4000,+$('#ch',m).value||PH));}
  else return;
  const scale=$('#scl',m).checked;close();setPageSize(w,h,scale);
 });
}
function setPageSize(w,h,scale){
 if(editing)finishEdit();
 if(scale&&(w!==PW||h!==PH)){const sx=w/PW,sy=h/PH,k=Math.min(sx,sy);
  P.pages.forEach(pg=>pg.els.forEach(e=>{const cx=(e.x+e.w/2)*sx,cy=(e.y+e.h/2)*sy;e.w=Math.round(e.w*k);e.h=Math.round(e.h*k);e.x=Math.round(cx-e.w/2);e.y=Math.round(cy-e.h/2);
   if(e.type==='text')e.size=Math.max(4,Math.round(e.size*k));if(e.fs)e.fs=Math.max(6,Math.round(e.fs*k));if(e.lsz)e.lsz=Math.max(6,Math.round(e.lsz*k));if(e.r)e.r=Math.round(e.r*k);if(e.type==='line')e.h=e.sw;}));}
 P.w=w;P.h=h;applySize();commit();sel=[];renderAll();fitZoom();toast(`Pages are now ${w} × ${h}`);
}

/* ============ diagram library ============ */
const MINI=%%MINI%%;
const isDark=c=>{const r=hexRGB(c);return r?(r[0]*.3+r[1]*.59+r[2]*.11)<140:true;};
const TH=()=>isDark(page().bg.color)?{ink:'#f2f5fb',sub:'#aeb7c6',card:'#0f141e',cardS:'rgba(255,255,255,0.12)',acc:C.green,acc2:'#7fb2ff',acc3:C.gold,accInk:'#04140d',line:'rgba(255,255,255,0.3)',soft:'rgba(47,220,152,0.12)',hb:'#1b2a44',bg1:'#0f141e',bg2:'#131a27',tc:'#dfe5ef',bc:'rgba(255,255,255,0.12)',navy:'#1b2a44',dark:true}
 :{ink:C.navy,sub:C.body,card:'#f4faf7',cardS:'#d5ebdf',acc:C.greenD,acc2:'#14305e',acc3:'#e39a1f',accInk:'#ffffff',line:'#9aa6b8',soft:'#e8f6ef',hb:C.navy,bg1:'#ffffff',bg2:'#f4f7fa',tc:C.body,bc:'#dfe5ee',navy:C.navy,dark:false};
const I=(n,x,y,s,c,o={})=>ICO(n,MINI[n],x,y,{w:s,h:s,color:c,...o});
const tx=(t,x,y,w,o)=>T(t,x,y,w,o);
const box=(x,y,w,h,o)=>R(x,y,w,h,o);
const node=(kind,x,y,w,h,label,fill,ink,o={})=>kind==='rect'?R(x,y,w,h,{fill,r:o.r??10,lt:label,lcol:ink,lsz:o.lsz||14,...o}):kind==='ellipse'?E(x,y,w,h,{fill,lt:label,lcol:ink,lsz:o.lsz||14,...o}):SH(kind,x,y,w,h,{fill,lt:label,lcol:ink,lsz:o.lsz||14,...o});
const DIAG={
 charts:['Charts',[
  ['Column chart','Yearly values with labels',t=>[CH(0,0,440,240,{kind:'bar',data:'12, 18, 25, 31, 42',labels:'2022, 2023, 2024, 2025, 2026',showV:true,color:t.acc,tc:t.sub,pre:'₹',suf:'L',grid:true,fs:12})]],
  ['Line chart','Trend with points',t=>[CH(0,0,460,240,{kind:'line',data:'100, 104, 101, 112, 118, 115, 127',labels:'Jan, Feb, Mar, Apr, May, Jun, Jul',dots:true,grid:true,color:t.acc,tc:t.sub,lw:3,fs:12})]],
  ['Growth area','Smooth growth story',t=>[CH(0,0,460,220,{kind:'area',data:'5, 7, 9, 12, 16, 21, 28',labels:'Y1, Y2, Y3, Y4, Y5, Y6, Y7',color:t.acc,tc:t.sub,fs:12})]],
  ['Bar ranking','Horizontal bars',t=>[CH(0,0,440,200,{kind:'hbar',data:'62, 48, 35, 21',labels:'Equity funds, Debt funds, Gold, Fixed deposits',showV:true,suf:'%',color:t.acc,tc:t.sub,fs:12,vary:false})]],
  ['Pie chart','Share with legend',t=>[CH(0,0,420,220,{kind:'pie',data:'50, 25, 15, 10',labels:'Equity, Debt, Gold, Cash',showV:true,tc:t.sub,fs:12,colors:`${t.acc}, ${t.acc2}, ${t.acc3}, #8d98ab`,gap:t.dark?'#060b16':'#ffffff'})]],
  ['Donut chart','With a number in the middle',t=>[CH(0,0,420,220,{kind:'donut',data:'60, 25, 15',labels:'Needs, Wants, Savings',showV:true,center:'₹50K',cc:t.ink,tc:t.sub,fs:12,colors:`${t.acc}, ${t.acc2}, ${t.acc3}`})]],
  ['Progress rings','Three goals at a glance',t=>{const o=[];[['72','Emergency fund'],['45','Retirement'],['90','Insurance']].forEach(([v,l],i)=>{o.push(CH(i*170,0,130,130,{kind:'gauge',data:`${v}, 100`,color:[t.acc,t.acc2,t.acc3][i],lw:12,cc:t.ink,track:t.dark?'rgba(255,255,255,0.1)':'#e6ebf1'}),tx(l,i*170-15,142,160,{size:13,weight:600,color:t.ink,align:'center'}));});return o;}],
  ['Progress bars','Labelled tracks',t=>{const o=[];[['Emergency fund',80],['Child education',55],['Retirement',30]].forEach(([l,p],i)=>{const y=i*54;o.push(tx(l,0,y,300,{size:13,weight:600,color:t.ink}),tx(p+'%',300,y,120,{size:13,color:t.sub,align:'right'}),box(0,y+24,420,10,{fill:t.dark?'rgba(255,255,255,0.1)':'#e6ebf1',r:5}),box(0,y+24,Math.round(420*p/100),10,{fill:t.acc,r:5}));});return o;}],
  ['KPI tiles','Number, change, sparkline',t=>{const o=[];[['₹4.2L','Invested','+12%'],['14.8%','XIRR','+1.9%'],['₹1.1L','Gain','+18%']].forEach(([n,l,c],i)=>{const x=i*176;o.push(box(x,0,160,120,{fill:t.card,stroke:t.cardS,sw:1,r:12}),tx(l,x+14,12,130,{size:11,color:t.sub}),tx(n,x+14,30,140,{font:'Instrument Serif',size:32,color:t.ink,lh:1.1}),tx('▲ '+c,x+14,70,80,{size:11,weight:600,color:t.acc}),CH(x+84,70,62,34,{kind:'line',data:'3,4,3.6,5,4.8,6',color:t.acc,lw:2,labels:''}));});return o;}]
 ]],
 tables:['Tables',[
  ['Data table','Header row and stripes',t=>[TBL('Fund | 1 yr | 3 yr | 5 yr\nLarge cap index | 14.2% | 12.8% | 13.5%\nFlexi cap | 16.9% | 15.1% | 14.7%\nShort duration debt | 7.4% | 6.9% | 7.1%\nGold ETF | 18.3% | 13.2% | 11.6%',0,0,520,{align:'right',hb:t.hb,bg1:t.bg1,bg2:t.bg2,tc:t.tc,bc:t.bc,firstBold:true})]],
  ['Feature comparison','Ticks and crosses',t=>[TBL('Feature | RupeeMetrics | Typical app\nFree forever | ✓ | ✗\nNo sign-up | ✓ | ✗\nFormula shown | ✓ | Sometimes\nSells your data | ✗ | Often',0,0,520,{align:'center',hb:t.hb,bg1:t.bg1,bg2:t.bg2,tc:t.tc,bc:t.bc,firstBold:true})]],
  ['Key facts','Two columns, no header',t=>[TBL('**Fund type** | Large cap index\n**Expense ratio** | 0.20%\n**Exit load** | None after 1 year\n**Min. SIP** | ₹500 a month',0,0,420,{head:false,zebra:true,bg1:t.bg1,bg2:t.bg2,tc:t.tc,bc:t.bc})]]
 ]],
 flows:['Flow & process',[
  ['Flowchart','Start, decide, act, finish',t=>{const a={stroke:t.line,sw:2};return [
   node('rect',140,0,180,48,'Start',t.acc,t.accInk,{r:24}),ARW(220,48,20,40,{...a,orient:'v'}),
   node('rect',130,88,200,60,'Check monthly budget',t.card,t.ink,{stroke:t.cardS,sw:1,lsz:13}),ARW(220,148,20,40,{...a,orient:'v'}),
   node('diamond',150,188,160,110,'Surplus?',t.navy,'#ffffff',{lsz:13}),
   ARW(310,233,90,20,a),tx('Yes',330,214,50,{size:11,color:t.sub}),node('rect',400,213,170,60,'Start or raise SIP',t.card,t.ink,{stroke:t.cardS,sw:1,lsz:13}),
   ARW(0,243,150,20,{...a,flx:true}),tx('No',90,224,40,{size:11,color:t.sub}),node('rect',-110,213,170,60,'Cut one expense',t.card,t.ink,{stroke:t.cardS,sw:1,lsz:13}),
   ARW(220,298,20,40,{...a,orient:'v'}),node('rect',140,338,180,48,'Review next month',t.acc,t.accInk,{r:24,lsz:13})];}],
  ['3-step chevrons','Arrow-shaped steps',t=>{const o=[];['Learn','Plan','Grow'].forEach((l,i)=>{o.push(SH('chevron',i*200,0,215,80,{fill:[t.acc,t.navy,t.acc3][i],lt:l,lcol:i===0?t.accInk:'#ffffff',lsz:17,lwt:700}),tx(['Understand the basics with plain-English guides.','Set goals and test them in the calculators.','Invest steadily and review once a year.'][i],i*200+20,96,170,{size:12,color:t.sub,lh:1.45}));});return o;}],
  ['Numbered steps','Circles joined by a line',t=>{const o=[box(30,29,540,2,{fill:t.line})];['Set a goal','Pick a fund','Start a SIP','Review yearly'].forEach((l,i)=>{const x=i*180;o.push(E(x,0,60,60,{fill:i===0?t.acc:t.card,stroke:t.acc,sw:2,lt:String(i+1),lcol:i===0?t.accInk:t.acc,lsz:20,lwt:700}),tx(l,x-30,72,120,{size:14,weight:600,color:t.ink,align:'center'}),tx('One line on what to do here.',x-35,96,130,{size:11,color:t.sub,align:'center'}));});return o;}],
  ['Vertical steps','Tall list with a spine',t=>{const o=[box(19,20,2,250,{fill:t.line})];['Check your emergency fund','Clear high-interest debt','Buy term and health cover','Invest for long-term goals'].forEach((l,i)=>{const y=i*84;o.push(E(0,y,40,40,{fill:t.acc,lt:String(i+1),lcol:t.accInk,lsz:15,lwt:700}),tx(l,60,y+2,400,{size:15,weight:600,color:t.ink}),tx('A short sentence explaining why this comes first.',60,y+26,400,{size:12,color:t.sub}));});return o;}],
  ['Cycle','Four stages that repeat',t=>{const o=[],c=[[150,0],[300,150],[150,300],[0,150]],L=['Earn','Save','Invest','Review'],a={style:'diag',stroke:t.line,sw:2.5};
   o.push(ARW(244,94,69,69,a),ARW(247,244,69,69,{...a,flx:true}),ARW(97,247,69,69,{...a,flx:true,fly:true}),ARW(94,97,69,69,{...a,fly:true}));
   c.forEach(([x,y],i)=>o.push(E(x,y,110,110,{fill:[t.acc,t.navy,t.acc3,t.acc2][i],lt:L[i],lcol:i===0||i===2?'#04140d':'#ffffff',lsz:16,lwt:700})));return o;}],
  ['Funnel','Narrowing stages',t=>{const o=[];['Visitors · 10,000','Calculator users · 3,200','Newsletter readers · 900','Clients · 60'].forEach((l,i)=>o.push(SH('trap',i*30,i*62,440-i*60,56,{fill:[t.acc,'#1f9d63',t.navy,t.acc3][i],lt:l,lcol:i===0||i===3?'#04140d':'#ffffff',lsz:13,lwt:600})));return o;}],
  ['Pyramid','Priorities from base up',t=>[SH('triangle',130,0,140,110,{fill:t.acc3,lt:'Equity',lcol:'#04140d',lsz:13,lva:'bottom',lp:10}),SH('trap',65,114,270,96,{fill:t.navy,lt:'Debt and gold',lcol:'#ffffff',lsz:13}),SH('trap',0,214,400,96,{fill:t.acc,lt:'Emergency fund and insurance',lcol:'#04140d',lsz:13})]],
  ['Flowchart shapes','Start, process, decision, data, document',t=>[node('rect',0,0,140,56,'Start / end',t.acc,t.accInk,{r:28,lsz:13}),node('rect',160,0,140,56,'Process',t.card,t.ink,{stroke:t.cardS,sw:1,lsz:13}),node('diamond',320,-12,110,80,'Decision',t.navy,'#ffffff',{lsz:12}),node('para',0,86,150,60,'Input / data',t.card,t.ink,{stroke:t.cardS,sw:1,lsz:13}),node('doc',170,86,130,66,'Document',t.card,t.ink,{stroke:t.cardS,sw:1,lsz:13,lva:'top',lp:14}),node('cylinder',330,80,90,80,'Data',t.acc2,'#ffffff',{lsz:12})]]
 ]],
 work:['Workflows',[
  ['Timeline','Milestones along a line',t=>{const o=[box(0,59,620,3,{fill:t.line,r:2})];[['Q1','Open account'],['Q2','First SIP'],['Q3','Add debt fund'],['Q4','Annual review']].forEach(([d,l],i)=>{const x=20+i*190,up=i%2===0;o.push(E(x,51,18,18,{fill:t.acc,stroke:t.dark?'#060b16':'#ffffff',sw:3}),tx(d,x-40,up?0:84,100,{font:'Geist Mono',size:11,color:t.acc,align:'center',upper:true,ls:.1}),tx(l,x-60,up?18:102,140,{size:13,weight:600,color:t.ink,align:'center'}));});return o;}],
  ['Roadmap','Phases as arrows',t=>{const o=[];[['Phase 1','Foundation · 0–6 months'],['Phase 2','Growth · 6–24 months'],['Phase 3','Freedom · 2 years +']].forEach(([p,l],i)=>{const f=[t.acc,'#1f9d63',t.dark?t.acc3:t.navy][i];o.push(SH('tag',i*196,0,206,74,{fill:f,lt:`**${p}**\n${l}`,lcol:t.dark||i<2?'#04140d':'#ffffff',lsz:12,lwt:400,lal:'left',lp:16}));});return o;}],
  ['Swimlanes','Who does what, step by step',t=>{const o=[],L=['Investor','Planner','Fund house'];L.forEach((l,i)=>{o.push(box(0,i*86,620,80,{fill:i%2?t.bg2:t.card,stroke:t.cardS,sw:1,r:8}),box(0,i*86,110,80,{fill:t.navy,r:8,lt:l,lcol:'#ffffff',lsz:13}));});
   const s=(x,lane,l)=>R(x,lane*86+16,120,48,{fill:t.bg1,stroke:t.acc,sw:1.5,r:8,lt:l,lcol:t.ink,lsz:12,lwt:500});
   o.push(s(130,0,'Shares goals'),s(290,1,'Builds the plan'),s(450,2,'Processes SIP'),s(450,0,'Gets statement'),ARW(250,40,40,86,{style:'elbow',stroke:t.line,sw:1.5}),ARW(410,126,40,86,{style:'elbow',stroke:t.line,sw:1.5}),ARW(500,64,20,108,{orient:'v',stroke:t.line,sw:1.5,fly:true}));return o;}],
  ['Gantt chart','Tasks across months',t=>{const o=[],M=['Jan','Feb','Mar','Apr','May','Jun'],cw=80,x0=150;M.forEach((m,i)=>o.push(tx(m,x0+i*cw,0,cw,{size:11,color:t.sub,align:'center'}),box(x0+i*cw,22,1,190,{fill:t.bc})));
   [['Research topics',0,2,t.acc],['Write issue',1,3,t.navy],['Design pages',2,4,t.acc3],['Publish and share',4,6,'#1f9d63']].forEach(([l,a,b,c],i)=>o.push(tx(l,0,36+i*44,140,{size:13,weight:600,color:t.ink}),box(x0+a*cw+4,32+i*44,(b-a)*cw-8,26,{fill:c,r:13})));return o;}],
  ['SWOT','Four boxes',t=>{const o=[],Q=[['Strengths','Free tools, plain English',t.acc],['Weaknesses','Small team, new brand',t.acc3],['Opportunities','First-time investors in India',t.acc2],['Threats','Big apps with ad budgets','#c0304a']];Q.forEach(([h,b,c],i)=>{const x=(i%2)*260,y=Math.floor(i/2)*150;o.push(box(x,y,250,140,{fill:t.card,stroke:c,sw:2,r:12}),tx(h,x+16,y+14,220,{size:16,weight:700,color:c}),tx(b,x+16,y+44,220,{size:13,color:t.sub,lh:1.45}));});return o;}],
  ['2×2 matrix','Risk against return',t=>{const o=[box(40,0,2,300,{fill:t.line}),box(40,298,360,2,{fill:t.line}),tx('Return →',300,306,100,{size:11,color:t.sub,align:'right'}),{...tx('Risk →',-60,30,100,{size:11,color:t.sub,align:'right'}),rot:-90}];[['FDs',70,230],['Debt funds',130,190],['Hybrid',210,140],['Equity',300,60]].forEach(([l,x,y],i)=>o.push(E(x,y,18,18,{fill:[t.acc3,t.acc2,'#1f9d63',t.acc][i]}),tx(l,x+24,y,120,{size:13,weight:600,color:t.ink})));return o;}],
  ['Org chart','One lead, three teams',t=>{const o=[node('rect',190,0,180,56,'**Harish**\nFounder',t.navy,'#ffffff',{lsz:13,lwt:400})];['Content','Tools','Community'].forEach((l,i)=>{o.push(node('rect',i*200+10,120,160,50,l,t.card,t.ink,{stroke:t.cardS,sw:1,lsz:13}));});
   o.push(ARW(90,56,190,64,{style:'elbow',orient:'v',stroke:t.line,sw:1.5,head:'none',flx:true}),ARW(278,56,4,64,{orient:'v',stroke:t.line,sw:1.5,head:'none'}),ARW(280,56,190,64,{style:'elbow',orient:'v',stroke:t.line,sw:1.5,head:'none'}));return o;}],
  ['Mind map','Idea in the middle',t=>{const lines=[],nodes=[],B=[['Budget',0,0],['Insurance',450,0],['Investing',0,256],['Taxes',450,256],['Debt',0,128],['Goals',450,128]];
   B.forEach(([l,x,y])=>{nodes.push(R(x,y,130,44,{fill:t.card,stroke:t.acc,sw:1.5,r:22,lt:l,lcol:t.ink,lsz:13}));const left=x<290,bx=left?x+130:x,by=y+22,ex=left?222:358,ey=150;
    lines.push(ARW(Math.min(bx,ex),Math.min(by,ey),Math.max(4,Math.abs(ex-bx)),Math.max(4,Math.abs(ey-by)),{style:Math.abs(ey-by)<8?'straight':'curve',head:'none',stroke:t.line,sw:1.5,flx:bx>ex,fly:by>ey}));});
   return [...lines,...nodes,E(210,110,160,80,{fill:t.acc,lt:'Financial\nwellbeing',lcol:t.accInk,lsz:15,lwt:700})];}],
  ['Venn diagram','Where three things overlap',t=>[E(0,0,200,200,{fill:rgba(t.acc,.45),lt:'Safety',lcol:t.ink,lva:'top',lp:40,lsz:14}),E(120,0,200,200,{fill:rgba(t.acc2,.45),lt:'Growth',lcol:t.ink,lva:'top',lp:40,lsz:14}),E(60,100,200,200,{fill:rgba(t.acc3,.45),lt:'Liquidity',lcol:t.ink,lva:'bottom',lp:40,lsz:14}),tx('Balanced\nportfolio',110,118,100,{size:11,weight:700,color:t.ink,align:'center',lh:1.2})]],
  ['Kanban board','To do, doing, done',t=>{const o=[];['To do','Doing','Done'].forEach((h,i)=>{const x=i*200;o.push(box(x,0,186,260,{fill:t.card,stroke:t.cardS,sw:1,r:12}),tx(h,x+14,12,150,{size:14,weight:700,color:t.ink}));[['Write cover story','Pick chart'],['Design page 3'],['Send issue 01']][i].forEach((c,j)=>o.push(box(x+12,44+j*62,162,52,{fill:t.bg1,stroke:t.bc,sw:1,r:8,lt:c,lcol:t.tc,lsz:12,lwt:500,lal:'left'})));});return o;}],
  ['Before / after','Two-way comparison',t=>[box(0,0,260,170,{fill:t.dark?'#2a1520':'#fdf0f2',stroke:'#f1bcc6',sw:1,r:12}),tx('Before',18,16,220,{size:16,weight:700,color:'#c0304a'}),tx('• Savings sit idle\n• No emergency fund\n• Random tips from friends',18,48,230,{size:13,color:t.sub,lh:1.6}),SH('arrow',275,60,50,46,{fill:t.acc}),box(340,0,260,170,{fill:t.dark?'#10271e':'#ebf7f0',stroke:'#a6dcbf',sw:1,r:12}),tx('After',358,16,220,{size:16,weight:700,color:t.acc}),tx('• Automatic SIP every month\n• Six months of expenses aside\n• One written plan',358,48,230,{size:13,color:t.sub,lh:1.6})]]
 ]],
 boxes:['Containers',[
  ['Card','Title, line, body',t=>[box(0,0,320,180,{fill:t.card,stroke:t.cardS,sw:1,r:14,ef:{sh:{d:10,a:90,b:28,c:'#060b16',o:.18}}}),tx('Card title',20,18,280,{size:17,weight:700,color:t.ink}),L(20,52,280,{stroke:t.bc,sw:1}),tx('Use cards to group one idea: a figure, a tip or a short story.',20,64,280,{size:13,color:t.sub,lh:1.5})]],
  ['Panel with header','Coloured title strip',t=>[box(0,0,320,200,{fill:t.card,stroke:t.cardS,sw:1,r:14}),box(0,0,320,48,{fill:t.navy,r:14}),box(0,30,320,18,{fill:t.navy}),tx('Panel heading',18,13,280,{size:15,weight:700,color:'#ffffff'}),tx('Body text goes here. Keep it to two or three short lines.',18,64,284,{size:13,color:t.sub,lh:1.5})]],
  ['Info box','Neutral note with icon',t=>[box(0,0,420,84,{fill:t.dark?'#13213a':'#eef4ff',stroke:'#7fb2ff',sw:1,r:12}),I('info',16,24,30,'#3f7fe0'),tx('**Good to know.** Returns shown are past returns, not a promise of future returns.',62,18,340,{size:13,color:t.ink,lh:1.5})]],
  ['Tip box','Green highlight',t=>[box(0,0,420,84,{fill:t.dark?'#10271e':'#ebf7f0',stroke:'#a6dcbf',sw:1,r:12}),I('lightbulb',16,24,30,C.greenD),tx('**Tip.** Start a SIP on the 5th, a few days after salary day, so it never bounces.',62,18,340,{size:13,color:t.ink,lh:1.5})]],
  ['Warning box','Amber caution',t=>[box(0,0,420,84,{fill:t.dark?'#2b220f':'#fff6e6',stroke:'#f0c46b',sw:1,r:12}),I('triangle-alert',16,24,30,'#c87a0c'),tx('**Watch out.** Schemes that promise fixed high returns are usually too good to be true.',62,18,340,{size:13,color:t.ink,lh:1.5})]],
  ['Section frame','Dashed area with a label',t=>[box(0,12,480,220,{fill:'transparent',stroke:t.line,sw:1.5,r:16}),box(20,0,150,26,{fill:t.dark?'#060b16':'#ffffff',r:13,stroke:t.line,sw:1,lt:'Section label',lcol:t.sub,lsz:11,lfont:'Geist Mono',lwt:500})]],
  ['Two columns','Side-by-side boxes',t=>[0,1].map(i=>box(i*250,0,236,200,{fill:t.card,stroke:t.cardS,sw:1,r:12,lt:`**Column ${i+1}**\nWrite one idea here.`,lcol:t.ink,lsz:14,lwt:400,lal:'left',lva:'top',lp:18}))],
  ['Three cards','Equal tiles in a row',t=>[0,1,2].map(i=>box(i*176,0,164,150,{fill:t.card,stroke:t.cardS,sw:1,r:12,lt:`**Point ${i+1}**\nShort supporting line.`,lcol:t.ink,lsz:13,lwt:400,lal:'left',lva:'top',lp:16}))],
  ['Phone frame','For app screenshots',t=>[box(0,0,220,440,{fill:'#0b0f17',r:36,stroke:'#2a3346',sw:2,ef:{sh:{d:18,a:90,b:40,c:'#000000',o:.35}}}),box(10,10,200,420,{fill:t.dark?'#1b2433':'#e9eef5',r:28,name:'Screen (drop a screenshot here)'}),box(80,18,60,16,{fill:'#0b0f17',r:8})]],
  ['Browser window','For website screenshots',t=>[box(0,0,520,320,{fill:t.dark?'#1b2433':'#ffffff',stroke:t.bc,sw:1,r:12,ef:{sh:{d:14,a:90,b:36,c:'#060b16',o:.2}}}),box(0,0,520,36,{fill:t.dark?'#232d40':'#eef1f5',r:12}),box(0,24,520,12,{fill:t.dark?'#232d40':'#eef1f5'}),E(14,13,10,10,{fill:'#ff6159'}),E(30,13,10,10,{fill:'#ffbd2e'}),E(46,13,10,10,{fill:'#28c941'}),box(120,8,280,20,{fill:t.dark?'#1b2433':'#ffffff',r:10,lt:'rupeemetrics.com',lcol:t.sub,lsz:10,lwt:400})]],
  ['Quote card','Large quotation',t=>[box(0,0,460,170,{fill:t.card,stroke:t.cardS,sw:1,r:16}),I('quote',22,20,34,t.acc),tx('*Do not save what is left after spending; spend what is left after saving.*',70,22,370,{size:22,color:t.ink,lh:1.3,acc:{color:t.ink}}),tx('— A rule worth repeating',70,124,370,{size:12,color:t.sub})]],
  ['Badge','Seal with a word',t=>[SH('seal',0,0,110,110,{fill:t.acc3,lt:'NEW',lcol:'#04140d',lsz:18,lwt:700,ef:{sh:{d:8,a:90,b:16,c:'#060b16',o:.25}}})]]
 ]],
 slides:['Slide elements',[
  ['Title and subtitle','Top of a slide',t=>[tx('Kicker label',0,0,400,{font:'Geist Mono',size:12,color:t.acc,upper:true,ls:.14}),tx('A clear slide *headline*',0,24,640,{size:44,weight:700,color:t.ink,lh:1.05,ls:-.02,acc:{color:t.acc}}),tx('One line that says why this slide matters.',0,80,560,{size:18,color:t.sub})]],
  ['Bullet list','Points with dots',t=>[tx('• First point, short and concrete\n• Second point with a number: 12%\n• Third point that ends with an action',0,0,460,{size:17,color:t.ink,lh:1.8})]],
  ['Numbered list','Ordered points',t=>[tx('1.  Build an emergency fund\n2.  Buy term and health cover\n3.  Start a monthly SIP\n4.  Review once a year',0,0,460,{size:17,color:t.ink,lh:1.8})]],
  ['Checklist','Ticks with text',t=>{const o=[];['Emergency fund in place','Nominee added to every account','Term cover at 10× income'].forEach((l,i)=>o.push(E(0,i*40,26,26,{fill:t.acc}),I('check',4,i*40+4,18,t.accInk,{sw:3}),tx(l,40,i*40+2,380,{size:15,color:t.ink})));return o;}],
  ['Pros and cons','Two lists side by side',t=>{const o=[tx('Pros',0,0,200,{size:16,weight:700,color:t.acc}),tx('Cons',280,0,200,{size:16,weight:700,color:'#c0304a'})];['Low cost','Automatic','Diversified'].forEach((l,i)=>o.push(I('circle-check',0,34+i*34,22,t.acc),tx(l,32,35+i*34,220,{size:14,color:t.ink})));['Market ups and downs','Needs patience','Exit load early'].forEach((l,i)=>o.push(I('circle-x',280,34+i*34,22,'#c0304a'),tx(l,312,35+i*34,220,{size:14,color:t.ink})));return o;}],
  ['Agenda','Numbered sections',t=>{const o=[tx('Agenda',0,0,300,{size:28,weight:700,color:t.ink})];['Where the markets stand','The big debate','What it means for you','Questions'].forEach((l,i)=>o.push(tx('0'+(i+1),0,54+i*44,40,{font:'Geist Mono',size:14,weight:600,color:t.acc}),tx(l,48,52+i*44,420,{size:17,color:t.ink}),L(0,86+i*44,460,{stroke:t.bc})));return o;}],
  ['Icon features','Three ideas with icons',t=>{const o=[];[['shield-check','Protect','Insurance before investing.'],['piggy-bank','Save','Six months of expenses aside.'],['trending-up','Grow','Steady SIPs for the long run.']].forEach(([ic,h,b],i)=>{const x=i*190;o.push(E(x,0,56,56,{fill:t.soft}),I(ic,x+14,14,28,t.acc),tx(h,x,70,170,{size:16,weight:700,color:t.ink}),tx(b,x,96,170,{size:13,color:t.sub,lh:1.45}));});return o;}],
  ['Big numbers','Three headline figures',t=>{const o=[];[['17','Calculators'],['163','Careers'],['0','Sign-ups']].forEach(([n,l],i)=>o.push(tx(n,i*190,0,170,{font:'Instrument Serif',size:64,color:t.acc,lh:1}),tx(l,i*190,70,170,{size:14,weight:600,color:t.ink})));return o;}],
  ['Section divider','Big number and title',t=>[tx('02',0,0,200,{font:'Instrument Serif',size:120,color:t.acc,lh:1}),L(0,130,120,{stroke:t.acc,sw:3}),tx('The big debate',0,146,520,{size:40,weight:700,color:t.ink,lh:1.1})]],
  ['Profile card','Photo spot, name, role',t=>[box(0,0,300,110,{fill:t.card,stroke:t.cardS,sw:1,r:14}),E(18,18,74,74,{fill:t.soft,stroke:t.acc,sw:2}),I('user',36,36,38,t.acc),tx('Harish Kumar Pulibanti',108,30,180,{size:15,weight:700,color:t.ink}),tx('Founder, RupeeMetrics',108,54,180,{size:12,color:t.sub})]],
  ['Rating stars','Five-star score',t=>[0,1,2,3,4].map(i=>SH('star',i*40,0,34,34,{fill:i<4?t.acc3:(t.dark?'#2a3346':'#dfe5ee')}))],
  ['Contact block','Thank-you slide footer',t=>[tx('Thank *you.*',0,0,400,{size:48,weight:700,color:t.ink,acc:{color:t.acc}}),I('globe',0,80,20,t.acc),tx('rupeemetrics.com',30,80,240,{size:15,color:t.ink}),I('mail',0,112,20,t.acc),tx('contact@rupeemetrics.com',30,112,280,{size:15,color:t.ink})]],
  ['Source line','Small print for data',t=>[tx('Source: AMFI data as of 31 Oct 2026. Past performance does not guarantee future returns.',0,0,520,{size:10,color:t.sub,lh:1.4})]]
 ]]
};
let diagCat='charts';
function diagPreview(fn){
 const t=TH();let els;try{els=fn(t);}catch(e){return '';}
 const b=bbox(els),sc=Math.min(126/Math.max(1,b.w),78/Math.max(1,b.h));
 return `<div class="dprev" style="background:${esc(page().bg.color)}"><div style="position:absolute;left:50%;top:50%;width:${b.w}px;height:${b.h}px;transform:translate(-50%,-50%) scale(${sc});transform-origin:50% 50%">${els.map(e=>elHTML({...e,x:e.x-b.x,y:e.y-b.y},{images:{}},false)).join('')}</div></div>`;
}
function diagDrawer(){
 return `<h3>Diagrams and slide parts</h3><div class="hint">Colours follow the page: they come out light on dark pages and dark on light ones. Everything stays editable; double-click any box to change its words.</div>
 <div class="chips" style="margin-bottom:12px">${Object.entries(DIAG).map(([k,v])=>`<button class="chip${k===diagCat?' on':''}" data-dcat="${k}">${v[0]}</button>`).join('')}</div>
 <div class="grid2">${DIAG[diagCat][1].map((d,i)=>`<button class="tpl" data-diag="${i}">${diagPreview(d[2])}<span><b style="display:block;font-weight:600">${d[0]}</b><small style="color:var(--muted)">${d[1]}</small></span></button>`).join('')}</div>`;
}
function insertDiagram(i){
 const d=DIAG[diagCat][1][i];const els=d[2](TH());const g=uid();els.forEach(e=>{e.g=g;});placeNew(els);
 toast(`Added ${d[0].toLowerCase()} as one group. Double-click inside to edit a part.`);
}

/* תווים, צליל ומטרונום */
const INF=99;

/* ---------- תווים ---------- */
const SP=[0,56,38,32,30,26,24,22,20.5], BL=[0,0,1,1,2,2,2,2,3], POS={c:-8,h:-4,t:4,s:12,f:20,b:28}, CC='currentColor';
const NS=(t,a,c='')=>'<'+t+Object.entries(a).map(([k,v])=>` ${k}="${v}"`).join('')+'>'+c+'</'+t+'>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function drawStaff(el,st,names){
  const W=Math.max(240,el.clientWidth-20), CL=20, flat=[], simple=st.every(s=>s.reps===1), wd=(q,n)=>SP[n]*Math.pow(q.d,.8)*(q.z?1.35:1);let idx=0;
  st.forEach((s,si)=>s.beats.forEach((b,j)=>{const rep=s.reps>1,B={b,si,i:idx,rs:rep&&j===0,re:rep&&j===s.beats.length-1,
      lab:j?'':[s.label,s.reps===INF?'∞':rep?'×'+s.reps:''].filter(Boolean).join(' ')};idx+=b.x.length;
    B.w=10+(B.rs?14:0)+(B.re?12:0)+b.x.reduce((a,x)=>a+wd(x,b.n)+(x.g?x.g*9+3:0),0);flat.push(B)}));
  const lines=[];let row=[],w=0;flat.forEach(B=>{if(row.length&&w+B.w>W-CL-10){lines.push(row);row=[];w=0}row.push(B);w+=B.w});lines.push(row);
  const long=st.some(s=>s.label), up=long?62:54, H=68+up;let out='',pf=9,count=0;
  const L=(d,sw=1,x={})=>NS('path',{d,stroke:CC,fill:'none','stroke-width':sw,...x}), dot=(cx,cy)=>NS('circle',{cx,cy,r:1.7}), oval=(cx,cy,rx,ry)=>NS('ellipse',{cx,cy,rx,ry,transform:`rotate(-20 ${cx} ${cy})`});
  lines.forEach((ln,li)=>{
    const y0=li*H+up, by=y0-30, tot=ln.reduce((a,B)=>a+B.w,0), f=Math.min((W-CL-10)/tot,1.9,li===lines.length-1&&li?pf:9);pf=f;let x=CL;
    for(let k=0;k<5;k++)out+=L(`M0 ${y0+k*8}H${CL+tot*f+8}`,1,{opacity:.45});
    out+=L(`M6 ${y0+8}V${y0+24}M12 ${y0+8}V${y0+24}`,3.5);
    ln.forEach(B=>{
      const sx=x,n=B.b.n,it=[];let g='';x+=6;
      if(B.lab)g+=NS('text',{x:x-3,y:by-(long?17:13),'font-size':long?15:16,class:'lab'},esc(B.lab));
      if(B.rs){g+=L(`M${x-2} ${y0}V${y0+32}`,3.5)+L(`M${x+3} ${y0}V${y0+32}`)+dot(x+7.5,y0+12)+dot(x+7.5,y0+20);x+=14}
      B.b.x.forEach((q,j)=>{
        if(q.g)x+=q.g*9+3;
        const nx=x+7,ys=[...q.v].map(v=>y0+POS[v]),lo=Math.max(...ys),lv=Math.max(0,BL[n]-Math.floor(Math.log2(q.d)));
        let c=NS('rect',{class:'col',x:nx-9,y:by-4,width:q.z?30:18,height:92,rx:5});
        if(q.z){[0,11].forEach(o=>{it.push({x:nx+o-1.6,l:lv+1});c+=oval(nx+o,lo,3.9,2.8)+L(`M${nx+o+3.2} ${lo-1}V${by}`,1.2)+NS('text',{x:nx+o,y:y0+51,'font-size':14,'text-anchor':'middle',class:q.h},q.h.toLowerCase())})}
        else{
          it.push({x:nx,l:lv});
          [...q.v].forEach(v=>{const y=y0+POS[v];c+=v==='c'||v==='h'?L(`M${nx-4.5} ${y-4}l9 8m0-8l-9 8`,2)+(v==='c'?L(`M${nx-9} ${y}H${nx+9}`,1,{opacity:.6}):''):oval(nx,y,5.3,3.8)});
          c+=L(`M${nx+4.8} ${lo-1}V${by}`,1.4);
          if(q.a)c+=L(`M${nx-4} ${by-11}l10 3.5l-10 3.5`,1.8);
          if(q.g){const gh=swap(q.h),gy=y0+POS.s,gx=[];for(let k=q.g;k>0;k--){const a=nx-4-k*9;gx.push(a);c+=oval(a,gy,3.4,2.5)+L(`M${a+3} ${gy}V${gy-18}`)+NS('text',{x:a,y:y0+51,'font-size':14,'text-anchor':'middle',class:gh},gh.toLowerCase())}
            c+=q.g===1?L(`M${gx[0]+3} ${gy-18}q1 5 5 7M${gx[0]-2} ${gy-8}l9 -6`):L(`M${gx[0]+3} ${gy-17}H${gx[1]+3}M${gx[0]+3} ${gy-13}H${gx[1]+3}`,2)}
          c+=NS('text',{x:nx,y:y0+51,'font-size':16,'text-anchor':'middle',class:names?'':q.h},names?names[j]:q.h)}
        g+=NS('g',{class:'n','data-i':B.i+j,'data-l':li},c);x+=wd(q,n)*f});
      /* קורות: הראשונה לאורך כל הפעמה, השאר רק מעל התווים הקצרים */
      if(!names&&it.length>1){const e=o=>o.x+4.8;for(let k=1;k<=4;k++)for(let a=0;a<it.length;a++){if(it[a].l<k)continue;let z=a;while(z+1<it.length&&it[z+1].l>=k)z++;
        const yy=by+(k-1)*6+1.8,x1=e(it[a])-.7,x2=z>a?e(it[z])+.7:a?e(it[a])-9:e(it[a])+9;g+=L(`M${x1} ${yy}H${x2}`,3.6);a=z}}
      if(!names&&[3,5,6,7].includes(n))g+=NS('text',{x:(it[0].x+it[it.length-1].x)/2+4,y:by-13,'font-size':15,'text-anchor':'middle',class:'tup'},n);
      x=sx+B.w*f;count++;
      if(B.re||B===flat[flat.length-1]&&!names)g+=L(`M${x+5} ${y0}V${y0+32}`,3.5)+L(`M${x} ${y0}V${y0+32}`)+dot(x-4.5,y0+12)+dot(x-4.5,y0+20);
      else if(simple&&count%4===0&&!names)g+=L(`M${x+2} ${y0}V${y0+32}`);
      out+=NS('g',{class:'bt','data-s':B.si},g)})});
  const h=lines.length*H-6, say=names?'מקום התופים בחמשה':'תווים: '+st.map(s=>(s.label?s.label+' ':'')+s.beats.map(b=>b.x.map(q=>(q.g?'('+swap(q.h).toLowerCase().repeat(q.g)+')':'')+(q.z?q.h.toLowerCase().repeat(2):q.h)).join('')).join(' ')+(s.reps===INF?' ∞':s.reps>1?' ×'+s.reps:'')).join(', ');
  el.innerHTML=`<svg viewBox="0 0 ${W} ${h}" height="${h}" role="img" aria-label="${esc(say)}" fill="currentColor">${out}</svg>`;
}

/* ---------- צליל ---------- */
let ac,out,noise,bpm=60,run=null,timer=0,raf=0,vis=[],lock=null;const snd={d:true,c:true};
function audio(){
  if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  const comp=ac.createDynamicsCompressor();out=ac.createGain();out.gain.value=.72;out.connect(comp);comp.connect(ac.destination);
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
}
function env(t,g,len){const a=ac.createGain();a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0008,t+len);a.connect(out);return a}
function nz(t,g,len,type,fr){const s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=noise;f.type=type;f.frequency.value=fr;s.connect(f);f.connect(env(t,g,len));s.start(t,Math.random()*.4,len+.02)}
function tone(t,g,len,f1,f2,type='sine',sw=.06){const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+sw);o.connect(env(t,g,len));o.start(t);o.stop(t+len+.02)}
const VOICE={s:(t,g,h)=>{nz(t,g*.75,.13,'highpass',h==='L'?1500:1800);tone(t,g*.5,.09,h==='L'?250:270,h==='L'?176:188,'triangle')},
  t:(t,g)=>{tone(t,g*1.1,.3,290,178);nz(t,g*.15,.03,'lowpass',2500)},f:(t,g)=>{tone(t,g*1.2,.42,170,94);nz(t,g*.15,.03,'lowpass',1800)},
  b:(t,g)=>{tone(t,Math.max(g,.75)*1.3,.24,150,50,'sine',.07);nz(t,g*.2,.02,'lowpass',3000)},h:(t,g)=>{nz(t,g*.7,g>.8?.1:.05,'highpass',7500);nz(t,g*.25,.03,'bandpass',4200)},c:(t,g)=>{nz(t,g*.5,.9,'highpass',5200);nz(t,g*.3,.25,'bandpass',3400)}};
function hit(e,at){
  if(e.c!==undefined){if(snd.c)tone(at,e.c?.5:.32,.045,e.c?1900:1250,e.c?1800:1200,'square',.02);vis.push({at,q:1});return}
  const x=e.x;if(snd.d){
    if(x.z){VOICE.s(at,.34,x.h);VOICE.s(at+30/bpm/e.n,.34,x.h)}
    else{const g=x.a?1:x.h==='B'?.8:.42;for(let k=x.g;k>0;k--)VOICE.s(Math.max(ac.currentTime,at-.034*k),.26,swap(x.h));[...x.v].forEach(v=>VOICE[v](at,g,x.h))}}
  vis.push({at,i:e.i});
}
/* רשימת אירועים ללולאה אחת. only: רק שלב אחד, למצב אינסוף */
function build(st,only){const l=[];let t=0,i0=0;
  (st||[]).forEach((s,si)=>{const cnt=s.beats.reduce((a,b)=>a+b.x.length,0);if(only===undefined||only===si){const R=s.reps===INF?1:s.reps;
    for(let r=0;r<R;r++){let i=i0;s.beats.forEach(b=>{b.x.forEach(x=>l.push({t:t+x.o/b.n,i:i++,x,n:b.n}));t++})}}i0+=cnt});
  const len=t||4,per=len%4===0?4:len;for(let q=0;q<len;q++)l.push({t:q,c:q%per===0?1:0});
  return{l:l.sort((a,b)=>a.t-b.t),len}}
function tick(){
  const ahead=document.hidden?1.6:.14;
  for(let guard=0;guard<400;guard++){const e=run.l[run.ix],b=run.off+e.t;let at=run.at+(b-run.b)*60/bpm;
    if(at>ac.currentTime+ahead)break;if(at<ac.currentTime-.15)at=ac.currentTime+.03;
    if(run.say!==undefined){vis.push({at,s:run.say});run.say=undefined}
    hit(e,at);run.at=at;run.b=b;
    if(++run.ix>=run.l.length){run.ix=0;run.off+=run.len;if(run.next!==undefined){Object.assign(run,build(run.st,run.next),{say:run.next});run.next=undefined}}}
}
let lit=null,line='',bt=0;
function paint(){
  const now=ac.currentTime-(ac.outputLatency||0);let v;
  while(vis.length&&vis[0].at<=now){const e=vis.shift();if(e.s!==undefined)onStage(e.s);else if(e.q){$('play').classList.add('beat');clearTimeout(bt);bt=setTimeout(()=>$('play').classList.remove('beat'),90)}else v=e}
  if(v){lit?.classList.remove('on');lit=$('staff').querySelector(`[data-i="${v.i}"]`);if(lit){lit.classList.add('on');if(lit.dataset.l!==line){line=lit.dataset.l;const r=lit.getBoundingClientRect();if(r.bottom>innerHeight-$('dock').offsetHeight||r.top<0)lit.scrollIntoView({block:'center',behavior:'smooth'})}}}
  raf=requestAnimationFrame(paint);
}
async function start(st,only){
  audio();try{await ac.resume()}catch{}
  run={...build(st,only),st,ix:0,off:0,b:0,at:ac.currentTime+.12};vis=[];line='';
  clearInterval(timer);timer=setInterval(tick,25);tick();cancelAnimationFrame(raf);paint();
  $('pico').setAttribute('d','M6 5h12v14H6z');$('play').setAttribute('aria-label','עצור');
  try{lock=await navigator.wakeLock?.request('screen')}catch{}
}
function stop(){
  if(!run)return;run=null;clearInterval(timer);cancelAnimationFrame(raf);vis=[];lit?.classList.remove('on');lit=null;$('play').classList.remove('beat');
  out.gain.setValueAtTime(0,ac.currentTime);out.gain.setValueAtTime(.72,ac.currentTime+.2);
  $('pico').setAttribute('d','M7 4l13 8-13 8z');$('play').setAttribute('aria-label','נגן');try{lock?.release()}catch{}lock=null;
}

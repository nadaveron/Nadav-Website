/* תווים, צליל ומטרונום */
const INF=99;

/* ---------- תווים ---------- */
const SP=[0,56,38,32,30,26,24,22,20.5,,,,20.5], BL=[0,0,1,1,2,2,2,2,3,,,,3], POS={c:-8,h:-4,r:0,t:4,m:8,s:12,x:12,f:20,b:28}, CC='currentColor';
const NS=(t,a,c='')=>'<'+t+Object.entries(a).map(([k,v])=>` ${k}="${v}"`).join('')+'>'+c+'</'+t+'>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const drawRest=(d,x,y,L,dot)=>d>.6?L(`M${x-2} ${y-9}l4.5 6q-4.5 3 1 8q-6-1.5-2 4.5`,1.8):dot(x-2.5,y-4)+(d<.3?dot(x-3.5,y+1):'')+L(`M${x-2.5} ${y-3.5}q3 .5 5-2l-3.5 12`,1.3);
/* קול הרגליים: מקלות למטה, הייהט ברגל מתחת לחמשה. at(u) = מקום אופקי של רגע בתוך הפעמה */
function drawFeet(f,at,y0,L,dot,oval){
  const on=[...new Set(f.map(e=>e.t))].sort((a,b)=>a-b), yb=y0+61, FY={b:28,p:38};let g='';
  const rest=(d,x)=>drawRest(d,x,y0+36,L,dot);
  if(!on.length)return NS('g',{class:'rest'},rest(1,at(0)));
  if(on[0]>.01)g+=NS('g',{class:'rest'},rest(on[0],at(0)));
  const nt=on.map((t,i)=>{const d=(on[i+1]??1)-t,l=d>.99||Math.abs(d-2/3)<.02?0:d>.3?1:2,x=at(t),vs=f.filter(e=>e.t===t).map(e=>e.v);
    vs.forEach(v=>{const y=y0+FY[v];g+=v==='p'?L(`M${x-4.5} ${y-4}l9 8m0-8l-9 8`,2):oval(x,y,5.3,3.8)});
    g+=L(`M${x-4.8} ${y0+Math.min(...vs.map(v=>FY[v]))+1}V${yb}`,1.4)+(Math.abs(d-.75)<.02?dot(x+9,y0+FY[vs[0]]-3):'');return{x:x-4.8,l}});
  for(let k=1;k<=2;k++)for(let a=0;a<nt.length;a++){if(nt[a].l<k)continue;let z=a;while(z+1<nt.length&&nt[z+1].l>=k)z++;const y=yb-(k-1)*6-1.8;
    if(z>a)g+=L(`M${nt[a].x-.7} ${y}H${nt[z].x+.7}`,3.4);
    else if(nt[a-1]?.l>0)g+=L(`M${nt[a].x-8} ${y}H${nt[a].x+.7}`,3.4);
    else if(nt[a+1]?.l>0)g+=L(`M${nt[a].x-.7} ${y}H${nt[a].x+8}`,3.4);
    else g+=L(`M${nt[a].x} ${y+1.8}q1-6 7-9q2-3 .5-8`,1.7);a=z}
  return g}
function drawStaff(el,st,names,only){
  const W=Math.max(240,el.clientWidth-20), CL=20, flat=[], simple=st.every(s=>s.reps===1), feet=st.some(s=>s.beats.some(b=>b.f)), wd=(q,n)=>names?50:SP[n]*Math.pow(q.d,.8)*(q.z?1.35:1)*(feet&&n===1?1.3:1);let idx=0;
  st.forEach((s,si)=>s.beats.forEach((b,j)=>{const rep=s.reps>1,B={b,si,i:idx,rs:rep&&j===0,re:rep&&j===s.beats.length-1,
      lab:j?'':[s.label,s.reps===INF?'∞':rep?'×'+s.reps:''].filter(Boolean).join(' ')};idx+=b.x.length;
    B.w=10+(b.r?SP[b.n]*Math.pow(b.r,.8):0)+(B.rs?14:0)+(B.re?12:0)+b.x.reduce((a,x)=>a+wd(x,b.n)+(x.g?x.g*9+3:0),0);if(only===undefined||only===si)flat.push(B)}));
  const lines=[];let row=[],w=0;flat.forEach(B=>{if(row.length&&w+B.w>W-CL-10){lines.push(row);row=[];w=0}row.push(B);w+=B.w});lines.push(row);
  const long=st.some(s=>s.label||s.beats.some(b=>b.x.some(q=>q.lab))), up=long?62:54, ty=feet?82:51, H=68+up+(feet?31:0);let out='',pf=9,count=0;
  const rest=(d,x,y)=>drawRest(d,x,y+36,L,dot), L=(d,sw=1,x={})=>NS('path',{d,stroke:CC,fill:'none','stroke-width':sw,...x}), dot=(cx,cy)=>NS('circle',{cx,cy,r:1.7}), oval=(cx,cy,rx,ry)=>NS('ellipse',{cx,cy,rx,ry,transform:`rotate(-20 ${cx} ${cy})`});
  lines.forEach((ln,li)=>{
    const y0=li*H+up, by=y0-30, tot=ln.reduce((a,B)=>a+B.w,0), f=Math.min((W-CL-10)/tot,1.9,li===lines.length-1&&li?pf:9);pf=f;let x=CL;
    for(let k=0;k<5;k++)out+=L(`M0 ${y0+k*8}H${CL+tot*f+8}`,1,{opacity:.45});
    out+=L(`M6 ${y0+8}V${y0+24}M12 ${y0+8}V${y0+24}`,3.5);
    ln.forEach(B=>{
      const sx=x,n=B.b.n,it=[],pin=[];let g='';x+=6;
      if(B.lab)g+=NS('text',{x:x-3,y:by-(long?17:13),'font-size':long?15:16,class:'lab'},esc(B.lab));
      if(B.rs){g+=L(`M${x-2} ${y0}V${y0+32}`,3.5)+L(`M${x+3} ${y0}V${y0+32}`)+dot(x+7.5,y0+12)+dot(x+7.5,y0+20);x+=14}
      if(B.b.r){pin.push([0,x+7]);g+=NS('g',{class:'rest'},rest(B.b.r/n,x+7,y0-16));x+=SP[n]*Math.pow(B.b.r,.8)*f}
      B.b.x.forEach((q,j)=>{
        if(q.g)x+=q.g*9+3;
        const nx=x+7,ys=[...q.v].map(v=>y0+(v==='p'?38:POS[v])),lo=Math.max(...ys),lv=Math.max(0,BL[n]-Math.floor(Math.log2(q.d)));
        pin.push([q.o/n,nx]);let c=NS('rect',{class:'col',x:nx-9,y:by-4,width:q.z?30:18,height:ty+41,rx:5});
        if(q.z){[0,11].forEach(o=>{it.push({x:nx+o-1.6,l:lv+1});c+=oval(nx+o,lo,3.9,2.8)+L(`M${nx+o+3.2} ${lo-1}V${by}`,1.2)+NS('text',{x:nx+o,y:y0+ty,'font-size':14,'text-anchor':'middle',class:q.h},q.h.toLowerCase())})}
        else{
          it.push({x:nx,l:lv});
          [...q.v].forEach(v=>{const y=y0+(v==='p'?38:POS[v]);c+='chprx'.includes(v)?L(`M${nx-4.5} ${y-4}l9 8m0-8l-9 8`,2)+(v==='c'?L(`M${nx-9} ${y}H${nx+9}`,1,{opacity:.6}):''):oval(nx,y,5.3,3.8)});
          c+=L(`M${nx+4.8} ${lo-1}V${by}`,1.4);
          if(q.lab)c+=NS('text',{x:nx-6,y:by-17,'font-size':15,class:'lab'},esc(q.lab));
          if(q.a)c+=L(`M${nx-4} ${by-11}l10 3.5l-10 3.5`,1.8);
          if(q.g){const gh=swap(q.h),gy=y0+POS.s,gx=[];for(let k=q.g;k>0;k--){const a=nx-4-k*9;gx.push(a);c+=oval(a,gy,3.4,2.5)+L(`M${a+3} ${gy}V${gy-18}`)+NS('text',{x:a,y:y0+ty,'font-size':14,'text-anchor':'middle',class:gh},gh.toLowerCase())}
            c+=q.g===1?L(`M${gx[0]+3} ${gy-18}q1 5 5 7M${gx[0]-2} ${gy-8}l9 -6`):L(`M${gx[0]+3} ${gy-17}H${gx[1]+3}M${gx[0]+3} ${gy-13}H${gx[1]+3}`,2)}
          c+=NS('text',{x:nx,y:y0+ty,'font-size':16,'text-anchor':'middle',class:names?'':q.h},names?names[B.i+j]:q.h)}
        g+=NS('g',{class:'n','data-i':B.i+j,'data-l':li},c);x+=wd(q,n)*f});
      /* קורות: הראשונה לאורך כל הפעמה, השאר רק מעל התווים הקצרים */
      if(!names&&it.length>1){const e=o=>o.x+4.8;for(let k=1;k<=4;k++)for(let a=0;a<it.length;a++){if(it[a].l<k)continue;let z=a;while(z+1<it.length&&it[z+1].l>=k)z++;
        const yy=by+(k-1)*6+1.8,x1=e(it[a])-.7,x2=z>a?e(it[z])+.7:a?e(it[a])-9:e(it[a])+9;g+=L(`M${x1} ${yy}H${x2}`,3.6);a=z}}
      if(!names&&!st.six&&[3,5,6,7].includes(n))g+=NS('text',{x:(it[0].x+it[it.length-1].x)/2+4,y:by-13,'font-size':15,'text-anchor':'middle',class:'tup'},n);
      x=sx+B.w*f;count++;
      if(B.b.f){pin.push([1,x+(B.re?0:13)]);const at=u=>{let i=0;while(i<pin.length-2&&u>pin[i+1][0]+.001)i++;const[a,xa]=pin[i],[b,xb]=pin[i+1];return xa+(xb-xa)*(u-a)/(b-a)};g+=NS('g',{class:'ft'},drawFeet(B.b.f,at,y0,L,dot,oval))}
      if(B.re||B===flat[flat.length-1]&&!names)g+=L(`M${x+5} ${y0}V${y0+32}`,3.5)+L(`M${x} ${y0}V${y0+32}`)+dot(x-4.5,y0+12)+dot(x-4.5,y0+20);
      else if(!names&&(st.bar?(B.b.ph+1)%st.bar===0:simple&&count%4===0))g+=L(`M${x+2} ${y0}V${y0+32}`);
      out+=NS('g',{class:'bt','data-s':B.si},g)})});
  const h=lines.length*H-6, say=names?'מקום התופים בחמשה':'תווים: '+st.map(s=>(s.label?s.label+' ':'')+s.beats.map(b=>b.x.map(q=>(q.g?'('+swap(q.h).toLowerCase().repeat(q.g)+')':'')+(q.z?q.h.toLowerCase().repeat(2):q.h)).join('')).join(' ')+(s.reps===INF?' ∞':s.reps>1?' ×'+s.reps:'')).join(', ')+(st.say?', עם אוסטינטו '+st.say:'');
  el.innerHTML=`<svg viewBox="0 0 ${W} ${h}" height="${h}" role="img" aria-label="${esc(say)}" fill="currentColor">${out}</svg>`;
}

/* ---------- צליל ---------- */
/* ערוצים: d תופים, c מטרונום, b בס של האוסטינטו, p הייהט של האוסטינטו. mix הוא 0 עד 100, ו-70 הוא האיזון הרגיל */
let ac,out,noise,bus={},kit=null,bpm=60,run=null,timer=0,raf=0,vis=[],lock=null;const snd={d:true,c:true,o:true}, MIX0={d:70,c:70,b:70,p:70}, mix={...MIX0};
/* kit4.js: מערכת אמיתית, Virtuosity Drums, רישיון CC0. לכל צליל כמה הקלטות: [התחלה, אורך] בשניות. S מכה מודגשת, s מכה רכה */
const KIT={S:[[0,.26],[.28,.26],[.56,.26],[.84,.26]],s:[[1.12,.2],[1.34,.2],[1.56,.2],[1.78,.2]],t:[[2.0,.42],[2.44,.42]],f:[[2.88,.55],[3.45,.55]],b:[[4.02,.26],[4.3,.26]],p:[[4.58,.15],[4.75,.15],[4.92,.15],[5.09,.15]],h:[[5.26,.14],[5.42,.14]],c:[[5.58,1.5]],r:[[7.1,.8],[7.92,.8],[8.74,.8]],o:[[9.56,.55],[10.13,.55]],x:[[10.7,.14],[10.86,.14]]};
let kitLoad,kitBad=0,kitTry=0;
/* אם הטעינה נכשלה (רשת חלשה): שלושה ניסיונות נוספים ברקע, ועוד אחד בכל לחיצה על נגן */
function getKit(){kitBad=0;const n=kitTry++;return kitLoad=new Promise((y,no)=>{const s=document.createElement('script');s.src='kit4.js'+(n?'?r='+n:'');s.onload=y;s.onerror=no;document.head.append(s)}).then(()=>new Promise((y,no)=>{
  const d=Uint8Array.from(atob(window.KITDATA),c=>c.charCodeAt(0)).buffer,O=window.OfflineAudioContext||window.webkitOfflineAudioContext;window.KITDATA='';new O(1,1,44100).decodeAudioData(d,y,no)?.catch?.(no)})).then(b=>{kit=b}).catch(()=>{kitBad=1;if(n<3)setTimeout(()=>{if(kitBad)getKit()},3000*(n+1))})}
getKit();
function audio(){
  if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  /* מגביל עדין רק לשיאים, כדי שהסנר לא ינמיך את הבס וההייהט בכל מכה */
  const lim=ac.createDynamicsCompressor();lim.threshold.value=-3;lim.knee.value=4;lim.ratio.value=14;lim.attack.value=.001;lim.release.value=.05;
  out=ac.createGain();out.gain.value=.85;out.connect(lim);bus.z=ac.createGain();bus.z.connect(out);const fin=ac.createGain();fin.gain.value=0.92;lim.connect(fin);fin.connect(ac.destination);
  for(const k in MIX0){bus[k]=ac.createGain();bus[k].connect(out)}level();
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
}
const chOn=k=>k==='b'||k==='p'?snd.o:snd[k];
function level(){if(ac)for(const k in MIX0)bus[k].gain.setTargetAtTime(chOn(k)?(mix[k]/70)**2:0,ac.currentTime,.012)}
/* הבס נבנה כאן: תת-בס עגול ומעליו צלילים עליונים נקיים שדועכים מהר (בלי עיוות), ומתחת לזה מעט מההקלטה. tone: עומק, אורך, נקישה, 0 עד 100 */
const TONE0={dep:70,len:45,att:15}, bassTone={...TONE0};let kick=null;
function mkKick(){
  if(!ac)return;const R=44100,dep=bassTone.dep/100,len=bassTone.len/100,att=bassTone.att/100,n=Math.round(.45*R),y=new Float32Array(n),f0=66-24*dep,tau=.025+.08*len,rec=kit&&kit.getChannelData(0),r0=Math.round(KIT.b[0][0]*kit?.sampleRate);
  const H=[[1,1,1],[2,0.875-.25*dep,.75],[3,0.525-.15*dep,.6],[4,0.3-.08*dep,.5],[5,0.125-.05*dep,.4]];let ph=0,lp=0,pk=0;
  for(let i=0;i<n;i++){const t=i/R;ph+=2*Math.PI*f0*(1+(.7+.5*att)*Math.exp(-t/.013))/R;let v=0;
    for(const[h,a,d]of H)v+=a*Math.sin(h*ph)*Math.exp(-Math.max(0,t-.012)/(tau*d));
    if(rec&&t<.24)v+=rec[r0+i]*(.5+1.2*att)*Math.exp(-t/(tau*.8));
    lp+=.12*((Math.random()*2-1)*Math.exp(-t/.004)-lp);v+=lp*att*2.2;
    y[i]=v*Math.min(1,t/(.0045-.0035*att))*Math.min(1,(n-i)/2000);pk=Math.max(pk,Math.abs(y[i]))}
  for(let i=0;i<n;i++)y[i]*=.62/pk;kick=ac.createBuffer(1,n,R);kick.getChannelData(0).set(y);
}
let to='d';
function env(t,g,len){const a=ac.createGain();a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0008,t+len);a.connect(bus[to]);return a}
function nz(t,g,len,type,fr){const s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=noise;f.type=type;f.frequency.value=fr;s.connect(f);f.connect(env(t,g,len));s.start(t,Math.random()*.4,len+.02)}
function tone(t,g,len,f1,f2,type='sine',sw=.06){const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+sw);o.connect(env(t,g,len));o.start(t);o.stop(t+len+.02)}
/* גיבוי מסונתז, רק אם קובץ ההקלטות לא נטען */
const VOICE={s:(t,g,h)=>{nz(t,g*.75,.13,'highpass',h==='L'?1500:1800);tone(t,g*.5,.09,h==='L'?250:270,h==='L'?176:188,'triangle')},
  t:(t,g)=>{tone(t,g*1.1,.3,290,178);nz(t,g*.15,.03,'lowpass',2500)},f:(t,g)=>{tone(t,g*1.2,.42,170,94);nz(t,g*.15,.03,'lowpass',1800)},
  p:(t,g)=>{nz(t,g*.75,.045,'bandpass',6200);nz(t,g*.35,.02,'highpass',9000);tone(t,g*.12,.03,420,300,'square',.02)},h:(t,g)=>{nz(t,g*.7,g>.8?.1:.05,'highpass',7500);nz(t,g*.25,.03,'bandpass',4200)},c:(t,g)=>{nz(t,g*.5,.9,'highpass',5200);nz(t,g*.3,.25,'bandpass',3400)}};
/* איזון בין ההקלטות עצמן */
const TRIM={s:1.4,S:1.35,t:1.5,f:1.5,h:.95,c:1.45,p:1.4,r:1.05,o:.85,x:1.25}, turn={};
function play(v,at,g,h,ch='d',rate=1){
  if(v==='k'){play('x',at,g*.85,h,ch,1.35);play('s',at,g*.6,h,ch);return} /* מקל על מקל: נקישת עץ בהירה עם תגובה של הסנר */
  if(v==='b'){if(!kick||kick.k!==!!kit){mkKick();kick.k=!!kit}const s=ac.createBufferSource(),a=ac.createGain();s.buffer=kick;s.playbackRate.value=turn.b=turn.b===1?.99:1;a.gain.value=g*1.75;s.connect(a);a.connect(bus[ch]);s.start(at);return}
  to=ch;if(v==='w'){nz(at,g*.5,.06+.08*g,'bandpass',3600);nz(at,g*.3,.05,'highpass',7000);return} /* מברשת */
  if(!kit)return VOICE[{r:'h',o:'h',x:'p',m:'t'}[v]||v](at,g*.72,h);
  const k=v==='s'&&g>.7?'S':v==='m'?'t':v,l=KIT[k],n=turn[k+h]=(turn[k+h]||0)+1,i=l.length>2&&h&&ch==='d'?(h==='L'?1:0)+2*(n%(l.length>>1)):n%l.length,s=ac.createBufferSource(),a=ac.createGain();
  s.buffer=kit;if(v==='m')s.playbackRate.value=.8;else if(rate!==1)s.playbackRate.value=rate;a.gain.value=g*(TRIM[k]||1);s.connect(a);a.connect(bus[ch]);s.start(at,l[i][0],l[i][1]);
}
/* ווקינג: צליל קונטרבס מצטבר מצלילים עליונים, תו אחד לכל רבע */
let bassB=null;const STR=36;
function bassNote(m,at,len){if(!bassB){const R=44100,n=R*1.4|0,y=new Float32Array(n),f=65.406;let pk=0,lp=0;for(let i=0;i<n;i++){const t=i/R;let v=0;for(let h=1;h<=10;h++)v+=Math.sin(2*Math.PI*f*h*t*(1+h*h*4e-5))*Math.pow(h,-1.05)*Math.exp(-t*(1.5+h*1.15));lp+=.25*((Math.random()*2-1)*Math.exp(-t/.006)-lp);y[i]=(v+lp*.7)*Math.min(1,t/.003)*Math.min(1,(n-i)/3000);pk=Math.max(pk,Math.abs(y[i]))}
    for(let i=0;i<n;i++)y[i]/=pk;bassB=ac.createBuffer(1,n,R);bassB.getChannelData(0).set(y)}
  const s=ac.createBufferSource(),a=ac.createGain();s.buffer=bassB;s.playbackRate.value=Math.pow(2,(m-STR)/12);a.gain.setValueAtTime(.34,at);a.gain.setValueAtTime(.34,at+len*.86);a.gain.linearRampToValueAtTime(0,at+len);s.connect(a);a.connect(bus.c);s.start(at);s.stop(at+len+.02)}
function hit(e,at,b){
  if(e.k){if(snd.d){for(let k=e.fl||0;k>0;k--)play('s',Math.max(ac.currentTime,at-.034*k),.22*(e.lv||1),swap(e.k[0][2]||'R'));
      if(e.rn){const[n,d,a,z]=e.rn,w=d*60/bpm/n;for(let j=0;j<n;j++)play('s',at+w*j,.34*(a+(z-a)*j/n),(j>>1)%2?swap(e.k[0][2]):e.k[0][2])}else e.k.forEach(([v,g,h])=>play(v,at,g,h))}
    if(e.i!==undefined)vis.push({at,i:e.i});return}
  if(e.c!==undefined&&run?.walk){if(snd.c)bassNote(run.walk[Math.round(b)%run.walk.length],at,60/bpm);vis.push({at,q:1});return}
  if(e.c!==undefined){to='c';if(snd.c)tone(at,e.c?.33:.21,.045,e.c?1900:1250,e.c?1800:1200,'square',.02);vis.push({at,q:1});return}
  if(e.o){if(snd.o)play(e.o,at,e.o==='b'?1.2:1,'',e.o);return}
  const x=e.x;if(snd.d){
    if(x.z){play('s',at,.3,x.h);play('s',at+30/bpm/e.n,.3,x.h)}
    else{const g=x.a?1:x.h==='B'?.85:.4;for(let k=x.g;k>0;k--)play('s',Math.max(ac.currentTime,at-.034*k),.22,swap(x.h));[...x.v].forEach(v=>play(v,at,g,x.h))}}
  vis.push({at,i:e.i});
}
/* רשימת אירועים ללולאה אחת. only: רק שלב אחד, למצב אינסוף */
function build(st,only){if(st?.score)return buildScore(st,st.rep||1);const l=[];let t=0,i0=0;
  (st||[]).forEach((s,si)=>{const cnt=s.beats.reduce((a,b)=>a+b.x.length,0);if(only===undefined||only===si){const R=s.reps===INF?1:s.reps;
    for(let r=0;r<R;r++){let i=i0;s.beats.forEach(b=>{b.x.forEach(x=>l.push({t:t+x.o/b.n,i:i++,x,n:b.n}));b.f?.forEach(f=>l.push({t:t+f.t,o:f.v}));t++})}}i0+=cnt});
  const len=t||4,per=len%4===0?4:len;for(let q=0;q<len;q++)l.push({t:q,c:(st?.bar?(q+(only===undefined?st.ph:0))%st.bar:q%per)===0?1:0});
  return{l:l.sort((a,b)=>a.t-b.t),len}}
function tick(){
  const ahead=document.hidden?1.6:.14;
  for(let guard=0;guard<400;guard++){const e=run.l[run.ix],b=run.off+e.t;let at=run.at+(b-run.b)*60/bpm;
    if(at>ac.currentTime+ahead)break;if(at<ac.currentTime-.15)at=ac.currentTime+.03;
    if(run.say!==undefined){vis.push({at,s:run.say});run.say=undefined}
    if(run.show){vis.push({at,show:run.show});run.show=undefined}
    hit(e,at,b);run.at=at;run.b=b;
    if(++run.ix>=run.l.length){run.ix=0;run.off+=run.len;if(run.next!==undefined){Object.assign(run,build(run.st,run.next),{say:run.next});run.next=undefined}
      else if(run.st?.dyn){run.pass++;run.st=run.again(run.pass);Object.assign(run,build(run.st));run.show=run.st}}}
}
let lit=null,line='',bt=0;
function paint(){
  const now=ac.currentTime-(ac.outputLatency||0);let v;
  while(vis.length&&vis[0].at<=now){const e=vis.shift();if(e.show){onShow(e.show);lit=null;line=''}else if(e.s!==undefined)onStage(e.s);else if(e.q){$('play').classList.add('beat');clearTimeout(bt);bt=setTimeout(()=>$('play').classList.remove('beat'),90)}else v=e}
  if(v){lit?.classList.remove('on');lit=$('staff').querySelector(`[data-i="${v.i}"]`);if(lit){lit.classList.add('on');if(lit.dataset.l!==line){line=lit.dataset.l;const r=lit.getBoundingClientRect();if(r.bottom>innerHeight-$('dock').offsetHeight||r.top<0)lit.scrollIntoView({block:'center',behavior:'smooth'})}}}
  raf=requestAnimationFrame(paint);
}
async function start(st,only,again,from){
  audio();try{await ac.resume()}catch{}
  if(!kit&&kitBad)getKit();
  if(!kit)await Promise.race([kitLoad,new Promise(r=>setTimeout(r,1500))]);
  run={...build(st,only),st,again,pass:0,ix:0,off:0,b:0,at:ac.currentTime+.12,walk:st?.walk};vis=[];line='';if(from){run.b=from;run.ix=Math.max(0,run.l.findIndex(e=>e.t>=from-1e-6))}onRun(1);
  clearInterval(timer);timer=setInterval(tick,25);tick();cancelAnimationFrame(raf);paint();
  $('pico').setAttribute('d','M6 5h12v14H6z');$('play').setAttribute('aria-label','עצור');
  try{lock=await navigator.wakeLock?.request('screen')}catch{}
}
function stop(){
  if(!run)return;run=null;onRun(0);clearInterval(timer);cancelAnimationFrame(raf);vis=[];lit?.classList.remove('on');lit=null;$('play').classList.remove('beat');
  out.gain.setValueAtTime(0,ac.currentTime);out.gain.setValueAtTime(.85,ac.currentTime+.2);
  $('pico').setAttribute('d','M7 4l13 8-13 8z');$('play').setAttribute('aria-label','נגן');try{lock?.release()}catch{}lock=null;
}

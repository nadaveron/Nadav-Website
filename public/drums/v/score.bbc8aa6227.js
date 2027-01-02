/* עמודי תווים שלמים: דפי קריאה, סולואים וגרובים.
   זמן נמדד ביחידות: רבע = 48, שמינית = 24, חלק 16 = 12, שמינית טריולה = 16, חלק 16 בסקסטולה = 8.
   אירוע: t מתי, d אורך כתוב, v אילו כלים, a מודגש, g גוסט, fl תווי חן, rn רול בכמה מכות, st יד, rest הפסק, tu 3 או 6 בתוך טריולה או סקסטולה */
const Q=48, DUR={w:192,h:96,q:48,e:24,s:12,t:6};
/* שפה קצרה לכתיבת דפים. תיבות מופרדות ב-|, למשל:  q e e 3(e e e) re e / R L R L ...
   סימנים בין התווים: [: ו-:] חזרה, [1 ו-[2 סיומת ראשונה ושנייה, pp p mp mf f ff דינמיקה, < קרשנדו, >> דקרשנדו, ! סוף הסימן.
   לפני האורך: r הפסק, + קשת מהתו הקודם (לא מנגנים), > הדגשה, ^ פלאם, * ראף, _ גוסט, = דאבל. אחריו: . מנוקד, ~5 רול, :t כלי אחר */
function rowOf(txt,o={}){let hand=o.hand||'R';
  const bars=txt.split('|').map(b=>{const[n,st]=b.split('/'),sk=st?st.trim().split(/\s+/):null,u=[],mk=[],fg={};let t=0,k=0,tu=0,m=1;
    for(const w of n.replace(/([36])\(/g,' $1( ').replace(/\)/g,' ) ').trim().split(/\s+/)){
      if(w==='3('||w==='6('){tu=+w[0];m=2/3;continue}if(w===')'){tu=0;m=1;continue}
      if(w==='[:'){fg.rs=1;continue}if(w===':]'){fg.re=1;continue}if(w==='[1'||w==='[2'){fg.v=+w[1];continue}if(/^(pp|p|mp|mf|f|ff|<|>>|!)$/.test(w)){mk.push({t,w});continue}
      const x=/^([>^*_=+]*)(r?)([whqest])(\.?)(?:~(\d+))?(?::(\w+))?$/.exec(w);if(!x)throw new Error('token '+w+' in '+b);
      const d=DUR[x[3]]*(x[4]?1.5:1)*m,e={t,d,v:x[6]||o.v||'s'};if(tu)e.tu=tu;
      if(x[2])e.rest=1;else{if(x[1].includes('+'))e.ti=1;if(x[1].includes('>'))e.a=1;if(x[1].includes('^'))e.fl=1;if(x[1].includes('*'))e.fl=2;if(x[1].includes('_'))e.g=1;if(x[1].includes('='))e.db=1;if(x[5])e.rn=+x[5];
        if(o.st){if(sk){e.st=sk[k++];if(!e.st)throw new Error('sticks '+b);hand=e.st==='R'?'L':'R'}else{e.st=hand;hand=hand==='R'?'L':'R'}}}
      u.push(e);t+=d}
    if(sk&&k!==sk.length)throw new Error('too many sticks '+b);return{T:t,u,l:[],...fg,...(mk.length?{mk}:{})}});
  return bars}
/* דף: רשימת שורות. כל שורה מתחילה שורה חדשה בתווים ומקבלת מספר */
function sheet(rows,ts,o={}){const T=ts[0]*192/ts[1],bars=rows.flatMap((r,i)=>rowOf(r,o).map((b,j)=>{if(Math.abs(b.T-T)>.01)throw new Error(`bar ${i+1}.${j+1} is ${b.T} not ${T}: ${r}`);return j?b:{...b,num:i+1}}));
  return{score:1,ts,bars,unit:ts[1]===8&&ts[0]%3===0?72:48,...o.x}}
/* דף לשתי ידיים ורגליים: שורות לידיים ושורות לרגליים באותה שפה, תיבה מול תיבה. מספר תיבה בתחילת כל ארבע */
function duo(up,low,ts,o={}){const A=up.flatMap(r=>rowOf(r,o)),B=low?low.flatMap(r=>rowOf(r,{v:'b'})):[],T=ts[0]*192/ts[1];if(low&&A.length!==B.length)throw new Error('hands '+A.length+' feet '+B.length);
  [...A,...B].forEach((b,i)=>{if(Math.abs(b.T-T)>.01)throw new Error('bar '+(i%A.length+1)+(i<A.length?' hands ':' feet ')+b.T)});
  return{score:1,ts,bars:A.map((b,i)=>({...b,l:B[i]?.u||[],...(i%4?{}:{num:i+1})})),unit:ts[1]===8&&ts[0]%3===0?72:48,...o.x}}
/* חלק מתוך עמוד, מ-g0 עד g1 בתיבות (אפשר באמצע תיבה). מציגים תיבות שלמות, ומה שמחוץ לחלק חיוור ולא מתנגן */
function sliceSc(sc,g0,g1){const a=Math.floor(g0+1e-6),z=Math.ceil(g1-1e-6),D=dynOf(sc).D.filter(d=>d.g<=g0+1e-6).pop();
  const bars=sc.bars.slice(a,z).map((b,i)=>{const off=e=>{const g=a+i+e.t/b.T;return g<g0-1e-6||g>=g1-1e-6},m=l=>l.map(e=>!e.rest&&off(e)?{...e,off:1}:e);return{...b,u:m(b.u),l:m(b.l),rs:0,re:0,v:0,num:i%4?0:a+i+1,mk:[...(!i&&D&&D.g<g0-1e-6?[{t:(g0-a)*b.T,w:D.w}]:[]),...(b.mk||[])]}});
  return{...sc,bars,_dy:null}}
/* גריד: מחרוזת לכל כלי, תו אחד לכל res יחידות. x רגיל, X מודגש, g גוסט, o פתוח, - ריק, f פלאם, d דאבל (קו אחד על הגבעול). groups: חלוקת התיבה, למשקלים לא זוגיים */
const UP='crohtmsxwf', LOW='bp';
function grid(v,res,T=192,o={}){const len=Math.max(...Object.values(v).map(s=>s.replace(/[ |]/g,'').length))*res,G=o.groups||Array.from({length:T/48},()=>48),bars=[];
  for(let B=0;B<len;B+=T){const at=(names)=>{const m=new Map();for(const n of names){const s=(v[n]||'').replace(/[ |]/g,'');for(let i=0;i<T/res;i++){const c=s[(B/res+i)%(s.length||1)];if(!c||c==='-')continue;const t=i*res,e=m.get(t)||{t,v:'',ac:{},gh:{}};const k=c==='o'?'o':n;e.v+=k;if(c==='X')e.ac[k]=1;if(c==='g')e.gh[k]=1;if(c==='f')e.fl=1;if(c==='d')e.db=1;m.set(t,e)}}return[...m.values()].sort((a,b)=>a.t-b.t)};
    const fill=(ev,low)=>{const r=[];let g0=0;for(const g of G){const g1=g0+g,x=ev.filter(e=>e.t>=g0&&e.t<g1),tu=(res===16||res===8)&&g===48&&x.some(e=>(e.t-g0)%48)?x.some(e=>(e.t-g0)%16)?6:3:0;
        if(!x.length)r.push({t:g0,d:g,rest:1,v:''});
        else{if(x[0].t>g0)r.push({t:g0,d:x[0].t-g0,rest:1,v:'',...(tu?{tu}:{})});x.forEach((e,i)=>r.push({...e,d:(x[i+1]?.t??g1)-e.t,...(tu?{tu}:{})}))}g0=g1}
      if(!low)return r;/* שני רבעי הפסק צמודים בתחילת חצי תיבה הופכים לחצי, ותיבה ריקה להפסק שלם */
      if(r.every(e=>e.rest))return[{t:0,d:T,rest:1,full:1,v:''}];const q=[];r.forEach(e=>{const p=q[q.length-1];if(p&&p.rest&&e.rest&&p.d===48&&e.d===48&&p.t%96===0&&!o.groups){p.d=96;return}q.push({...e})});return q};
    const st=(o.st||'').replace(/ /g,''),u=fill(at(UP)),l=at(LOW);if(st)u.filter(e=>!e.rest).forEach((e,i)=>e.st=st[i%st.length]);
    bars.push({T,u,l:l.length||v.b||v.p?fill(l,1):[],...(o.lab?.[B/T]?{lab:o.lab[B/T]}:{})})}
  return{score:1,ts:o.ts||[T/48,4],bars,unit:o.unit||48,groups:o.groups,swing:o.swing||0,...o.x}}
const LEVEL={pp:.35,p:.5,mp:.65,mf:.8,f:1,ff:1.15};
/* סימני הדינמיקה לפי מיקום גלובלי (תיבה + שבר) */
function dynOf(sc){if(sc._dy)return sc._dy;const D=[],HP=[];let o=null;sc.bars.forEach((b,i)=>(b.mk||[]).forEach(({t,w})=>{const g=i+t/b.T;if(LEVEL[w])D.push({g,w});else{if(o){o.g1=g;HP.push(o);o=null}if(w!=='!')o={g0:g,up:w==='<'}}}));if(o){o.g1=sc.bars.length;HP.push(o)}
  const at=g=>{if(!D.length)return 1;let l=LEVEL.mf;D.forEach(d=>{if(d.g<=g+1e-6)l=LEVEL[d.w]});const h=HP.find(x=>g>=x.g0-1e-6&&g<x.g1-1e-6);if(!h)return l;const e=D.find(d=>d.g>=h.g1-1e-6),z=e&&e.g<h.g1+.01?LEVEL[e.w]:l*(h.up?1.5:.6);return l+(z-l)*(g-h.g0)/(h.g1-h.g0)};return sc._dy={D,HP,at}}
/* סדר התיבות בנגינה, אחרי חזרות וסיומות */
function orderOf(bars){const o=[];let i=0,from=0,pass=1;for(let n=0;i<bars.length&&n<999;n++){const b=bars[i];if(b.rs&&i!==from){from=i;pass=1}if(b.v===1&&pass===2){i++;continue}if(b.v===2&&pass===1&&bars.slice(from,i).some(x=>x.v===1)){pass=2}o.push(i);if(b.re&&pass===1){pass=2;i=from;continue}if(b.re){pass=1;from=i+1}i++}return o}
const HEADX='chproxk', SY={...POS,r:0,o:-4,p:38,x:12,k:12,w:12};
function drawScore(el,sc){
  const W=Math.max(240,el.clientWidth-20), L=(d,sw=1,x={})=>NS('path',{d,stroke:CC,fill:'none','stroke-width':sw,...x}), dot=(cx,cy)=>NS('circle',{cx,cy,r:1.7}), oval=(cx,cy,o)=>NS('ellipse',{cx,cy,rx:5.4,ry:3.9,transform:`rotate(-20 ${cx} ${cy})`,...(o?{fill:'none',stroke:CC,'stroke-width':1.7}:{})});
  const base=e=>e.tu?e.d*1.5:e.d, dotted=b=>[288,144,72,36,18].includes(b), lv=b=>{const p=dotted(b)?b/1.5:b;return p>=48?0:p===24?1:p===12?2:3};
  const low=sc.bars.some(b=>b.l.length), stk=sc.bars.some(b=>b.u.some(e=>e.st)), wd=d=>d>=192?64:d>=96?46:d>=48?34:d>=32?31:d>=24?27:d>=16?24:d>=12?21.5:20;
  /* עמודות לכל תיבה, ואם תיבה לא נכנסת בשורה אחת היא נחתכת באמצע */
  const parts=[];let idx=0;sc.bars.forEach((b,bi)=>{const ts=[...new Set([...b.u,...b.l].filter(e=>!e.full).map(e=>e.t))].sort((x,y)=>x-y);if(!ts.length)ts.push(0);
    const col=ts.map((t,i)=>{const u=b.u.find(e=>e.t===t),nx=(ts[i+1]??b.T)-t;return{t,i:u&&!u.rest||b.l.some(e=>e.t===t&&!e.rest)?idx++:-1,pre:(u?.fl?u.fl*9+4:0)+(u&&Object.keys(u.gh||{}).length?3:0),w:wd(nx)+(u&&dotted(base(u))?5:0)}});
    const mk=(c,a,z,first,last)=>({b,bi,c,a,z,first,last,w:12+(first&&b.rs?15:0)+(last&&b.re?11:0)+c.reduce((s,k)=>s+k.w+k.pre,0)}),all=mk(col,0,b.T,1,1);
    if(all.w*.78>W-24&&col.length>3){const G=sc.groups||Array.from({length:b.T/sc.unit},()=>sc.unit);let h=0;for(const g of G){if(h>=b.T/2-.01)break;h+=g}parts.push(mk(col.filter(k=>k.t<h),0,h,1,0),mk(col.filter(k=>k.t>=h),h,b.T,0,1))}else parts.push(all)});
  const lines=[];let row=[],w=0;parts.forEach(p=>{const avail=W-(lines.length?24:40);if(row.length&&(p.b.num&&p.first||w+p.w*.77>avail)){lines.push(row);row=[];w=0}row.push(p);w+=p.w*.77});lines.push(row);
  const dy=dynOf(sc),hasD=dy.D.length+dy.HP.length>0,lab=sc.bars.some(b=>b.lab||b.labs), nums=sc.bars.some(b=>b.num), up=sc.bars.some(b=>b.labs)?66:lab?58:low&&stk&&sc.bars.some(b=>b.u.some(e=>e.tu))?62:46, H=up+(low?76:stk?64:48)+(low&&stk?18:0)+(hasD?26:0), ty=low?84:52;let out='',pf=9,acc=0,pn=null;
  const restG=(e,x,y)=>{const b=base(e),p=dotted(b)?b/1.5:b,d=dotted(b)?dot(x+9,y+12):'';if(e.full||p>=192)return L(`M${x-6} ${y+10}h12`,4);if(p===96)return L(`M${x-6} ${y+14}h12`,4)+d;return drawRest(p===48?1:p===24?.5:p===12?.25:.2,x,y+(p===48?16:17),L,dot)+d};
  lines.forEach((ln,li)=>{const U=up+(ln.some(p=>p.b.v)?28:0),y0=acc+U,xs=[],by=y0-26,yb=y0+61,ts=li?0:sc.ts[0]>9?26:16,x0=20+ts,tot=ln.reduce((a,p)=>a+p.w,0),f=Math.min((W-x0-4)/tot,1.6,li===lines.length-1&&li?pf*1.05:9);pf=f;let x=x0;const end=x0+tot*f+2;
    for(let k=0;k<5;k++)out+=L(`M0 ${y0+k*8}H${end}`,1,{opacity:.45});out+=L(`M6 ${y0+8}V${y0+24}M12 ${y0+8}V${y0+24}`,3.5);
    if(!li)sc.ts.forEach((n,i)=>out+=NS('text',{x:sc.ts[0]>9?30:25,y:y0+15+i*16,'font-size':19,'text-anchor':'middle'},n));
    if(nums&&ln[0].b.num&&ln[0].first)out+=NS('text',{x:0,y:y0-10,'font-size':17,class:'lab'},ln[0].b.num);
    ln.forEach(p=>{const X={},sx=x;x+=6*f;let g='',cols='';if(p.first&&p.b.rs){g+=L(`M${sx+2} ${y0}V${y0+32}`,3.5)+L(`M${sx+7} ${y0}V${y0+32}`)+dot(sx+11.5,y0+12)+dot(sx+11.5,y0+20);x+=13*f}p.c.forEach(k=>{x+=k.pre*f;X[k.t]=x+7;if(k.i>=0)cols+=NS('g',{class:'n','data-i':k.i,'data-l':li},NS('rect',{class:'col',x:x-3,y:by-6,width:20,height:(low?96:stk?84:64),rx:5}));x+=k.w*f});
      if(p.b.lab&&p.first)g+=NS('text',{x:sx+6,y:by-16,'font-size':15,class:'lab'},esc(p.b.lab));
      (p.b.labs||[]).forEach(q=>{const c=p.c.find(k=>k.t>=q.t-.01);if(c&&q.t>=p.a-.01&&q.t<p.z-.01)g+=NS('text',{x:X[c.t]-8,y:by-25,'font-size':15,class:'lab'},esc(q.x))});
      const beam=(ev,down)=>{const it=[];ev.forEach(e=>{const was=g,nx=X[e.t]??X[p.c[0].t];if(e.rest){it.push(null);g+=NS('g',{class:'rest'},restG(e,e.full?(X[p.c[0].t]+x-8)/2:nx,down?y0+20:y0));return}
            const b=base(e),ys=[...e.v].map(v=>y0+SY[v]),far=down?Math.min(...ys):Math.max(...ys),l=lv(b),sxx=down?nx-4.9:nx+4.9;
            [...e.v].forEach(v=>{const y=y0+SY[v];if(HEADX.includes(v)){g+=L(`M${nx-4.5} ${y-4}l9 8m0-8l-9 8`,2);if(v==='c')g+=L(`M${nx-9} ${y}H${nx+9}`,1,{opacity:.6});if(v==='o')g+=NS('circle',{cx:nx,cy:y-11,r:3.2,fill:'none',stroke:CC,'stroke-width':1.4})}else g+=oval(nx,y,b>=96);
              if(e.gh?.[v]||e.g)g+=L(`M${nx-7} ${y-6}q-4 6 0 12M${nx+7} ${y-6}q4 6 0 12`,1.3)});
            if(!down){if(e.ti&&pn){const ya=far+8,arc=(a,b,y)=>L(`M${a} ${y}Q${(a+b)/2} ${y+9} ${b} ${y}`,1.7);g+=pn.li===li?arc(pn.x+2,nx-2,ya):arc(nx-20,nx-2,ya);if(pn.li!==li)out+=arc(pn.x+2,Math.min(pn.x+20,W-3),pn.y)}pn={x:nx,y:far+8,li}}
            if(b<192)g+=L(down?`M${sxx} ${far+1}V${yb}`:`M${sxx} ${far-1}V${by}`,1.4);if(dotted(b))g+=dot(nx+10,far-3);
            if(e.a||Object.keys(e.ac||{}).length)g+=L(`M${nx-4} ${by-11}l10 3.5l-10 3.5`,1.8);
            if(e.rn){g+=[0,1,2].map(k=>L(`M${sxx-4} ${by+9+k*4}l8 -3`,2)).join('')+NS('text',{x:nx,y:by-(e.a?14:5),'font-size':13,'text-anchor':'middle'},e.rn)}
            if(e.db)g+=L(`M${sxx-6} ${by+17}l12 -5`,2.6);
            if(e.fl){const gy=y0+SY.s,gx=[];for(let k=e.fl;k>0;k--){const a=nx-4-k*9;gx.push(a);g+=NS('ellipse',{cx:a,cy:gy,rx:3.4,ry:2.5,transform:`rotate(-20 ${a} ${gy})`})+L(`M${a+3} ${gy}V${gy-18}`)}g+=e.fl===1?L(`M${gx[0]+3} ${gy-18}q1 5 5 7M${gx[0]-2} ${gy-8}l9 -6`):L(`M${gx[0]+3} ${gy-17}H${gx[1]+3}M${gx[0]+3} ${gy-13}H${gx[1]+3}`,2)}
            if(e.st)g+=NS('text',{x:nx,y:y0+ty,'font-size':15,'text-anchor':'middle',class:e.st},e.st);if(e.off)g=was+NS('g',{opacity:.28},g.slice(was.length));it.push({x:sxx,l,e})});
          /* קורות לפי פעמות, ובתיבה של שמיניות בלבד לפי חצי תיבה */
          const all8=!sc.groups&&sc.unit===48&&ev.every(e=>e.d===24&&!e.rest),G=[];let a=0;(sc.groups||Array.from({length:Math.ceil(p.b.T/(all8?96:sc.unit))},()=>all8?96:sc.unit)).forEach(n=>{G.push([a,a+n]);a+=n});
          G.forEach(([g0,g1])=>{const seg=[];let cur=[];ev.forEach((e,i)=>{if(e.t<g0||e.t>=g1)return;if(it[i]&&it[i].l>0)cur.push(it[i]);else{if(cur.length)seg.push(cur);cur=[]}});if(cur.length)seg.push(cur);
            seg.forEach(s=>{if(s.length===1){const o=s[0];for(let k=0;k<o.l;k++)g+=L(down?`M${o.x} ${yb-k*6}q1-6 7-9q2-3 .5-8`:`M${o.x} ${by+k*6}q1 6 7 9q2 3 .5 8`,1.7);return}
              for(let k=1;k<=3;k++)for(let i=0;i<s.length;i++){if(s[i].l<k)continue;let z=i;while(z+1<s.length&&s[z+1].l>=k)z++;const yy=down?yb-(k-1)*6-1.8:by+(k-1)*6+1.8,x2=z>i?s[z].x+.7:i?s[i].x-8:s[i].x+8;g+=L(`M${s[i].x-(z>i||!i?.7:-.7)} ${yy}H${x2}`,3.6);i=z}});
            const tu=ev.map((e,i)=>({e,i})).filter(o=>o.e.tu&&o.e.t>=g0&&o.e.t<g1);if(tu.length&&!down){const beats={};tu.forEach(o=>{const k=Math.floor(o.e.t/48+1e-6);(beats[k]=beats[k]||[]).push(o)});Object.values(beats).forEach(s=>{const xs=s.map(o=>X[o.e.t]),m=(xs[0]+xs[xs.length-1])/2+3,full=s.every(o=>it[o.i]&&it[o.i].l>0),yy=by-(s.some(o=>o.e.a||Object.keys(o.e.ac||{}).length)?17:6);
                g+=NS('text',{x:m,y:yy,'font-size':14,'text-anchor':'middle',class:'tup'},Math.max(...s.map(o=>o.e.tu)));if(!full)g+=L(`M${xs[0]-4} ${yy+1}v-5H${m-7}M${m+7} ${yy-4}H${xs[xs.length-1]+9}v5`,1.1)})}})};
      const cutE=ev=>ev.filter(e=>e.t>=p.a-.01&&e.t<p.z-.01||e.full&&p.first);beam(cutE(p.b.u),0);if(p.b.l.length)g+='<g class="ft">',beam(cutE(p.b.l),1),g+='</g>';
      x=sx+p.w*f;xs.push([p,sx,x]);const fin=p.last&&p.bi===sc.bars.length-1;if(p.last)g+=p.b.re?L(`M${x+1} ${y0}V${y0+32}`,3.5)+L(`M${x-4} ${y0}V${y0+32}`)+dot(x-8.5,y0+12)+dot(x-8.5,y0+20):fin?L(`M${x+1} ${y0}V${y0+32}`,3.5)+L(`M${x-4} ${y0}V${y0+32}`):L(`M${x} ${y0}V${y0+32}`);
      if(p.b.v){const vy=y0-U+8,pv=sc.bars[p.bi-1]?.v===p.b.v,nv=sc.bars[p.bi+1]?.v===p.b.v;g+=L(`${p.first&&!pv?`M${sx+2} ${vy+11}V${vy}`:`M${sx} ${vy}`}H${x-1}${p.last&&!nv&&p.b.v===1?`V${vy+11}`:''}`,1.3)+(p.first&&!pv?NS('text',{x:sx+7,y:vy+14,'font-size':14},p.b.v+'.'):'')}
      out+=`<g class="bt" data-b="${p.bi}">`+NS('rect',{x:sx,y:y0-U+4,width:x-sx,height:H-up+U-6,fill:'transparent'})+cols+g+'</g>'});
    if(hasD){const yd=y0+(low?ty:stk?ty:34)+21,g0=q=>q[0].bi+q[0].a/q[0].b.T,g1=q=>q[0].bi+q[0].z/q[0].b.T,A=g0(xs[0]),Z=g1(xs[xs.length-1]),xAt=g=>{const q=xs.find(q=>g<g1(q)-1e-6)||xs[xs.length-1];return q[1]+Math.max(0,Math.min(1,(g-g0(q))/(g1(q)-g0(q))))*(q[2]-q[1])};
      dy.D.forEach(d=>{if(d.g>=A-1e-6&&d.g<Z-1e-6)out+=NS('text',{x:xAt(d.g)+(sc.bars[Math.floor(d.g+1e-6)]?.rs?17:9),y:yd+5,'font-size':20,class:'dyn'},d.w)});
      dy.HP.forEach(h=>{const a=Math.max(A,h.g0),z=Math.min(Z,h.g1);if(z-a<1e-3)return;const at=g=>dy.D.some(d=>Math.abs(d.g-g)<1e-3),x1=xAt(a)+(a===h.g0?at(h.g0)?34:9:3),x2=(z>=Z-1e-6?xs[xs.length-1][2]:xAt(z))-(z===h.g1&&z<Z-1e-6?4:6),fr=g=>(g-h.g0)/(h.g1-h.g0),w=g=>5.5*(h.up?fr(g):1-fr(g));
        out+=L(`M${x1} ${yd-w(a)}L${x2} ${yd-w(z)}M${x1} ${yd+w(a)}L${x2} ${yd+w(z)}`,1.4)})}
    acc+=H-up+U});
  const h=acc-2;el.innerHTML=`<svg viewBox="0 0 ${W} ${h}" height="${h}" role="img" aria-label="${esc('תווים, '+sc.bars.length+' תיבות במשקל '+sc.ts.join('/'))}" fill="currentColor">${out}</svg>`}
/* רשימת הנגינה. rep: כמה פעמים כל תיבה. מכות באמצע הזוג זזות בסווינג אל השליש השלישי.
   כשהשמיניות בסווינג, פעמה שיש בה חלקי 16 נשארת ישרה, וטריולות וסקסטולות נשארות במקומן. חלקי 16 בסווינג (swing:12) הם רק מעל שמיניות ישרות */
function buildScore(sc,rep=1){
  /* play: מה ששומעים שונה ממה שכתוב. ההדגשה בתווים הולכת לפי הזמן */
  if(sc.play){const r=buildScore(sc.play,rep),d=buildScore({...sc,play:0},rep),m=new Map(d.l.filter(e=>e.k).map(e=>[e.t.toFixed(3),e.i]));r.l.forEach(e=>{if(e.k)e.i=m.get(e.t.toFixed(3))});r.starts=d.starts;return r}
  const l=[],U=sc.unit,dy=dynOf(sc),ids=[],starts=[];let T=0,idx=0;
  const near=(a,b)=>Math.abs(a-b)<.01, evs=b=>[...b.u,...b.l].filter(e=>!e.tu&&!e.full), st16=(b,t)=>sc.swing===24&&evs(b).some(e=>Math.floor(e.t/48+1e-6)===Math.floor(t/48+1e-6)&&near(e.t%24,12));
  const sw=(t,b,tu)=>sc.swing&&!tu&&near(t%(sc.swing*2),sc.swing)&&!st16(b,t)?t+sc.swing/3:t;
  sc.bars.forEach((b,bi)=>{const ts=[...new Set([...b.u,...b.l].filter(e=>!e.full).map(e=>e.t))].sort((x,y)=>x-y);const id=ids[bi]={};ts.forEach(t=>{if([...b.u,...b.l].some(e=>e.t===t&&!e.rest))id[t]=idx++})});
  orderOf(sc.bars).forEach(bi=>{const b=sc.bars[bi];starts[bi]??=T/U;
    for(let r=0;r<rep;r++){const at={};[...b.u,...b.l].forEach(e=>{if(e.rest||e.off||e.ti)return;const o0=sw(e.t,b,e.tu),dur=sw(e.t+e.d,b,e.tu)-o0,K=o0.toFixed(2),o=at[K]=at[K]||{t:(T+sw(e.t,b,e.tu))/U,i:ids[bi][e.t],k:[]},L=dy.at(bi+e.t/b.T);
        [...e.v].forEach(v=>{const acc=e.a||e.ac?.[v],gh=e.g||e.gh?.[v];o.k.push([v,(gh?.26:acc?1:sc.lead?.[v]??(v==='s'?(sc.even??.95):v==='h'||v==='r'||v==='o'?.62:v==='b'?.95:.8))*L,e.st||''])});
        if(e.db)l.push({t:o.t+dur/U/2,k:[[e.v[0],(sc.even??.95)*L,e.st||'']],lv:L});
        o.lv=L;if(e.fl)o.fl=e.fl;if(e.rn)o.rn=[e.rn-1,dur/U,L,dy.at(bi+(e.t+e.d)/b.T-1e-4)]});
      l.push(...Object.values(at));let c=0;(sc.groups||Array.from({length:b.T/U},()=>U)).forEach((g,i)=>{l.push({t:(T+c)/U,c:i?0:1});c+=g});T+=b.T}});
  return{l:l.sort((a,b)=>a.t-b.t),len:T/U,starts}}

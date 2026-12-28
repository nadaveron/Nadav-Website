/* עמודי תווים שלמים: דפי קריאה, סולואים וגרובים.
   זמן נמדד ביחידות: רבע = 48, שמינית = 24, חלק 16 = 12, שמינית טריולה = 16, חלק 16 בסקסטולה = 8.
   אירוע: t מתי, d אורך כתוב, v אילו כלים, a מודגש, g גוסט, fl תווי חן, rn רול בכמה מכות, st יד, rest הפסק, tu 3 או 6 בתוך טריולה או סקסטולה */
const Q=48, DUR={w:192,h:96,q:48,e:24,s:12,t:6};
/* שפה קצרה לכתיבת דפים. תיבות מופרדות ב-|, למשל:  q e e 3(e e e) re e / R L R L ...
   לפני האורך: r הפסק, > הדגשה, ^ פלאם, * ראף. אחריו: . מנוקד, ~5 רול, :t כלי אחר */
function rowOf(txt,o={}){let hand=o.hand||'R';
  const bars=txt.split('|').map(b=>{const[n,st]=b.split('/'),sk=st?st.trim().split(/\s+/):null,u=[];let t=0,k=0,tu=0,m=1;
    for(const w of n.replace(/([36])\(/g,' $1( ').replace(/\)/g,' ) ').trim().split(/\s+/)){
      if(w==='3('||w==='6('){tu=+w[0];m=2/3;continue}if(w===')'){tu=0;m=1;continue}
      const x=/^([>^*]*)(r?)([whqest])(\.?)(?:~(\d+))?(?::(\w+))?$/.exec(w);if(!x)throw new Error('token '+w+' in '+b);
      const d=DUR[x[3]]*(x[4]?1.5:1)*m,e={t,d,v:x[6]||o.v||'s'};if(tu)e.tu=tu;
      if(x[2])e.rest=1;else{if(x[1].includes('>'))e.a=1;if(x[1].includes('^'))e.fl=1;if(x[1].includes('*'))e.fl=2;if(x[5])e.rn=+x[5];
        if(o.st){if(sk){e.st=sk[k++];if(!e.st)throw new Error('sticks '+b);hand=e.st==='R'?'L':'R'}else{e.st=hand;hand=hand==='R'?'L':'R'}}}
      u.push(e);t+=d}
    if(sk&&k!==sk.length)throw new Error('too many sticks '+b);return{T:t,u,l:[]}});
  return bars}
/* דף: רשימת שורות. כל שורה מתחילה שורה חדשה בתווים ומקבלת מספר */
function sheet(rows,ts,o={}){const T=ts[0]*192/ts[1],bars=rows.flatMap((r,i)=>rowOf(r,o).map((b,j)=>{if(Math.abs(b.T-T)>.01)throw new Error(`bar ${i+1}.${j+1} is ${b.T} not ${T}: ${r}`);return j?b:{...b,num:i+1}}));
  return{score:1,ts,bars,unit:ts[1]===8&&ts[0]%3===0?72:48,...o.x}}
/* גריד: מחרוזת לכל כלי, תו אחד לכל res יחידות. x רגיל, X מודגש, g גוסט, o פתוח, - ריק, f פלאם. groups: חלוקת התיבה, למשקלים לא זוגיים */
const UP='crohtsxwf', LOW='bp';
function grid(v,res,T=192,o={}){const len=Math.max(...Object.values(v).map(s=>s.replace(/[ |]/g,'').length))*res,G=o.groups||Array.from({length:T/48},()=>48),bars=[];
  for(let B=0;B<len;B+=T){const at=(names)=>{const m=new Map();for(const n of names){const s=(v[n]||'').replace(/[ |]/g,'');for(let i=0;i<T/res;i++){const c=s[(B/res+i)%(s.length||1)];if(!c||c==='-')continue;const t=i*res,e=m.get(t)||{t,v:'',ac:{},gh:{}};const k=c==='o'?'o':n;e.v+=k;if(c==='X')e.ac[k]=1;if(c==='g')e.gh[k]=1;if(c==='f')e.fl=1;m.set(t,e)}}return[...m.values()].sort((a,b)=>a.t-b.t)};
    const fill=(ev,low)=>{const r=[];let g0=0;for(const g of G){const g1=g0+g,x=ev.filter(e=>e.t>=g0&&e.t<g1),tu=res===16&&g===48&&x.some(e=>(e.t-g0)%48)?3:0;
        if(!x.length)r.push({t:g0,d:g,rest:1,v:''});
        else{if(x[0].t>g0)r.push({t:g0,d:x[0].t-g0,rest:1,v:'',...(tu?{tu}:{})});x.forEach((e,i)=>r.push({...e,d:(x[i+1]?.t??g1)-e.t,...(tu?{tu}:{})}))}g0=g1}
      if(!low)return r;/* שני רבעי הפסק צמודים בתחילת חצי תיבה הופכים לחצי, ותיבה ריקה להפסק שלם */
      if(r.every(e=>e.rest))return[{t:0,d:T,rest:1,full:1,v:''}];const q=[];r.forEach(e=>{const p=q[q.length-1];if(p&&p.rest&&e.rest&&p.d===48&&e.d===48&&p.t%96===0&&!o.groups){p.d=96;return}q.push({...e})});return q};
    const st=(o.st||'').replace(/ /g,''),u=fill(at(UP)),l=at(LOW);if(st)u.filter(e=>!e.rest).forEach((e,i)=>e.st=st[i%st.length]);
    bars.push({T,u,l:l.length||v.b||v.p?fill(l,1):[],...(o.lab?.[B/T]?{lab:o.lab[B/T]}:{})})}
  return{score:1,ts:o.ts||[T/48,4],bars,unit:o.unit||48,groups:o.groups,swing:o.swing||0,...o.x}}
const HEADX='chprox', SY={...POS,r:0,o:-4,p:38,x:12,w:12};
function drawScore(el,sc){
  const W=Math.max(240,el.clientWidth-20), L=(d,sw=1,x={})=>NS('path',{d,stroke:CC,fill:'none','stroke-width':sw,...x}), dot=(cx,cy)=>NS('circle',{cx,cy,r:1.7}), oval=(cx,cy,o)=>NS('ellipse',{cx,cy,rx:5.4,ry:3.9,transform:`rotate(-20 ${cx} ${cy})`,...(o?{fill:'none',stroke:CC,'stroke-width':1.7}:{})});
  const base=e=>e.tu?e.d*1.5:e.d, dotted=b=>[288,144,72,36,18].includes(b), lv=b=>{const p=dotted(b)?b/1.5:b;return p>=48?0:p===24?1:p===12?2:3};
  const low=sc.bars.some(b=>b.l.length), stk=sc.bars.some(b=>b.u.some(e=>e.st)), wd=d=>d>=192?64:d>=96?46:d>=48?34:d>=32?31:d>=24?27:d>=16?24:d>=12?21.5:20;
  /* עמודות לכל תיבה, ואם תיבה לא נכנסת בשורה אחת היא נחתכת באמצע */
  const parts=[];let idx=0;sc.bars.forEach((b,bi)=>{const ts=[...new Set([...b.u,...b.l].filter(e=>!e.full).map(e=>e.t))].sort((x,y)=>x-y);if(!ts.length)ts.push(0);
    const col=ts.map((t,i)=>{const u=b.u.find(e=>e.t===t),nx=(ts[i+1]??b.T)-t;return{t,i:u&&!u.rest||b.l.some(e=>e.t===t&&!e.rest)?idx++:-1,pre:(u?.fl?u.fl*9+4:0)+(u&&Object.keys(u.gh||{}).length?3:0),w:wd(nx)+(u&&dotted(base(u))?5:0)}});
    const mk=(c,a,z,first,last)=>({b,bi,c,a,z,first,last,w:12+c.reduce((s,k)=>s+k.w+k.pre,0)}),all=mk(col,0,b.T,1,1);
    if(all.w*.78>W-24&&col.length>3){const G=sc.groups||Array.from({length:b.T/sc.unit},()=>sc.unit);let h=0;for(const g of G){if(h>=b.T/2-.01)break;h+=g}parts.push(mk(col.filter(k=>k.t<h),0,h,1,0),mk(col.filter(k=>k.t>=h),h,b.T,0,1))}else parts.push(all)});
  const lines=[];let row=[],w=0;parts.forEach(p=>{const avail=W-(lines.length?24:40);if(row.length&&(p.b.num&&p.first||w+p.w*.77>avail)){lines.push(row);row=[];w=0}row.push(p);w+=p.w*.77});lines.push(row);
  const lab=sc.bars.some(b=>b.lab), nums=sc.bars.some(b=>b.num), up=lab?58:low&&stk&&sc.bars.some(b=>b.u.some(e=>e.tu))?62:46, H=up+(low?76:stk?64:48)+(low&&stk?18:0), ty=low?84:52;let out='',pf=9;
  const restG=(e,x,y)=>{const b=base(e),p=dotted(b)?b/1.5:b,d=dotted(b)?dot(x+9,y+12):'';if(e.full||p>=192)return L(`M${x-6} ${y+10}h12`,4);if(p===96)return L(`M${x-6} ${y+14}h12`,4)+d;return drawRest(p===48?1:p===24?.5:p===12?.25:.2,x,y+(p===48?16:17),L,dot)+d};
  lines.forEach((ln,li)=>{const y0=li*H+up,by=y0-26,yb=y0+61,ts=li?0:sc.ts[0]>9?26:16,x0=20+ts,tot=ln.reduce((a,p)=>a+p.w,0),f=Math.min((W-x0-4)/tot,1.6,li===lines.length-1&&li?pf*1.05:9);pf=f;let x=x0;const end=x0+tot*f+2;
    for(let k=0;k<5;k++)out+=L(`M0 ${y0+k*8}H${end}`,1,{opacity:.45});out+=L(`M6 ${y0+8}V${y0+24}M12 ${y0+8}V${y0+24}`,3.5);
    if(!li)sc.ts.forEach((n,i)=>out+=NS('text',{x:sc.ts[0]>9?30:25,y:y0+15+i*16,'font-size':19,'text-anchor':'middle'},n));
    if(nums&&ln[0].b.num&&ln[0].first)out+=NS('text',{x:0,y:y0-10,'font-size':17,class:'lab'},ln[0].b.num);
    ln.forEach(p=>{const X={},sx=x;x+=6*f;let g='',cols='';p.c.forEach(k=>{x+=k.pre*f;X[k.t]=x+7;if(k.i>=0)cols+=NS('g',{class:'n','data-i':k.i,'data-l':li},NS('rect',{class:'col',x:x-3,y:by-6,width:20,height:(low?96:stk?84:64),rx:5}));x+=k.w*f});
      if(p.b.lab&&p.first)g+=NS('text',{x:sx+6,y:by-16,'font-size':15,class:'lab'},esc(p.b.lab));
      const beam=(ev,down)=>{const it=[];ev.forEach(e=>{const nx=X[e.t]??X[p.c[0].t];if(e.rest){it.push(null);g+=NS('g',{class:'rest'},restG(e,e.full?(X[p.c[0].t]+x-8)/2:nx,down?y0+20:y0));return}
            const b=base(e),ys=[...e.v].map(v=>y0+SY[v]),far=down?Math.min(...ys):Math.max(...ys),l=lv(b),sxx=down?nx-4.9:nx+4.9;
            [...e.v].forEach(v=>{const y=y0+SY[v];if(HEADX.includes(v)){g+=L(`M${nx-4.5} ${y-4}l9 8m0-8l-9 8`,2);if(v==='c')g+=L(`M${nx-9} ${y}H${nx+9}`,1,{opacity:.6});if(v==='o')g+=NS('circle',{cx:nx,cy:y-11,r:3.2,fill:'none',stroke:CC,'stroke-width':1.4})}else g+=oval(nx,y,b>=96);
              if(e.gh?.[v]||e.g)g+=L(`M${nx-7} ${y-6}q-4 6 0 12M${nx+7} ${y-6}q4 6 0 12`,1.3)});
            if(b<192)g+=L(down?`M${sxx} ${far+1}V${yb}`:`M${sxx} ${far-1}V${by}`,1.4);if(dotted(b))g+=dot(nx+10,far-3);
            if(e.a||Object.keys(e.ac||{}).length)g+=L(`M${nx-4} ${by-11}l10 3.5l-10 3.5`,1.8);
            if(e.rn){g+=[0,1,2].map(k=>L(`M${sxx-4} ${by+9+k*4}l8 -3`,2)).join('')+NS('text',{x:nx,y:by-(e.a?14:5),'font-size':13,'text-anchor':'middle'},e.rn)}
            if(e.fl){const gy=y0+SY.s,gx=[];for(let k=e.fl;k>0;k--){const a=nx-4-k*9;gx.push(a);g+=NS('ellipse',{cx:a,cy:gy,rx:3.4,ry:2.5,transform:`rotate(-20 ${a} ${gy})`})+L(`M${a+3} ${gy}V${gy-18}`)}g+=e.fl===1?L(`M${gx[0]+3} ${gy-18}q1 5 5 7M${gx[0]-2} ${gy-8}l9 -6`):L(`M${gx[0]+3} ${gy-17}H${gx[1]+3}M${gx[0]+3} ${gy-13}H${gx[1]+3}`,2)}
            if(e.st)g+=NS('text',{x:nx,y:y0+ty,'font-size':15,'text-anchor':'middle',class:e.st},e.st);it.push({x:sxx,l,e})});
          /* קורות לפי פעמות, ובתיבה של שמיניות בלבד לפי חצי תיבה */
          const all8=!sc.groups&&sc.unit===48&&ev.every(e=>e.d===24&&!e.rest),G=[];let a=0;(sc.groups||Array.from({length:Math.ceil(p.b.T/(all8?96:sc.unit))},()=>all8?96:sc.unit)).forEach(n=>{G.push([a,a+n]);a+=n});
          G.forEach(([g0,g1])=>{const seg=[];let cur=[];ev.forEach((e,i)=>{if(e.t<g0||e.t>=g1)return;if(it[i]&&it[i].l>0)cur.push(it[i]);else{if(cur.length)seg.push(cur);cur=[]}});if(cur.length)seg.push(cur);
            seg.forEach(s=>{if(s.length===1){const o=s[0];for(let k=0;k<o.l;k++)g+=L(down?`M${o.x} ${yb-k*6}q1-6 7-9q2-3 .5-8`:`M${o.x} ${by+k*6}q1 6 7 9q2 3 .5 8`,1.7);return}
              for(let k=1;k<=3;k++)for(let i=0;i<s.length;i++){if(s[i].l<k)continue;let z=i;while(z+1<s.length&&s[z+1].l>=k)z++;const yy=down?yb-(k-1)*6-1.8:by+(k-1)*6+1.8,x2=z>i?s[z].x+.7:i?s[i].x-8:s[i].x+8;g+=L(`M${s[i].x-(z>i||!i?.7:-.7)} ${yy}H${x2}`,3.6);i=z}});
            const tu=ev.map((e,i)=>({e,i})).filter(o=>o.e.tu&&o.e.t>=g0&&o.e.t<g1);if(tu.length&&!down){const beats={};tu.forEach(o=>{const k=Math.floor(o.e.t/48+1e-6);(beats[k]=beats[k]||[]).push(o)});Object.values(beats).forEach(s=>{const xs=s.map(o=>X[o.e.t]),m=(xs[0]+xs[xs.length-1])/2+3,full=s.every(o=>it[o.i]&&it[o.i].l>0),yy=by-(s.some(o=>o.e.a||Object.keys(o.e.ac||{}).length)?17:6);
                g+=NS('text',{x:m,y:yy,'font-size':14,'text-anchor':'middle',class:'tup'},Math.max(...s.map(o=>o.e.tu)));if(!full)g+=L(`M${xs[0]-4} ${yy+1}v-5H${m-7}M${m+7} ${yy-4}H${xs[xs.length-1]+9}v5`,1.1)})}})};
      const cutE=ev=>ev.filter(e=>e.t>=p.a-.01&&e.t<p.z-.01||e.full&&p.first);beam(cutE(p.b.u),0);if(p.b.l.length)g+='<g class="ft">',beam(cutE(p.b.l),1),g+='</g>';
      x=sx+p.w*f;const fin=p.last&&p.bi===sc.bars.length-1;if(p.last)g+=fin?L(`M${x+1} ${y0}V${y0+32}`,3.5)+L(`M${x-4} ${y0}V${y0+32}`):L(`M${x} ${y0}V${y0+32}`);
      out+=`<g class="bt" data-b="${p.bi}">`+NS('rect',{x:sx,y:y0-up+4,width:x-sx,height:H-6,fill:'transparent'})+cols+g+'</g>'})});
  const h=lines.length*H-2;el.innerHTML=`<svg viewBox="0 0 ${W} ${h}" height="${h}" role="img" aria-label="${esc('תווים, '+sc.bars.length+' תיבות במשקל '+sc.ts.join('/'))}" fill="currentColor">${out}</svg>`}
/* רשימת הנגינה. rep: כמה פעמים כל תיבה. מכות באמצע הזוג זזות בסווינג אל השליש השלישי */
function buildScore(sc,rep=1){const l=[],U=sc.unit;let T=0,idx=0;const starts=[];
  const sw=t=>sc.swing&&Math.abs(t%(sc.swing*2)-sc.swing)<.01?t+sc.swing/3:t;
  sc.bars.forEach((b,bi)=>{const ts=[...new Set([...b.u,...b.l].filter(e=>!e.full).map(e=>e.t))].sort((x,y)=>x-y);if(!ts.length)ts.push(0);const id={};ts.forEach(t=>{if([...b.u,...b.l].some(e=>e.t===t&&!e.rest))id[t]=idx++});starts[bi]=T/U;
    for(let r=0;r<rep;r++){const at={};[...b.u,...b.l].forEach(e=>{if(e.rest)return;const o=at[e.t]=at[e.t]||{t:(T+sw(e.t))/U,i:id[e.t],k:[]};
        [...e.v].forEach(v=>{const acc=e.a||e.ac?.[v],gh=e.g||e.gh?.[v],any=e.a||Object.keys(e.ac||{}).length;o.k.push([v,gh?.26:acc?1:sc.lead?.[v]??(v==='s'?(sc.even??.95):v==='h'||v==='r'||v==='o'?.62:v==='b'?.95:.8),e.st||''])});
        if(e.fl)o.fl=e.fl;if(e.rn)o.rn=[e.rn-1,e.d/U]});
      l.push(...Object.values(at));let c=0;(sc.groups||Array.from({length:b.T/U},()=>U)).forEach((g,i)=>{l.push({t:(T+c)/U,c:i?0:1});c+=g});T+=b.T}});
  return{l:l.sort((a,b)=>a.t-b.t),len:T/U,starts}}

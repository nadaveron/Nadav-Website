/* היומן עצמו. עובד בשני מקומות עם אותו קוד:
   - בתוך Claude (role local): כל התלמידים שמורים אצל מי שפתח את העמוד.
   - באתר (role guest / student / teacher): כל תלמיד נכנס עם קוד אישי, והמורה רואה את כולם. */
const $=i=>document.getElementById(i), B=document.body.classList;
const API=window.DRUMS_API||(/(^|\.)nadavfriedman\.com$|\.pages\.dev$/.test(location.hostname)?'/drums/api':'');
const mem={}, ls={get(k){try{return localStorage.getItem(k)}catch{return mem[k]??null}},set(k,v){try{localStorage.setItem(k,v);return true}catch{mem[k]=v;return false}},del(k){delete mem[k];try{localStorage.removeItem(k)}catch{}}};
const SK='rudiments.v1';
let role='local', S={cur:'',st:{}}, saved=true, code='', key='';

/* ---------- נתונים: רשומה אחת לתלמיד. e רישומים, d מחיקות, h שיעורי בית, p הרשימה האישית ---------- */
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const newCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('');
const eid=e=>e.k+'@'+e.t, me=()=>S.st[S.cur], blank=n=>({n:n||'',nt:n?Date.now():0,x:0,d:[],e:[],h:[],p:''}), mig=k=>OLD[k]||k;
/* הרשימה האישית: זמן;מצב;מחסן שבועי;רשימה ליום א;...;רשימה ליום ש. במצב w מוצג כל מה שלא במחסן, במצב d רק מה שנבחר ליום */
const PLAN=/^[0-9a-z]+;[wd](;[\w.]*){8}$/, planT=p=>p?parseInt(p,36):0;
const planOf=s=>{const[,m='w',w='',...d]=(s.p||'').split(';'),set=x=>new Set((x||'').split('.').filter(Boolean));return{m,w:set(w),d:[0,1,2,3,4,5,6].map(i=>set(d[i]))}};
const planStr=p=>[Date.now().toString(36),p.m,...[p.w,...p.d].map(x=>[...x].join('.'))].join(';');
const byT=(a,b)=>a.t-b.t||(a.k<b.k?-1:1), row=e=>[e.k,e.b,e.t.toString(36)].join(',');
const pack=s=>({n:s.n,nt:s.nt||0,x:s.x||0,d:[...s.d].sort().join(' '),e:[...s.e].sort(byT).map(row).join(' '),h:[...s.h].sort(byT).map(row).join(' '),p:s.p||''});
const rows=(t,min)=>String(t||'').split(' ').map(r=>{const[k,b,t]=r.split(',');return{k:mig(k),b:Math.round(+b),t:parseInt(t,36)}}).filter(e=>/^\w+-\w+$/.test(e.k)&&e.b>=min&&e.b<=400&&e.t>0);
const unpack=o=>({n:String(o.n||'').slice(0,40),nt:+o.nt||0,x:+o.x||0,d:String(o.d||'').split(' ').filter(Boolean).map(i=>{const[k,t]=i.split('@');return mig(k)+'@'+t}),e:rows(o.e,20),h:rows(o.h,0),p:PLAN.test(o.p||'')?o.p:''});
function merge(id,o){const a=S.st[id];if(!a){S.st[id]=o;return}
  a.d=[...new Set([...a.d,...o.d])];const m=new Map([...a.e,...o.e].map(e=>[eid(e),e]));a.d.forEach(i=>m.delete(i));a.e=[...m.values()].sort(byT);
  const h=new Map();[...a.h,...o.h].sort(byT).forEach(e=>h.set(e.k,e));a.h=[...h.values()];if(planT(o.p)>planT(a.p))a.p=o.p;
  if(o.nt>(a.nt||0)){a.n=o.n;a.nt=o.nt;a.x=o.x}}
const live=()=>Object.keys(S.st).filter(i=>!S.st[i].x);
function load(){try{const j=JSON.parse(ls.get(SK)||'null');if(j?.st){for(const i in j.st)S.st[i]=unpack(j.st[i]);S.cur=j.cur}}catch{}fix()}
function fix(){const l=live();if(!l.includes(S.cur))S.cur=l[0]||'';if(!S.cur){S.cur=role==='local'?uid():'-';S.st[S.cur]=blank()}if(S.cur!=='-')delete S.st['-']}
const keep=()=>{saved=ls.set(SK,JSON.stringify({cur:S.cur,st:Object.fromEntries(Object.entries(S.st).filter(([i])=>i!=='-').map(([i,s])=>[i,pack(s)]))}))};
function persist(id=S.cur){keep();if(role==='local')push(id);else{dirty.add(id);ls.set('drums.dirty',[...dirty].join(' '));soon()}}

/* בתוך Claude: מי שמחובר לחשבון מקבל גם שמירה פרטית בחשבון, מעבר לדפדפן */
let cloud=null;const busy={},again={};
async function push(id){if(!cloud||!S.st[id])return;const s=S.st[id];if(!s.n&&!s.e.length&&!s.d.length)return;if(busy[id]){again[id]=1;return}busy[id]=1;
  try{await cloud.db.doc(cloud.path+'/'+id).set(pack(s));cloud.ok=true}catch{cloud.ok=false}busy[id]=0;if(again[id]){again[id]=0;push(id)}}
async function connect(){try{
  const[db,user]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const path='data/users/'+id;
  db.collection(path).onSnapshot(sn=>{const before=JSON.stringify(S.st),rem={};sn.docs.forEach(d=>{const o=unpack(d.data());rem[d.id]=JSON.stringify(d.data());merge(d.id,o)});
    const c=S.st[S.cur];if(c&&!c.n&&!c.e.length&&live().some(i=>i!==S.cur)){delete S.st[S.cur];S.cur=''}fix();
    if(JSON.stringify(S.st)!==before){keep();all()}
    if(!sn.metadata?.fromCache){if(!cloud)cloud={db,path,ok:true};for(const i in S.st){const r=rem[i]&&JSON.parse(rem[i]),p=pack(S.st[i]);if(!r||Object.keys(p).some(k=>p[k]!==(r[k]??'')))push(i)}}
  },()=>{cloud=null})}catch{}}

/* באתר: סנכרון מול השרת. בלי רשת הכול ממשיך לעבוד ונשלח אחר כך */
const dirty=new Set();let syncing=0,resync=0,st=0,net='wait';
async function post(path,body){const r=await fetch(API+'/'+path,{method:'POST',headers:{'content-type':'application/json',...(key?{authorization:'Bearer '+key}:{})},body:JSON.stringify(body)});if(!r.ok)throw Object.assign(new Error('http'),{status:r.status});return r.json()}
const soon=()=>{clearTimeout(st);st=setTimeout(sync,600)};
async function sync(){if(!API||role==='guest'||role==='local')return;if(syncing){resync=1;return}syncing=1;const before=JSON.stringify([S.st,S.cur]);
  try{
    if(role==='student'){const o=await post('me',{k:code,...pack(me())});merge(code,unpack(o));dirty.clear()}
    else{const ids=[...dirty].filter(i=>S.st[i]),r=await post('class',{students:ids.map(i=>({i,...pack(S.st[i])}))});ids.forEach(i=>dirty.delete(i));r.students.forEach(s=>merge(s.i,unpack(s)));fix()}
    ls.set('drums.dirty',[...dirty].join(' '));net='ok'
  }catch(e){net=e.status===401||e.status===404?'denied':'off';if(net==='denied'){leave(role==='teacher'?'סיסמת המורה השתנתה. צריך להיכנס מחדש.':'הקוד הזה כבר לא פעיל. אפשר לבקש קוד חדש מהמורה.');syncing=0;return}}
  syncing=0;keep();if(JSON.stringify([S.st,S.cur])!==before)all();else dlgDraw();if(resync){resync=0;soon()}}
function leave(m){role='guest';code=key='';['drums.code','drums.key','drums.dirty','drums.ost',SK].forEach(ls.del);ost='';S={cur:'',st:{}};dirty.clear();if(run)stop();$('dlg').close();gate(m||'')}
function gate(m){fix();B.add('gate');B.remove('open','cls');$('gmsg').textContent=m}
function manifest(){let l=document.querySelector('link[rel=manifest]');if(!l){l=document.createElement('link');l.rel='manifest';document.head.append(l)}l.href=API+'/manifest'+(role==='student'?'?k='+code:'')}
const link=i=>location.origin+'/drums/?k='+i;

/* ---------- מסך ---------- */
let cur=null, last=null, tt=0, listY=0, reps=1, cs=0;
const wide=()=>innerWidth>=960, shown=()=>cur&&(B.contains('open')||wide()), inf=()=>cur&&cur.v[4]&&reps===INF;
/* אוסטינטו רגליים: בחירה אחת לכל רודימנטי הידיים. רישום עם אוסטינטו נשמר בנפרד, במפתח para-base_bai */
let ost='',ostOpen=0;const feet=()=>!!(ost&&cur?.e.hands), ck=()=>cur.k+(feet()?'_'+ost:'');
const kp=k=>{const[b,o]=k.split('_'),x=KEYS.get(b);return x&&(!o||OST.has(o)&&x.e.hands)?{...x,b,o:o||''}:null};
function pattern(pass=0){const v=cur.v,n=v[4]?reps:1,get=d=>reps===INF&&v[4]?v[2](2).map(s=>({...s,reps:INF})):v[2](n,d);let raw=get();if(!feet())return raw;
  const o=OST.get(ost),O=fitOst(o,raw);
  if(cur.e.id.startsWith('pyr')&&!inf()){const len=r=>r.reduce((a,s)=>a+s.beats.length*s.reps,0);if(len(raw)%O.len){const d=get(1);if(len(d)%O.len===0)raw=d}}
  return Object.assign(addFeet(raw,O,pass),{say:o.name})}
/* באינסוף עם אוסטינטו ארוך מציגים רק את השלב הנוכחי */
const solo=p=>inf()&&feet()&&p.reduce((a,s)=>a+s.beats.length,0)>24;
const of=(k,s=me())=>s.e.filter(e=>e.k===k), best=l=>Math.max(...l.map(e=>e.b));
const D=t=>{const d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate())}, day=t=>+D(t), dm=t=>{const d=new Date(t);return d.getDate()+'.'+(d.getMonth()+1)};
const weekDays=()=>{const n=new Date();return[0,1,2,3,4,5,6].map(i=>+new Date(n.getFullYear(),n.getMonth(),n.getDate()-n.getDay()+i))};
/* שיעורי בית פעילים, עם השיא מאז שניתנו */
const hwOf=s=>s.h.filter(h=>h.b>0&&kp(h.k)).map(h=>{const l=of(h.k,s),since=l.filter(e=>e.t>=h.t);return{...h,top:l.length?best(l):0,done:since.length>0&&best(since)>=h.b}});
const vname=k=>{const{e,v,o}=kp(k);return e.name+', '+v[1]+(o?', עם '+OST.get(o).name:'')};
function days(s,n){const by={};s.e.forEach(e=>{const d=day(e.t);by[d]=(by[d]||0)+1});const td=day(Date.now());
  return weekDays().map((d,i)=>{const c=by[d]||0;return`<li class="${c?'did ':''}${d===td?'today':''}" aria-label="יום ${'אבגדהוש'[i]}, ${c} רישומים"><b>${n&&c?c:''}</b><span>${'אבגדהוש'[i]}</span></li>`}).join('')}
function head(){const s=me();$('hello').textContent=s.n?'האימונים של '+s.n:'איך קוראים לך?';$('nameform').hidden=!!s.n||role!=='local';$('week').innerHTML=days(s,1);$('toclass').hidden=role==='student';
  const done=new Set(s.e.map(e=>e.k.split('_')[0]).filter(k=>KEYS.has(k))).size;$('count').textContent=done?`${done} מתוך ${KEYS.size} וריאציות כבר עם טמפו`:`${KEYS.size} וריאציות מחכות לטמפו ראשון`}
function board(){const b={},s=me(),hw=hwOf(s),t={};s.e.forEach(e=>b[e.k]=Math.max(b[e.k]||0,e.b));hw.forEach(h=>t[h.k]=h);
  $('hw').hidden=!hw.length;$('hw').innerHTML='<h2>שיעורי בית</h2>'+hw.map(h=>`<button type="button" data-h="${h.k}"><span>${vname(h.k)}</span><b>${h.done?'הושלם':h.top?h.top+' מתוך '+h.b:'יעד '+h.b}</b><i style="--w:${h.done?100:Math.min(100,Math.round(h.top/h.b*100))}%"></i></button>`).join('');
  const p=planOf(s),dm=p.m==='d',dv=dayNow(),on=e=>dm?p.d[dv].has(e.id):!p.w.has(e.id),list=LIST.filter(on),rest=LIST.filter(e=>!on(e)),W='אבגדהוש',any=new Set(p.d.flatMap(x=>[...x])).size,n1=n=>n===1?'רודימנט אחד':n+' רודימנטים';
  $('plan').innerHTML=`<h2>הרשימה שלי</h2><div class="seg" role="group" aria-label="סוג הרשימה"><button type="button" data-m="w" aria-pressed="${!dm}">אחת לכל השבוע</button><button type="button" data-m="d" aria-pressed="${dm}">אחרת לכל יום</button></div>`
    +(dm?`<div class="dsel" role="group" aria-label="היום ברשימה">${[...W].map((l,i)=>`<button type="button" data-day="${i}" aria-pressed="${i===dv}" aria-label="יום ${l}, ${n1(p.d[i].size)}"${i===new Date().getDay()?' class="now"':''}>${l}<small>${p.d[i].size||'–'}</small></button>`).join('')}</div>`:'')
    +`<p>${dm?(list.length?`ביום ${W[dv]} ${n1(list.length)}. לאורך השבוע ${any} מתוך ${LIST.length}.`:`ליום ${W[dv]} עוד אין רשימה. מוסיפים רודימנטים מהמחסן, רק לימים שמתאמנים בהם.`):rest.length?`${n1(list.length)} ברשימה, ${rest.length} במחסן.`:'אפשר לשלוח למחסן רודימנטים שלא עובדים עליהם עכשיו, או לסדר רשימה אחרת לכל יום וכך לעבור על יותר רודימנטים בשבוע.'}</p>`;
  ostUI();
  let sec='';const rw=EX.map(e=>{if(e.sec){sec=e.sec;return''}if(!on(e))return'';const h2=sec?`<h2>${sec}</h2>`:'';sec='';
    return h2+`<div class="row"><div class="rh"><h3>${e.name}</h3><button type="button" class="out" data-out="${e.id}" aria-label="${e.name}: להעביר למחסן">למחסן</button></div><div class="cells">${e.vars.map(v=>{const k=e.id+'-'+v[0],f=k+(ost&&e.hands?'_'+ost:''),h=t[f];return`<button type="button" class="cell${b[f]?' has':''}${h&&!h.done?' due':''}" data-k="${k}" aria-current="${!!shown()&&cur.k===k}"><span class="num">${b[f]||'–'}</span><span>${v[1]}</span>${f!==k&&b[k]?`<small>בלי: ${b[k]}</small>`:''}${h?`<em>${h.done?'שיעורי בית, הושלם':'יעד '+h.b}</em>`:''}</button>`}).join('')}</div></div>`}).join('');
  $('board').innerHTML=rw+(rest.length?`<div class="store"><h2>מחסן הרודימנטים</h2><ul>${rest.map(e=>{const ds=dm?[...W].filter((_,i)=>p.d[i].has(e.id)):[];return`<li><button type="button" class="nm" data-k="${e.id}-${e.vars[0][0]}">${e.name}${dm?`<small>${ds.length?(ds.length>1?'בימים ':'ביום ')+ds.join(', '):'עוד לא באף יום'}</small>`:''}</button><button type="button" data-in="${e.id}" aria-label="${e.name}: להוסיף לרשימה">הוספה</button></li>`}).join('')}</ul></div>`:'')}
/* אותו בורר מופיע בלוח ובתוך כל תרגיל ידיים */
function ostUI(){const o=OST.get(ost),h=ost||ostOpen?`<label><span>אוסטינטו רגליים</span><select class="osel">${o?'':'<option value="" selected disabled>בחירת אוסטינטו</option>'}${OSTS.map(x=>`<option value="${x.id}"${x.id===ost?' selected':''}>${x.name}${x.m?' ('+x.m+')':''}</option>`).join('')}</select></label><button type="button" data-ost="off">${o?'הסרה':'ביטול'}</button>${o?`<p>${o.say}</p>`:''}`:'<button type="button" data-ost="on">+ אוסטינטו רגליים</button>';
  document.querySelectorAll('.ost').forEach(x=>{x.hidden=x.id==='ostx'&&!cur?.e.hands;x.classList.toggle('on',!!ost);if(x.dataset.v!==h){x.innerHTML=h;x.dataset.v=h}});
  $('tost').hidden=!ost;$('dock').classList.toggle('o3',!!ost);
  $('ostnote').hidden=!ost;$('ostnote').textContent=ost?'הלוח מראה את הטמפו שלך עם '+o.name+'. הטמפו בלי אוסטינטו נשמר בנפרד.':''}
function setOst(id){if(id===ost&&!ostOpen)return;const was=run;if(was)stop();ost=id;ostOpen=0;ls.set('drums.ost',id);if(id&&!snd.o)mute('o',true);mixUI();
  if(cur){const l=of(ck());if(l.length)tempo(l[l.length-1].b)}board();if(cur)ex();if(was)begin()}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-ost]');if(!b)return;const box=b.closest('.ost');if(b.dataset.ost==='off'){if(ost)setOst('');else{ostOpen=0;ostUI()}return}
  ostOpen=1;ostUI();const s=box.querySelector('select');s.focus();try{s.showPicker()}catch{}});
document.addEventListener('change',e=>{if(e.target.classList?.contains('osel')&&e.target.value)setOst(e.target.value)});
let dayPick=null;const dayNow=()=>dayPick??new Date().getDay();
function replan(f,say){const s=me(),was=s.p||'',p=planOf(s);f(p);s.p=planStr(p);persist();board();if(say)toast(say,()=>{const o=planOf({p:was});me().p=planStr(o);persist();board()})}
function stave(){if(!cur||!$('staff').clientWidth)return;const p=pattern(),i=inf();$('staff').classList.toggle('inf',!!i);$('stage').hidden=!i;if(i)cs=Math.min(cs,p.length-1);drawStaff($('staff'),p,undefined,solo(p)?cs:undefined);if(i)onStage(cs)}
function onStage(i){const was=cs,p=pattern(),n=p.length;cs=i;if(was!==i&&solo(p)){drawStaff($('staff'),p,undefined,i);lit=null;line=''}const g=$('staff').querySelectorAll('.bt');g.forEach(x=>x.classList.toggle('cs',+x.dataset.s===i));const lb=p[i]?.label;$('sname').textContent=lb?`${lb}, ${i+1} מתוך ${n}`:`שלב ${i+1} מתוך ${n}`}
const onShow=p=>drawStaff($('staff'),p);
function toStage(i){const n=pattern().length;i=(i+n)%n;if(run&&run.st){run.next=i;$('sname').textContent='עוברים לשלב '+(i+1)}else onStage(i)}
function ex(){if(!cur)return;const{e,v,k}=cur;$('xname').textContent=e.name;$('tip').textContent=e.tip;$('vdesc').textContent=v[3]+(feet()&&v[0]==='cym'&&OST.get(ost).b.length?' באוסטינטו הזה הבס תפוס, אז הדגש על המצילה בלבד.':'')+(feet()&&OST.get(ost).six?' ב-6/8 הטמפו הוא של רבע מנוקד: שתי פעמות בתיבה.':'');
  $('vars').innerHTML=e.vars.map(w=>`<button type="button" data-k="${e.id}-${w[0]}" aria-pressed="${w===v}">${w[1]}</button>`).join('');
  $('reps').hidden=!v[4];$('reps').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r===reps));ostUI();stave();prog();hwbox()}
function hwbox(){const h=hwOf(me()).find(x=>x.k===ck()),t=role!=='student';$('hwbox').hidden=!t&&!h;
  $('hwbox').innerHTML=`<p>${h?`שיעורי בית${feet()?' עם '+OST.get(ost).name:''}: להגיע ל-<b>${h.b}</b>${h.done?', <b>הושלם</b>':''}`:'לא ניתן כשיעורי בית'}</p>`+(t?`<div class="line">${h?'<button type="button" data-hw="0">הסרה</button>':''}${!h||h.b!==bpm||h.done?`<button type="button" data-hw="${bpm}">${h?'יעד חדש':'לתת כשיעורי בית'}: ${bpm}</button>`:''}</div>`:'')}
function prog(){const l=of(ck());$('ptit').textContent='ההתקדמות'+(feet()?' עם '+OST.get(ost).name:'');$('none').hidden=!!l.length;$('prog').hidden=!l.length;if(!l.length)return;const m=best(l);
  $('fb').textContent=m;$('fl').textContent=l[l.length-1].b;$('ff').textContent=l[0].b;
  $('bars').innerHTML=l.slice(-10).map(e=>`<div class="${e.b===m?'top1':''}">${e.b}<i style="height:${Math.round(e.b/m*66)}%"></i>${dm(e.t)}</div>`).join('');
  $('log').innerHTML=l.slice().reverse().map(e=>`<li><span><b>${e.b}</b> BPM, ${dm(e.t)}</span><button type="button" data-del="${eid(e)}">מחיקה</button></li>`).join('')}
/* מסך המורה */
function roster(){const w=new Set(weekDays()),td=day(Date.now()),l=live().filter(i=>i!=='-'&&(S.st[i].n||S.st[i].e.length)).map(i=>({i,s:S.st[i]})).sort((a,b)=>a.s.n.localeCompare(b.s.n,'he'));
  const act=l.filter(x=>x.s.e.some(e=>w.has(day(e.t)))).length;
  $('csumm').textContent=!l.length?(role==='teacher'?'מוסיפים תלמיד, ושולחים לו את הקישור האישי שלו. הוא לא צריך חשבון ולא סיסמה.':'כאן יופיעו כל התלמידים ששמורים אצלך.'):`${act} מתוך ${l.length} תלמידים התאמנו השבוע`;
  $('roster').innerHTML=l.map(({i,s})=>{const ls=s.e.length?Math.max(...s.e.map(e=>e.t)):0,ago=ls?Math.round((td-day(ls))/864e5):-1,hw=hwOf(s),dn=hw.filter(h=>h.done).length;
    return`<li><button type="button" class="nm" data-s="${esc(i)}">${esc(s.n||'בלי שם')}</button><ul class="days">${days(s)}</ul><p class="st"><span class="${ago>6||ago<0?'late':''}">${ago<0?'עוד לא נרשם אימון':ago===0?'אימון אחרון היום':ago===1?'אימון אחרון אתמול':'אימון אחרון לפני '+ago+' ימים'}</span><br>${hw.length?`שיעורי בית: <b>${dn} מתוך ${hw.length}</b>`:'אין שיעורי בית'}</p>${role==='teacher'?`<button type="button" data-l="${esc(i)}">העתקת קישור</button>`:`<button type="button" data-s="${esc(i)}">פתיחת היומן</button>`}</li>`}).join('')}
function tempo(b,kp){bpm=Math.min(260,Math.max(30,Math.round(b)||60));if(!kp)$('bpm').value=bpm;$('slide').value=bpm;$('save').textContent='הגעתי ל-'+bpm+', לרשום';if(cur&&role!=='student')hwbox()}
const lastBpm=()=>{const l=of(ck());tempo(l.length?l[l.length-1].b:60)};
function route(){if(B.contains('gate'))return;const k=location.hash.slice(1),cls=k==='teacher'&&role!=='student',hitk=KEYS.get(k);if(!B.contains('open')&&!B.contains('cls'))listY=scrollY;
  if(run)stop();$('toast').hidden=true;B.toggle('open',!!hitk);B.toggle('cls',cls);if(cls){roster();scrollTo(0,0);return}
  const x=hitk||(!cur?KEYS.values().next().value:null);if(x){cur={...x,k:x.e.id+'-'+x.v[0]};cs=0;lastBpm()}
  head();board();ex();if(!wide())scrollTo(0,hitk?0:listY)}
const go=k=>{if(location.hash.slice(1)===k)route();else location.hash=k};
function all(){if(B.contains('gate'))return;if(B.contains('cls'))roster();else{head();board();if(cur){prog();hwbox()}}dlgDraw()}
function toast(m,undo){$('toast').firstElementChild.textContent=m;$('undo').hidden=!undo;last=undo;$('toast').hidden=false;$('toast').style.bottom=(B.contains('cls')?16:$('dock').offsetHeight+12)+'px';clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,6000)}
const drop=id=>{const s=me();s.e=s.e.filter(e=>eid(e)!==id);s.d.push(id)}, redo=()=>{persist();head();board();prog();hwbox()};

$('left').onclick=e=>{const b=e.target.closest('button');if(!b)return;const{k,h,out:o,in:i,m,day:d}=b.dataset,nm=x=>LIST.find(e=>e.id===x).name;
  if(k)go(k);
  else if(h){const x=kp(h);if(x.e.hands)setOst(x.o);go(x.b)}
  else if(o)replan(p=>p.m==='d'?p.d[dayNow()].delete(o):p.w.add(o),nm(o)+' עבר למחסן');
  else if(i)replan(p=>p.m==='d'?p.d[dayNow()].add(i):p.w.delete(i),nm(i)+' נוסף לרשימה');
  else if(m)replan(p=>{p.m=m;dayPick=null});
  else if(d){dayPick=+d;board()}
  if(m||d)$('plan').querySelector(m?`[data-m="${m}"]`:`[data-day="${d}"]`)?.focus({preventScroll:true})};
$('vars').onclick=e=>{const b=e.target.closest('[data-k]');if(b)go(b.dataset.k)};
$('back').onclick=()=>go('');$('toclass').onclick=()=>go('teacher');
$('reps').onclick=e=>{const r=+e.target.dataset?.r;if(!r)return;const was=run;if(was)stop();reps=r;cs=0;$('reps').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r===reps));stave();if(was)begin()};
$('staff').onclick=e=>{const g=e.target.closest?.('.bt');if(g&&inf())toStage(+g.dataset.s)};
$('stage').onclick=e=>{const d=+e.target.dataset?.st;if(d)toStage((run?.next??cs)+d)};
const begin=()=>shown()?start(pattern(),inf()?cs:undefined,pattern):start(null);
$('play').onclick=()=>run?stop():begin();
document.querySelector('.tempo').onclick=e=>{const d=+e.target.dataset?.d;if(d)tempo(bpm+d)};
$('slide').oninput=()=>tempo(+$('slide').value);
$('bpm').oninput=()=>{const n=+$('bpm').value;if(n>=30&&n<=260)tempo(n,1)};
$('bpm').onchange=()=>tempo(+$('bpm').value||bpm);$('bpm').onfocus=()=>$('bpm').select();
let taps=[];$('tap').onclick=()=>{const n=performance.now();if(taps.length&&n-taps[taps.length-1]>2000)taps=[];taps.push(n);taps=taps.slice(-6);if(taps.length>1)tempo(60000*(taps.length-1)/(n-taps[0]))};
/* מיקסר: עוצמה לכל ערוץ, נשמרת במכשיר. הכפתורים משתיקים, והזזת מחוון של ערוץ מושתק מחזירה אותו */
const CH={d:['תופים','d'],c:['מטרונום','c'],b:['בס ברגל','o'],p:['הייהט ברגל','o']}, TG={d:'tdrum',c:'tclick',o:'tost'};
(ls.get('drums.mix')||'').split(',').forEach((v,i)=>{if(/^\d+$/.test(v)&&+v<=100)mix[Object.keys(CH)[i]]=+v});
/* צליל הבס: מחווני כיוון, רק ביומן של נדב בתוך Claude */
const TN={dep:'עומק',len:'אורך',att:'נקישה'}, tuner=()=>role==='local';
if(tuner())(ls.get('drums.tone')||'').split(',').forEach((v,i)=>{if(/^\d+$/.test(v)&&+v<=100)bassTone[Object.keys(TN)[i]]=+v});
function mute(k,on){snd[k]=on;$(TG[k]).setAttribute('aria-pressed',on);level();mixUI()}
function mixUI(){if($('mixer').hidden)return;const l=Object.keys(CH).filter(k=>CH[k][1]!=='o'||ost),id=l.join();
  if($('mixer').dataset.v!==id){$('mixer').dataset.v=id;$('mixer').innerHTML=l.map(k=>`<label data-c="${k}"><span>${CH[k][0]}</span><b class="num"></b><input type="range" min="0" max="100" data-c="${k}"></label>`).join('')+(tuner()?'<h3>צליל הבס</h3><div class="tone">'+Object.keys(TN).map(k=>`<label data-t="${k}"><span>${TN[k]}</span><b class="num"></b><input type="range" min="0" max="100" data-t="${k}"></label>`).join('')+'</div>':'')+'<button type="button">איזון רגיל</button>'}
  $('mixer').querySelectorAll('[data-t] input').forEach(i=>{const k=i.dataset.t;if(+i.value!==bassTone[k])i.value=bassTone[k];i.previousElementSibling.textContent=bassTone[k]});
  $('mixer').querySelectorAll('label[data-c]').forEach(x=>{const k=x.dataset.c,i=x.querySelector('input');if(+i.value!==mix[k])i.value=mix[k];x.querySelector('b').textContent=mix[k];x.classList.toggle('off',!snd[CH[k][1]])});
  $('mixer').querySelector('button').hidden=l.every(k=>mix[k]===MIX0[k])&&(!tuner()||Object.keys(TN).every(k=>bassTone[k]===TONE0[k]))}
const mixSet=()=>{ls.set('drums.mix',Object.keys(CH).map(k=>mix[k]).join());level();mixUI()};
for(const k in TG)$(TG[k]).onclick=()=>mute(k,!snd[k]);
$('tmix').onclick=()=>{const o=$('mixer').hidden;$('mixer').hidden=!o;$('tmix').setAttribute('aria-expanded',o);mixUI()};
const toneSet=()=>{ls.set('drums.tone',Object.keys(TN).map(k=>bassTone[k]).join());kick=null;mixUI()};
$('mixer').oninput=e=>{const k=e.target.dataset.c,t=e.target.dataset.t;if(t){bassTone[t]=+e.target.value;toneSet()}if(!k)return;mix[k]=+e.target.value;if(!snd[CH[k][1]])mute(CH[k][1],true);mixSet()};
$('mixer').onclick=e=>{if(e.target.tagName==='BUTTON'){Object.assign(mix,MIX0);mixSet();if(tuner()){Object.assign(bassTone,TONE0);toneSet()}}};
$('save').onclick=()=>{if(!cur)return;const k=ck(),l=of(k),rec=l.length&&bpm>best(l),was=hwOf(me()).find(h=>h.k===k)?.done,e={k,b:bpm,t:Date.now()};me().e.push(e);redo();
  const now=hwOf(me()).find(h=>h.k===k)?.done;toast(now&&!was?'שיעורי הבית בתרגיל הזה הושלמו':rec?`שיא חדש: ${bpm}`:`נרשם ${bpm}`,()=>{drop(eid(e));redo()})};
$('undo').onclick=()=>{$('toast').hidden=true;last?.()};
$('log').onclick=e=>{const id=e.target.dataset?.del;if(!id)return;const x=me().e.find(y=>eid(y)===id);drop(id);redo();toast('הרישום נמחק',()=>{me().e.push({...x,t:x.t+1});me().e.sort(byT);redo()})};
$('hwbox').onclick=e=>{const v=e.target.dataset?.hw;if(v===undefined)return;const s=me();const k=ck();s.h=[...s.h.filter(h=>h.k!==k),{k,b:+v,t:Date.now()}];persist();board();hwbox()};
const rename=n=>{n=n.trim();if(!n)return false;const s=me();s.n=n;s.nt=Date.now();persist();return true};
$('nameform').onsubmit=e=>{e.preventDefault();if(rename($('nm').value)){$('nm').value='';all()}};
const pick=i=>{S.cur=i;dayPick=null;keep();if(cur)lastBpm()};
$('cadd').onsubmit=e=>{e.preventDefault();const n=$('newname').value.trim();if(!n)return $('newname').focus();const i=role==='teacher'?newCode():uid();S.st[i]=blank(n);$('newname').value='';
  const c=S.st[S.cur];if(c&&!c.n&&!c.e.length)delete S.st[S.cur];S.cur=i;persist(i);roster();if(role==='teacher')toast(n+' נוסף. עכשיו שולחים את הקישור האישי.')};
$('roster').onclick=async e=>{const b=e.target.closest('[data-s]'),l=e.target.closest('[data-l]');if(b){pick(b.dataset.s);go('')}
  if(l){const u=link(l.dataset.l);try{await navigator.clipboard.writeText(u);toast('הקישור הועתק')}catch{toast(u)}}};
addEventListener('keydown',e=>{if(e.code==='Space'&&!B.contains('cls')&&!B.contains('gate')&&!e.target.closest?.('button,input,textarea,summary,dialog')){e.preventDefault();$('play').click()}});

/* ---------- הגדרות ---------- */
const msg=t=>$('dmsg').textContent=t;let sure=0;
function dlgDraw(){if(!$('dlg').open)return;document.querySelectorAll('[data-for]').forEach(d=>d.hidden=!d.dataset.for.split(' ').includes(role)||('one'in d.dataset&&B.contains('cls')));$('mycode').textContent=code;
  $('sync1').textContent=$('sync2').textContent=net==='ok'?'הכול שמור ומסונכרן.':net==='off'?'אין חיבור כרגע. הרישומים שמורים כאן ויישלחו כשתהיה רשת.':'מסנכרן...';
  $('where').textContent=!saved?'הדפדפן הזה חוסם שמירה. כדאי להעתיק קוד גיבוי בסוף כל אימון, אחרת הרישומים יימחקו.':cloud?.ok?'הרישומים נשמרים בחשבון שלך. הקוד מאפשר להעביר יומן למישהו אחר.':'הרישומים נשמרים רק בדפדפן הזה. כדי לא לאבד אותם, כדאי לשמור מדי פעם קוד גיבוי, למשל בהודעה לעצמך.'}
$('menu').onclick=()=>{$('dlg').showModal();msg('');sure=0;$('delst').textContent='מחיקת היומן';$('ren').value=me().n;dlgDraw()};
$('dclose').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('rens').onclick=()=>{if(rename($('ren').value)){all();msg('השם נשמר.')}};
$('delst').onclick=()=>{if(!sure){sure=1;$('delst').textContent='בטוח? לחיצה נוספת מוחקת';return}sure=0;const i=S.cur,s=me();s.x=1;s.nt=Date.now();s.d=[...s.d,...s.e.map(eid)];s.e=[];s.h=[];persist(i);fix();keep();$('dlg').close();all();go(live().filter(j=>j!=='-'&&S.st[j].n).length||role==='teacher'?'teacher':'')};
$('logout').onclick=()=>{if(dirty.size&&net==='off'){msg('יש רישומים שעוד לא נשלחו. כדאי לצאת רק אחרי שהחיבור חוזר.');return}leave('')};
async function copy(t,ok){try{await navigator.clipboard.writeText(t);msg(ok)}catch{msg(t)}}
$('clink').onclick=()=>copy(link(S.cur),'הקישור האישי הועתק.');
const withOst=(s,e)=>{const m=new Map();s.e.forEach(x=>{const p=kp(x.k);if(p&&p.o&&p.e===e)m.set(x.k,Math.max(m.get(x.k)||0,x.b))});return[...m].map(([k,b])=>{const p=kp(k);return p.v[1]+', עם '+OST.get(p.o).name+': '+b})};
$('csum').onclick=()=>{const s=me(),b={},w=new Set(weekDays()),d=new Set(s.e.map(e=>day(e.t)).filter(x=>w.has(x))),hw=hwOf(s);s.e.forEach(e=>b[e.k]=Math.max(b[e.k]||0,e.b));
  const r=LIST.map(e=>{const p=e.vars.filter(v=>b[e.id+'-'+v[0]]).map(v=>v[1]+': '+b[e.id+'-'+v[0]]).concat(withOst(s,e));return p.length?`*${e.name}*\n${p.join('\n')}\n`:''}).filter(Boolean),n=new Date();
  copy([`יומן רודימנטים: ${s.n||'בלי שם'}, ${n.getDate()}.${n.getMonth()+1}.${n.getFullYear()}`,`ימי אימון השבוע: ${d.size}`,'',...(hw.length?['*שיעורי בית*',...hw.map(h=>`${vname(h.k)}: ${h.done?'הושלם':(h.top||0)+' מתוך '+h.b}`),'']:[]),...(r.length?r:['עוד אין רישומים'])].join('\n'),'הסיכום הועתק. אפשר להדביק בוואטסאפ.')};
$('ccode').onclick=()=>{const u=new TextEncoder().encode(JSON.stringify({i:S.cur,...pack(me())}));let s='';u.forEach(c=>s+=String.fromCharCode(c));copy('RUD1.'+btoa(s),'הקוד הועתק.')};
$('imp').onclick=()=>{try{const c=$('paste').value.match(/RUD1\.([A-Za-z0-9+/=\s]+)/)[1].replace(/\s/g,'');const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c),x=>x.charCodeAt(0))));
  if(!/^\w{6,40}$/.test(o.i))throw 0;const old=S.cur,em=me(),d=unpack(o);if(S.st[o.i]?.x){S.st[o.i].d=[];d.nt=Date.now()}merge(o.i,d);if(!em.n&&!em.e.length&&old!==o.i)delete S.st[old];$('paste').value='';S.cur=o.i;persist(o.i);if(cur)lastBpm();all();msg('היומן של '+(me().n||'התלמיד')+' נטען.')}
  catch{msg('זה לא קוד גיבוי תקין. צריך להדביק את כל הקוד, מ-RUD1 ועד הסוף.')}};

/* ---------- כניסה והתקנה באתר ---------- */
let prompt_=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt_=e;install()});
function install(){const alone=matchMedia('(display-mode: standalone)').matches||navigator.standalone,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),phone=ios||/Android/.test(navigator.userAgent);
  $('inst').hidden=!API||role==='guest'||alone||!!ls.get('drums.inst')||!(phone||prompt_);$('igo').hidden=!prompt_;
  $('itext').textContent=prompt_?'אפשר להתקין את היומן כאפליקציה במסך הבית.':ios?'כדי שזה יהיה אפליקציה: כפתור השיתוף של הדפדפן, ואז "הוספה למסך הבית".':'כדי שזה יהיה אפליקציה: תפריט הדפדפן, ואז "הוספה למסך הבית".'}
$('ino').onclick=()=>{ls.set('drums.inst','1');install()};$('igo').onclick=async()=>{prompt_?.prompt();await prompt_?.userChoice;prompt_=null;install()};
const clean=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
async function enter(c){c=clean(c.includes('k=')?c.split('k=')[1]:c);if(c.length!==8){$('gmsg').textContent='בקוד יש 8 אותיות ומספרים.';return}$('gmsg').textContent='רגע...';
  try{const o=await post('me',{k:c});S={cur:c,st:{[c]:unpack(o)}};code=c;role='student';ls.set('drums.code',c);keep();net='ok';inside()}
  catch(e){$('gmsg').textContent=e.status===404?'הקוד לא נמצא. כדאי לבדוק אותו מול המורה.':'אין חיבור כרגע. אפשר לנסות שוב בעוד רגע.'}}
$('gform').onsubmit=e=>{e.preventDefault();enter($('gcode').value)};
$('tform').onsubmit=async e=>{e.preventDefault();key=$('tkey').value;$('gmsg').textContent='רגע...';try{const r=await post('class',{students:[]});S={cur:'',st:{}};role='teacher';r.students.forEach(s=>merge(s.i,unpack(s)));fix();$('tkey').value='';ls.set('drums.key',key);keep();net='ok';inside('teacher')}
  catch(x){key='';$('gmsg').textContent=x.status===401?'הסיסמה לא נכונה.':x.status===503?'השרת עוד לא הוגדר.':'אין חיבור כרגע. אפשר לנסות שוב בעוד רגע.'}};
$('gsw').onclick=()=>{const t=$('tform').hidden;$('tform').hidden=!t;$('gform').hidden=t;$('gsw').textContent=t?'אני תלמיד':'אני המורה';$('gmsg').textContent=''};
function inside(h){B.remove('gate');manifest();install();if(h!==undefined&&location.hash.slice(1)!==h)location.hash=h;else route()}

/* ---------- התחלה ---------- */
let sw=0;const ro=new ResizeObserver(()=>{const w=$('staff').clientWidth;if(w&&w!==sw){sw=w;stave()}});
const ro2=new ResizeObserver(()=>{if($('legend').clientWidth)drawStaff($('legend'),[one(...[['c','h','t','s'],['f','b','p']].map(r=>({n:4,x:r.map(v=>({h:'R',v,a:0,g:0,z:0,o:0,d:1}))})))],['מצילה','הייהט','טמטם','סנר','פלור','בס','הייהט רגל'])});
function boot(d){d=d||{};if(d.r)reps=d.r;ost=OST.has(ls.get('drums.ost'))?ls.get('drums.ost'):'';
  if(API){key=ls.get('drums.key')||'';code=ls.get('drums.code')||'';role=key?'teacher':code?'student':'guest';(ls.get('drums.dirty')||'').split(' ').filter(Boolean).forEach(i=>dirty.add(i));
    const k=clean(new URLSearchParams(location.search).get('k')||'');if(k)history.replaceState(null,'',location.pathname+location.hash);
    if(role!=='guest'){load();if(role==='student'&&!S.st[code]){S.st[code]=blank();S.cur=code}}
    if(k&&role==='teacher'){if(S.st[k])S.cur=k;inside()}
    else if(k&&k!==code){role='guest';S={cur:'',st:{}};gate('');enter(k)}
    else if(role==='guest')gate('');else inside(role==='teacher'&&!location.hash?'teacher':undefined);
    sync();setInterval(()=>{if(!document.hidden)sync()},45000);addEventListener('online',sync);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
    if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}
  else{load();route();if(window.claude?.use)connect()}
  if(d.b)tempo(d.b);if(d.n)$('nm').value=d.n;if(d.c)$('newname').value=d.c;ro.observe($('staff'));ro2.observe($('legend'));new ResizeObserver(()=>{const x=$('dock').offsetHeight;if(x){document.body.style.paddingBottom=x+24+'px';document.documentElement.style.scrollPaddingBottom=x+16+'px'}}).observe($('dock'));addEventListener('hashchange',route);
  let w0=wide();addEventListener('resize',()=>{const w=wide();if(w!==w0){w0=w;if(!B.contains('gate')&&!B.contains('cls'))board()}})}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({b:bpm,r:reps,n:$('nm').value,c:$('newname').value}));
if(hot?.ready)hot.ready(boot);else boot(hot?.data);

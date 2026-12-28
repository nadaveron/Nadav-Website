/* השרת של יומן הרודימנטים, Cloudflare Pages Function.
   צריך שני דברים בהגדרות הפרויקט: מסד D1 בשם DRUMS_DB, וסוד בשם DRUMS_TEACHER_KEY (סיסמת המורה, לפחות 10 תווים).
   POST me     תלמיד, לפי הקוד האישי: שולח רישומים ומקבל את היומן שלו, כולל שיעורי בית.
   POST class  מורה: שולח שינויים ומקבל את כל התלמידים.
   GET manifest קובץ האפליקציה למסך הבית, עם הקוד האישי בכתובת הפתיחה. */
const json=(o,status=200,type='application/json')=>new Response(JSON.stringify(o),{status,headers:{'content-type':type+'; charset=utf-8','cache-control':'no-store','x-robots-tag':'noindex'}});
const CODE=/^[a-z0-9]{8}$/, KEY=/^\w{1,20}-\w{1,20}$/, MAX=6000;

/* הרשימה האישית של התלמיד. גם התלמיד וגם המורה יכולים לשנות, והשינוי האחרון קובע */
const PLAN=/^[0-9a-z]{1,11};[wd](;[\w.]{0,900}){8}$/, planT=p=>p?parseInt(p,36):0;
const rows=(t,min)=>String(t||'').split(' ').slice(0,MAX).map(r=>{const[k,b,t]=r.split(',');return{k,b:Math.round(+b),t:parseInt(t,36)}})
  .filter(e=>KEY.test(e.k)&&e.b>=min&&e.b<=400&&e.t>0&&e.t<Date.now()+864e5);
const ids=t=>String(t||'').split(' ').slice(0,MAX).filter(i=>/^\w{1,20}-\w{1,20}@\d{1,15}$/.test(i));
const byT=(a,b)=>a.t-b.t||(a.k<b.k?-1:1), row=e=>[e.k,e.b,e.t.toString(36)].join(',');
const read=o=>({n:String(o.n||'').slice(0,40),nt:Math.min(+o.nt||0,Date.now()+864e5),x:o.x?1:0,d:ids(o.d),e:rows(o.e,20),h:rows(o.h,0),p:typeof o.p==='string'&&PLAN.test(o.p)&&planT(o.p)<Date.now()+864e5?o.p:''});
const write=s=>({n:s.n,nt:s.nt,x:s.x,d:[...s.d].sort().join(' '),e:[...s.e].sort(byT).map(row).join(' '),h:[...s.h].sort(byT).map(row).join(' '),p:s.p});
/* תלמיד יכול לשנות רק רישומים ואת הרשימה האישית. שם, מחיקה ושיעורי בית שייכים למורה */
function merge(a,o,teacher){
  const d=[...new Set([...a.d,...o.d])], m=new Map([...a.e,...o.e].map(e=>[e.k+'@'+e.t,e]));d.forEach(i=>m.delete(i));
  const r={...a,d,e:[...m.values()],p:planT(o.p)>planT(a.p)?o.p:a.p};
  if(teacher){const h=new Map();[...a.h,...o.h].sort(byT).forEach(e=>h.set(e.k,e));r.h=[...h.values()];if(o.nt>a.nt){r.n=o.n;r.nt=o.nt;r.x=o.x}}
  return r}

async function save(db,id,o,teacher){
  for(let i=0;i<6;i++){
    const cur=await db.prepare('SELECT data,rev FROM students WHERE id=?').bind(id).first();
    if(!cur){if(!teacher)return null;const v=write(o);const r=await db.prepare('INSERT OR IGNORE INTO students(id,data,rev) VALUES(?,?,1)').bind(id,JSON.stringify(v)).run();if(r.meta.changes)return v;continue}
    const was=read(JSON.parse(cur.data));if(!teacher&&was.x)return null;
    const v=write(merge(was,o,teacher)), s=JSON.stringify(v);if(s===cur.data)return v;
    const r=await db.prepare('UPDATE students SET data=?,rev=rev+1 WHERE id=? AND rev=?').bind(s,id,cur.rev).run();if(r.meta.changes)return v;
  }
  throw new Error('busy')}

async function same(a,b){const h=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));const[x,y]=await Promise.all([h(a),h(b)]);let d=0;x.forEach((v,i)=>d|=v^y[i]);return d===0}

export async function onRequest({request,env,params}){
  const path=[].concat(params.path||[]).join('/'), url=new URL(request.url);
  if(path==='manifest'){const k=url.searchParams.get('k')||'';
    return json({name:'יומן רודימנטים, נדב פרידמן',short_name:'יומן רודימנטים',lang:'he',dir:'rtl',id:'/drums/',scope:'/drums/',start_url:'/drums/'+(CODE.test(k)?'?k='+k:''),display:'standalone',background_color:'#ffffff',theme_color:'#ffffff',
      icons:[{src:'/assets/img/icon-192.png',sizes:'192x192',type:'image/png'},{src:'/assets/img/icon-512.png',sizes:'512x512',type:'image/png'}]},200,'application/manifest+json')}
  if(request.method!=='POST')return json({error:'not found'},404);
  if(!env.DRUMS_DB)return json({error:'no database'},503);
  if(+(request.headers.get('content-length')||0)>2e6)return json({error:'too large'},413);
  let body;try{body=await request.json()}catch{return json({error:'bad json'},400)}
  await env.DRUMS_DB.prepare('CREATE TABLE IF NOT EXISTS students(id TEXT PRIMARY KEY,data TEXT NOT NULL,rev INTEGER NOT NULL)').run();
  if(path==='me'){if(!CODE.test(body.k||''))return json({error:'not found'},404);const v=await save(env.DRUMS_DB,body.k,read(body),false);return v?json(v):json({error:'not found'},404)}
  if(path==='class'){
    if((env.DRUMS_TEACHER_KEY||'').length<10)return json({error:'teacher key not set'},503);
    if(!await same((request.headers.get('authorization')||'').replace(/^Bearer /,''),env.DRUMS_TEACHER_KEY)){await new Promise(r=>setTimeout(r,600));return json({error:'unauthorized'},401)}
    for(const s of (body.students||[]).slice(0,200))if(CODE.test(s.i||''))await save(env.DRUMS_DB,s.i,read(s),true);
    const all=await env.DRUMS_DB.prepare('SELECT id,data FROM students').all();
    return json({students:all.results.map(r=>({i:r.id,...JSON.parse(r.data)}))})}
  return json({error:'not found'},404)}

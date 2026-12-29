/* עובד גם בלי רשת: מגיש את האפליקציה מהמטמון ומעדכן אותה ברקע. נתונים לא נשמרים כאן. */
const C='drums-31ef2dc8b9', CORE=['./','v/exercises.8f55724d4b.js','v/player.bfb2ba2f7e.js','v/score.bf502bff9f.js','v/pages.eb5cf20bc4.js','v/grooves.f3acef6027.js','v/units.41e19ec037.js','v/app.b81a1c0e0f.js','kit4.js','img/mark.webp','fonts/shofar-hebrew-regular.woff2','fonts/shofar-hebrew-demibold.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('drums-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url), font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=='GET'||u.pathname.includes('/api/')||(u.origin!==location.origin&&!font))return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(C).then(async c=>{
    const old=await c.match(key)||await c.match(key,{ignoreSearch:true}), net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(key,r.clone());return r});
    /* העמוד והקוד: קודם מהרשת, כדי שגרסה חדשה תגיע מיד. שאר הקבצים: קודם מהמטמון */
    if(e.request.mode==='navigate'||/\.js$/.test(u.pathname))return Promise.race([net,new Promise((_,no)=>setTimeout(no,3000))]).catch(()=>old||net);
    net.catch(()=>{});return old||net}));
});

/* עובד גם בלי רשת: מגיש את האפליקציה מהמטמון ומעדכן אותה ברקע. נתונים לא נשמרים כאן. */
const C='drums-ef197772d7', CORE=['./','v/exercises.8f55724d4b.js','v/player.73cdccdeac.js','v/score.6b73e8976c.js','v/pages.40a18ee400.js','v/grooves.c1c3468ba8.js','v/units.ce18468b4d.js','v/app.61c4044ea5.js','kit4.js','img/mark.webp','fonts/shofar-hebrew-regular.woff2','fonts/shofar-hebrew-demibold.woff2'];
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

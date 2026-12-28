/* כל היחידות חוץ מיסודות: תרגול קצב ומאגר הגרובים. סיום שלב נשמר כרישום read-1b_ok, ובסיבוב 3 כ-pop-a1_r3_ok.
   דקות רצופות נשמרות כ-pop-a1_go, וגרוב שנעוץ ב"עובדים עליו עכשיו" כ-pop-pin */
const BASE=KEYS.size, PATHS=[
  {id:'read',kind:'rhythm',name:'לימוד קצב',unit:'העמוד',say:'קוראים יחד עם האפליקציה, במהירות שנוחה לכם. לחיצה על תיבה מתחילה ממנה.',secs:[['',[['1b','רבעים'],['2b','שמיניות'],['3b','אופביטים'],['4a','רבע מנוקד'],['5b','חלקי 16 א׳'],['6b','חלקי 16 ב׳'],['7b','שמינית מנוקדת'],['8b','שש שמיניות'],['9a','טריולות'],['10b','סקסטולות']].map(([id,name])=>({id,name,bpm:60,sc:()=>readPage(id)}))]]},
  {id:'solo',kind:'rhythm',name:'סולואים מתקדמים לסנר',unit:'הסולו',say:'שימו לב לידיים שכתובות מתחת לתווים, ולהבדל בין הדגשים לשאר. לחיצה על תיבה מתחילה ממנה.',secs:[['',SOLO.map((s,i)=>({id:String(i+1),name:'סולו '+(i+1),sub:s[0],bpm:60,sc:()=>soloPage(i)}))]]}],
  GU=GROOVES.flatMap(g=>g.u.map(u=>Object.assign(u,{fam:g.fam,kind:'groove',unit:'השלב'}))), UNITS=new Map([...PATHS,...GU].map(p=>[p.id,p]));
UNITS.forEach(p=>{p.lv=[];p.secs=p.secs.map(([n,l])=>({n,l:l.map(x=>{const L={...x,p,sec:n,i:p.lv.length,k:p.id+'-'+x.id};L.title=x.title?x.title:/^\d+$/.test(x.name)?n+' '+x.name:x.name;p.lv.push(L);KEYS.set(L.k,{e:{id:p.id,name:L.title,lv:L,vars:[]},v:[x.id,x.name]});return L})}))});

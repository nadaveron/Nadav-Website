/* מאגר התרגילים.
   beat('RLRR',{a:[0]}) = פעמה אחת, מחולקת לפי מספר הסימנים במחרוזת.
     R ימין, L שמאל, B בס, נקודה = התו הקודם נמשך, z / y = ראף בשמאל / בימין (שתי מכות קטנות) במקום מכה אחת.
     a = מיקומי הדגשים, g = תווי חן לפני התו (1 פלאם, 2 ראף), v = תוף.
   תופים: s סנר, t טמטם, f פלור, b בס, c מצילה, h הייהט.
   שלב = {beats, reps, label}. וריאציה = [מזהה, שם, N=>שלבים, תיאור, יש בחירת חזרות].
   אין לשנות מזהים: הם המפתחות של מה שהתלמידים רשמו. */
const beat=(s,o={})=>{const x=[];[...s].forEach((c,i)=>{if(c==='.'){if(x.length)x[x.length-1].d++;return}
  x.push({h:c==='z'?'L':c==='y'?'R':c,z:c==='z'||c==='y'?1:0,v:c==='B'?'b':o.v||'s',a:o.a?.includes(i)?1:0,g:o.g?.[i]||0,o:i,d:1})});return{n:s.length,x}};
const one=(...beats)=>({beats,reps:1}), PATH=['s','t','s','f'];
const alt=(k,h='R')=>Array.from({length:k},(_,i)=>(i%2===0)===(h==='R')?'R':'L').join('');
const swap=s=>s.replace(/[RL]/g,c=>c==='R'?'L':'R');
/* הדגשים עוברים לטמטמים (ימין לפלור, שמאל לטמטם) או למצילה עם בס */
const orch=(st,to)=>{st.forEach(s=>s.beats.forEach(b=>b.x.forEach(x=>{if(x.a)x.v=to==='toms'?(x.h==='R'?'f':'t'):'cb'})));return st};

/* פירמידה: 1 עד 8 וחזרה ל-1. בטמטמים כל שלב נכתב פעמיים, פעם פלור ופעם טמטם */
/* dbl: השלב של 8 פעמיים, כדי שהפירמידה תיסגר על 16 פעמות כשיש אוסטינטו של 4 */
const LEVELS=[1,2,3,4,5,6,7,8,7,6,5,4,3,2,1];
const pyr=(N,right,to,dbl)=>{let h='R';const o=to?{a:[0]}:{},R=k=>k===1?'R':k%2?alt(k-1)+'L':alt(k);
  return (dbl?[...LEVELS.slice(0,8),...LEVELS.slice(7)]:LEVELS).map(k=>{
    if(to==='toms'){const a=beat(right?R(k):alt(k),o),b=beat(right?R(k):k%2?alt(k,'L'):alt(k),o);a.x[0].v='f';b.x[0].v='t';return{beats:[a,b],reps:N}}
    let s;
    if(right)s={beats:[beat(R(k),o)],reps:N};
    else if(N===1){s=one(beat(alt(k,h),o));if(k%2)h=swap(h)}
    else s=k%2?{beats:[beat(alt(k),o),beat(alt(k,'L'),o)],reps:N/2}:{beats:[beat(alt(k),o)],reps:N};
    return to?orch([s],to)[0]:s})};

/* מעגל הפרדידלים: פרדידל x4, פרפרדידל x4, פרפרפרדידל x3 (4+6+6 פעמות), ואז הכול משמאל.
   דגש על כל "פר": אחד בפרדידל, שניים בפרפרדידל, שלושה בפרפרפרדידל. voice(יד מובילה, מספר הדגש) = לאן הדגש עובר */
const run16=(words,voice)=>{const at=new Map();let p=0;words.forEach(w=>{for(let j=0;j<w.length-2;j+=2)at.set(p+j,voice?voice(w[0],j/2):'s');p+=w.length});
  return words.join('').match(/.{4}/g).map((t,i)=>{const b=beat(t);b.x.forEach(n=>{const v=at.get(i*4+n.o);if(v){n.a=1;n.v=v}});return b})};
const circle=voice=>()=>['R','L'].flatMap(h=>[['RLRR',4,'פרדידל'],['RLRLRR',4,'פרפרדידל'],['RLRLRLRR',3,'פרפרפרדידל']].map(([w,n,label])=>{
  const base=h==='R'?w:swap(w);return{beats:run16(Array.from({length:n},(_,i)=>i%2?swap(base):base),voice),reps:1,label:label+' ×'+n}}));

const move=(s,a,n)=>PATH.map(v=>({beats:[beat(s,{a,v})],reps:n}));
const moveAcc=(s,a,n)=>PATH.map(v=>{const b=beat(s,{a:[a]});b.x[a].v=v;return{beats:[b],reps:n}});
const accents=(a,b,N)=>[...a].map((_,i)=>({beats:b?[beat(a,{a:[i]}),beat(b,{a:[i]})]:[beat(a,{a:[i]})],reps:N}));
const tmove=n=>n===1?PATH.map((v,i)=>one(beat(i%2?'LRL':'RLR',{a:[0],v}))):PATH.map(v=>({beats:[beat('RLR',{a:[0],v}),beat('LRL',{a:[0],v})],reps:n/2}));
const PT=': סנר, טמטם, סנר, פלור.';
const moves=(f,who='עוברים תוף')=>[4,2,1].map(n=>['m'+n,'תופים, כל '+(n===1?'פעמה':n+' פעמות'),()=>f(n),who+(n===1?' בכל פעמה':' כל '+n+' פעמות')+PT]);
const TOM='הדגשים עוברים לטמטמים: יד ימין לפלור, יד שמאל לטמטם.', CYM='הדגשים עוברים למצילה, יחד עם הבס.', SN='הכול על הסנר.';
const trip=(id,name,s,a,tip)=>({id,name,tip,vars:[['base','סנר',()=>[one(beat(s,{a:[a]}),beat(s,{a:[a]}))],SN],...moves(n=>moveAcc(s,a,n),'רק הדגש עובר תוף')]});
const para=()=>[one(beat('RLRR',{a:[0]}),beat('LRLL',{a:[0]}))], pdd=()=>[one(beat('RLRRLL',{a:[0]}),beat('RLRRLL',{a:[0]}))];
const pddToms=()=>{const p=pdd();p[0].beats[0].x[0].v='t';p[0].beats[1].x[0].v='f';return p};
const roll=(k,h)=>()=>{const o=swap(h),s=Array.from({length:k-1},(_,i)=>i%4<2?h:o).join('');return[one(beat(s),beat((k-1)%4===0?h:o,{a:[0]}))]};
const rolls=(k,alt1,tri)=>({id:'roll'+k,name:'רול '+k,tip:'דאבלים שנגמרים במכה אחת עם דגש.',vars:[['r','ימין',roll(k,'R'),'מתחיל ביד ימין.'],['l','שמאל',roll(k,'L'),'מתחיל ביד שמאל.'],
  ['alt','אחד אחד',alt1,'רול ימין ומיד אחריו רול שמאל, בחלקי 16. מעגל של '+(k+1)/2+' פעמות.'],...(tri?[['tri','אחד אחד, סקסטולות',tri[0],tri[1]]]:[])]});
const ruff=(s,g=0)=>()=>[one(beat(s,{a:[0],g:[g]}),beat(s,{a:[0],g:[g]}))];

const EX=[
{sec:'ידיים'},
{id:'pyr',name:'פירמידת הקצב',tip:'עולים מ-1 עד 8 תווים בפעמה, ויורדים חזרה: רבעים, שמיניות, טריולות, חלקי 16, קווינטולות, סקסטולות, ספטולות וחלקי 32. יד אחרי יד לאורך כל הדרך.',vars:[['base','סנר',(N,x)=>pyr(N,0,'',x),SN,1],['toms','וואנים על טמטמים',(N,x)=>pyr(N,0,'toms',x),'התו הראשון בכל פעמה על הטמטמים, פעם פלור ופעם טמטם.',1],['cym','וואנים על מצילה ובס',(N,x)=>pyr(N,0,'cym',x),'התו הראשון בכל פעמה על מצילה, יחד עם הבס.',1]]},
{id:'pyrr',name:'פירמידה שחוזרת לימין',tip:'כל פעמה מתחילה ביד ימין, בעלייה ובירידה. הזוגיים כרגיל, והאי-זוגיים נגמרים בפעמיים שמאל כדי לחזור לימין.',vars:[['base','סנר',(N,x)=>pyr(N,1,'',x),SN,1],['toms','וואנים על טמטמים',(N,x)=>pyr(N,1,'toms',x),'התו הראשון בכל פעמה על הטמטמים, פעם פלור ופעם טמטם.',1],['cym','וואנים על מצילה ובס',(N,x)=>pyr(N,1,'cym',x),'התו הראשון בכל פעמה על מצילה, יחד עם הבס.',1]]},
{id:'single',name:'סינגלים',tip:'יד אחרי יד, מהירות. שתי הידיים צריכות להישמע אותו דבר.',vars:[['s16','חלקי 16',()=>[one(beat('RLRL'),beat('RLRL'))],'ארבעה תווים בפעמה.'],['s6','סקסטולות',()=>[one(beat('RLRLRL'),beat('RLRLRL'))],'שישה תווים בפעמה.'],['s32','חלקי 32',()=>[one(beat('RLRLRLRL'),beat('RLRLRLRL'))],'שמונה תווים בפעמה.'],['acc','דגשים',N=>accents('RLRL','',N),'הדגש עובר מחלק ה-16 הראשון לשני, לשלישי ולרביעי.',1],...moves(n=>move('RLRL',[0],n))]},
{id:'double',name:'דאבלים',tip:'שתיים בכל יד, מהירות. המכה השנייה חזקה כמו הראשונה.',vars:[['s16','חלקי 16',()=>[one(beat('RRLL'),beat('RRLL'))],'ארבעה תווים בפעמה.'],['s6','סקסטולות',()=>[one(beat('RRLLRR'),beat('LLRRLL'))],'שישה תווים בפעמה. כל פעמה מתחילה ביד אחרת.'],['s32','חלקי 32',()=>[one(beat('RRLLRRLL'),beat('RRLLRRLL'))],'שמונה תווים בפעמה.']]},
{id:'para',name:'פרדידל',tip:'דגש על התו הראשון בכל קבוצה, ושאר התווים נמוכים ורכים.',vars:[['base','סנר',para,SN],['toms','דגשים על טמטמים',()=>orch(para(),'toms'),TOM],['cym','דגשים על מצילה ובס',()=>orch(para(),'cym'),CYM]]},
{id:'circle',name:'מעגל הפרדידלים',tip:'פרדידל 4 פעמים, פרפרדידל 4 פעמים, פרפרפרדידל 3 פעמים, ואז הכול מההתחלה ביד שמאל. בסך הכול 8 תיבות. בפרפרדידל יש שני דגשים, ובפרפרפרדידל שלושה.',vars:[['base','סנר',circle(),SN],['toms','דגשים על טמטמים',circle(h=>h==='R'?'f':'t'),'כשימין מובילה כל הדגשים על הפלור, כששמאל מובילה כולם על הטמטם.'],['tomsx','טמטמים, החלפות',circle((h,i)=>(h==='R')===(i%2===0)?'f':'t'),'הדגשים מתחלפים בתוך כל פרדידל. ימין: פלור, טמטם, פלור. שמאל: טמטם, פלור, טמטם.'],['cym','דגשים על מצילה ובס',circle(()=>'cb'),CYM]]},
{id:'trip',name:'טריולות עם דגשים',tip:'טריולות יד אחרי יד. הדגש עובר מהתו הראשון לשני ולשלישי.',vars:[['acc','סנר',N=>accents('RLR','LRL',N),'הדגש עובר בין שלושת התווים של הטריולה.',1],...moves(tmove)]},
trip('rll','טריולות RLL','RLL',0,'דגש על התו הראשון.'),
trip('rrl','טריולות RRL','RRL',2,'דגש על התו האחרון.'),
{id:'mix',name:'חיבור RLL ו-RRL',tip:'עוברים בין שתי הטריולות בלי לשבור את הזרימה. הדגשים נשארים במקום שלהם.',vars:[4,2,1].map(n=>['n'+n,n===1?'פעמה כל אחד':n+' פעמות כל אחד',()=>[{beats:[beat('RLL',{a:[0]})],reps:n},{beats:[beat('RRL',{a:[2]})],reps:n}],n===1?'פעמה אחת RLL, פעמה אחת RRL.':n+' פעמות RLL, '+n+' פעמות RRL.'])},
{id:'rlr',name:'טריולות RLR',tip:'כל טריולה מתחילה ונגמרת ביד ימין. דגש על התו הראשון. זה הבסיס למקצבי שאפל.',vars:[['base','סנר',()=>[one(beat('RLR',{a:[0]}),beat('RLR',{a:[0]}))],SN],['hh','הייהט וסנר',()=>{const b=()=>{const x=beat('RLR',{a:[0]});x.x.forEach(n=>n.v=n.h==='R'?'h':'s');return x};return[one(b(),b())]},'יד ימין על ההייהט, יד שמאל על הסנר. הדגש נשאר על התו הראשון.']]},
{id:'pdd',name:'פרדידלדידל',tip:'RLRRLL, מהירות. דגש על התו הראשון.',vars:[['base','סנר',pdd,'סקסטולות על הסנר.'],['toms','דגש על טמטמים',pddToms,'הדגש עובר לטמטם, ואז לפלור, לסירוגין.'],['cym','דגש על מצילה ובס',()=>orch(pdd(),'cym'),'הדגש עובר למצילה, יחד עם הבס.'],['c16','מעגל בחלקי 16',()=>[one(beat('RLRR',{a:[0]}),beat('LLRL',{a:[2]}),beat('RRLL'))],'אותו רודימנט בחלקי 16: הדגש זז ביחס לפעמה, והמעגל נסגר אחרי 3 פעמות.']]},
rolls(5,()=>[one(beat('RRLL'),beat('R.LL',{a:[0]}),beat('RRL.',{a:[2]}))],[()=>[one(beat('RRLLR.',{a:[4]}),beat('LLRRL.',{a:[4]}))],'רול שלם בכל פעמה, ימין ואז שמאל.']),
rolls(7,()=>[one(beat('RRLL'),beat('RRL.',{a:[2]}),beat('LLRR'),beat('LLR.',{a:[2]}))],[()=>[one(beat('RRLLRR'),beat('L',{a:[0]}),beat('LLRRLL'),beat('R',{a:[0]}))],'רול שלם בכל 2 פעמות, ימין ואז שמאל.']),
rolls(9,()=>[one(beat('RRLL'),beat('RRLL'),beat('R.LL',{a:[0]}),beat('RRLL'),beat('RRL.',{a:[2]}))]),
{id:'ruff',name:'ראף',tip:'שתי מכות קטנות וצמודות שמובילות אל הפעמה.',vars:[['q','לתוך רבע',()=>[one(...['R','L','R','L'].map(h=>beat(h,{a:[0],g:[2]})))],'הראף נופל על רבע, לסירוגין ימין ושמאל.'],
  ['e','שמיניות, ימין',ruff('Rz'),'השמינית השנייה היא הראף בשמאל, והוא מוביל אל ימין.'],['el','שמיניות, שמאל',ruff('Ly'),'השמינית השנייה היא הראף בימין, והוא מוביל אל שמאל.'],
  ['t','טריולות, ימין',ruff('RLR',2),'כל טריולה מתחילה בימין, עם ראף בשמאל לפניה.'],['tl','טריולות, שמאל',ruff('LRL',2),'כל טריולה מתחילה בשמאל, עם ראף בימין לפניה.'],
  ['s','חלקי 16, ימין',ruff('RLRz'),'חלק ה-16 האחרון הוא הראף בשמאל, והוא מוביל אל ימין.'],['sl','חלקי 16, שמאל',ruff('LRLy'),'חלק ה-16 האחרון הוא הראף בימין, והוא מוביל אל שמאל.']]},
{id:'flam',name:'פלאמים',tip:'תו חן אחד נמוך, ממש לפני המכה הראשית.',vars:[['r','ימין',()=>[one(...[0,1,2,3].map(()=>beat('R',{a:[0],g:[1]})))],'המכה הראשית ביד ימין.'],['l','שמאל',()=>[one(...[0,1,2,3].map(()=>beat('L',{a:[0],g:[1]})))],'המכה הראשית ביד שמאל.'],['tap','פלאם טאפ',()=>[one(beat('RRLL',{a:[0,2],g:[1,0,1,0]}),beat('RRLL',{a:[0,2],g:[1,0,1,0]}))],'פלאם ואחריו מכה רכה באותה יד.'],['tri','פלאם טריפלט',()=>[one(beat('RLR',{a:[0],g:[1]}),beat('LRL',{a:[0],g:[1]}))],'טריולות עם פלאם על התו הראשון, לסירוגין ימין ושמאל.']]},
{sec:'ידיים עם בס'},
{id:'f11',name:'1-1 יד רגל',tip:'יד ורגל לסירוגין, במרווחים שווים.',vars:[['r','יד ימין',()=>[one(beat('RBRB'),beat('RBRB'))],'יד ימין מובילה.'],['l','יד שמאל',()=>[one(beat('LBLB'),beat('LBLB'))],'יד שמאל מובילה.'],['rl','פעם ימין, פעם שמאל',()=>[one(beat('RBLB'),beat('RBLB'))],'הידיים מתחלפות.'],['mv','בין התופים',N=>move('RBLB',[],N),'הידיים עוברות'+PT,1],['ft','הרגל מובילה',()=>[one(beat('BRBL'),beat('BRBL'))],'הבס על הפעמה, היד אחריו.']]},
{id:'f22',name:'2-2 יד רגל',tip:'שתי מכות בידיים, שתיים ברגל. כל חלק 16 שומר על היד שלו: ראשון ימין, שני שמאל, שלישי ימין, רביעי שמאל.',vars:[['all','הזזות ברצף',N=>[['RLBB','יד-יד-רגל-רגל'],['RBBL','יד-רגל-רגל-יד'],['BBRL','רגל-רגל-יד-יד'],['BLRB','רגל-יד-יד-רגל']].map(([s,label])=>({beats:[beat(s)],reps:N,label})),'ארבע ההזזות אחת אחרי השנייה. כדי לעבוד קודם על כל הזזה בנפרד, בוחרים ∞ ועוברים עם "השלב הבא".',1],['mv','בין התופים',N=>move('RLBB',[],N),'הידיים עוברות'+PT,1],['r','רק יד ימין',()=>[one(beat('RRBB'),beat('RRBB'))],'יד-יד-רגל-רגל, רק יד ימין.'],['l','רק יד שמאל',()=>[one(beat('LLBB'),beat('LLBB'))],'יד-יד-רגל-רגל, רק יד שמאל.']]},
{id:'fpara',name:'פרדידל יד רגל',tip:'פרדידל שבו הרגל מחליפה את יד שמאל.',vars:[['base','סנר',()=>[one(beat('RBRR'),beat('BRBB'))],'היד על הסנר.'],['mv','בין התופים',N=>PATH.map(v=>({beats:[beat('RBRR',{v}),beat('BRBB',{v})],reps:N})),'היד עוברת'+PT,1]]},
{id:'hhf',name:'יד יד רגל',tip:'טריולות: ימין, שמאל, בס.',vars:[['base','סנר',()=>[one(beat('RLB'),beat('RLB'))],'הידיים על הסנר.'],['mv','טמטמים',N=>move('RLB',[],N),'הידיים עוברות'+PT,1]]},
{id:'hff',name:'יד רגל רגל',tip:'טריולות: יד אחת ושתי מכות בס. הידיים מתחלפות.',vars:[['base','סנר',()=>[one(beat('RBB'),beat('LBB'))],'הידיים על הסנר.'],['fl','עם פלאם',()=>[one(beat('RBB',{a:[0],g:[1]}),beat('LBB',{a:[0],g:[1]}))],'פלאם על התו הראשון, לסירוגין ימין ושמאל.'],['mv','טמטמים',N=>N===1?PATH.map((v,i)=>one(beat(i%2?'LBB':'RBB',{v}))):PATH.map(v=>({beats:[beat('RBB',{v}),beat('LBB',{v})],reps:N/2})),'הידיים עוברות'+PT,1],['cym','מצילות',()=>[one(beat('RBB',{v:'c'}),beat('LBB',{v:'c'}))],'הידיים על המצילות.']]},
{id:'h4f2',name:'4 יד 2 רגל',tip:'סקסטולות: ארבע מכות בידיים ושתיים ברגל.',vars:[['base','סנר',()=>[one(beat('RLRLBB'),beat('RLRLBB'))],'הידיים על הסנר.'],['mv','טמטמים',N=>move('RLRLBB',[],N),'הידיים עוברות'+PT,1]]}
];
const LIST=EX.filter(e=>e.id), KEYS=new Map();
{let sec=0;EX.forEach(e=>{if(e.sec)sec++;else e.hands=sec===1})}
LIST.forEach(e=>e.vars.forEach(v=>KEYS.set(e.id+'-'+v[0],{e,v})));
/* רישומים מהגרסה הראשונה, לפני שהמזהים השתנו */
const OLD={'roll-r5':'roll5-r','roll-l5':'roll5-l','roll-r7':'roll7-r','roll-l7':'roll7-l','roll-r9':'roll9-r','roll-l9':'roll9-l','circle-cymx':'circle-cym'};

/* ---------- אוסטינטו רגליים, לכל רודימנטי הידיים ----------
   b בס, h הייהט ברגל, len אורך המחזור. הזמנים ברבעים מתחילת המחזור (1.5 = וגם של 2).
   six: הזמנים והאורך בשמיניות של 6/8. exact: פוליריתם, לא מצמידים אותו לטריולות של הידיים.
   המזהים הם חלק ממפתח הרישום (para-base_bai), לכן אין לשנות אותם. */
const OSTS=[
{id:'hq',name:'הייהט רבעים',say:'הייהט ברגל על כל רבע.',len:1,b:[],h:[0]},
{id:'b1',name:'בסיסי 1',say:'בס 1 ו-3, הייהט 2 ו-4.',len:2,b:[0],h:[1]},
{id:'b2',name:'בסיסי 2',say:'בס על כל רבע, הייהט 2 ו-4.',len:2,b:[0,1],h:[1]},
{id:'sw',name:'סווינג',say:'הייהט 2 ו-4 בלבד.',len:2,b:[],h:[1]},
{id:'bai',name:'באיאו',say:'בס 1, וגם של 2, ו-4. הייהט 2 ו-4.',len:4,b:[0,1.5,3],h:[1,3]},
{id:'mal',name:'מלפוף',say:'בס 1, וגם של 2, ו-4. הייהט 1 ו-3.',len:4,b:[0,1.5,3],h:[0,2]},
{id:'tum',name:'טומבאו',say:'בס וגם של 2, ו-4. הייהט 1 ו-3.',len:4,b:[1.5,3],h:[0,2]},
{id:'sam',name:'סמבה',say:'בס על חלק ה-16 הראשון והאחרון של כל רבע, הייהט 2 ו-4.',len:2,b:[0,.75,1,1.75],h:[1]},
{id:'wal',name:'וואלס',m:'3/4',say:'בס על 1, הייהט 2 ו-3.',len:3,b:[0],h:[1,2]},
{id:'p23',name:'2 על 3',m:'6/8',say:'הייהט על שמיניות 1, 3, 5. בס על 1 ו-4.',six:1,len:6,b:[0,3],h:[0,2,4]},
{id:'p34',name:'3 על 4',m:'3/4',say:'הייהט רבעים, בס ארבע מכות שוות על פני שלושה רבעים.',len:3,b:[0,.75,1.5,2.25],h:[0,1,2],exact:1},
{id:'shb',name:'שעבי',m:'6/8',say:'בס על שמיניות 1 ו-5, הייהט על 1 ו-4.',six:1,len:6,b:[0,4],h:[0,3]},
{id:'son',name:'סון קלאבה 2-3',say:'הייהט סון קלאבה 2-3, בס טומבאו. שתי תיבות.',len:8,b:[1.5,3,5.5,7],h:[1,2,4,5.5,7]},
{id:'rum',name:'רומבה קלאבה 2-3',say:'הייהט רומבה קלאבה 2-3, בס טומבאו. שתי תיבות.',len:8,b:[1.5,3,5.5,7],h:[1,2,4,5.5,7.5]},
{id:'afr',name:'אפרו קובני',m:'6/8',say:'בס על שמיניות 1 ו-4 בכל תיבה. הייהט 1, 3, 5, ובתיבה השנייה 2 ו-4.',six:1,len:12,b:[0,3,6,9],h:[0,2,4,7,9]}
];
const OST=new Map(OSTS.map(o=>[o.id,o]));
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a*b/gcd(a,b);
/* מתאים את האוסטינטו לתרגיל:
   6/8: תמיד שתי פעמות בתיבה, כל פעמה רבע מנוקד. בטריולות, בסקסטולות ובפירמידה הפעמה של התרגיל היא הרבע המנוקד.
   בשמיניות, חלקי 16 וחלקי 32 זרם התווים נשאר רצוף ומקובץ מחדש לפי רבע מנוקד (re, בפונקציה addSix).
   אוסטינטו של 4 מעל טריולות: מה שבין הפעמות נצמד לתו האחרון הקרוב (סווינג). בפירמידה הרגליים נשארות יציבות וישרות. */
function fitOst(o,raw){
  const ns=new Set(raw.flatMap(s=>s.beats.map(b=>b.n))),mixed=ns.has(5)||ns.has(7),tern=ns.has(3)||ns.has(6),u=o.six?1/3:1,grid=o.six||o.exact||mixed||!tern?0:ns.has(3)?3:6;
  const at=t=>grid?Math.floor(t*grid+.5+1e-6)/grid:t*u, len=Math.round(o.len*u);
  return{len,six:o.six&&!mixed,re:o.six&&!tern&&[...ns].some(n=>n>1),bar:o.six?2:o.m==='3/4'?3:4,bass:o.b.length>0,ev:[...o.b.map(t=>({t:at(t),v:'b'})),...o.h.map(t=>({t:at(t),v:'p'}))].sort((a,b)=>a.t-b.t)}}
/* מוסיף לכל פעמה את הרגליים שלה (f). פותח חזרות כשכל חזרה מקבלת רגליים אחרות.
   אם הסיבוב לא מתחלק באוסטינטו: מכפיל אותו עד 24 פעמות, ואם זה ארוך מדי מצייר בכל סיבוב מחדש (dyn) */
function addFeet(raw,O,pass=0){
  if(O.re)return addSix(raw,O,pass);
  const beats=s=>s.beats.length*s.reps, endless=raw.some(s=>s.reps===INF), L=endless?0:raw.reduce((a,s)=>a+beats(s),0), all=endless?0:lcm(L,O.len);
  if(all>L&&all<=24)raw=Array.from({length:all/L},()=>raw).flat();
  const dyn=all>24&&all>L, start=dyn?pass*L%lcm(O.len,O.bar):0;let ph=start;
  const put=(b,abs)=>({...b,ph:abs%O.bar,x:O.bass?b.x.map(q=>q.v==='cb'?{...q,v:'c'}:q):b.x,f:O.ev.filter(e=>Math.floor(e.t+1e-6)===abs%O.len).map(e=>({t:Math.max(0,e.t-Math.floor(e.t+1e-6)),v:e.v}))});
  const st=raw.map(s=>{const nb=s.beats.length,p=lcm(nb,O.len),T=nb*s.reps,span=(n,reps)=>({...s,reps,beats:Array.from({length:n},(_,i)=>put(s.beats[i%nb],ph+i))});
    if(s.reps===INF)return span(p,INF);
    const r=s.reps>1&&T>p&&T%p===0?span(p,T/p):span(T,1);ph+=T;return r});
  return Object.assign(st,{bar:O.bar,ph:start%O.bar,dyn,six:O.six})}
/* קיבוץ מחדש ל-6/8: n תווים קצרים בכל רבע מנוקד. פעמה שמתחילה באמצע תו ארוך מקבלת הפסק (r) */
function addSix(raw,O,pass){
  const n=Math.max(3,1.5*Math.max(...raw.flatMap(s=>s.beats.map(b=>b.n)))), U=n/1.5, cyc=O.len*n, endless=raw.some(s=>s.reps===INF);
  const flow=(ss,reps)=>{const l=[];let p=0;ss.forEach(s=>{for(let r=0;r<(reps||s.reps);r++)s.beats.forEach((b,j)=>{const m=U/b.n;b.x.forEach((q,i)=>l.push({...q,...(s.label&&!endless&&!r&&!j&&!i?{lab:s.label}:{}),p:p+q.o*m,d:q.d*m,v:O.bass&&q.v==='cb'?'c':q.v}));p+=U})});return{l,L:p}};
  const cut=({l,L},from,len)=>Array.from({length:len/n},(_,g)=>{const a=from+g*n,x=[];for(let k=Math.floor(a/L);k*L<a+n;k++)l.forEach(q=>{const o=q.p+k*L-a;if(o>=0&&o<n)x.push({...q,o,d:Math.min(q.d,n-o)})});
    x.sort((u,w)=>u.o-w.o);const at=a/n;return{n,x,r:x.length?x[0].o:n,ph:at%O.bar,f:O.ev.filter(e=>Math.floor(e.t+1e-6)===at%O.len).map(e=>({t:Math.max(0,e.t-Math.floor(e.t+1e-6)),v:e.v}))}});
  if(endless)return Object.assign(raw.map(s=>{const f=flow([s],1);return{...s,beats:cut(f,0,lcm(f.L,cyc))}}),{bar:O.bar,ph:0,six:1});
  const f=flow(raw),all=lcm(f.L,cyc),dyn=all>16*n&&all>f.L,W=dyn?Math.ceil(f.L/cyc)*cyc:all;
  return Object.assign([{beats:cut(f,dyn?pass*W%all:0,W),reps:1}],{bar:O.bar,ph:0,dyn,six:1})}

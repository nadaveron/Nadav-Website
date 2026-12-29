/* דפים מקוריים שנכתבו לפורטל: עשרה דפי קריאה, עשרה סולואים לסנר ודף סינקופות. שורה = 4 תיבות. השפה מוסברת ב-score.js */
const S4=[4,4], S6='6(s s s s s s)', T3='3(e e e)';
const READ={
'1b':[S4,['q q q q | q q h | q q q q | h h','q rq q rq | q q q rq | q rq q rq | h rh','rq q q q | q rq q q | q q rq q | q q q rq','h q q | q q h | rq q h | w','rq q rq q | q q rq q | rq q rq q | h q rq','q rq rq q | rq q q rq | rh q q | q rq h']],
'2b':[S4,['q q e e q | e e q e e q | q e e q q | e e e e h','e e e e q q | q q e e e e | e e q q e e | q e e h','q e e q rq | e e q rq q | rq e e q e e | e e e e q rq','e e e e e e e e | q rq e e q | e e e e e e q | h q rq','rq e e rq e e | q e e rq q | rq e e e e q | e e rq h','e e q e e e e | q e e e e q | e e e e q e e | q q h']],
'3b':[S4,['q re e q q | q q re e q | re e q re e q | q re e h','re e re e q q | q re e re e q | e e re e q re e | q re e q rq','e q e q q | q e q e q | q q e q e | e q e h','re e q e q e | e q e re e q | e q e e q e | q re e h','re e re e re e re e | q e e re e q | re e e e re e q | e q e q rq','e q q q e | re e e q e q | e q e re e re e | e q e h']],
'4a':[S4,['q. e q q | q q q. e | q. e q q | h q q','q. e q. e | q. e h | q. e q. e | q q h','q q. e q | q. e e e q | q q. e q | q. e h','e q. q q | e q. h | e q. e q. | q. e h','q. e re e q | re q. q q | q. e re q. | q. e h','e q. q. e | q. e e q. | h. q | w']],
'5b':[S4,['q s s s s q q | q q s s s s q | s s s s q s s s s q | e e s s s s h','q e s s q q | e s s q e s s q | e e e s s q q | e s s e s s h','q s s e q q | s s e q s s e q | e e s s e q q | s s e s s e h','s s s s e s s q q | e s s s s e q rq | s s s s s s e q q | e s s e e h','q e s s re e q | s s e q rq e s s | rq s s s s q s s e | e s s s s s s h','e s s s s e e s s s s e | q s s s s e e q | s s e e s s s s e e s s | s s s s e e h']],
'6b':[S4,['q s e s q q | s e s q s e s q | e e s e s q q | s e s s e s h','q rs s s s q q | rs s s s q rs s s s q | s s s s rs s s s q q | rs s s s q h','re s s q re s s q | q re s s q q | s s re q s s re q | re s s re s s h','rs s e q rs s e q | q rs s e e e q | rs s e rs s e q rq | s e s rs s s s h','s s s s re s s s e s q | rs s re q rs s re q | e rs s q e rs s q | s e s e rs s h','rs s rs s q rs s rs s q | s e s re s s rs s s s q | s s re rs s e s e s q | rs s s s s e s h']],
'7b':[S4,['q e. s q q | e. s q e. s q | e. s e. s q q | e e e. s h','q s e. q q | s e. q s e. q | s e. s e. q q | e. s s e. h','e. s e s s q q | s s s s e. s q rq | e. s s s e e. s q | s e. e. s h','re. s q re. s q | q re. s e. s q | e. s re. s q q | re. s re. s h','s e s e. s s e. q | e. s rs s s s q rq | s e. s s s s e. s q | e. s s e s h','rs e. q rs e. q | e. s rs e. q q | rs e. e. s s e. q | e. s e. s h']],
'8b':[[6,8],['e e e e e e | q e q e | e e e q. | q. q.','q e e e e | e e e q e | q e q. | h.','e q e q | e q q e | q e e q | e e e q.','re e e e e e | e re e e re e | re e e q. | q. rq.','e s s e e e e | e e s s e e e | s s e e q e | e s s e q.','e. s e e e e | e. s e q e | s s s s s s q. | e e e q.']],
'9a':[S4,[`q ${T3} q q | ${T3} q ${T3} q | ${T3} ${T3} q q | q ${T3} h`,`${T3} e e ${T3} q | e e ${T3} e e q | ${T3} q e e ${T3} | e e ${T3} h`,`3(q e) q 3(q e) q | 3(q e) 3(q e) q q | 3(q e) ${T3} 3(q e) q | ${T3} 3(q e) h`,`3(re e e) q 3(re e e) q | 3(e re e) 3(e re e) q q | 3(re e e) ${T3} q rq | 3(e re e) 3(re e e) h`,`3(e q) q 3(e q) q | 3(e q) 3(q e) q q | 3(e e re) 3(e e re) q q | 3(e q) 3(e q) h`,`${T3} ${T3} ${T3} ${T3} | e e ${T3} q. e | 3(q e) 3(re e e) 3(e q) q | ${T3} 3(e re e) h`]],
'10b':[S4,[`q ${S6} q q | ${S6} q ${S6} q | ${T3} ${S6} q q | ${S6} ${T3} h`,`6(e s s s s) q 6(e s s s s) q | q 6(e s s e) q q | 6(e s s e) 6(e s s e) q q | 6(e s s s s) ${T3} h`,`6(s s s s e) q 6(s s s s e) q | 6(s s s s e) 6(e s s s s) q q | 6(s s e s s) q 6(s s e s s) q | 6(s s e e) 6(s s e e) h`,`6(s s e e) ${S6} q rq | 6(e e s s) q 6(e e s s) q | 6(e e s s) 6(s s e e) q q | ${T3} ${S6} h`,`6(re s s s s) q 6(re s s s s) q | 6(s s s s re) 6(s s s s re) q q | 6(re e s s) q 6(re e s s) q | ${S6} 6(re s s s s) h`,`s s s s ${S6} q q | ${S6} s s s s ${S6} q | e s s 6(e s s s s) s s e q | ${S6} ${S6} ${S6} q`]]};
/* סולואים. BANK: תיבות של 2/4 ביד ימין מובילה. סולו: 4 או 5 שורות של שמות תיבות, עם חזרות, סיומות ודינמיקה.
   היד המובילה של כל תיבה נקבעת לפי התיבה שלפניה, כך שהידיים תמיד ממשיכות לסירוגין */
const S2=[2,4], BANK={
Q1:'>e e >e e / R L R L',Q2:'>q >q / R L',PD:'>s s s s >s s s s / R L R R L R L L',PD2:'s s >s s s s >s s / R L R R L R L L',SG:'>s s s s >s s s s / R L R L R L R L',SX:'>s s s >s s s >s s / R L R L R L R L',SY:'s >s s >s s >s s >s / R L R L R L R L',ES:'>e s s >e s s / R L R L R L',SE:'s s >e s s >e / R L R L R L',CAD1:'>s s s s >q / R L R L R',CAD2:'>e >e >q / R L R',
F2:'^>q ^>q / R L',FT:'^>s s ^>s s ^>s s ^>s s / R R L L R R L L',FA:'3(^>e e e) 3(^>e e e) / R L R L R L',FP:'^>s s s s ^>s s s s / R L R R L R L L',FE:'^>e s s ^>e s s / R L R L R L',FC:'^>e ^>e ^>q / R L R',
D1:'*>e e *>e e / R L L R',D2:'*>e s s *>e s s / R L R L R L',D3:'*>s s s s *>s s s s / R L R R L R L L',D4:'*>q *>q / R L',RAT:'3(*e e e) >e >e / R L R L R',
R5:'e~5 >e e~5 >e / R R L L',R5b:'>s s s s e~5 >e / R L R L R R',R5c:'>e e~5 >e e~5 / R L L R',R5q:'e~5 >e ^>q / R R L',R7:'e~7 >e e~7 >e / R L R L',R7b:'>e s s e~7 >e / R L R L R',R9:'q~9 >e e / R R L',R9q:'q~9 >q / R R',R13:'q.~13 >e / R R',L17:'h~17 / R',
DB:'>s s >s s >s s >s s / R R L L R R L L',DB2:'>s s s s >s s s s / R R L L R R L L',OFF:'re >e re >e / R L',PDD:'6(>s s s s s s) 6(>s s s s s s) / R L R R L L R L R R L L',PDD2:'6(>s >s s s s s) 6(>s >s s s s s) / R L R R L L R L R R L L',TR:'3(>e e e) 3(>e e e) / R L R L R L',TR2:'3(e e >e) 3(e e >e) / R L R L R L',TS:'3(>e e e) >s s s s / R L L R L R R',T6:'3(>e e e) 6(>s s s s s s) / R L R L R L R L R',M6:'6(>s s s s s s) >s s s s / R L R R L L R L R L',
DT:'>e. s >e. s / R L R L',DT2:'s >e. s >e. / R L R L',SY1:'e >q >e / R L R',SY2:'>s >e s >s >e s / R L R L R L',RS1:'rs >s s s rs >s s s / R L R L R L'};
const SOLO=[
['סינגלים ופרדידל','[: mf Q1|PD|Q1|CAD1','PD|SG|PD|CAD2 :]','[: p ES|SE|< ES|! f CAD1','PD|PD|ES|CAD2 :]'],
['פלאמים והדגשה שזזה','[: mf F2|SX|F2|D4','SX|SY|SX|FC :]','[: p FE|FE|< SX|! f F2','SX|SY|FE|FC :]'],
['רול 5','[: mf R5|R5b|R5|D4','R5c|R5q|PD|F2 :]','[: p ES|R5b|< PD|! f R5q','R5|R5b|PD|R5q :]'],
['דאבלים, אופביטים ופלאם טאפ','[: mf DB2|OFF|DB2|CAD2','DB|DB2|R5b|F2 :]','[: p DB2|DB2|< DB|! f OFF','FT|FT|DB|FC :]'],
['ראפים','[: mf D1|DT|D1|D4','D2|D2|SE|CAD2 :]','[: p D2|DT|< D2|! f D4','D1|DT|D2|FC :]'],
['רול 7 ופלאם טאפ','[: mf R7|FT|R7|FC','R7b|R7b|FT|F2 :]','[: p R5c|R7b|< PD|! f R7','FT|R7|D2|FC :]'],
['טריולות ורטמקיו','[: mf TR|RAT|TR|F2','TR2|TR|TS|FC :]','[: p TR|TR2|< TS|! f RAT','FA|FA|TS|FC :]'],
['פרדידלדידל','[: mf PDD|ES|PDD|CAD2','PDD2|FE|PDD2|F2 :]','[: p T6|T6|< PD|! f F2','M6|M6|D2|FC :]'],
['רול 9, רול 17 וסינקופות','[: mf R9|SY1|R9|SY1','SY2|SY2|< L17|! f F2 :]','[: p RS1|FE|RS1|< L17','! f F2|D1|R9|FC :]'],
['סיומת ראשונה ושנייה','[: mf FP|R5b|FP|R5q','D2|SX|[1 R9|[1 F2 :]','[2 R9|[2 FC|[: p M6|M6','< RS1|L17|! f FP|FC :]'],
['ראפים מול פלאמים','[: f D1|FP|D1|F2','D3|FE|[1 < D2|[1 ! f D4 :]','[2 D2|[2 FC|[: p D2|FE','< D3|L17|! f RAT|FC :]'],
['רולים בקרשנדו','[: p R5|R5b|< R7|! f R7b','p R9|R9|< L17|! f FC :]','[: mf R5c|R7b|D2|R13','p ES|< R5|L17|! ff F2 :]'],
['פרדידלים מודגשים','[: mf FP|PD2|FP|PD2','PD|D3|[1 < PD|[1 ! f R5q :]','[2 < PD|[2 ! f FC|[: p PD2|PD','< D3|FP|! f R9|F2 :]'],
['סינקופות','[: mf SY1|SY2|SY1|D4','RS1|SX|< RS1|! f F2 :]','[: p OFF|R5b|OFF|R7b','< SY2|L17|! f SY1|FC :]'],
['רטמקיו ופלאם אקסנט','[: mf RAT|TR|RAT|FA','TR2|TS|[1 < FA|[1 ! f R5q :]','[2 < FA|[2 ! f FC|[: p T6|TR','< TS|M6|! f RAT|F2 :]'],
['שאלה ותשובה','[: f FP|D4|p PD|R5q','f D1|F2|p ES|< L17 :]','[: ! f FT|RAT|p DB2|CAD2','f R7|D2|< R13|! ff FC :]'],
['פלאם טאפ, דאבלים ורול 9','[: mf FT|DB|FT|R7','DB2|D3|[1 < FT|[1 ! f F2 :]','[2 < FT|[2 ! f FC|[: p DB2|R5c','< R7b|DB|! f D2|R9q :]'],
['סקסטולות','[: p PDD|PDD|< M6|! f F2','PDD2|D2|PDD2|R5q :]','[: mf M6|T6|p PDD|< T6','! f PDD2|R9|RAT|FC :]'],
['מארש מנוקד','[: f DT|D1|DT|R5q','DT2|FE|[1 < DT|[1 ! f R9q :]','[2 < DT|[2 ! f FC|[: p DT|R7b','< DT2|R13|! f D1|F2 :]'],
['הסולו הגדול','[: p FP|< D3|R5b|! f RAT','PDD2|R9|[1 SY2|[1 F2 :]','[2 < SY2|[2 ! f D4|[: p M6|RS1','< FT|R7|D2|L17','! ff FP|RAT|R13|FC :]']];
/* הרכבת סולו: בוחר לכל תיבה יד מובילה, ומשחרר כל רול ביד הנכונה */
function soloRows(rows){const sw2=t=>t.replace(/[RL]/g,c=>c==='R'?'L':'R');let last='L',long=1,want='',sv=null;
  return rows.map(r=>r.split('|').map(c=>{const w=c.trim().split(/\s+/),k=w.findIndex(x=>BANK[x]),[n,st]=BANK[w[k]].split(' / '),ev=n.replace(/[36]\(|\)/g,' ').trim().split(/\s+/).filter(x=>x[0]!=='r');if(w.includes('[1')&&!sv)sv=[last,long,want];if(w.includes('[2')&&sv){[last,long,want]=sv;sv=null}let s=st.split(' ');const f=want||(long?'R':last==='R'?'L':'R');if(s[0]!==f)s=sw2(st).split(' ');
    const e=ev[ev.length-1],h=s[s.length-1],rn=/~(\d+)/.exec(e);want=rn?((+rn[1]-1)/2%2?(h==='R'?'L':'R'):h):'';last=h;long=!rn&&/q|h/.test(e);return[...w.slice(0,k),n,...w.slice(k+1)].join(' ')+' / '+s.join(' ')}).join('|'))}
/* סינקופות: 16 תיבות מקוריות של רבעים, שמיניות ורבעים מנוקדים */
const SYNC=['q e q e q | e q q. q | q. e re e q | e q e h','re e q e q e | q. q. q | e q e re q e | q re q. q','e q q q e | re q q q e | q. e e q. | e q e q rq','e e re e q. e | re e re e q q | e q q. e e | q. e h'];
const readPage=id=>{const[ts,rows]=READ[id];return sheet(rows,ts)}, soloPage=i=>sheet(soloRows(SOLO[i].slice(1)),S2,{st:1,x:{even:.42}}), syncPage=()=>sheet(SYNC,S4,{x:{swing:24}});

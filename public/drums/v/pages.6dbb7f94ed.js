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
/* דף 2 ודף 3 של כל נושא. רק ערכים שכבר נלמדו עד אותו נושא. דף 2: תבניות מעורבות והפסקות על פעמות חזקות. דף 3: קשתות, מחזורים ומשפטים שעוברים את קו התיבה */
const MORE={
'1bb':['rq q q q | q rq q q | rq q rq q | rq h q','rq q q rq | q q rq q | q rq q q | rq q h','q h q | rq h q | q h rq | q h.','rq rq q q | h rq q | rh rq q | q rq h','q q rq q | rq q q rq | h q q | rq q h','rq h q | q rq rq q | q h q | rq q h'],
'1bc':['q q q q | +q q q q | +q rq q q | +h h','q h q | +q h q | +q h q | +h rh','h h | +q h q | rq q h | +w','rq h rq | q rq h | +q rq q q | +q q h','h. q | +h q q | rq h q | +h. rq','rq q h | +q rq q q | +q h q | +q q rh'],
'2bb':['rq e e q e e | rq e e e e q | e e rq e e q | rq e e h','e e e e rq e e | rq e e e e rq | e e rq e e e e | rq q h','q e e rq e e | rq q e e e e | rq e e rq q | e e e e rh','rq e e e e e e | rq e e e e e e | e e rq e e rq | e e e e q rq','e e q rq e e | q rq e e q | rq e e q e e | rh e e q','rh e e e e | rq q e e rq | e e h e e | rq e e h'],
'2bc':['q e e e e q | +q e e e e q | +q e e q e e | rq e e h','e e h e e | rq e e h | +q e e h | +q e e q rq','rq e e e e rq | e e e e rq e e | e e rq e e e e | rq e e h','rq e e h | +q e e e e q | +h e e q | +q e e h','e e rq e e q | +q rq e e q | +q e e rq q | rq e e q rq','e e e e h | +q e e e e e e | rq e e h | +h h'],
'3bb':['re e q re e q | re e re e q q | re e e e re e q | re e re e h','e q q q e | e q q e q | e q q q e | re e re e h','re e q q re e | e q e re e re e | re e e q e q | e q e h','rq re e rq re e | re e rq re e re e | rq e q e q | re e re e h','e re re e e re re e | re e e re re e e re | e q e re e e re | re e re e h','re q q q e | re q q e q | rq re q e q | re q e h'],
'3bc':['re e e e e e e e | +e e e e q re e | +e e re e e q e | +e e e e h','e q q q e | +e q q q e | +e q q q e | +e e e e h','re e q re e re e | +q re e q re e | +q re e +e e re e | +h rh','e re re e rq e re | re e rq e re re e | rq e re re e rq | q rq h','re e q e q e | +e e re e e q e | +e e re e q re e | +e e e e h','rq re e +q re e | +q re e +q q | re q e +q re e | +e q e h'],
'4ab':['re q. q q | q re e q. e | re q. q. e | q. e h','q. q. q | q. q. q | e q. q. e | q q. e q','rq q. e q | re q. rq q | rq q. e q | q. e h','e q. re q. | re q. e q. | q. e re q. | re e q. e q','q q. q. | rq q. q. | q. q. rq | e q. h','re e q. e q | rq re e q. e | e q. rq re e | q. e h'],
'4ac':['q. q. q | +e q. q. e | +q q. q. | h rh','re q. q. e | +e q. re q. | +q q. e q | +q. e h','q. e q. e | +q. e +q. e | +e q. q. e | +h h','re e q. q. | rq q. q. | re q. q. e | +q. e h','h re q. | +q re q. e e | rq re q. re e | +q. e h','e q. e q. | +q. q. q | +e q. q re e | +e q. h'],
'5bb':['rq s s s s rq s s s s | e s s rq s s e q | rq e s s s s s s q | s s e s s e h','re e s s s s re e q | e s s re e e s s q | re e e s s s s e re e | s s s s re e h','e s s s s e e s s s s e | s s s s e s s s s e q | rq s s e e s s rq | e s s s s e h','e q e s s s s q | e s s e q e q | s s e e q e e s s | re e s s s s h','q. e s s s s q | e s s q. e q | rq q. e s s e | s s s s q. e q','s s s s s s s s rq e s s | rq s s s s s s s s q | s s e rq e s s s s s s | rq s s e h'],
'5bc':['q e s s s s s s e e | +e e s s s s e e q | rq s s s s e s s q | +q s s e h','e s s s s e rq e s s | s s e rq e s s s s e | rq e s s s s e rq | s s s s e s s h','re e e s s re e s s s s | +q re e e s s q | re q e s s s s e e | +e e s s e h','s s s s q. e e s s | rq s s e q. e | +q e s s s s e q | +e e s s s s h','e s s s s e s s s s e s s | +e s s e s s s s e q | rq s s s s re e s s e | +q s s s s h','e s s e s s e q e | +e e s s s s e q e | +e s s s s s s rq e s s | s s s s e s s q rq'],
'6bb':['rs s s s rs s s s rs s e q | s e s s e s rs s s s q | rs s e s e s rs s e q | s s s s rs s s s h','rs s s rs rs s s rs q q | s e s re e s e s q | rs s s rs s e s rs s e q | re s s s e s h','e rs s e rs s s e s q | rs s re rs s re e s s q | e rs s rs s e s e s q | rs s rs s rs s rs s h','re s s s e s re s s q | s e s rs s re s e s q | rs s s s e rs s re s s q | rs s e s e s h','s e s s e s s e s q | rq rs s s s s e s q | rs s e rq rs s e q | s e s e rs s h','rs s rs s s e s rs s rs s q | rq s e s rq s e s | rs s s s re s s s e s q | rs s rs s rs s e h'],
'6bc':['s e s s e s s e s s e s | +s e s s e s s e s q | rs s s s rs s e s e s q | +s e s s s s s h','e rs s re e rs s re e rs s | re e rs s re e rs s re e | rs s re e rs s re e rs s re | q rq h','rs s s s re s s rs s re q | s e s +s e s +s e s q | rs s e s rs rs s re s s q | +q rs s s s h','re e s e s +e s s q | rs s rs s +s s e rs s s rs q | s e s +s s s s +s e s q | +e rs s s e s h','e s s rs s rs s re s s s e s | +e s s rs s s s re e q | rs s s rs re s s rs s s rs q | s e s rs s e h','s s s s +e s s +s s s s +s e s | +q rs s rs s s e s q | rs s re s e s +s e s q | rs s rs s +e e h'],
'7bb':['rs e. e. s rs e. q | e. s rs e. e. s q | rs e. rs e. e. s q | s e. rs e. h','s e. e. s s e. e. s | e. s s e. rs s e q | s e. rs s s s e. s q | rs e. s e. h','re. s rs e. re. s q | rs s re re. s e. s q | re. s e. s rs e. q | re. s rs s e h','rq e. s rq rs e. | rq s e. rq e. s | rs e. rq e. s rs e. | e. s s e. q rq','s e s rs e. e. s q | rs e. s e s s e. q | e. s s e s rs e. q | s e. s s e h','re s s e. s rs e. q | e. s re s s rs e. q | rs e. re. s s e s q | e. s e s s h'],
'7bc':['e. s +e e rs e. e. s | +e e rs e. e. s +e e | rs e. e. s +e e rs e. | q rq h','s e. +s e. +s e. q | rs e. +s e. +s s e q | e. s +e. s +e. s q | +e. s s e. h','rs e. +e. s rs e. +e. s | +q rs e. e. s q | re. s +s e. rs e. q | +e. s e. s h','e. s rs e. +s e s rs e. | +e. s s e s rs e. q | rs s s rs re. s +e. s q | s e. +s e. h','re e rs e. +e e e. s | +e. s rs s rs s +s e. q | rs e. +e s s re. s q | +s e. rs s s s h','rq rs e. +q e. s | +q s e. +e e rs e. | +e. s re. s rs e. q | s e s s e. q rq'],
'8bb':['re e e re e e | re e e q e | e re e e re e | re e e q.','e q e q | e q q e | re q e q | e q q.','q. re e e | rq. e e e | rq e rq e | q e q.','e s s e re s s e | re s s e e q | s s e e re e e | e s s e q.','e. s e e. s e | re e s s e. s e | q s s e. s e | re e e q.','q q q | q. q. | e q q e | re e q q'],
'8bc':['q e q e | +q e e e e | +e e e q e | +q. rq.','q q q | e q q e | +e q q e | +q. q.','e s s s s e s s s s | re s s s s re s s s s | s s e s s s s e s s | e s s e q.','re q e q | +e e e re q | re s s e e q | +e s s e q.','e. e. e s s e | e. e. e. e. | e s s e e. e. | q. rq.','e s s e q e | +e s s s s q e | +e e e s s s s s s | q. rq.'],
'9ab':['3(re e e) 3(e re e) 3(e e re) q | 3(re e e) 3(re e e) 3(e re e) q | 3(e e re) 3(re e e) 3(e e e) q | 3(rq e) 3(rq e) h','3(e q) 3(e q) 3(e e e) q | 3(q e) 3(e q) 3(q e) q | 3(re q) 3(e q) 3(re q) q | 3(e q) 3(re e e) h','rq 3(e e e) rq 3(re e e) | 3(rq e) 3(e e e) rq 3(rq e) | 3(rq e) 3(rq e) 3(q e) q | rq 3(e e re) h','e e 3(e e e) e e 3(e e e) | 3(q e) e e 3(q e) e e | re e 3(re e e) re e 3(re e e) | e e 3(e q) h','s s s s 3(e e e) s s s s q | 3(e e e) e s s 3(e e e) q | 3(q e) s s e 3(e q) q | e. s 3(e e e) h','3(re e re) 3(re e re) 3(e re e) q | 3(e rq) 3(re e re) 3(rq e) q | 3(rq e) 3(re e re) 3(e rq) q | 3(e e e) 3(re q) h'],
'9ac':['3(q e) 3(+e q) 3(q e) 3(+e q) | 3(e e e) 3(e e e) 3(q e) 3(+e q) | 3(rq e) 3(+e q) 3(rq e) 3(+e q) | 3(e e e) 3(q e) h','3(q e) 3(+q e) 3(+q e) 3(+q e) | 3(+e e e) 3(e e e) 3(rq e) q | 3(e e e) 3(+e e e) 3(+e e e) q | 3(rq e) 3(+q e) h','3(e rq) 3(re e re) 3(rq e) 3(e rq) | 3(re e re) 3(rq e) 3(e rq) 3(re e re) | 3(rq e) 3(e rq) 3(re e re) 3(rq e) | q rq h','e e 3(+e e e) e e 3(re e e) | s s s s 3(re e e) e s s 3(e q) | 3(e e e) s s s s 3(rq e) e. s | 3(+e e e) s s e h','re e 3(+q e) re e 3(+q e) | 3(+e q) e e 3(e q) q | rs s s s 3(re e e) rs s e q | 3(e e e) rs e. h','3(q e) 3(+e e e) 3(+e q) 3(+e e e) | 3(+q e) 3(+e q) 3(rq e) q | 3(re q) 3(+e e e) 3(re q) 3(+e e e) | 3(+e q) 3(q e) h'],
'10bb':['6(rs s s s s s) q 6(rs s s s s s) q | 6(s s s rs s s) 6(s s s rs s s) q q | 6(rs s s rs s s) 6(rs s s s s s) q q | 6(s s s s s s) 6(s s s s s rs) h','6(s e s e) q 6(s e s e) q | 6(s e s s s) 6(s s s e s) q q | 6(e s s e) 6(s e s e) 6(s s s s s s) q | 6(s e e s) 6(s s s s s s) h','3(e e e) 6(s s s s s s) 3(re e e) 6(s s s s s s) | 6(re s s s s) 3(q e) 6(re s s s s) q | 3(e q) 6(s s s s e) 3(rq e) q | 6(e s s s s) 3(e e e) h','s s s s 6(s s s s s s) s s s s q | e s s 6(e s s s s) s s e 6(s s s s e) | rs s s s 6(rs s s s s s) q q | 6(s s s s s s) e. s h','rq 6(s s s s s s) rq 6(e s s s s) | 6(s s s s re) 6(re s s s s) 6(s s re s s) q | rq 6(s s s s re) 6(rq s s) q | 6(rq s s) 6(rq s s) h','6(s s s s e) 6(e e s s) 6(s s e e) q | 6(e s s s s) 6(s s re s s) 6(re e s s) q | 6(s rs s s rs s) 6(s rs s s rs s) 6(s s s s s s) q | 6(s s s s s s) 3(re e e) h'],
'10bc':['6(s s s s s s) 6(+s s s s s s) 6(+s s s s s s) q | 6(rs s s s s s) 6(+s s s s s s) 6(+e s s e) q | 6(e e s s) 6(+e e s s) 6(+e e s s) q | 6(+s s s s s s) 6(s s s s e) h','6(s s s s s s) 6(s s e e) 6(rq s s) 6(s s s s s s) | 6(s s e e) 6(rq s s) 6(s s s s s s) 6(s s e e) | 6(rq s s) 6(s s s s s s) 6(s s e e) 6(rq s s) | q rq h','6(s s s rs s s) 6(s rs s s s rs) q 6(rs s s rs s s) | 6(+s s s s s s) 3(re e e) 6(s s s rs s s) q | 6(s rs s s s rs) 6(s s s rs s s) 3(q e) 6(+e s s s s) | 6(s s s s s s) q h','s s s s 6(+s s s s s s) e. s 6(+e s s s s) | rs s s s 6(rs s s s s s) rs e. 6(+s s s s s s) | 3(e e e) s s s s 6(s s s s s s) 3(+q e) | 6(+e s s s s) e s s h','re e 6(+e s s s s) re e 6(+e s s s s) | 6(s s s s s s) 3(+e e e) 6(rq s s) q | 3(e e e) 6(+s s s s s s) 3(e q) 6(+e s s s s) | 6(+e s s e) 6(s s s s s s) h','6(rq s s) 6(+s s s s s s) 6(re s s e) q | 6(s e s e) 6(+s e s e) 6(rs s s s s s) q | s e s 6(s s s s s s) rs s s s 6(rs s e s s) | 6(+s s s s e) 6(e s s s s) q rq']};
for(const k in MORE)READ[k]=[k[0]==='8'?[6,8]:S4,MORE[k]];
/* סולואים לסנר, מקוריים. כל סולו נכתב כיצירה אחת: נושא, תשובה, פיתוח וסיום על ה-1.
   סדר הכניסה של הטכניקות כמו ביסודות (סינגלים, דאבלים, פרדידלים, טריולות, רולים, ראפים, פלאמים), וכל מה שכבר נכנס ממשיך להתערבב.
   :k = מקל על מקל: מקל שמאל נשען על העור וימין מכה בו, לכן תמיד ביד ימין. כל רול חייב לנחות מיד על מכה עם דגש.
   [אופי, טכניקות, {ts משקל, bpm, swing, groups}, שורות]. ידיים אחרי / נכתבות מימין ומתהפכות לבד לפי היד שלפני. בלי / הידיים לסירוגין (autoSt) */
const PL='R L R R L R L L', DL='R R L L R R L L', PP='R L R L R R L R L R L L', P6='R L R R L L';
const SOLO=[
['מארש פתיחה','סינגלים ודגשים',{},[
'[: mf >q >e e | >e s s >q | >s s s s >e e | >q re >e',
'>q >e e | >e s s >e s s | s s >e s s >e | >q rq :]',
'[: p e s s e s s | e e >q | s s e s s e | >e >e rq',
'< s s s s s s s s | >s s s >s s s >s s | ! f >q >e s s | >q rq :]']],
['שאלה ותשובה','סינגלים ודאבלים',{},[
`[: f >e >e re >e | p s s s s s s s s / ${DL} | f >e >e re >e | p s s s s e e / R R L L R L`,
`f re >e >e s s | >e s s re >e | < s s s s s s s s / ${DL} | ! f >e >e >q :]`,
'[: mf >s s >s s >e e / R R L L R L | re >e >s s >s s / R L L R R | s s e >e s s | re >e re >e',
`p s s >s s s s >s s / ${DL} | < >s s s >s s s >s s | ! f >e s s s s >e | >q rq :]`]],
['צעדה עם סינקופה','סינגלים, דאבלים ופרדידל',{},[
'[: mf >s s s s >e e / R L R R L R | >s s s s >e e / R L R R L R | s >e s >e s s | >e >q e',
`>s s s s >e s s / R L R R L R L | re >e s >e s | p < s s s s s s s s / ${DL} | ! f >e >e >q :]`,
'[: p s e s e e | s e s re >e | >s s s s re >e / R L R R L | re >e >s s s s / R L R L L',
`mf s s >s s s s >s s / ${PL} | >s s >s s e s s / R R L L R L R | f >e >q >s s | >q rq :]`]],
['ואלס לסנר','פרפרדידל, שמינית מנוקדת ודינמיקה',{ts:[3,4]},[
`[: mf >q e e e e | >e. s >e s s >q | >s s >s s s s >s s >s s s s / ${PP} | >q re >e rq`,
'p >q e e e e | e s s s s e >q | < >s s s s >s s s s >s s s s / R L R R L R L L R L R R | ! f >e >q >q e :]',
'[: mf >e. s re >e >e s s | re >e re >e >q | s s s s >e >e >e. s / R R L L R L R L | >e >e rq >s s s s / R L R L R R',
`p s e s s e s >e e | e s s re >e s >e s | < >s s >s s s s >s s >s s s s / ${PP} | ! f >q rq rq :]`]],
['טריולות בהליכה','טריולות, פרדידל ודאבלים',{},[
'[: mf 3(>e e e) >q | 3(>e e e) >e s s | 3(>e e e) 3(>e e e) | >e >q e',
`>s s s s >e. s / R L R R L R | 3(e >e e) >q | p < s s s s 3(>e e e) / R R L L R L R | ! f >e >e re >e :]`,
'[: p 3(e re e) e e | 3(e re e) s s s s | 3(>q e) 3(>e >q) | >e. s re >e',
`mf >s s s s >s s s s / ${PL} | 3(e e >e) 3(e e >e) | f 3(>e e >e) 3(e >e e) | >q rq :]`]],
['סווינג על הסנר','טריולות RLL, RRL ו-RLR',{ts:[4,4],swing:24,bpm:80},[
'[: mf >e e re >e 3(>e e e) >q | re >e re >e rq 3(e e e) | 3(>e e e) 3(>e e e) 3(>e e e) >q / R L L R L L R L L R | rq >e >e re >e rq',
'p e e 3(e e >e) e e 3(e e >e) | 3(>q e) 3(>q e) 3(>e >q) re >e | < 3(e e >e) 3(e e >e) 3(e e >e) 3(e e >e) / R R L R R L R R L R R L | ! f >e >e re >e >q rq :]',
'[: mf 3(>e e e) e >e 3(>e e e) e >e | >q re >e 3(re >e e) >q | 3(>e e e) 3(e >e e) 3(e e >e) 3(e e e) | >q re >e rq 3(e e e)',
'p 3(>e e e) 3(>e e e) 3(>e e e) 3(>e e e) / R L R R L R L R L L R L | s s >s s s s >s s 3(>e >q) q | f >e e re >e 3(>e e e) >e >e | >q rq rh :]']],
['גלים','פרדידלדידל, טריולות ופרפרדידל',{},[
`[: p 6(>s s s s s s) >e e / ${P6} R L | 6(>s s s s s s) >e s s / ${P6} R L R | < 6(>s s s s s s) 6(>s s s s s s) / ${P6} ${P6} | ! f >e >q e`,
'mf >s s >s s s s >s s / R L R L R R L R | >s s s s >s s >s s / L R L L R L R L | < s s >s s >s s s s / R R L R L R L L | ! f >q >e >e :]',
`[: mf >e s s 6(>s s s s s s) / R L L ${P6} | 3(>e e e) 6(>s s s s s s) / R L L ${P6} | s >e. re >e | p re e s s s s / R L L R R`,
`>e. s 6(>s s s s s s) / R L ${P6} | < 3(>e e e) 3(e >e e) | ! f 3(>e e >e) >s s s s / R L R L R L L | >q rq :]`]],
['תהלוכת רחוב','רול 5, פרדידל וטריולות',{},[
'[: mf >e e~5 >e e~5 | >e e >q | >s s s s >e e~5 / R L R R L R | >q re e~5',
'>e e~5 >e e~5 | >e s s >e s s | 3(>e e e) e~5 >e | >q rq :]',
'[: p >e s s e~5 >e | s >e s e~5 >e | >e. s >e e~5 | >e >e re e~5',
`< 6(>s s s s s s) 6(>s s s s s s) / ${P6} ${P6} | ! f >s s >s s e~5 >e | [1 re >e e~5 >e | [1 >e e re e~5 :]`,
'[2 >e e~5 >e >e | [2 >q rq']],
['ריקוד בשש שמיניות','רול 5, רול 7 וסינקופות',{ts:[6,8],bpm:60},[
'[: mf >q e >q e | >e e e >q e~5 | >q e >e s s e | >q. re re e~5',
'>q e >e e e | >e s s s s >e s s s s | >e q~7 >e e e | >q. rq. :]',
'[: p e re e e re e | >q e~5 >q e~5 | >e s s e q~7 >e | >q. >q re',
'mf >e e >e e >e e | >s s s s s s >e. s e / R L R R L L R L R | < >e q~7 >e q~7 | ! f >q. rq. :]']],
['סנר בתזמורת','רולים ארוכים ודינמיקה',{ts:[4,4],bpm:70},[
'[: p >e 3(s s s) e e >q e s s | >e 3(s s s) e e >q re e | < h~17 >q q~9 | ! f >e >e rq rh',
'p e 3(s s s) e 3(s s s) >q re e~5 | >e e~5 >e e~5 >s e s >q | < e s s e s s s s s s s s s s | ! f >q >q >q rq :]',
'[: f >q. e >q q~9 | >q q~9 >e >q e | pp re e re e e s s e e | re e re e 3(e e e) q',
'mf >e. s e~5 >e >e. s e~5 >e | f >> h~17 ! p >q rq | < s s s s s s s s e~5 >e >s s s s | ! ff >q rq rh :]']],
['מארש צרפתי','ראפים, רולים וטריולות',{},[
'[: f *>q *>q | *>e e >e s s | 3(>e e e) *>q | >e e~5 >q',
'mf *>e s s >e e | *>e s s re >e | >s s s s >e e~5 / R L R R L R | >q rq :]',
'[: p re *e re *e | s s e *>e e | s >e s >q | e~5 >e e~5 >e',
`mf *>e s s 6(>s s s s s s) / R L R L R L L R R | >e e~7 >e e | < 3(>e e e) 3(>e e e) | ! f *>q >q :]`]],
['רטמקיו','רטמקיו, סקסטולות ורולים',{},[
'[: mf 3(*e e e) >q | 3(*e e e) >e >e | 3(*e e e) 3(*e e >e) | >q e~5 >e',
'3(>e e e) 3(*e e e) | >e e~5 3(>e e e) | 3(>q e) 3(>e >q) | *>q re >e :]',
`[: p 6(>s s s s s s) >e e / ${P6} R L | 3(*e e e) re >e | s >e s s >e s | >q re *>e`,
`mf >s s >s s s s >s s / R L R L R R L R | < q~9 >e e~5 | ! f >e >e 3(*>e e e) | >q rq :]`]],
['פלאמים בחצר','פלאמים, רולים ורטמקיו',{},[
'[: f ^>q ^>q | ^>e s s >e e | ^>q e~5 >e | ^>e ^>e >q',
`^>q 3(>e e e) | ^>s s s s ^>s s s s / ${PL} | >e. s e~5 >e | ^>q rq :]`,
'[: p s e s e s s | re ^>e re ^>e | 3(*e e e) >e e~7 | >q re ^>e',
`mf ^>s s s s >e s s / R L R R L R L | < 6(>s s s s s s) 6(>s s s s s s) / ${P6} ${P6} | [1 ! f s ^>e s >e e~5 | [1 >q rq :]`,
'[2 ! f s ^>e s ^>e ^>e | [2 ^>q rq']],
['שורת התופים','פלאם טאפ, דאבלים בתוך חלקי 16 ומקל על מקל',{ts:[4,4],bpm:70},[
'[: f ^>s s s >s s s >s s s s >s s >q | ^>e s s ^>e s s ^>e s s >q | >s =s =s >s s s >s s >s =s =s >s >q | ^>s s ^>s s ^>s s ^>s s >e e~5 >q / R R L L R R L L R L L',
'mf >s s s >s s s >s s s >s s s >e >e | p =s =s =s =s >s =s =s =s s =s >s =s >q | < >s =s =s =s >s =s =s =s >s =s >s =s >s >s >s >s | ! ff ^>q ^>q ^>q rq :]',
`[: p e:k s:k s:k e:k e:k ^>q rq | e:k s:k s:k re ^>e re ^>e >q | mf 3(^>e e e) 3(^>e e e) >s s s s ^>q | 6(>s s s s s s) 6(>s s s s s s) >e >q e / ${P6} ${P6} R L R`,
'f ^>e s s re ^>e s ^>e s >q | s s >s s s >s s s >s s s >s >q | < =s =s =s =s =s =s =s =s =s =s =s =s >s >s >s >s | ! ff ^>q rq rh :]']],
['ניו אורלינס','דגשי קלאבה, רולים וחלקי 16 בסווינג',{ts:[4,4],swing:12,bpm:70},[
'[: mf >s s s >s s s >s s s s >s s >e e~5 | >s s s >s s s >s s s s >s s >e >e | >e e~5 >e e~5 >s >e s >e s s | >q re ^>e re >e >q',
'p s >s s >s s >s s >s >e s s >q | >s =s =s >s >s =s =s >s re >e >q | < 3(>e e e) 3(>e e e) 6(s s s s s s) 6(s s s s s s) | ! f >e >e re ^>e rq >q :]',
'[: f ^>e. >s re >e >s s >s s >q | p e.:k s:k re >e:k s:k s:k >e:k >q:k | mf s s >s s s >s s s >s s >s s >e e~5 | >q rq 3(*e e e) >q',
`>s s >s s s s >s s >s s s s >s s >s s / ${PP} R L R L | >s =s =s =s >s =s =s =s re ^>e re ^>e | < h~17 >s s s s >s s s s / R ${PL} | ! ff >q rq rh :]`]],
['קאישה ברזילאית','דגשי סמבה, סינקופות ומקל על מקל',{bpm:70},[
'[: mf >s s s >s s s >s s | s >s s >s s s >s s | >s s s >s s s >s s | s >s s >s >e e~5',
'p >e s s re >e | s >e s re >e | < =s s >s s =s s >s s | ! f >e >e rs >e. :]',
'[: f ^>e s s ^>e s s | s ^>e s ^>e e | >e. >s re >e | rs >e. >e. >s',
're >e rs >e. | mf 3(>e e e) 3(e >e e) | < 3(e e >e) 3(e e e) | ! f ^>q e~7 >e :]',
'[: p >e:k s:k s:k re >e:k | s:k >e:k s:k >e:k e:k | < >s =s s >s s =s >s s | ! f ^>q re ^>e',
`3(*>e e e) 3(*e e e) | 6(>s s s s s s) 6(>s s s s s s) / ${P6} ${P6} | ^>e s s ^>s s ^>s s / R L R L L R R | ^>q rq :]`]],
['ביבופ','שמיניות בסווינג, טריולות, ראפים ופלאמים',{ts:[4,4],swing:24,bpm:90},[
'[: mf re >e re >e 3(>e e e) >q | rq 3(*e e e) >q re >e | >q 3(>q e) 3(>e >q) re >e | re >e >q rq 3(e e e)',
'p 3(>e e e) 3(e >e e) 3(e e >e) 3(e e e) | 3(>e e e) 3(>e e e) >e >q e / R L L R L L R L R | < s s >s s s s >s s >s s >s s >q / R L R R L R L L R R L L R | ! f ^>e >e re ^>e rq >q :]',
`[: f >e e~5 >e e~5 3(>e e e) >q | re ^>e rq re ^>e rq | 6(>s s s s s s) 6(>s s s s s s) 3(>e >q) >q / ${P6} ${P6} R L R | >e e re >e re >e rq`,
'p 3(re e e) 3(re e e) 3(e re e) q | 3(>q e) 3(q >e) 3(q >e) 3(q >e) | < 3(e e >e) 3(e e >e) 3(e e >e) 3(e e >e) / R R L R R L R R L R R L | ! f ^>q re ^>e rh :]']],
['שבע שמיניות','משקל 3+2+2, פרדידלדידל ופלאמים',{ts:[7,8],groups:[72,48,48],bpm:60},[
'[: mf >q e >e e >e e | >q e >e s s >e e | >e s s e >e e >e s s | >q. >q e~5 >e',
'>q e ^>q >e e | >s s s s s s >e e >e e / R L R R L L R L R L | < >e e e~5 >e e~5 >e e~5 | ! f >q. ^>q rq :]',
`[: p >e e s s >e s s >e s s | re e e re >e re >e | mf >s s s s s s >s s s s >s s s s / ${P6} ${PL} | >q. ^>q ^>q`,
'f *>q e *>q >e e | >s =s =s =s =s =s >s =s =s =s >s =s >s s | < >e q~7 >e e~5 >e e~5 | ! ff >q. rq rq :]']],
['שש שמיניות באזלאי','פלאם טריפלט, פלאם טאפ, ראפים ורולים',{ts:[6,8],bpm:60},[
'[: f ^>e e e ^>e e e | ^>q e ^>q e | *>e e e ^>e e e | >q. re re e~5',
'mf >e s s e ^>q e | >e q~7 >e e e | ^>e s s s s >e s s s s | ^>q. rq. :]',
'[: p >e e >e e >e e | < >s s s s >s s s s >s s s s / R L R R L R L L R L R R | ! mf s s >s s s s s s >s s s s | >q. >q e',
'f ^>s s ^>s s ^>s s ^>s s ^>s s ^>s s / R R L L R R L L R R L L | >e. >e. >e. >e. | [1 < q.~13 >q e~5 | [1 ! f >q. rq. :]',
'[2 < q.~13 >q e~5 | [2 ! ff >q. ^>q.']],
['הסולו הגדול','הכול יחד',{ts:[4,4],bpm:70},[
`[: f ^>q >e e~5 >e e~5 >q | ^>s s s s ^>s s s s >e s s ^>q / ${PL} R L R L | 3(*e e e) >q 3(*e e e) >e e~5 | >e. s re >e >q rq`,
`mf >s s s >s s s >s s s >s s s >s s s >s | s s >s s s >s s s >s s s >s >e >e | < 6(>s s s s s s) 6(>s s s s s s) >s =s =s =s >s =s =s =s / ${P6} ${P6} R L R L R L R L | ! ff ^>q rq ^>q rq :]`,
'[: p e 3(s s s) e e ^q re e~5 | >e e~5 >e e~5 >e e re e | < h~17 ! mf >e s s >q | p e:k s:k s:k re >e:k e:k s:k s:k re >e:k',
`mf >s s >s s s s >s s >s s s s >s s >s s / ${PP} R L R L | 3(>e e >e) 3(e >e e) re ^>e re ^>e | < >s =s =s >s >s =s =s >s s s >s s s >s s s | ! f >q. ^>e rh :]`,
'f ^>e s s ^>e s s ^>s s ^>s s ^>s s ^>s s / R L R L R L R R L L R R L L | >e e~5 >e e 3(^>e e e) 3(^>e e e) | >e >q >e >e. >s re >e | p < h~17 >q q~9',
'! f >q ^>q 3(*>e e e) 3(>e e e) | s >e s >s =s =s >s re ^>e >q | p < =s =s =s =s =s =s =s =s =s =s =s =s =s =s =s =s | ! ff ^>q rq rh']]];
/* ידיים. רול משחרר ביד לפי מספר הדאבלים, ראף נופל על היד שניגנה אחרונה, ואחרי רבע או הפסק של רבע חוזרים לימין */
const other=h=>h==='R'?'L':'R';
function soloRows(rows){let h='R',last='L',far=1,sv=null;const M=/^(\[:|:\]|\[1|\[2|pp|p|mp|mf|f|ff|<|>>|!|[36]\(|\))$/;
  return rows.map(r=>r.split('|').map(c=>{const[n,st]=c.split('/'),w=n.replace(/([36])\(/g,' $1( ').replace(/\)/g,' ) ').trim().split(/\s+/);if(w.includes('[1')&&!sv)sv=[h,last,far];if(w.includes('[2')&&sv){[h,last,far]=sv;sv=null}
    const ev=w.filter(x=>!M.test(x)),on=ev.filter(x=>!/^[>^*_=+]*r/.test(x));let g=st?st.trim().split(/\s+/):null,k=0;const first=on[0]&&on[0].includes('*')&&!far?last:h;if(g&&g[0]!==first)g=g.map(other);const out=[];
    ev.forEach((x,i)=>{if(/^[>^*_=+]*r/.test(x)){if(/r[qh]/.test(x))h='R';far=1;return}let m=x.endsWith(':k')?'R':g?g[k++]:x.includes('*')&&!far?last:h;const rn=/~(\d+)/.exec(x),len=x.replace(/^[>^*_=+]*/,'')[0];out.push(m);last=m;far=/[qhw]/.test(len);h=m==='R'&&x.endsWith(':k')?'R':rn?(((+rn[1]-1)/2)%2?other(m):m):/[hw]/.test(len)||len==='q'&&i===ev.length-1?'R':other(m)});
    return n.trim()+(out.length?' / '+out.join(' '):'')}).join(' | '))}
/* סינקופות: 16 תיבות מקוריות של רבעים, שמיניות ורבעים מנוקדים */
const SYNC=['q e q e q | e q q. q | q. e re e q | e q e h','re e q e q e | q. q. q | e q e re q e | q re q. q','e q q q e | re q q q e | q. e e q. | e q e q rq','e e re e q. e | re e re e q q | e q q. e e | q. e h'];
const readPage=id=>{const[ts,rows]=READ[id];return sheet(rows,ts)}, soloPage=i=>{const[,,o,r]=SOLO[i];const sc=sheet(soloRows(r),o.ts||[2,4],{st:1,x:{even:.42,lead:{k:.55},swing:o.swing||0,...(o.groups?{groups:o.groups}:{})}});for(const b of sc.bars){const k=b.u.find(e=>e.v==='k');if(k){b.labs=[{t:k.t,x:'מקל על מקל'}];break}}return sc}, syncPage=()=>sheet(SYNC,S4,{x:{swing:24}});

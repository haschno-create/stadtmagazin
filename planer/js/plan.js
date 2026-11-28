// Standard-Seitenplan (68 Seiten) und Speichern im Browser.
const RUNS=[['cover',1],['anz',1],['edit',1],['inhalt',2],['kurz',2],['titel',8],['anz',1],['menschen',6],['region',8],['weiter',4],['anz',1],['ausflug',6],['essen',6],['anz',1],['gesund',2],['familie',4],['anz',1],['gesch',4],['termine',4],['gutes',2],['anz',1],['schluss',1],['anz',1]];
const SEQ={cover:['c-voll'],inhalt:['i-dop-l','i-dop-r'],edit:['e-std'],kurz:['k-orte','k-liste'],anz:['a-11'],schluss:['s-u3'],gutes:['g-karten'],
 titel:['t-voll','t-strecke','t-bildinfo','x-text3','t-doppelbild','x-anz13','t-strecke','m-fort'],
 weiter:['w-ort','w-bewegung','w-wunsch','w-tracker'],
 menschen:['m-portrait','t-strecke','m-steckbrief','m-fort','m-drei','x-anz13'],region:['r-betrieb','r-werk','t-strecke','m-fort','r-partner','r-partner','r-partner2','r-partner2'],
 ausflug:['t-voll','a-tour','t-bildinfo','x-anz13','x-text3','x-bildtext'],essen:['t-geteilt','e-rezept','r-werk','x-anz12','t-doppelbild','e-rezept'],
 gesund:['t-bildinfo','x-anz13'],familie:['m-zitat','m-drei','x-anz12','t-doppelbild'],gesch:['t-geteilt','t-strecke','t-doppelbild','x-anz13'],termine:['tm-liste','tm-anz','tm-liste','tm-anz']};
const DORT={weiter:'Bad Bramstedt',titel:'Region',menschen:'Bad Bramstedt',region:'Lentföhrden',ausflug:'Region',essen:'Brokstedt',gesch:'Bad Bramstedt'};
function fresh(){const pages=[null],cnt={};for(const [r,k] of RUNS)for(let i=0;i<k;i++){const j=cnt[r]||0;cnt[r]=j+1;pages.push({r,t:SEQ[r][j%SEQ[r].length],ort:DORT[r]||'',note:''})}pages[48].t='a-12';return{name:'Hier bei uns',issue:'Winter 2026/27',pages}}
const KEY='stadtmagazin-seitenplan-v3';
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.pages&&d.pages.length===69&&d.pages.slice(1).every(p=>p&&R[p.r]&&TP[p.t]))return d}catch(e){}return null}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}

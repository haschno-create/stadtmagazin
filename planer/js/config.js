// Raster, Maße und Rubriken. Alle Maße in Millimetern.
const PW=210,PH=297,M={b:24,a:20,o:22,u:28},G=4,C=12,MMPT=.3528,BL=4.5;
const CW=(PW-M.b-M.a-(C-1)*G)/C, SH=PH-M.o-M.u;
const R={
 cover:{n:'Titel (U1)',c:'#1d1c1a'},inhalt:{n:'Inhalt',c:'#3b3a36'},edit:{n:'Editorial',c:'#3b3a36'},
 kurz:{n:'Kurz & gut',c:'#5c6b7a',tab:0},titel:{n:'Titelthema',c:'#a8322d',tab:1},menschen:{n:'Menschen von hier',c:'#b8741a',tab:2},
 region:{n:'Gemacht in der Region',c:'#3f6b52',tab:3},weiter:{n:'Da geht noch was',c:'#6b4fa0',tab:4},ausflug:{n:'Ausflug & Natur',c:'#2e6a87',tab:5},essen:{n:'Essen & Trinken',c:'#8c4a6b',tab:6},
 gesund:{n:'Gesundheit & Wohlbefinden',c:'#4f8f8a',tab:7},familie:{n:'Familie & Vereine',c:'#c29a1e',tab:8},gesch:{n:'Geschichte & Geschichten',c:'#6e5a47',tab:9},
 termine:{n:'Termine',c:'#2f3b5e',tab:10},gutes:{n:'Gutes von hier',c:'#6b7f2e',tab:11},anz:{n:'Anzeige',c:'#9a9385'},schluss:{n:'Rätsel & Impressum (U3)',c:'#3b3a36'}
};
// Kapitel: fassen Rubriken für die Inhalts-Doppelseite zusammen
const KAP=[['Hier & jetzt',['kurz','titel']],['Menschen & Macher',['menschen','region','weiter']],['Draußen & genießen',['ausflug','essen','gesund']],['Miteinander',['familie','gesch','termine','gutes']]];
const TABR=Object.keys(R).filter(r=>R[r].tab!=null).sort((a,b)=>R[a].tab-R[b].tab);

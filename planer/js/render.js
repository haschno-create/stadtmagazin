// Zeichnet Seiten, Blöcke, Pagina, Register und Hilfslinien.
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=v=>v.toFixed(1).replace('.',',').replace(/,0$/,'');
const P=v=>(v*SC).toFixed(2)+'px',F=pt=>P(pt*MMPT);
const tabY=t=>40+t*18;
const lab=n=>({1:'U1',2:'U2',67:'U3',68:'U4'})[n]||String(n);
const FR={'1/1':1,'1/2':.5,'1/3':1/3,'1/4':.25};
function share(p){const t=TP[p.t];if(t.paid)return 1;let s=0;for(const x of t.bl){if(x.t==='ad')s+=FR[x.f]||0;if(x.t==='cards')s+=x.h/SH}return Math.min(1,s)}
function info(){const first={},end={};for(let n=1;n<=68;n++){const p=st.pages[n];if(!(p.r in first))first[p.r]=n;const q=st.pages[n+1];if(!q||q.r!==p.r)end[n]=true}return{first,end}}
function nextRub(n){const r=st.pages[n].r;for(let m=n+1;m<=68;m++){const q=st.pages[m];if(q.r!==r&&R[q.r].tab!=null)return m}return 0}
function geom(x,side,fx){
 if(x.bleed==='full')return{x:0,y:0,w:PW,h:PH};
 if(x.bleed==='top')return{x:0,y:0,w:PW,h:x.h};
 if(x.bleed==='bottom')return{x:0,y:x.y,w:PW,h:PH-x.y};
 const c=side==='L'&&!fx?C-x.c-x.s:x.c,x0=side==='L'?M.a:M.b;
 return{x:x0+c*(CW+G),y:x.y,w:x.s*CW+(x.s-1)*G,h:x.h};
}
const box=(g,cls,css,inner)=>`<div class="b ${cls}" style="left:${P(g.x)};top:${P(g.y)};width:${P(g.w)};height:${P(g.h)};${css||''}">${inner||''}</div>`;
const sbg=(c,l,p)=>`background:linear-gradient(${c} ${P(l)},transparent 0) 0 0/100% ${P(p)}`;
const stripes=(c,cols)=>`<div style="display:flex;gap:${P(G)};height:100%">${('<div style="flex:1;'+sbg(c,1.3,BL)+'"></div>').repeat(cols)}</div>`;

const REN={
 img:(x,g,k)=>box(g,'img','',k.mini?'':`<span style="font-size:${F(6.5)};padding:${P(1.6)} ${P(2.4)};margin:${P(x.bleed?(x.bleed==='bottom'?3:12):2)} ${P(x.bleed?M.a:2)};background:rgba(253,252,248,.78)">${x.lab||'Bild'} · ${x.bleed?'randabfallend, +3 mm Beschnitt':Math.round(g.w)+' × '+Math.round(g.h)+' mm'}</span>`),
 shade:(x,g)=>box(g,'','background:linear-gradient(rgba(20,18,15,0),rgba(20,18,15,.62))'),
 kk:(x,g,k)=>{const c=x.light?'#fff':k.col;return k.mini?box(g,'',`background:${c};height:${P(1.8)};width:${P(Math.min(g.w,34))}`):box(g,'kk',`font-size:${F(7.5)};color:${c};display:flex;align-items:center;gap:${P(1.6)}`,`<i style="width:${P(2.2)};height:${P(2.2)};background:${c};flex:none"></i>${k.rn}${k.p.ort?`<span style="opacity:.8;font-weight:600;display:flex;align-items:center;gap:${P(.8)}">· ${PIN}${esc(k.p.ort)}</span>`:''}`)},
 hd:(x,g,k)=>{const pt=x.pt||28,c=x.light?'#fff':'#1d1c1a';return k.mini?box(g,'',`${sbg(c,pt*MMPT*.62,pt*MMPT*1.05)};width:${P(g.w*.82)}`):box(g,'hd',`font-size:${F(pt)};color:${c}`,esc(x.txt||k.smp[0]))},
 sub:(x,g,k)=>k.mini?box(g,'',`${sbg('#55504a',2,5)};width:${P(g.w*.6)}`):box(g,'hd',`font-size:${F(12.5)};line-height:${P(BL*1.1)}`,esc(x.txt||'Ein Zwischentitel, der neugierig macht')),
 lead:(x,g,k)=>{const c=x.light?'rgba(255,255,255,.92)':'#3a3833';return k.mini?box(g,'',sbg(c,1.8,4.2)):box(g,'',`font:italic 400 ${F(11)}/1.36 'Source Serif 4',serif;color:${c}`,(k.smp[1]?k.smp[1]+'. ':'')+'Hier steht der Vorspann: zwei, drei Sätze, die erzählen, worum es geht und warum es sich lohnt weiterzulesen.')},
 tx:(x,g,k)=>{const cols=x.cols||1;if(k.mini)return box(g,'','',stripes('#c3bdb0',cols));const ps=BODY.map((t,i)=>`<p>${x.steps?`<b>${i+1}.</b> `:''}${t}</p>`).join('');return box(g,'tx'+(x.drop?' drop':''),`font-size:${F(9)};line-height:${P(BL)};column-count:${cols};column-gap:${P(G)};--rc:${k.col}`,ps+ps+ps)},
 quote:(x,g,k)=>k.mini?box(g,'',sbg(k.col,1.9,3.6)):box(g,'qt',`font-size:${F(x.pt||17)};color:${k.col}`,`„Hier kennt man sich noch – und genau das macht den Unterschied.“<span style="display:block;font:600 ${F(7)} Figtree,sans-serif;font-style:normal;color:#6b665d;margin-top:${P(2.2)}">Name, Ort</span>`),
 cap:(x,g,k)=>k.mini?box(g,'',`${sbg('#cbc5b8',1,2.6)};height:${P(Math.min(g.h,5))}`):box(g,'',`font:400 ${F(6.5)}/1.35 Figtree,sans-serif;color:#6b665d`,'<b>Bildunterschrift:</b> Wer, was, wo – kurz und konkret. Foto: Name'),
 meta:(x,g,k)=>k.mini?box(g,'',`${sbg('#cbc5b8',1,2.6)};height:${P(3)}`):box(g,'',`font:600 ${F(7)}/1.4 Figtree,sans-serif;color:#6b665d`,x.txt?esc(x.txt):`Text: Name · Fotos: Name<br>${CLOCK} Lesezeit 6 Minuten`),
 sig:(x,g,k)=>k.mini?'':box(g,'',`font:italic 400 ${F(12)}/1.25 Fraunces,serif`,'Herzlich,<br>Ihr Name'),
 info:(x,g,k)=>{const bg=`color-mix(in srgb,${k.col} 11%,#fdfcf8)`,css=`background:${bg};border-top:${P(.8)} solid ${k.col}`;if(k.mini)return box(g,'',css);
  const rows=x.lines==='auto'?TABR.map(r=>`<div class="ir"><span>${R[r].n}</span><b>${INF.first[r]??'–'}</b></div>`).join(''):(x.lines||['Was','Wann','Wo','Kosten','Kontakt']).map(l=>`<div class="ir"><span>${l}</span><i></i></div>`).join('');
  return box(g,'info',`${css};padding:${P(4)};font-size:${F(7.5)}`,`<div style="font-weight:700;color:${k.col};font-size:${F(8.5)};margin-bottom:${P(2)}">${x.tit||'Info'}</div>${rows}`)},
 ad:(x,g,k)=>{if(k.mini)return box(g,'ad','');const dim=x.bleed?'210 × 297 mm + 3 mm Beschnitt':`${fmt(g.w)} × ${fmt(g.h)} mm`;
  return box(g,'ad',`font-size:${F(8)}`,`<span class="al" style="font-size:${F(6)};top:${P(x.bleed?12:1.5)};left:${P(x.bleed?M.a:1.8)}">Anzeige</span><b style="font-size:${F(12)};color:#4f493f">Anzeige ${x.f}</b><span>${dim}</span>${x.f==='1/1'&&k.p.note?`<span style="margin-top:${P(2)};color:#3a3833;font-weight:600">${esc(k.p.note)}</span>`:''}`)},
 plab:(x,g,k)=>k.mini?box(g,'',`background:#b3ac9e;height:${P(1)}`):box(g,'',`font:700 ${F(7)} Figtree,sans-serif;color:#6b665d;border-bottom:${P(.3)} solid #b3ac9e;display:flex;justify-content:space-between`,'<span>Anzeige</span><span>Partnerporträt</span>'),
 mast:(x,g,k)=>{const c=x.light?'#fff':'#1d1c1a';if(k.mini)return box(g,'',`background:${c};height:${P(17)};width:${P(g.w*.85)};left:${P(g.x+g.w*.075)}`);const fs=Math.min(64*MMPT,g.w/(Math.max(6,st.name.length)*.5));
  return box(g,'',`color:${c};text-align:center`,`<div style="font:600 ${P(fs)}/.95 Fraunces,serif;letter-spacing:-.02em;white-space:nowrap">${esc(st.name)}</div><div style="font:600 ${F(8.5)} Figtree,sans-serif;margin-top:${P(3)}">Das Magazin für Bad Bramstedt · Boostedt · Lentföhrden · Brokstedt</div>`)},
 cl:(x,g,k)=>{const c=x.light?'#fff':'#1d1c1a';if(k.mini)return box(g,'',sbg(c,2.6,6));
  return box(g,'',`color:${c}`,`<div style="font:600 ${F(26)}/1.02 Fraunces,serif;text-wrap:balance">${S.titel[0]}</div><div style="font:400 ${F(9)}/1.3 'Source Serif 4',serif;margin:${P(2)} 0 ${P(4)}">${S.titel[1]}</div>${['menschen','ausflug','essen'].map(r=>`<div style="font:600 ${F(8)}/1.55 Figtree,sans-serif"><span style="display:inline-block;min-width:2.6em;opacity:.8">S. ${INF.first[r]??'–'}</span>${S[r][0]}</div>`).join('')}`)},
 issue:(x,g,k)=>k.mini?'':box(g,'',`color:${x.light?'#fff':'#1d1c1a'};text-align:right;font:600 ${F(7.5)}/1.45 Figtree,sans-serif`,`Nr. 1 · ${esc(st.issue)}<br>kostenlos zum Mitnehmen`),
 toc:(x,g,k)=>TABR.map(r=>{const y=tabY(R[r].tab),c=R[r].c,R0=k.side==='R';const lx=R0?g.x+g.w*.8:0,lw=R0?PW-lx:g.x+g.w*.2;
  const line=`<div class="b" style="left:${P(lx)};top:${P(y+7)};width:${P(lw)};height:${P(.3)};background:${c};opacity:.7"></div>`;
  if(k.mini)return`<div class="b" style="left:${P(g.x+(R0?0:g.w*.22))};top:${P(y+3)};width:${P(g.w*.74)};height:${P(9)};${sbg('#bdb7aa',1.6,4.5)}"></div>`+line;
  return`<div class="b toc" style="left:${P(g.x+(R0?0:g.w*.22))};top:${P(y)};width:${P(g.w*.78)};height:${P(16)};gap:${P(4)}"><b style="font:600 ${F(20)}/1 Fraunces,serif;color:${c};min-width:${P(13)}">${INF.first[r]??'–'}</b><div><div style="font-weight:700;font-size:${F(8.5)}">${R[r].n}</div><div style="font:400 ${F(8)}/1.3 'Source Serif 4',serif;color:#4a463f">${S[r][0]===R[r].n?S[r][1]:S[r][0]+' – '+S[r][1]}</div></div></div>`+line}).join(''),
 ort:(x,g,k)=>{if(k.mini)return box(g,'',`border-top:${P(.8)} solid ${k.col}`,`<div style="height:40%;margin-top:${P(6)};background:#d8d2c5"></div><div style="height:44%;margin-top:${P(4)};${sbg('#c3bdb0',1.3,BL)}"></div>`);
  return box(g,'ortb',`border-top:${P(.8)} solid ${k.col}`,`<div style="font:700 ${F(8.5)}/1 Figtree,sans-serif;color:${k.col};padding:${P(2.2)} 0;display:flex;gap:${P(1.2)};align-items:center">${PIN}${x.ort}</div><div class="img" style="height:${P(g.h*.42)}"></div><div class="hd" style="font-size:${F(11.5)};margin:${P(3)} 0 ${P(1.5)}">${OM[x.ort]}</div><div class="tx" style="font-size:${F(8.5)};line-height:${P(BL)};column-count:${g.w>60?2:1};column-gap:${P(G)};height:${P(g.h*.58-19)};overflow:hidden">${BODY[0]} ${BODY[1]} ${BODY[2]}</div>`)},
 cal:(x,g,k)=>{const n=Math.floor(g.h/15),ev=EV.slice(x.off||0,(x.off||0)+n);if(k.mini)return box(g,'','',`<div style="height:100%;${sbg('#bdb7aa',2,7.5)}"></div>`);
  return box(g,'',`font-family:Figtree,sans-serif`,ev.map(e=>`<div class="cr" style="height:${P(15)};padding-top:${P(2.4)}"><b style="font:600 ${F(11)}/1.1 Fraunces,serif;color:${k.col};width:${P(19)};flex:none">${e[0]}</b><div><div style="font-weight:700;font-size:${F(8.5)}">${e[1]}</div><div style="font-size:${F(7)};color:#6b665d;display:flex;gap:${P(1)};align-items:center;margin-top:${P(.8)}">${PIN}${e[2]}</div></div></div>`).join(''))},
 cards:(x,g,k)=>{const n=x.cols*x.rows,gw=(g.w-(x.cols-1)*G)/x.cols,gh=(g.h-(x.rows-1)*G)/x.rows;let h='';
  for(let i=0;i<n;i++){const q={x:g.x+(i%x.cols)*(gw+G),y:g.y+Math.floor(i/x.cols)*(gh+G),w:gw,h:gh};
   h+=k.mini?box(q,'','background:#eeebe3;border:1px solid #d3cec3'):box(q,'card',`padding:${P(2.6)}`,`<div style="font:700 ${F(6.5)} Figtree,sans-serif;color:${k.col}">${BR[i%BR.length]}</div><div style="font:600 ${F(10)}/1.1 Fraunces,serif;margin:${P(1.2)} 0">Firmenname</div><div style="font-size:${F(6.5)};line-height:1.4;color:#6b665d">Straße 1 · Ort<br>Telefon · Web</div><span class="al" style="font-size:${F(5)};right:${P(2)};bottom:${P(1.6)}">Anzeige</span>`)}return h},
 serie:(x,g,k)=>k.mini?box(g,'',`border-top:${P(1.6)} solid ${k.col};${sbg('#bdb7aa',1.4,4)};margin-top:0`):box(g,'',``,`<div style="font:700 ${F(8.5)}/1.2 Figtree,sans-serif;color:${k.col};display:flex;align-items:center;gap:${P(1.6)}"><i style="width:${P(2.2)};height:${P(2.2)};background:${k.col};flex:none"></i>Nachbarschaftskunde${k.p.ort?`<span style="font-weight:600;opacity:.8;display:flex;align-items:center;gap:${P(.8)}">· ${PIN}${esc(k.p.ort)}</span>`:''}</div><div style="font:italic 400 ${F(10)}/1.3 'Source Serif 4',serif;color:#6b665d;margin-top:${P(1.6)}">Wer hier lebt, arbeitet<br>und den Ort prägt</div>`),
 intro:(x,g,k)=>k.mini?box(g,'',sbg('#a9a396',1.4,BL)):box(g,'',`font:400 ${F(9.5)}/${P(BL*1.1)} Figtree,sans-serif;color:#2a2824`,INTRO),
 qa:(x,g,k)=>{const cols=x.cols||2;if(k.mini)return box(g,'','',stripes('#c3bdb0',cols));const h=QA.map(([q,a],i)=>`<p class="q" style="color:${k.col}">${q}</p><p>${a}${i===QA.length-1?`<span style="display:inline-block;width:${P(2.2)};height:${P(2.2)};background:${k.col};margin-left:${P(1.2)}"></span>`:''}</p>`).join('');return box(g,'tx qa',`font-size:${F(9)};line-height:${P(BL)};column-count:${cols};column-gap:${P(G)};--bl:${P(BL)}`,h)},
 facts:(x,g,k)=>{const f=x.set===2?FA2:FA1;if(k.mini)return box(g,'',`border-top:${P(.4)} solid ${k.col};${sbg('#cbc5b8',1,3.4)}`);return box(g,'',`border-top:${P(.4)} solid ${k.col};padding-top:${P(2)};font:400 ${F(7.5)}/1.3 Figtree,sans-serif;color:#3a3833;column-count:${x.cols||1};column-gap:${P(G*2)}`,`<div style="font-weight:700;color:${k.col};margin-bottom:${P(1)};column-span:all">${x.tit||f[0]}</div>${f[1].map(r=>`<div class="ir" style="break-inside:avoid;padding:.3em 0"><span>${r[0]}</span><i></i><b style="font-weight:600">${r[1]}</b></div>`).join('')}`)},
 ideen:(x,g,k)=>{const cw=(g.w-2*G)/3;return IDEEN.map((it,i)=>{const q={x:g.x+i*(cw+G),y:g.y,w:cw,h:g.h};
  return k.mini?box(q,'',`border-top:${P(.8)} solid ${k.col};${sbg('#c3bdb0',1.3,BL)};background-position:0 ${P(15)}`):box(q,'',`border-top:${P(.8)} solid ${k.col};padding-top:${P(3)}`,`<div style="font:600 ${F(26)}/1 Fraunces,serif;color:${k.col}">${i+1}</div><div style="font:700 ${F(9)}/1.2 Figtree,sans-serif;margin:${P(2)} 0 ${P(1.5)}">${it[0]}</div><div class="tx" style="font-size:${F(8.5)};line-height:${P(BL)}">${it[1]} ${BODY[3]}</div>`)}).join('')},
 wunsch:(x,g,k)=>{const cw=(g.w-2*G)/3,ch=(g.h-G)/2,bg=`color-mix(in srgb,${k.col} 9%,#fdfcf8)`;return WU.map((w,i)=>{const q={x:g.x+(i%3)*(cw+G),y:g.y+Math.floor(i/3)*(ch+G),w:cw,h:ch};
  return k.mini?box(q,'',`background:${bg}`):box(q,'',`background:${bg};padding:${P(4)};display:flex;flex-direction:column;justify-content:space-between`,`<div style="font:italic 400 ${F(11)}/1.25 Fraunces,serif;color:#1d1c1a"><span style="color:${k.col}">„</span>${w[0]}<span style="color:${k.col}">“</span></div><div style="font:600 ${F(7)} Figtree,sans-serif;color:#6b665d;display:flex;gap:${P(1)};align-items:center">${PIN}${w[1]}</div>`)}).join('')},
 frage:(x,g,k)=>k.mini?box(g,'',`border:${P(.5)} solid ${k.col}`):box(g,'',`border:${P(.5)} solid ${k.col};padding:${P(4)} ${P(5)};display:flex;gap:${P(6)};align-items:center`,`<div style="flex:1"><div style="font:700 ${F(8)} Figtree,sans-serif;color:${k.col}">Unsere Frage für die nächste Ausgabe</div><div style="font:600 ${F(15)}/1.15 Fraunces,serif;margin:${P(1.5)} 0 ${P(2)}">Wo würden Sie gern draußen Sport treiben – kostenlos und für jedes Alter?</div><div style="font:400 ${F(7.5)}/1.35 Figtree,sans-serif;color:#4a463f">Antworten per Postkarte, E-Mail oder QR-Code bis zum 31. Januar. Eine Auswahl drucken wir mit Vornamen und Ort.</div></div><div style="flex:none;width:${P(26)};height:${P(26)};border:${P(.4)} solid #1d1c1a;background:repeating-conic-gradient(#1d1c1a 0 25%,#fdfcf8 0 50%) 0 0/${P(5.2)} ${P(5.2)}" title="QR-Code"></div>`),
 tracker:(x,g,k)=>{if(k.mini)return box(g,'',`border-top:${P(.6)} solid ${k.col};${sbg('#c3bdb0',1.6,9)};background-position:0 ${P(6)}`);const rh=Math.min(17,(g.h-8)/TRK.length);
  return box(g,'',`border-top:${P(.6)} solid ${k.col};font-family:Figtree,sans-serif`,`<div style="display:flex;font:700 ${F(7)} Figtree,sans-serif;color:#6b665d;padding:${P(2)} 0;border-bottom:.5px solid #b3ac9e"><span style="flex:1">Idee</span><span style="width:${P(28)}">Vorgeschlagen</span><span style="width:${P(36)};text-align:right">Stand heute</span></div>${TRK.map(t=>`<div style="display:flex;align-items:center;height:${P(rh)};border-bottom:.5px solid #cfc9bc"><span style="flex:1;font:600 ${F(10.5)}/1.15 Fraunces,serif">${t[0]}</span><span style="width:${P(28)};font-size:${F(7.5)};color:#4a463f">${t[1]}</span><span style="width:${P(36)};text-align:right"><b style="display:inline-block;font-size:${F(7)};color:#fff;background:${t[3]};padding:${P(1)} ${P(2.4)};border-radius:${P(3)}">${t[2]}</b></span></div>`).join('')}`)},
 antwort:(x,g,k)=>{const bg=`color-mix(in srgb,${k.col} 9%,#fdfcf8)`;return k.mini?box(g,'',`background:${bg};border-top:${P(.8)} solid ${k.col}`):box(g,'',`background:${bg};border-top:${P(.8)} solid ${k.col};padding:${P(4)}`,`<div style="font:700 ${F(8.5)} Figtree,sans-serif;color:${k.col}">Nachgefragt im Rathaus</div><div style="font:600 ${F(8.5)}/1.35 Figtree,sans-serif;margin:${P(2.5)} 0 ${P(1.5)}">Wie geht es mit dem Bewegungsparcours weiter?</div><div class="tx" style="font-size:${F(8.5)};line-height:${P(BL)}">Die Idee wird im Frühjahr im Ausschuss beraten. Geprüft werden zwei mögliche Standorte, die Kosten und Fördermittel des Landes. Hinweise aus der Bürgerschaft sind ausdrücklich willkommen.</div><div style="font:600 ${F(7)} Figtree,sans-serif;color:#6b665d;margin-top:${P(2)}">Name, Funktion</div>`)},
 raetsel:(x,g,k)=>box(g,'',`border:${P(.3)} solid #1d1c1a;background:#fff linear-gradient(#1d1c1a ${P(.2)},transparent 0) 0 0/${P(8)} ${P(8)},linear-gradient(90deg,#1d1c1a ${P(.2)},transparent 0) 0 0/${P(8)} ${P(8)}`),
 impr:(x,g,k)=>k.mini?box(g,'',`border-top:1px solid #b3ac9e;${sbg('#cbc5b8',1,2.6)}`):box(g,'',`font:400 ${F(6.5)}/1.45 Figtree,sans-serif;color:#4a463f;column-count:3;column-gap:${P(G)};border-top:${P(.3)} solid #b3ac9e;padding-top:${P(3)}`,IMPR)
};

function navHTML(n,side,k,tp){
 if(tp.nav===0)return'';let h='';const lt=tp.light,c=lt?'#fff':'#1d1c1a',mu=lt?'rgba(255,255,255,.88)':'#6b665d',y=PH-17,R0=side==='R';
 if(k.mini)h+=`<div class="b" style="left:${P(R0?PW-M.a-7:M.a)};top:${P(y)};width:${P(7)};height:${P(2.4)};background:${c}"></div>`;
 else{const num=`<b style="font:700 ${F(9)} Figtree,sans-serif;color:${c}">${lab(n)}</b>`,rule=`<i style="display:inline-block;width:${P(6)};height:${P(.3)};background:${lt?'#fff':k.col};vertical-align:middle;margin:0 ${P(2.2)}"></i>`;
  const tx=R0?`<span style="color:${lt?'#fff':k.col}">${k.rn}</span>`:`<span>${esc(st.name)} · ${esc(st.issue)}</span>`;
  h+=`<div class="b pag" style="top:${P(y)};${R0?`right:${P(M.a)};text-align:right`:`left:${P(M.a)}`};width:${P(110)};font:600 ${F(7)} Figtree,sans-serif;color:${mu};white-space:nowrap">${R0?tx+rule+num:num+rule+tx}</div>`;
  const m=(R[k.p.r].tab!=null&&INF.end[n])?nextRub(n):0;
  if(m)h+=`<div class="b pag" style="top:${P(y)};${R0?`left:${P(M.b)}`:`right:${P(M.b)};text-align:right`};width:${P(62)};font:600 ${F(6.5)} Figtree,sans-serif;color:${mu};white-space:nowrap">Weiter mit <span style="color:${lt?'#fff':R[st.pages[m].r].c}">${R[st.pages[m].r].n}</span> · S. ${m} →</div>`;}
 if(tp.nav==='min')return h;
 if(tp.top!==0&&!tp.bl.some(x=>x.t==='kk'||x.t==='serie'))h+=k.mini?`<div class="b" style="left:${P(R0?PW-M.a-24:M.a)};top:${P(11)};width:${P(24)};height:${P(1.6)};background:${k.col}"></div>`:`<div class="b" style="top:${P(11)};${R0?`right:${P(M.a)};text-align:right`:`left:${P(M.a)}`};width:${P(120)};font:700 ${F(7)} Figtree,sans-serif;color:${k.col};white-space:nowrap">${k.rn}${k.p.ort?`<span style="font-weight:600;color:#6b665d"> · ${PIN} ${esc(k.p.ort)}</span>`:''}</div>`;
 const tab=(t,col)=>`<div class="b" style="left:${P(R0?PW-5:0)};top:${P(tabY(t))};width:${P(5)};height:${P(13)};background:${col}"></div>`;
 if(k.p.r==='inhalt')h+=TABR.map(r=>tab(R[r].tab,R[r].c)).join('');
 else if(R[k.p.r].tab!=null)h+=tab(R[k.p.r].tab,k.col);
 return h;
}
function guides(side){
 const x0=side==='L'?M.a:M.b,W=PW-M.a-M.b,R0=side==='R';let h='';
 if(ov.grid){h+=`<div class="ov" style="left:${P(x0)};top:${P(M.o)};width:${P(W)};height:${P(SH)};outline:1px solid rgba(196,36,110,.75)"></div>`;
  for(let i=0;i<C;i++)h+=`<div class="ov" style="left:${P(x0+i*(CW+G))};top:${P(M.o)};width:${P(CW)};height:${P(SH)};background:rgba(196,36,110,.05)"></div>`;
  h+=`<div class="ov ml" style="${R0?'left':'right'}:2px;top:${P(PH/2)}">Bund ${M.b}</div><div class="ov ml" style="${R0?'right':'left'}:2px;top:${P(PH/2+12)}">außen ${M.a}</div><div class="ov ml" style="left:${P(PW/2-8)};top:${P(M.o/2-2)}">oben ${M.o}</div><div class="ov ml" style="left:${P(PW/2-8)};top:${P(PH-M.u+3)}">unten ${M.u} mm</div>`}
 if(ov.base)h+=`<div class="ov" style="left:${P(x0)};top:${P(M.o)};width:${P(W)};height:${P(SH)};background:repeating-linear-gradient(to bottom,transparent 0 ${P(BL-.18)},rgba(0,140,190,.5) ${P(BL-.18)} ${P(BL)})"></div>`;
 return h;
}
function pageHTML(n,s,mini,pOver){
 SC=s;const p=pOver||st.pages[n],tp=TP[p.t],side=n%2?'R':'L';
 const k={mini,p,n,side,col:R[p.r].c,rn:R[p.r].n,smp:S[p.r]||['',''],light:tp.light};
 let h=tp.bl.map(x=>REN[x.t](x,geom(x,side,tp.fix),k)).join('')+navHTML(n,side,k,tp);
 if(!mini)h+=guides(side);
 return`<div class="pg ${side}${mini?'':' big'}${!mini&&n===sel?' sel':''}" data-n="${n}" style="width:${(PW*s).toFixed(1)}px;height:${(PH*s).toFixed(1)}px" title="${!mini?'':esc('S. '+lab(n)+' · '+R[p.r].n+' · '+tp.n+(p.note?' · '+p.note:''))}">${h}</div>`;
}
const spreadOf=n=>n===1?[1]:n===68?[68]:(n%2?[n-1,n]:[n,n+1]);
const SPREADS=[[1]];for(let n=2;n<68;n+=2)SPREADS.push([n,n+1]);SPREADS.push([68]);

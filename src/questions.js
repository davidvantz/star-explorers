// Star Explorers: questions
import {CATS, COLORS, EN, EN_CASE, GOES, HARD, HE, HE_FINAL, HE_NAMES, JUNGLE, MEM, NAT, SHAPES, SHP_HE, WORDS, pickSizes} from './data.js';
import {G, later} from './game.js';
import {t} from './i18n.js';
import {S} from './state.js';
import {pick, rnd, sample, shuffle} from './util.js';

const letterSay=L=>S.lang==='he'?HE_NAMES[L]||L:L;
function starPts(){let p=[];for(let i=0;i<10;i++){const r=i%2?19:45,a=Math.PI*i/5-Math.PI/2;p.push((50+r*Math.cos(a)).toFixed(1)+','+(52+r*Math.sin(a)).toFixed(1))}return p.join(' ')}
function shapeSVG(id,fill,size){const a=`fill="${fill}" stroke="#1b2145" stroke-width="6" stroke-linejoin="round"`;
  const b={circle:`<circle cx="50" cy="50" r="40" ${a}/>`,square:`<rect x="14" y="14" width="72" height="72" rx="6" ${a}/>`,triangle:`<polygon points="50,10 92,88 8,88" ${a}/>`,star:`<polygon points="${starPts()}" ${a}/>`,
   heart:`<path d="M50 90 C8 60 6 30 27 19 C40 13 50 23 50 33 C50 23 60 13 73 19 C94 30 92 60 50 90Z" ${a}/>`,rect:`<rect x="6" y="28" width="88" height="44" rx="6" ${a}/>`,diamond:`<polygon points="50,6 86,50 50,94 14,50" ${a}/>`,
   pentagon:`<polygon points="50,8 91.8,38.4 75.9,87.6 24.1,87.6 8.2,38.4" ${a}/>`,oval:`<ellipse cx="50" cy="50" rx="44" ry="27" ${a}/>`,hexagon:`<polygon points="27,10 73,10 96,50 73,90 27,90 4,50" ${a}/>`,heptagon:`<polygon points="50.0,8.0 84.4,24.6 92.9,61.8 69.1,91.6 30.9,91.6 7.1,61.8 15.6,24.6" ${a}/>`,octagon:`<polygon points="90.7,66.8 66.8,90.7 33.2,90.7 9.3,66.8 9.3,33.2 33.2,9.3 66.8,9.3 90.7,33.2" ${a}/>`,
   planet:`<ellipse cx="50" cy="52" rx="47" ry="12" fill="none" stroke="#1b2145" stroke-width="5"/><circle cx="50" cy="50" r="34" ${a}/><circle cx="40" cy="40" r="7" fill="#1b2145" opacity=".18"/><circle cx="60" cy="60" r="5" fill="#1b2145" opacity=".18"/>`}[id];
  return `<svg class="sh" viewBox="0 0 100 100"${size?` style="width:${size};height:${size}"`:''} aria-hidden="true">${b}</svg>`}
function clockSVG(h,m,size){const ha=(h%12+m/60)*30,ma=m*6;let n='';for(let i=1;i<=12;i++){const a=i*Math.PI/6;n+=`<text x="${(50+37*Math.sin(a)).toFixed(1)}" y="${(53.4-37*Math.cos(a)).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1b2145">${i}</text>`}
  return `<svg class="sh" viewBox="0 0 100 100" style="width:${size};height:${size}" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fffaf0" stroke="#1b2145" stroke-width="5"/>${n}<line x1="50" y1="50" x2="50" y2="23" stroke="#1b2145" stroke-width="3" stroke-linecap="round" transform="rotate(${ma} 50 50)"/><line x1="50" y1="50" x2="50" y2="33" stroke="#ff6b5e" stroke-width="5.5" stroke-linecap="round" transform="rotate(${ha} 50 50)"/><circle cx="50" cy="50" r="3.5" fill="#1b2145"/></svg>`}
const fmt=x=>`${x[0]}:${String(x[1]).padStart(2,'0')}`;
function rTime(lv){return [1+rnd(12),lv==='e'?pick([0,30]):lv===1?0:lv===2?30:lv===3?pick([15,45]):pick([5,10,20,25,35,40,50,55])]}
function timeSet(lv){const a=rTime(lv),set=[a];let g=0;while(set.length<3&&g++<200){const x=g%2?[1+rnd(12),a[1]]:rTime(lv);if(!set.some(y=>fmt(y)===fmt(x)))set.push(x)}return set}
const emo=(right,wrongs)=>shuffle([{h:right,ok:true},...wrongs.map(h=>({h,ok:false}))]);
const others=(c)=>CATS.filter(x=>x!==c);
function nearOpts(ans,ds){const c=shuffle([...new Set(ds.map(d=>ans+d))].filter(x=>x>=0&&x!==ans)).slice(0,2);return [ans,...c].sort((a,b)=>a-b).map(n=>({h:String(n),ok:n===ans}))}
const colorName=c=>c[S.lang==='he'?3:2], shapeName=s=>s[S.lang==='he'?2:1];
const letters=()=>S.lang==='he'?HE:EN;
const words=()=>WORDS[S.lang];
const up=s=>S.lang==='en'?s.toUpperCase():s;
function numOpts(ans,lo,hi){const s=new Set([ans]);let g=0;while(s.size<3&&g++<60){const d=ans+pick([-2,-1,1,2]);if(d>=lo&&d<=hi)s.add(d)}let x=lo;while(s.size<3)s.add(x++);
  return [...s].sort((a,b)=>a-b).map(n=>({h:String(n),ok:n===ans}))}
function group(e,n,cross=0){let h=`<div class="grp${n>10?' many':''}">`;for(let i=0;i<n;i++)h+=`<span${i>=n-cross?' class="gone"':''}>${e}</span>`;return h+'</div>'}
function letterOpts(ans,n,f=x=>x){const o=sample(letters().filter(l=>l!==ans),n-1);return shuffle([ans,...o]).map(l=>({h:f(l),ok:l===ans}))}
function wordHTML(w,blank){return `<div class="word">${[...up(w)].map((c,i)=>i===blank?'<b class="q">?</b>':`<b>${c}</b>`).join('')}</div>`}

/* Pick the answer first, then an item with that answer, so rare answers (desert, 10 legs) come up as often as common ones. */
function byAns(list){const a=pick([...new Set(list.map(x=>x[1]))]);return pick(list.filter(x=>x[1]===a))}

/* ---------- question makers ---------- */
let lastKey='';
const ansOf=q=>q.spell?q.spell.join(''):String((q.opts.find(o=>o.ok)||{}).h);
function scoreQ(q){const a=ansOf(q),k=G.k+'|'+q.key+'|'+a,rec=(S.rec&&S.rec[G.k])||[];let sc=0;
  if(G.usedK.has(k))sc+=1000; if(G.usedA.has(a))sc+=100; if(G.usedV.has(q.vis))sc+=40; if(rec.includes(a))sc+=8;
  for(const o of q.opts)if(G.prevO.has(String(o.h)))sc+=5; if(q.key===lastKey)sc+=500; return {sc,a,k}}
function freshQ(){let best=null;for(let i=0;i<250;i++){const q=GEN[G.k](G.a,G.b),r=scoreQ(q);if(!best||r.sc<best.r.sc)best={q,r};if(r.sc===0)break}
  const {q,r}=best;G.usedK.add(r.k);G.usedA.add(r.a);G.usedV.add(q.vis);G.prevO=new Set(q.opts.map(o=>String(o.h)));
  S.rec=S.rec||{};const rec=S.rec[G.k]=(S.rec[G.k]||[]).filter(x=>x!==r.a);rec.push(r.a);if(rec.length>14)rec.shift();lastKey=q.key;return q}
const GEN={
 // Counting to 5 also asks about zero (an empty tray), so a stage of 6 questions has 6 different answers.
 count(a,lo){const z=!lo&&a<=5,n=lo?lo+rnd(a-lo+1):z?rnd(a+1):1+rnd(a);
  return {key:'c'+n,q:t('q_count'),vis:n?group(pick(JUNGLE),n):'<div class="grp zero"></div>',opts:numOpts(n,z?0:1,a+1)}},
 more(){let a=1+rnd(9),b=1+rnd(9);if(a===b)b=a>5?a-2:a+2;const [e1,e2]=sample(JUNGLE,2);
  return {key:'m'+a+b,q:t('q_more'),vis:'<div class="big">⚖️</div>',opts:[{h:group(e1,a),ok:a>b},{h:group(e2,b),ok:b>a}]}},
 add(){const a=1+rnd(5),b=1+rnd(5),e=pick(JUNGLE);
  return {key:'a'+a+b,q:t('q_add'),vis:`<div class="row">${group(e,a)}<span class="op">+</span>${group(e,b)}</div><div class="eq" dir="ltr">${a} + ${b} = ?</div>`,opts:numOpts(a+b,1,12)}},
 sub(){const a=2+rnd(9),b=1+rnd(a-1);
  return {key:'s'+a+b,q:t('q_sub'),vis:`${group(pick(JUNGLE),a,b)}<div class="eq" dir="ltr">${a} − ${b} = ?</div>`,opts:numOpts(a-b,0,10)}},
 find(){const L=pick(letters());return {key:'f'+L,q:t('q_hear'),say:t('say_find',letterSay(L)),vis:`<button class="btn big hearbtn" data-a="say" aria-label="listen">🔊</button>`,opts:letterOpts(L,4)}},
 pair(){if(S.lang==='en'){const L=pick(EN_CASE);return {key:'p'+L,q:t('q_pair',L),vis:`<div class="shell">${L}</div>`,opts:letterOpts(L,4,x=>x.toLowerCase())}}
  const i=rnd(HE.length-3),L=HE[i+3];return {key:'p'+L,q:t('q_pair'),vis:`<div class="seq"><span>${HE[i]}</span><span>${HE[i+1]}</span><span>${HE[i+2]}</span><span class="q">?</span></div>`,opts:letterOpts(L,3)}},
 first(){const [e,w]=pick(words()),L=up(w)[0];return {key:'i'+w,q:t('q_first'),say:w+'. '+t('q_first'),vis:`<div class="big">${e}</div>${wordHTML(w,0)}`,opts:letterOpts(L,3)}},
 which(){const [e,w]=pick(words()),L=up(w)[0];const o=[];for(const x of shuffle(words())){const f=up(x[1])[0];if(f!==L&&!o.some(y=>up(y[1])[0]===f))o.push(x);if(o.length===2)break}
  return {key:'w'+w,q:t('q_hearpic'),say:t('say_which',letterSay(L)),vis:`<button class="btn big hearbtn" data-a="say" aria-label="listen">🔊</button>`,opts:shuffle([[e,w],...o]).map(x=>({h:x[0],ok:x[1]===w}))}},
 missing(){let e,w,pos;do{[e,w]=pick(words());pos=[];[...w].forEach((c,i)=>{if(i>0&&!HE_FINAL.includes(c))pos.push(i)})}while(w.length<3||!pos.length);
  const p=pick(pos),L=up(w)[p];return {key:'x'+w,q:t('q_missing'),say:w+'. '+t('q_missing'),vis:`<div class="big">${e}</div>${wordHTML(w,p)}`,opts:letterOpts(L,3)}},
 color(){const cs=sample(COLORS,4),c=cs[0];return {key:'k'+c[0],q:t('q_color',colorName(c)),vis:'<div class="big">🔭</div>',opts:shuffle(cs).map(x=>({h:shapeSVG('planet',x[1]),ok:x===c}))}},
 shape(){const ss=sample(SHAPES,4),s=ss[0];return {key:'h'+s[0],q:t('q_shape',shapeName(s)),vis:'<div class="big">🛸</div>',opts:shuffle(ss).map(x=>({h:shapeSVG(x[0],pick(COLORS)[1]),ok:x===s}))}},
 odd(){const [s1,s2]=sample(SHAPES,2),[c1,c2]=sample(COLORS,2),byShape=rnd(2);const base=shapeSVG(s1[0],c1[1]),diff=byShape?shapeSVG(s2[0],c1[1]):shapeSVG(s1[0],c2[1]);
  return {key:'o'+s1[0]+c1[0],q:t('q_odd'),vis:'<div class="big">👽</div>',opts:shuffle([{h:diff,ok:true},{h:base,ok:false},{h:base,ok:false},{h:base,ok:false}])}},
 pattern(a){const ss=sample(SHAPES,3),cs=sample(COLORS,3),tok=ss.map((s,i)=>shapeSVG(s[0],cs[i][1]));
  const tpl=a===1?'AB':pick(['ABC','AAB','ABB','AABB']),shown=a===1?4+rnd(2):6+rnd(2),seq=[];for(let i=0;i<=shown;i++)seq.push('ABC'.indexOf(tpl[i%tpl.length]));
  return {key:'t'+tpl+ss[0][0]+shown,q:t('q_pattern'),vis:`<div class="seq">${seq.slice(0,shown).map(i=>tok[i]).join('')}<span class="q">?</span></div>`,opts:shuffle([0,1,2]).map(i=>({h:tok[i],ok:i===seq[shown]}))}},
 numline(){const st=1+rnd(16),p=rnd(4),ans=st+p;return {key:'n'+ans,q:t('q_numline'),vis:`<div class="seq" dir="ltr">${[0,1,2,3].map(i=>i===p?'<span class="q">?</span>':`<span>${st+i}</span>`).join('')}</div>`,opts:numOpts(ans,1,20)}},
 calc20(){let a,b,op,ans;if(rnd(2)){a=5+rnd(10);b=2+rnd(Math.min(9,20-a)-1);op='+';ans=a+b}else{a=10+rnd(11);b=1+rnd(9);op='−';ans=a-b}
  return {key:'q'+a+op+b,q:t('q_calc'),say:`${a} ${t(op==='+'?'plus':'minus')} ${b}`,vis:`<div class="digital" dir="ltr">${a} ${op} ${b}</div>`,opts:numOpts(ans,0,20)}},
 last(){let e,w;do{[e,w]=pick(words())}while(w.length<2||HE_FINAL.includes(w[w.length-1]));const L=up(w).slice(-1);
  return {key:'l'+w,q:t('q_last'),say:w+'. '+t('q_last'),vis:`<div class="big">${e}</div>${wordHTML(w,w.length-1)}`,opts:letterOpts(L,3)}},
 picword(){const ws=sample(words(),3),w=ws[0];return {key:'pw'+w[1],q:t('q_picword'),vis:`<div class="big">${w[0]}</div>`,opts:shuffle(ws).map(x=>({h:`<span class="wd">${up(x[1])}</span>`,ok:x===w}))}},
 wordpic(){const ws=sample(words(),3),w=ws[0];return {key:'wp'+w[1],q:t('q_wordpic'),vis:`<div class="bigword">${up(w[1])}</div>`,opts:shuffle(ws).map(x=>({h:x[0],ok:x===w}))}},
 colorshape(){const [s1,s2]=sample(SHAPES.filter(x=>x[0]!=='oval'),2),[c1,c2]=sample(COLORS,2);
  return {key:'cs'+s1[0]+c1[0],q:t('q_colorshape',colorName(c1),shapeName(s1)),vis:'<div class="big">🚀</div>',opts:emo(shapeSVG(s1[0],c1[1]),[shapeSVG(s1[0],c2[1]),shapeSVG(s2[0],c1[1]),shapeSVG(s2[0],c2[1])])}},
 size(){const s=pick(SHAPES)[0],c=pick(COLORS)[1],big=rnd(2),sz=['.7em','1.25em','1.9em'];
  return {key:'z'+s+big,q:t(big?'q_biggest':'q_smallest'),vis:'<div class="big">🪐</div>',opts:shuffle([0,1,2]).map(i=>({h:shapeSVG(s,c,sz[i]),ok:i===(big?2:0)}))}},
 sides(){const [s,n]=pick([['triangle',3],['square',4],['rect',4],['diamond',4],['pentagon',5],['hexagon',6],['heptagon',7],['octagon',8]]);
  return {key:'d'+s,q:t('q_sides'),vis:shapeSVG(s,pick(COLORS)[1],'8rem'),opts:numOpts(n,3,8)}},
 gone(a){const all=shuffle(MEM),items=all.slice(0,a),miss=pick(items),row=x=>`<div class="seq">${x.map(e=>`<span>${e}</span>`).join('')}</div>`;
  return {key:'g'+miss,q:t('q_gone'),preQ:t('q_look'),pre:row(items),preMs:2200+a*450,vis:row(items.filter(e=>e!==miss)),opts:emo(miss,all.slice(a,a+2))}},
 catfind(){const c=pick(CATS);return {key:'cf'+c.en,q:t('q_catfind',S.lang==='he'?c.he:c.en),vis:'<div class="big">🧺</div>',opts:emo(pick(c.it),sample(others(c),3).map(x=>pick(x.it)))}},
 catodd(a){let good,bad;if(a===3){const p=pick(HARD),f=rnd(2);good=sample(p[f],4);bad=pick(p[1-f])}else{const c=pick(CATS);good=sample(c.it,a+2);bad=pick(pick(others(c)).it)}
  return {key:'co'+bad+good[0],q:t('q_catodd'),vis:'<div class="big">🤔</div>',opts:emo(bad,good)}},
 bigger(){const [x,y]=pickSizes(2);return {key:'b'+x[0]+y[0],q:t('q_bigger'),vis:'<div class="big">🔎</div>',opts:[{h:x[0],ok:x[1]>y[1]},{h:y[0],ok:y[1]>x[1]}]}},
 smallest(){const xs=pickSizes(3),m=Math.min(...xs.map(x=>x[1]));return {key:'sm'+xs.map(x=>x[0]).join(''),q:t('q_small'),vis:'<div class="big">🔎</div>',opts:xs.map(x=>({h:x[0],ok:x[1]===m}))}},
 goes(a){const ps=sample(GOES,a+2),p=ps[0];return {key:'go'+p[0],q:t('q_goes'),vis:`<div class="big">${p[0]}</div>`,opts:emo(p[1],ps.slice(1).map(x=>x[1]))}},
 catcount(a){const c=pick(CATS),n=a===2?4+rnd(6):1+rnd(6),rest=others(c).flatMap(x=>x.it);
  return {key:'cc'+c.en+n,q:t('q_catcount',S.lang==='he'?c.hep:c.enp),vis:`<div class="grp" style="max-width:340px">${shuffle([...sample(c.it,n),...sample(rest,a===2?4+rnd(3):2+rnd(3))]).map(e=>`<span>${e}</span>`).join('')}</div>`,opts:numOpts(n,1,a===2?11:8)}},
 clockread(lv){const set=timeSet(lv),a=set[0];return {key:'cr'+fmt(a),q:t('q_clockread'),vis:clockSVG(a[0],a[1],'9.5rem'),opts:shuffle(set).map(x=>({h:`<span class="tm" dir="ltr">${fmt(x)}</span>`,ok:x===a}))}},
 clockpick(lv){const set=timeSet(lv),a=set[0];return {key:'cp'+fmt(a),q:t('q_clockpick',fmt(a)),vis:`<div class="digital" dir="ltr">${fmt(a)}</div>`,opts:shuffle(set).map(x=>({h:clockSVG(x[0],x[1],'5.4rem'),ok:x===a}))}},
 later(d=60){const tot=(1+rnd(12))%12*60+pick([0,30]),tm=x=>{x=((x%720)+720)%720;return [Math.floor(x/60)||12,x%60]},f=x=>`<span class="tm" dir="ltr">${fmt(tm(x))}</span>`,[h,m]=tm(tot);
  return {key:'lt'+tot+d,q:t(d===60?'q_later':d===30?'q_half':'q_ago'),vis:clockSVG(h,m,'9.5rem'),opts:emo(f(tot+d),[f(tot),f(d<0?tot-d:tot+2*d)])}},
 fly(){return {key:'fl',q:t('q_fly'),vis:'<div class="big">☁️</div>',opts:emo(pick(NAT.fly[0]),sample(NAT.fly[1],3))}},
 swim(){return {key:'sw',q:t('q_swim'),vis:'<div class="big">🌊</div>',opts:emo(pick(NAT.swim[0]),sample(NAT.swim[1],3))}},
 night(){return {key:'ni',q:t('q_night'),vis:'<div class="big">🌃</div>',opts:emo(pick(NAT.night[0]),sample(NAT.night[1],3))}},
 eat(){const ps=sample(NAT.eat,3),p=ps[0];return {key:'ea'+p[0],q:t('q_eat'),vis:`<div class="big">${p[0]}</div>`,opts:emo(p[1],ps.slice(1).map(x=>x[1]))}},
 home(){const p=byAns(NAT.home),hs=['🌊','🚜','🌴','❄️','🏜️','🌳'].filter(x=>x!==p[1]);return {key:'ho'+p[0],q:t('q_home'),vis:`<div class="big">${p[0]}</div>`,opts:emo(p[1],sample(hs,3))}},
 legs(){const p=byAns(NAT.legs),ns=[p[1],...sample([0,2,4,6,8,10].filter(x=>x!==p[1]),2)].sort((a,b)=>a-b);return {key:'le'+p[0],q:t('q_legs'),vis:`<div class="big">${p[0]}</div>`,opts:ns.map(n=>({h:String(n),ok:n===p[1]}))}},
 weather(){const w=pick(NAT.weather),wrong=NAT.weather.filter(x=>x!==w).flatMap(x=>x[1]),r=pick(w[1]);return {key:'we'+w[0]+r,q:t('q_weather'),vis:`<div class="big">${w[0]}</div>`,opts:emo(r,sample(wrong,2))}},
 mix(){return GEN[pick(['fly','swim','eat','home','legs','weather','night'])]()},
 skip(e){const st=e?pick([2,5]):pick([2,5,10]),s0=st*(1+rnd(e?2:5)),p=rnd(4),ans=s0+p*st,shown=[0,1,2,3].filter(i=>i!==p).map(i=>s0+i*st);
  return {key:'sk'+st+ans,q:t('q_numline'),vis:`<div class="seq" dir="ltr">${[0,1,2,3].map(i=>i===p?'<span class="q">?</span>':`<span>${s0+i*st}</span>`).join('')}</div>`,opts:nearOpts(ans,[st,-st,1,-1,2*st].filter(d=>!shown.includes(ans+d)))}},
 calc100(){const ty=rnd(4);let a,b,op='+';if(ty===0){a=10*(1+rnd(5));b=10*(1+rnd(4))}else if(ty===1){a=11+rnd(80);b=1+rnd(8)}else if(ty===2){a=12+rnd(58);b=10*(1+rnd(3))}else{op='−';a=20+rnd(80);b=1+rnd(9)}
  const ans=op==='+'?a+b:a-b;return {key:'h'+a+op+b,q:t('q_calc'),say:`${a} ${t(op==='+'?'plus':'minus')} ${b}`,vis:`<div class="digital" dir="ltr">${a} ${op} ${b}</div>`,opts:nearOpts(ans,[10,-10,1,-1,2,-2])}},
 // Easy: groups of 2 or 3 to count (multiplication as counting groups), answers up to 12.
 times(e){if(e){const a=pick([2,3]),b=1+rnd(a===2?5:4),f=pick(JUNGLE);return {key:'xg'+a+'x'+b,q:t('q_add'),vis:`<div class="groups">${Array.from({length:b},()=>group(f,a)).join('')}</div>`,opts:numOpts(a*b,1,13)}}
  const a=pick([2,3,4,5,10]),b=1+rnd(10),ans=a*b;return {key:'x'+a+'x'+b,q:t('q_calc'),say:`${a} ${t('times')} ${b}`,vis:`<div class="digital" dir="ltr">${a} × ${b}</div>`,opts:nearOpts(ans,[a,-a,1,-1,2,b,-b])}},
 abc(){const ls=letters(),i=1+rnd(ls.length-1);return {key:'ab'+i,q:t('q_abc',ls[i]),vis:`<div class="seq"><span class="q">?</span><span>${ls[i]}</span></div>`,opts:letterOpts(ls[i-1],4)}},
 spellpick(){let e,w,alts,g=0;do{[e,w]=pick(words());const u=up(w);alts=new Set();let k=0;while(alts.size<2&&k++<30){const x=shuffle([...u]).join('');if(x!==u)alts.add(x)}}while((w.length<3||w.length>6||alts.size<2)&&g++<80);
  const f=x=>`<span class="wd">${x}</span>`;return {key:'sp'+w,q:t('q_spellpick'),say:w+'. '+t('q_spellpick'),vis:`<div class="big">${e}</div>`,opts:emo(f(up(w)),[...alts].map(f))}},
 spell(){let e,w;do{[e,w]=pick(words())}while(w.length<3||w.length>5);const cs=[...up(w)],extra=pick(letters().filter(l=>!cs.includes(l)));
  return {key:'sl'+w,q:t('q_spell'),say:w+'. '+t('q_spell'),spell:cs,vis:`<div class="big">${e}</div><div class="word" id="spell">${cs.map(()=>'<b class="q">?</b>').join('')}</div>`,opts:shuffle([...cs,extra]).map(c=>({h:c,ch:c}))}},
 shapecount(){const pool=SHAPES.filter(x=>SHP_HE[x[0]]),s=pick(pool),n=1+rnd(6),o=sample(pool.filter(x=>x!==s),3),items=[...Array(n).fill(s),...Array.from({length:2+rnd(3)},()=>pick(o))];
  return {key:'sc'+s[0]+n,q:t('q_catcount',S.lang==='he'?SHP_HE[s[0]]:s[1]+'s'),vis:`<div class="seq" style="font-size:2rem;max-width:420px">${shuffle(items).map(x=>shapeSVG(x[0],pick(COLORS)[1])).join('')}</div>`,opts:numOpts(n,1,7)}},
 patternmid(){const ss=sample(SHAPES,3),cs=sample(COLORS,3),tok=ss.map((x,i)=>shapeSVG(x[0],cs[i][1])),tpl=pick(['AB','ABC','AAB','ABB']),p=2+rnd(4),seq=[];for(let i=0;i<7;i++)seq.push('ABC'.indexOf(tpl[i%tpl.length]));
  return {key:'pm'+tpl+ss[0][0]+p,q:t('q_pattern'),vis:`<div class="seq" style="font-size:2.4rem">${seq.map((x,i)=>i===p?'<span class="q">?</span>':tok[x]).join('')}</div>`,opts:shuffle([0,1,2]).map(i=>({h:tok[i],ok:i===seq[p]}))}},
 sidesum(){const L=[['triangle',3],['square',4],['pentagon',5],['hexagon',6],['rect',4],['diamond',4]],x=pick(L),y=pick(L);
  return {key:'ss'+x[0]+y[0],q:t('q_sidesum'),vis:`<div class="row">${shapeSVG(x[0],pick(COLORS)[1],'5.5rem')}<span class="op">+</span>${shapeSVG(y[0],pick(COLORS)[1],'5.5rem')}</div>`,opts:numOpts(x[1]+y[1],6,12)}},
 middle(){const xs=pickSizes(3),mid=[...xs].sort((a,b)=>a[1]-b[1])[1];return {key:'mi'+xs.map(x=>x[0]).join(''),q:t('q_middle'),vis:'<div class="big">🔎</div>',opts:xs.map(x=>({h:x[0],ok:x===mid}))}},
 egg(){return {key:'eg',q:t('q_egg'),vis:'<div class="big">🥚</div>',opts:emo(pick(NAT.egg[0]),sample(NAT.egg[1],3))}},
 meat(){return {key:'me',q:t('q_meat'),vis:'<div class="big">🍖</div>',opts:emo(pick(NAT.meat[0]),sample(NAT.meat[1],3))}},
 legsum(){const [x,y]=sample(NAT.legs,2);return {key:'ls'+x[0]+y[0],q:t('q_legsum'),vis:`<div class="row"><span class="big">${x[0]}</span><span class="op">+</span><span class="big">${y[0]}</span></div>`,opts:nearOpts(x[1]+y[1],[2,-2,4,-4])}},
 firstpic(){const [e,w]=pick(words()),L=up(w)[0];return {key:'fp'+w,q:t('q_firstpic'),say:w+'. '+t('q_firstpic'),vis:`<div class="big">${e}</div>`,opts:letterOpts(L,4)}},
 whichpic(){const [e,w]=pick(words()),L=up(w)[0];const o=[];for(const x of shuffle(words())){const f=up(x[1])[0];if(f!==L&&!o.some(y=>up(y[1])[0]===f))o.push(x);if(o.length===3)break}
  return {key:'wq'+w,q:t('q_which',L),vis:`<div class="shell">${L}</div>`,opts:shuffle([[e,w],...o]).map(x=>({h:x[0],ok:x[1]===w}))}},
 samestart(){let a,b,g=0;const ws=words();do{a=pick(ws);const L=up(a[1])[0];b=shuffle(ws).find(x=>x!==a&&up(x[1])[0]===L)}while(!b&&g++<80);
  const L=up(a[1])[0],o=[];for(const x of shuffle(ws)){const f=up(x[1])[0];if(f!==L&&!o.some(y=>up(y[1])[0]===f))o.push(x);if(o.length===2)break}
  return {key:'ss'+a[1],q:t('q_samestart'),say:a[1]+'. '+t('q_samestart'),vis:`<div class="big">${a[0]}</div><div class="bigword">${up(a[1])}</div>`,opts:shuffle([b,...o]).map(x=>({h:x[0],ok:x===b}))}},
 wordlen(){let e,w;do{[e,w]=pick(words())}while(w.length<2||w.length>8);return {key:'wl'+w,q:t('q_wordlen'),vis:`<div class="big">${e}</div><div class="bigword">${up(w)}</div>`,opts:numOpts(w.length,1,9)}}
};

export {GEN, ansOf, clockSVG, colorName, emo, fmt, freshQ, group, lastKey, letterOpts, letterSay, letters, nearOpts, numOpts, others, rTime, scoreQ, shapeName, shapeSVG, starPts, timeSet, up, wordHTML, words};

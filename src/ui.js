// Star Explorers: ui
import {sfx} from './audio.js';
import {EGG, GEMS, KIND_IC, MULTI, NSTK, PRACTICE, SHOP, STK, WORLDS, needStars, rarity, skey} from './data.js';
import {G, armHold, drawCards, smsg} from './game.js';
import {DRAW, artify, petPic, pic} from './art.js';
import {burst, confetti, enter} from './fx.js';
import {t} from './i18n.js';
import {S, item, totalStars, worldStars} from './state.js';
import {FOOD, FULL, GROW, TOYS, careOf, hearts, stageOf} from './pet.js';
import {cloud,mountSignIn,useOwnButton} from './cloud.js';
import {count,price} from './stats.js';
import {APP} from './platform.js';
import {MAX_NAME, MAX_PROFILES} from './sync.js';

/** Names come from parents: escape them before they go into the page. */
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kidPic=p=>pic('hero',item('hero',p.hero)||SHOP.hero[0]);
const activeKid=()=>cloud.status==='in'&&cloud.profiles.find(p=>p.id===cloud.active);

let V={screen:'home'};
const setV=v=>{V=v};
function heroHTML(){const h=item('hero',S.eq.hero)||SHOP.hero[0],g=c=>{const x=S.eq[c]&&item(c,S.eq[c]);return x?`<span class="${c}">${pic(c,x)}</span>`:''};
  const p=S.eq.pet&&item('pet',S.eq.pet),pg=p?stageOf(p[0]):0,pet=p?`<span class="pet g${pg}">${petPic(p,pg)}</span>`:'';
  const f=S.eq.fx&&item('fx',S.eq.fx),fx=f?[1,2,3].map(i=>`<span class="fx f${i}">${pic('fx',f)}</span>`).join(''):'';
  return `<span class="hero">${fx}${g('hat')}<span>${pic('hero',h)}</span>${pet}${g('ride')}${g('toy')}</span>`}
/* The pet on the care screen: the one just picked, the one beside the hero, or the first one owned. */
function carePet(){const own=S.own.pet,id=[V.pet,S.eq.pet,own[0]].find(x=>x&&own.includes(x));return id?item('pet',id):null}
function roomHTML(){const d=(S.eq.decor||[]).map(id=>item('decor',id)).filter(Boolean);return d.length?`<div class="room">${d.map(x=>`<span>${pic('decor',x)}</span>`).join('')}</div>`:''}
function dayDeal(){const d=new Date(),seed=d.getFullYear()*400+d.getMonth()*32+d.getDate(),all=[];
  for(const c in SHOP)if(c!=='scene')for(const it of SHOP[c])if(it[2]>0&&!needStars(it)&&!S.own[c].includes(it[0]))all.push([c,it]);
  if(!all.length)return null;const [c,it]=all[(seed*7919)%all.length];return {c,it,price:Math.round(it[2]*.6/10)*10}}
function eggPool(){const all=[];for(const c in SHOP)if(c!=='scene')for(const it of SHOP[c])if(it[2]>0&&it[2]<=350&&!S.own[c].includes(it[0]))all.push([c,it]);return all}
function equip(c,id){if(MULTI[c]){const a=S.eq[c];const i=a.indexOf(id);if(i>=0)a.splice(i,1);else if(a.length>=MULTI[c])return t('full',MULTI[c]);else a.push(id);return ''}
  S.eq[c]=(S.eq[c]===id&&c!=='hero'&&c!=='scene')?'':id;return ''}
function purchase(c,it,price){S.coins-=price;S.own[c].push(it[0]);if(MULTI[c]){if(S.eq[c].length<MULTI[c])S.eq[c].push(it[0])}else S.eq[c]=it[0];sfx.buy()}
/* ---------- screens ---------- */
/* Every screen goes through artify, so any emoji that has a drawing shows the drawing. */
const app={set innerHTML(h){document.getElementById('app').innerHTML=artify(h)}};
function go(screen,extra){const prev=V.screen;V=Object.assign({screen},extra||{});draw();if(prev!==screen)enter()}
function draw(){document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='he'?'rtl':'ltr';document.title=t('title');R[V.screen]();
 const g=document.getElementById('gbtn');if(g)mountSignIn(g,S.lang)}
function setBg(c){document.body.className='bg-'+c}
const wallet=()=>`<span class="pill" id="coins">🪙 ${S.coins}</span><span class="pill">⭐ ${totalStars()}</span>`;
const backBar=(to,title)=>`<div class="bar"><button class="btn sm" data-a="go" data-v="${to}">◀ ${t('back')}</button><h2 class="title">${title}</h2><span class="sp"></span>${wallet()}</div>`;

const R={
 home(){setBg(S.eq.scene);
  app.innerHTML=`<div class="bar"><button class="btn sm" data-a="lang">🌐 ${t('other')}</button><button class="btn sm" data-a="sound" aria-label="sound">${S.sound?'🔊':'🔇'}</button>${activeKid()?`<button class="btn sm kidchip" data-a="go" data-v="profiles" aria-label="${esc(t('who_plays'))}">${kidPic(activeKid())} ${esc(activeKid().name)}</button>`:''}<span class="sp"></span>${wallet()}</div>
  <h1 class="logo">${t('title')}</h1>
  <div class="home-hero">${heroHTML()}</div>${roomHTML()}
  <div class="menu"><button class="btn big sun" data-a="go" data-v="map">▶ ${t('play')}</button>
   <div class="row"><button class="btn" data-a="go" data-v="shop">🛍️ ${t('shop')}</button><button class="btn" data-a="go" data-v="album">📒 ${t('album')} ${Object.keys(S.stars).length}/${NSTK}</button></div></div>
  ${V.msg?`<div class="msg">${V.msg}</div>`:''}<div class="foot"><button class="btn sm" data-a="grown">🔐 ${t('grown')}</button></div>`},
 parent(){setBg(S.eq.scene);const c=cloud,kids=c.profiles;
  let body='';
  if(APP)body=`<p>${t('app_saves')}</p>`;
  else if(c.status==='off'||c.status==='loading')body=`<p>${t('cloud_loading')}</p>`;
  else if(c.status==='out')body=`<h2>${t('save_title')}</h2><p>${t('save_why')}</p>${useOwnButton()?`<button class="btn big sun" data-a="signin">${t('signin')}</button>`:'<div id="gbtn" class="gbtn"></div>'}`;
  else body=`<p class="who">${t('signed_as',esc(c.user.email||c.user.name||''))}</p><h3>${t('kids')}</h3>
   ${kids.length?'':`<p>${t('first_kid')}</p>`}
   ${kids.map(p=>`<div class="kid"><span class="kp">${kidPic(p)}</span><input id="n_${p.id}" maxlength="${MAX_NAME}" value="${esc(p.name)}" aria-label="${esc(t('kid_name'))}"><button class="btn sm" data-a="rename" data-v="${p.id}">${t('save_name')}</button><button class="btn sm${V.confirm===p.id?' coral':''}" data-a="delkid" data-v="${p.id}">${V.confirm===p.id?t('sure'):t('remove')}</button></div>`).join('')}
   ${kids.length<MAX_PROFILES?`<div class="kid add"><input id="newkid" maxlength="${MAX_NAME}" placeholder="${esc(t('kid_name'))}" aria-label="${esc(t('kid_name'))}"><button class="btn sm sun" data-a="addkid">${t('add')}</button></div>${kids.length?'':`<label class="check"><input type="checkbox" id="usehere" checked> ${t('use_here')}</label>`}`:''}
   <div class="row">${kids.length?`<button class="btn sun" data-a="go" data-v="profiles">${t('who_plays')}</button>`:''}<button class="btn" data-a="signout">${t('signout')}</button></div>`;
  const k=activeKid(),lv=x=>`<button class="btn lv${(x==='easy')===!!S.easy?' sun on':''}" data-a="level" data-v="${x}"><b>${t('lv_'+x)}</b><small>${t('lv_'+x+'_d')}</small></button>`;
  const level=`<h3>${t('level_for',k?esc(k.name):t('this_device'))}</h3><div class="row lvs">${lv('easy')}${lv('hard')}</div><hr>`;
  app.innerHTML=backBar('home','🔐 '+t('grown'))+`<div class="panel parent">${level}${body}
   ${c.error?`<div class="msg err">${esc(c.error)}</div>`:''}${V.msg?`<div class="msg">${V.msg}</div>`:''}
   ${totalStars()>=WORLDS[3].need&&!APP?`<hr><button class="btn" data-a="go" data-v="offer">⭐ ${t('full_title')}</button>`:''}
   <hr><p class="small">${APP?'':t('privacy')+' '}<a href="privacy.html#${S.lang}"${APP?'':' target="_blank" rel="noopener"'}>${t('privacy_link')}</a></p>
   <div class="row"><button class="btn sm" data-a="erase">${t('reset')}</button>${c.status==='in'?`<button class="btn sm coral" data-a="delacct">${t('delacct')}</button>`:''}</div></div>`},
 profiles(){setBg(S.eq.scene);const kids=cloud.profiles;
  app.innerHTML=`<div class="bar"><span class="sp"></span><button class="btn sm" data-a="grown">🔐 ${t('grown')}</button></div><h1 class="logo small">${t('who_plays')}</h1>
  <div class="kids">${kids.map(p=>`<button class="btn kidbtn${p.id===cloud.active?' on':''}" data-a="pick" data-v="${p.id}"><span class="kp">${kidPic(p)}</span><b>${esc(p.name)}</b></button>`).join('')}</div>
  ${kids.length?'':`<div class="msg">${t('no_kids')}</div>`}${V.msg?`<div class="msg">${V.msg}</div>`:''}`},
 gate(){setBg(S.eq.scene);const q=V.gq;
  app.innerHTML=backBar('home','🔐 '+t('grown'))+(V.step==='hold'?`<div class="panel"><h2>⚠️</h2><p class="gain">${t(V.next==='delacct'?'del_hold':'gate_hold')}</p><button class="btn big coral hold" id="hold"><span class="fill" id="holdfill"></span><span class="lbl">${t('gate_btn')}</span></button><button class="btn" data-a="go" data-v="home">${t('cancel')}</button></div>`:
  `<div class="panel"><p class="gain">${t('gate_q',q.a,q.b)}</p><div class="opts" data-n="4" style="width:100%;--n:4">${q.opts.map(n=>`<button class="btn opt" style="font-size:2rem;min-height:76px" data-a="gateans" data-v="${n}">${n}</button>`).join('')}</div></div>`);
  if(V.step==='hold')armHold()},
 map(){setBg('map');const ts=totalStars(),reached=ts>=WORLDS[3].need;if(reached)count('reached');
  app.innerHTML=backBar('home',t('worlds'))+(reached&&!S.offer&&!APP?`<button class="offerbar" data-a="offer">⭐ <b>${t('full_title')}</b> <small>🔐 ${t('grown')}</small></button>`:'')+`<div class="worlds">${WORLDS.map((w,i)=>{const open=ts>=w.need;
   return `<button class="world bg-${w.id}${open?'':' locked'}" data-a="world" data-v="${i}"><span class="ic">${open?w.icon:'🔒'}</span><span><b>${t('w_'+w.id)}</b><small>${open?`${t('s_'+w.id)} · ⭐ ${worldStars(w)}/${w.stages.length*3}`:t('need',w.need)}</small></span></button>`}).join('')}</div>
   ${V.msg?`<div class="msg">${V.msg}</div>`:''}`},
 // The "Full version" screen: a demand test. The button only counts taps; nothing is sold yet (DAV-584).
 offer(){setBg(S.eq.scene);const p=price();if(!V.thanks)count('seen_'+p);
  app.innerHTML=backBar('map','⭐ '+t('full_title'))+`<div class="panel offer">${V.thanks?`<h2>💛 ${t('full_thanks')}</h2><p>${t('full_thanks_d')}</p><button class="btn big sun" data-a="go" data-v="map">${t('full_back')}</button>`:
   `<p>${t('full_intro')}</p><ul class="perks">${['full_p1','full_p2','full_p3','full_p4'].map(k=>`<li>${t(k)}</li>`).join('')}</ul>
   <p class="price"><b dir="ltr">₪${p}</b> <small>${t('full_once')}</small></p>
   <button class="btn big sun" data-a="want">${t('full_want')}</button><button class="btn" data-a="notnow">${t('full_no')}</button><p class="small">${t('full_note')}</p>`}</div>`},
 world(){const w=WORLDS[V.wi];setBg(w.id);
  const next=w.stages.findIndex((_,i)=>!(skey(w,i) in S.stars));
  app.innerHTML=backBar('map',w.icon+' '+t('w_'+w.id))+`<div class="path">${w.stages.map((s,i)=>{const st=S.stars[skey(w,i)]||0,open=i===0||skey(w,i) in S.stars||skey(w,i-1) in S.stars;
   return `<button class="btn stage${i===next?' next':''}" data-a="stage" data-v="${i}"${open?'':' disabled'}><span class="n">${open?i+1:'🔒'}</span><span class="ic">${KIND_IC[s.k]}</span><span class="nm">${t('k_'+(s.l||s.k))}${i<PRACTICE?`<small class="prac">🎓 ${t('prac')}</small>`:''}</span><span class="st">${[1,2,3].map(n=>`<span class="${n>st?'off':''}">⭐</span>`).join('')}</span></button>`}).join('')}</div>`},
 quiz(){const q=G.q,pre=q.pre&&!G.shown;
  app.innerHTML=playBar(`<div class="dots">${Array.from({length:G.total},(_,i)=>`<i class="${i<G.n-1?'on':''}"></i>`).join('')}</div>`)+
  `<div class="prompt"><button class="btn sm" data-a="say" aria-label="listen">🔊</button><span>${pre?q.preQ:q.q}</span></div>
  <div class="vis">${artify(pre?q.pre:q.vis)}</div>
  <div class="opts" data-n="${q.opts.length}" style="--n:${q.opts.length}${pre?';visibility:hidden':''}">${q.opts.map((o,i)=>`<button class="btn opt" data-a="ans" data-v="${i}">${artify(o.h)}</button>`).join('')}</div>`},
 memory(){const cols=G.a<=3?3:G.a>=10?5:4;
  app.innerHTML=playBar('<span class="sp"></span>')+`<div class="prompt"><button class="btn sm" data-a="say" aria-label="listen">🔊</button><span>${t('q_memory')}</span></div><div class="cards" id="cards" style="grid-template-columns:repeat(${cols},1fr)"></div>`;drawCards()},
 simon(){app.innerHTML=playBar(`<div class="dots">${Array.from({length:G.rounds},(_,i)=>`<i class="${i<G.round?'on':''}"></i>`).join('')}</div>`)+
  `<div class="prompt"><span id="smsg">${t('q_watch')}</span></div><div class="gems">${GEMS.map((g,i)=>`<button class="btn gem" data-a="gem" data-gem="${i}" data-v="${i}" style="background:${g[0]}">💎</button>`).join('')}</div>`},
 result(){const r=V.res,w=WORLDS[r.wi];setBg(w.id);
  app.innerHTML=`<div class="bar"><span class="sp"></span>${wallet()}</div><div class="panel"><div style="font-size:4.5rem">${heroHTML()}</div><h2>${t('r'+r.stars)}</h2>
  <div class="stars">${[1,2,3].map(n=>`<span class="${n>r.stars?'off':''}">⭐</span>`).join('')}</div>${r.practice?`<div class="msg">🎓 ${t('practice')}</div>`:`<div class="gain">+${r.earn} 🪙</div>${r.replay?`<div class="msg">${t('replay')}</div>`:''}`}
  ${r.sticker?`<div class="newst">${t('newst')} <em>${r.sticker}</em></div>`:''}${r.newWorld?`<div class="newst">🔓 ${t('newworld')}</div>`:''}
  ${r.si<w.stages.length-1?`<button class="btn big sun" data-a="stage" data-v="${r.si+1}">${t('next')} ▶</button>`:''}
  <div class="menu"><div class="row"><button class="btn" data-a="stage" data-v="${r.si}">🔁 ${t('again')}</button><button class="btn" data-a="go" data-v="map">🗺️ ${t('map')}</button><button class="btn" data-a="go" data-v="shop">🛍️ ${t('shop')}</button></div></div></div>`;
  if(r.stars===3)setTimeout(confetti,650)},
 shop(){setBg(S.eq.scene);const cat=V.tab||'hero',ts=totalStars(),deal=dayDeal(),pool=eggPool();
  const isEq=(c,id)=>MULTI[c]?S.eq[c].includes(id):S.eq[c]===id;
  app.innerHTML=backBar('home',t('shop'))+`<div class="preview">${heroHTML()}</div>${roomHTML()}
  <div class="specials">
   <button class="btn special egg${pool.length?'':' poor'}" data-a="egg"><span class="e">${DRAW.egg()}</span><span><b>${t('egg')}</b><small>${pool.length?t('egg_d'):t('egg_none')}</small><span class="p">🪙 ${EGG}</span></span></button>
   ${deal?`<button class="btn special deal" data-a="deal"><span class="e">${pic(deal.c,deal.it)}</span><span><b>${t('deal')}</b><small><s>🪙 ${deal.it[2]}</s></small><span class="p">🪙 ${deal.price}</span></span></button>`:''}
   <button class="btn special care" data-a="care"><span class="e">${carePet()?petPic(carePet(),stageOf(carePet()[0])):DRAW.petbowl()}</span><span><b>${t('care')}</b><small>${t('care_d')}</small></span></button>
  </div>
  <div class="tabs">${Object.keys(SHOP).map(c=>`<button class="btn sm" data-a="tab" data-v="${c}" aria-pressed="${c===cat}">${pic(c,SHOP[c][c==='hero'||c==='scene'?0:1])} ${t('t_'+c)} <small>${S.own[c].length}/${SHOP[c].length}</small></button>`).join('')}</div>
  ${V.msg?`<div class="msg">${V.msg}</div>`:''}${cat==='decor'?`<div class="msg">${t('decor_tip',MULTI.decor)}</div>`:''}
  <div class="items">${SHOP[cat].map(it=>{const own=S.own[cat].includes(it[0]),eq=isEq(cat,it[0]),r=rarity(it[2]),ns=needStars(it),locked=!own&&ns>ts;
   return `<button class="btn item r${r}${eq?' eq':own?' own':locked||S.coins<it[2]?' poor':''}" data-a="buy" data-v="${it[0]}"><span class="tag">${t('rar'+r)}</span><span class="e${cat==='pet'&&own&&stageOf(it[0])?' grown':''}">${cat==='pet'&&own?petPic(it,stageOf(it[0])):pic(cat,it)}</span><span class="p">${eq?'✓ '+t('using'):own?t('use'):locked?'🔒 ⭐ '+ns:'🪙 '+it[2]}</span></button>`}).join('')}</div>`},
 pet(){setBg(S.eq.scene);const it=carePet(),id=it[0],h=hearts(id),g=stageOf(id),c=careOf(id),left=FULL-h,from=GROW[g],to=GROW[g+1]||FULL,fx=V.treat;V.treat='';
  const card=(a,x,label,foot,cls)=>`<button class="btn item${cls}" data-a="${a}" data-v="${x[0]}"><span class="e">${DRAW[x[1]]()}</span>${cls===' own'?'':`<span class="hearts" dir="ltr">+${x[3]}❤️</span>`}<small>${label}</small><span class="p">${foot}</span></button>`;
  const price=x=>`🪙 ${x[2]}`;
  app.innerHTML=backBar('shop',t('care'))+`<div class="panel carebox"><div class="carepet g${g}${fx?' yum':''}"><span class="cp">${petPic(it,g)}</span>${fx?`<span class="treat">${DRAW[fx]()}</span>`:''}</div>
   <div class="grow"><b>${t('pg'+g)}</b><span class="meter" role="img" aria-label="${h}/${FULL}"><i style="width:${left?Math.round((h-from)/(to-from)*100):100}%"></i></span><span>${left?t('care_left',to-h):t('care_done')}</span></div>
   <div class="caremsg" role="status">${V.msg||t('care_hi')}</div></div>
  ${S.own.pet.length>1?`<div class="petrow">${S.own.pet.map(p=>item('pet',p)).filter(Boolean).map(p=>`<button class="btn sm" data-a="carepet" data-v="${p[0]}" aria-label="${p[0]}" aria-pressed="${p[0]===id}">${petPic(p,stageOf(p[0]))}</button>`).join('')}</div>`:''}
  <div class="wlabel">${t('care_food')}</div><div class="items three">${FOOD.map(x=>card('feed',x,t('f_'+x[0]),price(x),x[3]>left||S.coins<x[2]?' poor':'')).join('')}</div>
  <div class="wlabel">${t('care_toys')}</div><div class="items three">${TOYS.map(x=>c.t.includes(x[0])?card('toy',x,t('y_'+x[0]),t('care_play'),' own'):card('toy',x,t('y_'+x[0]),price(x),S.coins<x[2]?' poor':'')).join('')}</div>`},
 egg(){setBg(S.eq.scene);const [c,it]=V.got;
  app.innerHTML=backBar('shop',t('egg'))+`<div class="panel"><div class="crack">${DRAW.egg()}</div><div class="reveal r${rarity(it[2])}">${pic(c,it)}</div><h2>${t('egg_got')}</h2><span class="tag">${t('t_'+c)} · ${t('rar'+rarity(it[2]))}</span>
   <div class="preview">${heroHTML()}</div><div class="menu"><div class="row"><button class="btn sun" data-a="egg">${DRAW.egg()} ${t('again')} · 🪙 ${EGG}</button><button class="btn" data-a="go" data-v="shop">🛍️ ${t('shop')}</button></div></div></div>`;
  if(typeof document!=='undefined'&&document.querySelector)burst(document.querySelector('.reveal'),950)},
 album(){setBg(S.eq.scene);
  app.innerHTML=backBar('home',t('album'))+`<div class="msg">${t('got',Object.keys(S.stars).length,NSTK)}</div>`+WORLDS.map((w,wi)=>`<div class="wlabel">${w.icon} ${t('w_'+w.id)}</div><div class="album">${w.stages.map((_,si)=>{const got=skey(w,si) in S.stars;return `<div class="slot${got?' got':''}">${got?STK[w.id][w.stages[si].id]:'?'}</div>`}).join('')}</div>`).join('')}
};
const playBar=mid=>`<div class="bar"><button class="btn sm" data-a="quit" aria-label="close">✕</button>${mid}<span class="buddy" id="buddy" aria-hidden="true">${heroHTML()}</span><span class="pill" id="coins">🪙 ${S.coins}</span></div>`;
function updCoins(){const c=document.getElementById('coins');if(c){c.textContent='🪙 '+S.coins;c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}const b=document.getElementById('buddy');if(b){b.classList.remove('yay');void b.offsetWidth;b.classList.add('yay')}}

export {R, V, app, backBar, carePet, dayDeal, draw, eggPool, equip, go, heroHTML, playBar, purchase, roomHTML, setBg, setV, updCoins, wallet};

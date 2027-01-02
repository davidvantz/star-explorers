// Star Explorers: game
import {sfx, speak, tone} from './audio.js';
import {count, price} from './stats.js';
import {APP} from './platform.js';
import {EGG, GEMS, LS, MEM, PRACTICE, STK, WORLDS, needStars, skey, stageVal} from './data.js';
import {artify} from './art.js';
import {burst, coinGain} from './fx.js';
import {t} from './i18n.js';
import {freshQ} from './questions.js';
import {DEF, S, WELCOME, item, load, readKey, save, storeKey, totalStars, useKey} from './state.js';
import {addProfile, cloud, deleteAccount, flushSave, openProfile, removeProfile, renameProfile, signIn, signOut, startCloud} from './cloud.js';
import {profileKey} from './sync.js';
import {FOOD, TOYS, feed, giveToy, stageOf} from './pet.js';
import {R, V, carePet, dayDeal, draw, eggPool, equip, go, purchase, setBg, setV, updCoins} from './ui.js';
import {pick, rnd, sample, shuffle} from './util.js';

let G=null;
function later(fn,ms){const g=G;setTimeout(()=>{if(G===g&&g)fn()},ms)}
/* ---------- play ---------- */
function startStage(wi,si){const st0=WORLDS[wi].stages[si],st={...st0,...(S.easy&&st0.e)};setBg(WORLDS[wi].id);
  G={wi,si,k:st.k,a:st.a,b:st.b,val:stageVal(wi,si),replay:skey(WORLDS[wi],si) in S.stars,qMissed:false,usedK:new Set(),usedA:new Set(),usedV:new Set(),prevO:new Set(),n:0,total:6,miss:0,earn:0,lock:false};setV({screen:'play'});
  if(st.k==='memory')return startMemory();if(st.k==='simon')return startSimon();nextQ()}
function nextQ(){if(G.n>=G.total)return finish();const q=freshQ();G.q=q;G.n++;G.lock=false;G.qMissed=false;G.shown=false;G.pos=0;R.quiz();
  if(q.pre){G.lock=true;speak(q.preQ);later(()=>{G.shown=true;G.lock=false;R.quiz();speak(q.q)},q.preMs)}else speak(q.say||q.q)}
function earn(n){if(n<=0)return;S.coins+=n;G.earn+=n;updCoins();coinGain(n)}
/* coins for one right answer: full on a stage not finished yet, a third on a replay, none after a wrong try */
function ansCoins(mult=1){if(G.qMissed||G.si<PRACTICE)return 0;return mult*(G.replay?Math.ceil(G.val/3):G.val)}
function finish(){const stars=G.miss===0?3:G.miss<=2?2:1,w=WORLDS[G.wi],key=skey(w,G.si),before=totalStars(),prev=S.stars[key]||0,first=!(key in S.stars),v=G.val;
  const bonus=G.si<PRACTICE?0:Math.max(0,stars-prev)*v*3+(first?v*5:stars===3?v:0);
  S.coins+=bonus;G.earn+=bonus;S.stars[key]=Math.max(prev,stars);
  const res={wi:G.wi,si:G.si,stars,earn:G.earn,replay:!first,practice:G.si<PRACTICE};
  if(first)res.sticker=STK[w.id][w.stages[G.si].id];
  const after=totalStars();res.newWorld=WORLDS.some(x=>x.need>before&&x.need<=after);
  save();G=null;sfx.win();go('result',{res,wi:res.wi})}

function startMemory(){const last=(S.rec&&S.rec.mem)||[],fresh=MEM.filter(e=>!last.includes(e)),es=sample(fresh.length>=G.a?fresh:MEM,G.a);S.rec=S.rec||{};S.rec.mem=es;G.cards=shuffle([...es,...es]).map(e=>({e,open:false,done:false}));G.first=-1;G.moves=0;R.memory();speak(t('q_memory'))}
function drawCards(){const el=document.getElementById('cards');if(!el)return;
  el.innerHTML=G.cards.map((c,i)=>`<button class="btn card${c.done?' done':c.open?' open':''}" data-a="card" data-v="${i}" aria-label="card ${i+1}">${c.open||c.done?artify(c.e):'❔'}</button>`).join('')}
function startSimon(){G.round=0;G.rounds=3;R.simon();newRound()}
function newRound(){const len=G.a+G.round;G.seq=[];for(let i=0;i<len;i++){let v;do{v=rnd(4)}while(i&&v===G.seq[i-1]);G.seq.push(v)}playSeq()}
function smsg(k){const m=document.getElementById('smsg');if(m)m.textContent=t(k)}
function playSeq(){G.phase='watch';G.inp=0;smsg('q_watch');G.seq.forEach((v,i)=>later(()=>lite(v),700+i*650));later(()=>{G.phase='go';smsg('q_go');speak(t('q_go'))},700+G.seq.length*650)}
function lite(v){const el=document.querySelector(`[data-gem="${v}"]`);if(!el)return;el.classList.add('lit');tone(GEMS[v][1],.32);setTimeout(()=>el.classList.remove('lit'),380)}

/* ---------- actions ---------- */
const ACT={
 go(v){sfx.tap();go(v)},
 lang(){S.lang=S.lang==='en'?'he':'en';save();draw()},
 sound(){S.sound=!S.sound;save();draw();sfx.tap()},
 level(v){S.easy=v==='easy';save();draw();sfx.tap()},
 grown(next='parent'){sfx.tap();const a=6+rnd(4),b=6+rnd(4),ans=a*b,set=new Set([ans]);while(set.size<4)set.add(ans+pick([-10,-a,-b,-1,1,b,a,10,12]));go('gate',{gq:{a,b,ans,opts:shuffle([...set])},next})},
 offer(){ACT.grown('offer')},
 want(){S.offer='want';save();count('want_'+price());sfx.ok();go('offer',{thanks:true})},
 notnow(){S.offer='no';save();sfx.tap();go('map')},
 gateans(v){if(+v===V.gq.ans){sfx.ok();if(V.next==='parent'){if(!APP)startCloud();go('parent')}else if(V.next==='offer')go('offer');else{V.step='hold';draw()}}else{sfx.bad();go('home',{msg:t('gate_wrong')})}},
 /* The parent screen is already behind the math question, so these go straight to the 3-second hold. */
 erase(){go('gate',{step:'hold',next:'erase'})},
 delacct(){go('gate',{step:'hold',next:'delacct'})},
 signin(){signIn()},
 async signout(){await flushSave();await signOut()},
 async addkid(){const el=document.getElementById('newkid'),name=el&&el.value,here=document.getElementById('usehere');
  const start=here&&here.checked?JSON.parse(JSON.stringify(S)):JSON.parse(JSON.stringify(DEF));
  const p=await addProfile(name,start);if(!p){V.msg=t('kid_name_needed');return draw()}
  try{localStorage.setItem(profileKey(cloud.user.uid,p.id),JSON.stringify(start))}catch(e){}
  V.msg=t('kid_added',p.name);draw()},
 async rename(pid){const el=document.getElementById('n_'+pid);await renameProfile(pid,el&&el.value);V.msg=t('saved');draw()},
 async delkid(pid){if(V.confirm!==pid){V.confirm=pid;return draw()}
  V.confirm=null;const wasActive=cloud.active===pid,uid=cloud.user.uid;
  await removeProfile(pid,id=>{try{localStorage.removeItem(profileKey(uid,id))}catch(e){}});
  if(wasActive)toDevice();draw()},
 async pick(pid){sfx.tap();await openKid(pid);go('home')},
 world(v){const w=WORLDS[+v];if(totalStars()<w.need){sfx.bad();V.msg='🔒 '+t('need',w.need);return draw()}sfx.tap();go('world',{wi:+v})},
 stage(v){sfx.tap();startStage(V.wi,+v)},
 quit(){const wi=G?G.wi:V.wi;G=null;save();try{speechSynthesis.cancel()}catch(e){}go('world',{wi})},
 say(){speak(G&&G.q?(G.q.say||G.q.q):t('q_memory'))},
 ans(v,el){if(!G||G.lock||el.classList.contains('wrong')||el.classList.contains('right'))return;const o=G.q.opts[+v];
  if(G.q.spell){const sp=G.q.spell;if(o.ch===sp[G.pos]){el.classList.add('right');const b=document.querySelectorAll('#spell b')[G.pos];if(b){b.textContent=o.ch;b.classList.remove('q')}G.pos++;tone(500+G.pos*70,.1);
    if(G.pos===sp.length){G.lock=true;sfx.ok();earn(ansCoins());later(nextQ,1100)}}else{el.classList.add('wrong');G.miss++;G.qMissed=true;sfx.bad();setTimeout(()=>el.classList.remove('wrong'),450)}return}
  if(o.ok){G.lock=true;el.classList.add('right');sfx.ok();earn(ansCoins());later(nextQ,950)}else{el.classList.add('wrong');G.miss++;G.qMissed=true;sfx.bad()}},
 card(v){const i=+v,c=G.cards[i];if(G.lock||c.open||c.done)return;c.open=true;sfx.tap();
  if(G.first<0){G.first=i;return drawCards()}
  const f=G.cards[G.first];G.first=-1;G.moves++;
  if(f.e===c.e){f.done=c.done=true;drawCards();sfx.ok();earn(ansCoins());
   if(G.cards.every(x=>x.done)){const p=G.a;G.miss=G.moves<=Math.ceil(p*1.7)+1?0:G.moves<=Math.ceil(p*2.5)+1?1:3;later(finish,800)}}
  else{G.lock=true;drawCards();later(()=>{f.open=c.open=false;G.lock=false;drawCards()},950)}},
 gem(v){if(!G||G.phase!=='go')return;v=+v;lite(v);
  if(v===G.seq[G.inp]){G.inp++;if(G.inp===G.seq.length){G.phase='wait';G.round++;earn(ansCoins(2));G.qMissed=false;later(()=>{sfx.ok();if(G.round>=G.rounds)finish();else{R.simon();newRound()}},500)}}
  else{G.miss++;G.qMissed=true;G.phase='wait';later(()=>{sfx.bad();playSeq()},450)}},
 tab(v){sfx.tap();V.tab=v;V.msg='';draw()},
 buy(v){const cat=V.tab||'hero',it=item(cat,v),had=S.own[cat].includes(v);V.msg='';
  if(S.own[cat].includes(v)){V.msg=equip(cat,v);sfx.tap()}
  else if(needStars(it)>totalStars()){V.msg=t('needst',needStars(it));sfx.bad()}
  else if(S.coins>=it[2])purchase(cat,it,it[2]);
  else{V.msg=t('poor',it[2]-S.coins);sfx.bad()}
  save();draw();if(!had&&S.own[cat].includes(v))celebrate(`[data-a="buy"][data-v="${v}"]`)},
 care(){sfx.tap();if(!carePet())return go('shop',{tab:'pet',msg:t('care_none')});go('pet')},
 carepet(v){if(!S.own.pet.includes(v))return;S.eq.pet=v;V.pet=v;V.msg='';sfx.tap();save();draw()},
 feed(v){const it=carePet();if(it)cared(it[0],FOOD.find(x=>x[0]===v),feed,'care_yum')},
 toy(v){const it=carePet();if(it)cared(it[0],TOYS.find(x=>x[0]===v),giveToy,'care_fun')},
 deal(){const d=dayDeal();V.msg='';if(!d)return;if(S.coins<d.price){V.msg=t('poor',d.price-S.coins);sfx.bad()}else{purchase(d.c,d.it,d.price);V.tab=d.c;save();draw();return celebrate(`[data-a="buy"][data-v="${d.it[0]}"]`)}save();draw()},
 egg(){const pool=eggPool();V.msg='';if(!pool.length){sfx.bad();return go('shop',{tab:V.tab,msg:t('egg_none')})}
  if(S.coins<EGG){V.msg=t('poor',EGG-S.coins);sfx.bad();return go('shop',{tab:V.tab,msg:V.msg})}
  const got=pick(pool);purchase(got[0],got[1],EGG);save();go('egg',{got,tab:got[0]})}
};
/* Give the pet one food or toy, then show how it liked it. Nothing is charged unless the pet can use it. */
function cared(id,x,give,liked){if(!x)return;const before=stageOf(id),r=give(id,x[0]),now=stageOf(id),grew=now>before;
  if(r==='ok'||r==='play'){V.treat=x[1];V.msg=grew?t('care_grew',t('pg'+now)):t(liked);grew?sfx.win():r==='ok'?sfx.buy():sfx.tap();if(r==='ok')save()}
  else{V.msg=r==='poor'?t('poor',x[2]-S.coins):t('care_'+r);sfx.tap()}
  draw();if(grew&&typeof document!=='undefined'&&document.querySelector)burst(document.querySelector('.carepet'),350)}
function armHold(){const b=document.getElementById('hold'),f=document.getElementById('holdfill');if(!b)return;let t0=0,raf=0;
  const stop=()=>{cancelAnimationFrame(raf);t0=0;f.style.width='0%'};
  const step=ts=>{if(!t0)t0=ts;const p=Math.min(1,(ts-t0)/3000);f.style.width=(p*100)+'%';if(p>=1){holdDone();return}raf=requestAnimationFrame(step)};
  b.addEventListener('pointerdown',e=>{e.preventDefault();stop();raf=requestAnimationFrame(step)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,stop));
  b.addEventListener('contextmenu',e=>e.preventDefault())}
/* A purchase: sparkles from the item and from the hero preview. */
function celebrate(sel){if(typeof document==='undefined'||!document.querySelector)return;burst(document.querySelector(sel));burst(document.querySelector('.preview'),120)}
function holdDone(){if(V.next==='delacct')return deleteAll();eraseAll()}
/* Erase the progress that is playing now: the device's own, or the current child's (which also resets their cloud copy). */
function eraseAll(){try{localStorage.removeItem(storeKey())}catch(e){}const lang=S.lang;load({coins:WELCOME});S.lang=lang;save();go('home')}
async function deleteAll(){const uid=cloud.user&&cloud.user.uid;if(!uid)return go('home');
  const ok=await deleteAccount(id=>{try{localStorage.removeItem(profileKey(uid,id))}catch(e){}});
  if(ok){toDevice();go('home',{msg:t('deleted')})}else go('parent')}

/* Switching between children and the device's own progress. */
let opened='';
async function openKid(pid){const uid=cloud.user.uid,key=profileKey(uid,pid);opened=uid+':'+pid;
  useKey(key);const merged=await openProfile(pid,readKey(key));load(merged&&merged.coins!==undefined?merged:{coins:WELCOME});save()}
function toDevice(){opened='';useKey(null);load()}
const openedKid=()=>opened;

export {ACT, G, ansCoins, armHold, drawCards, earn, eraseAll, openKid, openedKid, toDevice, finish, later, lite, newRound, nextQ, playSeq, smsg, startMemory, startSimon, startStage};

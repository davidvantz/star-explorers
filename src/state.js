// Star Explorers: state
import {LS, MULTI, SHOP} from './data.js';

/* A new player starts with welcome coins, because the first 3 stages of every world give none. */
const WELCOME=100;
let S,isNew=false;
/* Where progress is kept on this device: the plain key, or one key per child when a parent is signed in. */
let KEY=null,onSave=null;
const useKey=k=>{KEY=k||null};
/** The storage key in use now (read lazily: modules load in a cycle, so LS may not exist yet at load time). */
const storeKey=()=>KEY||LS;
const onDevice=()=>!KEY;
const setSaveHook=fn=>{onSave=fn};
const readKey=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const DEF={lang:((typeof navigator!=='undefined'&&navigator.language)||'en').startsWith('he')?'he':'en',coins:WELCOME,stars:{},own:{hero:['fox'],pet:[],hat:[],ride:[],toy:[],scene:['meadow']},eq:{hero:'fox',pet:'',hat:'',ride:'',toy:'',scene:'meadow'},stickers:[],care:{},sound:true,easy:false,offer:''};
const totalStars=()=>Object.values(S.stars).reduce((x,y)=>x+y,0);
const worldStars=w=>w.stages.reduce((x,_,i)=>x+(S.stars[w.id+'-'+w.stages[i].id]||0),0);
const item=(cat,id)=>SHOP[cat].find(x=>x[0]===id);
function load(seed){let d=null;isNew=false;if(seed&&seed.coins!==undefined)d=seed;else d=readKey(storeKey());
  isNew=!d;
  S=Object.assign(JSON.parse(JSON.stringify(DEF)),d||{});
  if(!S.care||typeof S.care!=='object'||Array.isArray(S.care))S.care={};
  for(const c in SHOP){S.own[c]=S.own[c]||[];if(MULTI[c])S.eq[c]=Array.isArray(S.eq[c])?S.eq[c]:[];else if(S.eq[c]===undefined)S.eq[c]=''}}
function save(){try{localStorage.setItem(storeKey(),JSON.stringify(S))}catch(e){}if(onSave)onSave(S)}

export {WELCOME, isNew, DEF, S, item, load, onDevice, readKey, save, setSaveHook, storeKey, totalStars, useKey, worldStars};

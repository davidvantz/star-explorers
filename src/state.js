// Star Explorers: state
import {LS, MULTI, SHOP} from './data.js';

/* A new player starts with welcome coins, because the first 3 stages of every world give none. */
const WELCOME=100;
let S,isNew=false;
const DEF={lang:((typeof navigator!=='undefined'&&navigator.language)||'en').startsWith('he')?'he':'en',coins:WELCOME,stars:{},own:{hero:['fox'],pet:[],hat:[],ride:[],toy:[],scene:['meadow']},eq:{hero:'fox',pet:'',hat:'',ride:'',toy:'',scene:'meadow'},stickers:[],sound:true};
const totalStars=()=>Object.values(S.stars).reduce((x,y)=>x+y,0);
const worldStars=w=>w.stages.reduce((x,_,i)=>x+(S.stars[w.id+'-'+w.stages[i].id]||0),0);
const item=(cat,id)=>SHOP[cat].find(x=>x[0]===id);
function load(seed){let d=null;isNew=false;if(seed&&seed.coins!==undefined)d=seed;else{try{d=JSON.parse(localStorage.getItem(LS))}catch(e){}}
  isNew=!d;
  S=Object.assign(JSON.parse(JSON.stringify(DEF)),d||{});
  for(const c in SHOP){S.own[c]=S.own[c]||[];if(MULTI[c])S.eq[c]=Array.isArray(S.eq[c])?S.eq[c]:[];else if(S.eq[c]===undefined)S.eq[c]=''}}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}

export {WELCOME, isNew, DEF, S, item, load, save, totalStars, worldStars};

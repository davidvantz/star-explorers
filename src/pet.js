// Star Explorers: pet
// Pet care rules. Food and toys bought with coins give a pet hearts, and hearts make it grow.
// Hearts only ever go up: a pet never gets sad, sick or smaller, and nothing here looks at the clock.
import {S} from './state.js';

/* Every 10 coins is one heart, so no choice is a bad deal. [id, drawing, price, hearts] */
const FOOD=[['biscuit','petbowl',10,1],['fruit','fruitbowl',20,2],['cake','petcake',40,4]];
/* Each pet keeps its toys: a toy is paid for once, then playing with it is free. */
const TOYS=[['yarn','yarn',30,3],['duck','bathduck',40,4],['bed','petbed',60,6]];
/* Hearts needed for each growth stage: little, bigger, big, star pet. */
const GROW=[0,5,15,30];
const FULL=GROW[GROW.length-1];

/* S.care holds, per pet, hearts from food (f) and toys it owns (t). A pet with no entry is simply new. */
const careOf=(id,s=S)=>{const c=(s.care||{})[id]||{};return {f:c.f>0?Math.floor(c.f):0,t:Array.isArray(c.t)?c.t:[]}};
const toyHearts=c=>TOYS.reduce((n,x)=>n+(c.t.includes(x[0])?x[3]:0),0);
const hearts=(id,s=S)=>{const c=careOf(id,s);return Math.min(FULL,c.f+toyHearts(c))};
const stageAt=h=>GROW.reduce((g,n,i)=>h>=n?i:g,0);
const stageOf=(id,s=S)=>stageAt(hearts(id,s));

/** Feed a pet. Returns 'ok', 'full' (grown up, needs nothing), 'big' (more than it still needs) or 'poor'. */
function feed(id,foodId){const it=FOOD.find(x=>x[0]===foodId),left=FULL-hearts(id);
  if(!it||!S.own.pet.includes(id))return '';
  if(!left)return 'full';if(it[3]>left)return 'big';if(S.coins<it[2])return 'poor';
  const c=careOf(id);S.coins-=it[2];S.care={...S.care,[id]:{...c,f:c.f+it[3]}};return 'ok'}
/** Play with a toy: buys it the first time ('ok'), free after that ('play'). */
function giveToy(id,toyId){const it=TOYS.find(x=>x[0]===toyId),c=careOf(id);
  if(!it||!S.own.pet.includes(id))return '';
  if(c.t.includes(toyId))return 'play';if(S.coins<it[2])return 'poor';
  S.coins-=it[2];S.care={...S.care,[id]:{...c,t:[...c.t,toyId]}};return 'ok'}

export {FOOD, FULL, GROW, TOYS, careOf, feed, giveToy, hearts, stageAt, stageOf};

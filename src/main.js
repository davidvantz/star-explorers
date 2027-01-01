// Star Explorers: main
import {ACT, openKid, openedKid, toDevice} from './game.js';
import {S, isNew, load, onDevice, setSaveHook} from './state.js';
import {t} from './i18n.js';
import {V, draw, go} from './ui.js';
import {count} from './stats.js';
import {APP} from './platform.js';
import {listenBack} from './android.js';
import {backupNative, restoreNative} from './native.js';
import {cloud, onCloud, pushSave, startCloud, wasSignedIn} from './cloud.js';

document.getElementById('app').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;ACT[b.dataset.a](b.dataset.v,b)});
function start(seed){load(seed);count('players');go('home',isNew?{msg:t('welcome')}:{});if(!APP&&wasSignedIn())startCloud()}

/* Every save also goes to native storage in the app, or to the cloud while a child's profile is open. */
setSaveHook(s=>APP?backupNative(s):pushSave(s));
/* React to sign-in, sign-out and profile changes. */
onCloud(async c=>{
  if(c.status==='in'){
    if(c.active&&openedKid()!==c.user.uid+':'+c.active){await openKid(c.active);if(V.screen==='home')draw()}
    else if(!c.active&&c.profiles.length&&V.screen==='home')return go('profiles');
  }else if(c.status==='out'&&!onDevice()){toDevice();return go('home')}
  if(['parent','profiles','home'].includes(V.screen))draw();
});
listenBack(()=>V,(a,v)=>ACT[a](v));
if(APP)restoreNative().then(()=>{start({});backupNative(S)});
else if(typeof window!=='undefined'){
  window.claude?.hot?.snapshot?.(()=>S);
  window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}

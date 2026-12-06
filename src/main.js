// Star Explorers: main
import {ACT} from './game.js';
import {S, isNew, load} from './state.js';
import {t} from './i18n.js';
import {go} from './ui.js';

document.getElementById('app').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;ACT[b.dataset.a](b.dataset.v,b)});
function start(seed){load(seed);go('home',isNew?{msg:t('welcome')}:{})}
if(typeof window!=='undefined'){
  window.claude?.hot?.snapshot?.(()=>S);
  window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}

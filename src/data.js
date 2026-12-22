// Star Explorers: data
import {sample} from './util.js';

const LS='star-explorers-v1';
const SHOP={
  hero:[['fox','🦊',0],['frog','🐸',40],['monkey','🐵',60],['panda','🐼',80],['koala','🐨',100],['tiger','🐯',130],['lion','🦁',160],['unicorn','🦄',180],['wolf','🐺',200],['bear','🐻',220],['rhino','🦏',240],['hippo','🦛',260],['shark','🦈',280],['croc','🐊',300],['eagle','🦅',320],['leopard','🐆',340],['gorilla','🦍',360],['ghost','👻',380],['robot','🤖',400],['alien','👽',420],['cowboy','🤠',440],['chef','🧑‍🍳',460],['pilot','🧑‍✈️',480],['firefighter','🧑‍🚒',500],['astronaut','🧑‍🚀',520],['ninja','🥷',550],['elf','🧝',580],['mermaid','🧜',620],['super','🦸',650],['genie','🧞',700],['wizard','🧙',750],['mammoth','🦣',800],['trex','🦖',900],['dragon','🐲',1000],['fairy','🧚',1100]],
  pet:[['chick','🐥',30],['puppy','🐶',40],['kitten','🐱',40],['mouse','🐭',50],['hamster','🐹',60],['bunny','🐰',60],['pig','🐷',70],['turtle','🐢',80],['ladybug','🐞',80],['bee','🐝',90],['butterfly','🦋',100],['crab','🦀',110],['penguin','🐧',130],['hedgehog','🦔',150],['snake','🐍',160],['parrot','🦜',170],['octopus','🐙',180],['squid','🦑',190],['owl','🦉',200],['flamingo','🦩',220],['peacock','🦚',240],['sloth','🦥',260],['otter','🦦',280],['llama','🦙',300],['kangaroo','🦘',320],['scorpion','🦂',340],['bat','🦇',360],['swan','🦢',380],['dino','🦖',420],['whale','🐳',480],['dodo','🦤',640],['babydragon','🐉',900]],
  hat:[['cap','🧢',30],['flower','🌸',40],['bow','🎀',50],['sunhat','👒',60],['mushroom','🍄',70],['tophat','🎩',90],['helmet','⛑️',110],['goggles','🥽',130],['shades','🕶️',150],['phones','🎧',170],['feather','🪶',190],['pumpkin','🎃',210],['grad','🎓',240],['star','🌟',300],['crown','👑',650]],
  ride:[['skate','🛹',80],['scooter','🛴',100],['bike','🚲',120],['sled','🛷',140],['tractor','🚜',170],['boat','⛵',190],['camel','🐫',210],['horse','🐎',230],['motorbike','🏍️',250],['firetruck','🚒',270],['train','🚂',290],['elephant','🐘',320],['dolphin','🐬',350],['racecar','🏎️',380],['parachute','🪂',420],['heli','🚁',460],['rocket','🚀',700],['ufo','🛸',950]],
  toy:[['balloon','🎈',30],['ball','⚽',40],['lolly','🍭',50],['teddy','🧸',60],['yoyo','🪀',70],['dice','🎲',80],['puzzle','🧩',90],['kite','🪁',100],['hoop','🏀',110],['paint','🎨',120],['drum','🥁',140],['trumpet','🎺',150],['guitar','🎸',160],['magnet','🧲',170],['target','🎯',180],['telescope','🔭',200],['sword','🗡️',220],['shield','🛡️',240],['wand','🪄',280],['crystal','🔮',320],['trophy','🏆',600]],
  fx:[['sparkle','✨',60],['hearts','💖',90],['notes','🎵',110],['clover','🍀',130],['drops','💧',150],['snow','❄️',170],['stars','⭐',200],['bolt','⚡',240],['fire','🔥',280],['confetti','🎊',320],['gems','💎',400],['rainbow','🌈',650]],
  decor:[['plant','🪴',40],['books','📚',50],['lamp','💡',60],['cactus','🌵',60],['clock','🕰️',80],['picture','🖼️',90],['globe','🌍',100],['gift','🎁',110],['bed','🛏️',130],['sofa','🛋️',150],['tv','📺',170],['piano','🎹',200],['fish','🐠',220],['xmas','🎄',230],['menorah','🕎',230],['tent','⛺',260],['snowman','⛄',280],['castle','🏰',300],['wheel','🎡',400],['carousel','🎠',450],['fountain','⛲',500],['palace','🏯',650]],
  scene:[['meadow','🌼',0],['beach','🏖️',120],['forest','🌲',150],['night','🌙',180],['desert','🏜️',210],['candy','🍭',240],['city','🏙️',270],['volcano','🌋',300],['deepsea','🐠',330],['snow','⛄',360],['rainbow','🌈',400],['galaxy','🌌',700]]
};
const MULTI={decor:6};
const rarity=p=>p>=600?3:p>=350?2:p>=150?1:0;
const needStars=it=>it[2]>=600?Math.round(it[2]/10):0;
const EGG=120;
const WORLDS=[
// e: the easier version a stage asks when a grown-up sets the level to "Little explorer".
  {id:'jungle',icon:'🌴',need:0,stages:[{id:0,k:'count',a:5},{id:1,k:'count',a:10},{id:2,k:'more'},{id:5,k:'numline'},{id:3,k:'add'},{id:4,k:'sub'},{id:6,k:'count',a:20,b:8,l:'count20'},{id:7,k:'calc20'},{id:8,k:'skip',e:{a:'e'}},{id:9,k:'calc100',e:{k:'calc20'}},{id:10,k:'times',e:{a:'e'}}]},
  {id:'ocean',icon:'🐠',need:4,stages:[{id:0,k:'find'},{id:1,k:'pair'},{id:2,k:'first'},{id:11,k:'firstpic'},{id:3,k:'which'},{id:12,k:'whichpic'},{id:5,k:'last'},{id:4,k:'missing'},{id:13,k:'samestart'},{id:6,k:'picword'},{id:7,k:'wordpic'},{id:14,k:'wordlen'},{id:8,k:'abc'},{id:9,k:'spellpick'},{id:10,k:'spell'}]},
  {id:'space',icon:'🚀',need:9,stages:[{id:0,k:'color'},{id:1,k:'shape'},{id:5,k:'colorshape'},{id:2,k:'odd'},{id:6,k:'size'},{id:3,k:'pattern',a:1},{id:4,k:'pattern',a:2},{id:7,k:'sides'},{id:8,k:'shapecount'},{id:9,k:'patternmid'},{id:10,k:'sidesum'}]},
  {id:'castle',icon:'🏰',need:14,stages:[{id:0,k:'memory',a:3},{id:1,k:'memory',a:4},{id:2,k:'simon',a:2},{id:5,k:'gone',a:3},{id:3,k:'memory',a:6},{id:4,k:'simon',a:3},{id:6,k:'gone',a:5},{id:7,k:'memory',a:8},{id:8,k:'gone',a:7},{id:9,k:'simon',a:4},{id:10,k:'memory',a:10}]},
  {id:'dino',icon:'🦖',need:22,stages:[{id:0,k:'catfind'},{id:1,k:'catodd',a:1},{id:2,k:'bigger'},{id:3,k:'goes',a:1},{id:4,k:'smallest'},{id:5,k:'catodd',a:2},{id:6,k:'goes',a:2},{id:7,k:'catcount'},{id:8,k:'middle'},{id:9,k:'catodd',a:3},{id:10,k:'catcount',a:2}]},
  {id:'clock',icon:'⏰',need:32,stages:[{id:0,k:'clockread',a:1},{id:1,k:'clockpick',a:1},{id:2,k:'clockread',a:2},{id:3,k:'clockpick',a:2},{id:4,k:'later'},{id:5,k:'clockread',a:3,e:{a:'e'}},{id:6,k:'clockpick',a:3,e:{a:'e'}},{id:7,k:'clockread',a:4,e:{a:'e'}},{id:8,k:'later',a:30,l:'later30'},{id:9,k:'later',a:-60,l:'earlier'},{id:10,k:'clockpick',a:4,e:{a:'e'}}]},
  {id:'nature',icon:'🏝️',need:44,stages:[{id:0,k:'fly'},{id:1,k:'swim'},{id:2,k:'eat'},{id:3,k:'home'},{id:4,k:'legs'},{id:5,k:'weather'},{id:6,k:'night'},{id:7,k:'mix'},{id:8,k:'egg'},{id:9,k:'meat'},{id:10,k:'legsum'}]}
];
const KIND_IC={count:'🔢',more:'⚖️',add:'➕',sub:'➖',numline:'🔟',calc20:'🧮',find:'🔊',pair:'🔡',first:'🅰️',which:'🖼️',missing:'❓',last:'🔚',picword:'🏷️',wordpic:'📖',color:'🎨',shape:'🔺',odd:'👀',pattern:'🧩',colorshape:'🟥',size:'📏',sides:'📐',memory:'🃏',simon:'💎',gone:'🫣',
  catfind:'🧺',catodd:'🚫',bigger:'🐘',smallest:'🐜',goes:'🤝',catcount:'🔢',clockread:'🕒',clockpick:'🕰️',later:'⏩',fly:'🪽',swim:'🌊',eat:'🍽️',home:'🏡',legs:'🦵',weather:'🌦️',night:'🌙',mix:'🎲'};
KIND_IC.gone='🙈';KIND_IC.fly='🦅';Object.assign(KIND_IC,{firstpic:'👂',whichpic:'🔎',samestart:'👯',wordlen:'🔢',skip:'⏭️',calc100:'💯',times:'✖️',abc:'🔤',spellpick:'✅',spell:'✍️',shapecount:'🔷',patternmid:'🧩',sidesum:'📐',middle:'↔️',egg:'🥚',meat:'🦁',legsum:'🐾'});
const STK={jungle:['🐵','🦜','🐯','🍌','🐘','🐍','🦎','🌺','🦒','🦓','🥥'],ocean:['🐚','🐬','🦀','🐡','🐙','🦈','🐳','⚓','🐠','🦑','⛵','🐋','🏝️','🦭','🐟'],space:['🪐','👽','☄️','🛸','🌟','🌙','🔭','🛰️','🌠','🌌','☀️'],castle:['🗝️','🛡️','🧙','🐉','💎','👑','🏹','🕯️','🏰','🧝','🦄'],
  dino:['🦖','🦕','🥚','🌋','🦴','🌿','🍖','🐊','🌴','🐾','🔥'],clock:['⏰','⌚','⏳','🔔','🌞','🕰️','📅','🌜','🕛','🗓️','🌇'],nature:['🦁','🐼','🦋','🌻','🐝','🦉','🌈','🐢','🦅','🐆','🌊']};
const NSTK=WORLDS.reduce((n,w)=>n+w.stages.length,0);
const skey=(w,i)=>w.id+'-'+w.stages[i].id;
const CATS=[{en:'animal',enp:'animals',he:'החיה',hep:'חיות',it:['🐶','🐱','🐘','🦁','🐸','🐴','🐷','🐰']},{en:'fruit',enp:'fruits',he:'הפרי',hep:'פירות',it:['🍎','🍌','🍇','🍓','🍉','🍊','🍍','🍐']},
  {en:'vehicle',enp:'vehicles',he:'כלי התחבורה',hep:'כלי תחבורה',it:['🚗','🚌','🚲','✈️','🚂','🚀','⛵','🚁']},{en:'piece of clothing',enp:'clothes',he:'הבגד',hep:'בגדים',it:['👕','👖','👗','🧦','👟','🧢','🧤','🧣']}];
const SIZES=[['🐜',1],['🐞',2],['🐸',3],['🐭',4],['🐰',6],['🐱',7],['🐶',9],['🐑',10],['🦁',12],['🐴',13],['🦏',15],['🦒',16],['🐘',18],['🐳',20]];
function pickSizes(n){let xs;do{xs=sample(SIZES,n)}while(xs.some((x,i)=>xs.some((y,j)=>i<j&&Math.abs(x[1]-y[1])<2)));return xs}
const GOES=[['🔑','🚪'],['☂️','🌧️'],['🐝','🍯'],['🐔','🥚'],['✏️','📓'],['🥄','🥣'],['🧦','👟'],['⚽','🥅'],['🐄','🥛'],['✉️','📮'],['🧼','🛁'],['🚂','🛤️'],['🐟','🌊'],['🔥','🚒']];
const NAT={fly:[['🦅','🦋','🐝','🦇','🦜','🐦'],['🐶','🐟','🐘','🐢','🐍','🐸','🐴','🐷','🦁']],swim:[['🐟','🐬','🐳','🐙','🦈','🦀','🐠'],['🐶','🐱','🐴','🐘','🦁','🐰','🐷','🦋','🐦']],
  night:[['🌙','⭐','🦉','🦇','🌠','🛌','🕯️','🌌'],['☀️','🌈','🌻','🐝','🦋','🐓','🕶️','🏖️','🌞']],eat:[['🐰','🥕'],['🐵','🍌'],['🐭','🧀'],['🐶','🦴'],['🐝','🌸'],['🐼','🎋'],['🐱','🐟'],['🐿️','🌰']],
  home:[['🐟','🌊'],['🐬','🌊'],['🐙','🌊'],['🐄','🚜'],['🐷','🚜'],['🐔','🚜'],['🐑','🚜'],['🐵','🌴'],['🦜','🌴'],['🐯','🌴'],['🐧','❄️'],['🐫','🏜️']],
  legs:[['🐦',2],['🐔',2],['🐶',4],['🐴',4],['🐘',4],['🐝',6],['🐜',6],['🦋',6],['🕷️',8],['🐙',8],['🐟',0],['🐍',0]],
  weather:[['☀️',['🕶️','🧢','👒','🍦','🩴']],['🌧️',['☂️','🥾','☔']],['❄️',['🧤','🧣','⛄','🛷']]]};
const JUNGLE=['🐵','🦜','🐸','🐯','🦋','🍌','🐍','🦎','🥥','🐘','🍓','🍎','🍒','🍊','🍉','🍇','🦒','🦓','🐞','🐢','🌺','🍄','🐝','🦆','🐟','⭐','🎈','🚗'];
const MEM=['🦄','🐉','👑','🗝️','🛡️','🧙','🏰','🕯️','💍','🦉','🐸','🍄','⚔️','🧪','🎃','🦋','🌟','🍀','🎁','🐙','🚀','🍩','🎈','🐞','🌈','🦊','🍒','⚽','🎸','🐢'];
const EN='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const HE='אבגדהוזחטיכלמנסעפצקרשת'.split('');
const HE_FINAL='ךםןףץ';
const HE_NAMES={'א':'אָלֶף','ב':'בֵּית','ג':'גִּימֶל','ד':'דָּלֶת','ה':'הֵא','ו':'וָו','ז':'זַיִן','ח':'חֵית','ט':'טֵית','י':'יוֹד','כ':'כַּף','ל':'לָמֶד','מ':'מֵם','נ':'נוּן','ס':'סָמֶךְ','ע':'עַיִן','פ':'פֵּא','צ':'צָדִי','ק':'קוֹף','ר':'רֵישׁ','ש':'שִׁין','ת':'תָּו'};
const EN_CASE='ABDEFGHIJLMNQRTY'.split('');
// Only pictures most kids name one way (no melon/watermelon, rabbit/bunny, מכונית/אוטו).
const WORDS={
 en:[['🐶','dog'],['🐱','cat'],['🍎','apple'],['☀️','sun'],['🐟','fish'],['🏠','house'],['🦁','lion'],['🍌','banana'],['🚗','car'],['🌙','moon'],['🐢','turtle'],['🐴','horse'],['🔑','key'],['🍋','lemon'],['🦆','duck'],['⭐','star'],['🌳','tree'],['🐍','snake'],['📖','book'],['🐒','monkey'],['🚂','train'],['🥚','egg'],['🐝','bee'],['☂️','umbrella'],['🚪','door'],['⚽','ball'],['🐭','mouse'],['🐸','frog'],['🦊','fox'],['🦉','owl'],['🍕','pizza'],['🦓','zebra'],['🐙','octopus'],['🪁','kite'],['🐳','whale'],['🧃','juice'],['🍇','grapes'],['🐘','elephant'],['🥕','carrot'],['🌈','rainbow'],['🧦','sock'],['🐷','pig'],['🎩','hat'],['🛏️','bed'],['👃','nose'],['🧊','ice'],['🍯','honey'],['🐜','ant'],['🦒','giraffe']],
 he:[['🐶','כלב'],['🐱','חתול'],['🍎','תפוח'],['☀️','שמש'],['🐟','דג'],['🏠','בית'],['🌸','פרח'],['🦁','אריה'],['🍌','בננה'],['🐘','פיל'],['🌙','ירח'],['🥕','גזר'],['🐢','צב'],['🐴','סוס'],['🔑','מפתח'],['👑','כתר'],['🍋','לימון'],['🦆','ברווז'],['⭐','כוכב'],['🎈','בלון'],['🐰','ארנב'],['🐍','נחש'],['📖','ספר'],['🦋','פרפר'],['🐒','קוף'],['🚂','רכבת'],['🥚','ביצה'],['🐝','דבורה'],['☂️','מטריה'],['🚪','דלת'],['🌈','קשת'],['🧢','כובע'],['⚽','כדור'],['🎁','מתנה'],['🐭','עכבר'],['🐮','פרה'],['🐸','צפרדע'],['🐻','דוב'],['🦊','שועל'],['🦉','ינשוף'],['🦓','זברה'],['🍦','גלידה'],['🥛','חלב'],['⛰️','הר'],['❤️','לב'],['🕯️','נר'],['🎂','עוגה'],['🦶','רגל'],['💍','טבעת']]
};
const COLORS=[['red','#f0453a','red','אדום'],['blue','#2f7df6','blue','כחול'],['green','#2fb863','green','ירוק'],['yellow','#ffd02b','yellow','צהוב'],['orange','#ff8a1f','orange','כתום'],['purple','#8b4fe0','purple','סגול'],['pink','#ff7ac0','pink','ורוד'],['brown','#9a623a','brown','חום']];
const SHAPES=[['circle','circle','עיגול'],['square','square','ריבוע'],['triangle','triangle','משולש'],['star','star','כוכב'],['heart','heart','לב'],['rect','rectangle','מלבן'],['diamond','diamond','מעוין'],['oval','oval','אליפסה'],['hexagon','hexagon','משושה'],['pentagon','pentagon','מחומש']];
const GEMS=[['#f0453a',330],['#2f7df6',415],['#2fb863',494],['#ffd02b',587]];

/* more variety */
CATS[0].it.push('🦒','🐵','🐼','🐯','🐻','🦊','🐮','🐔','🦓','🐨','🐢','🦆');
CATS[1].it.push('🍒','🍑','🥝','🍋','🥭','🍈');
CATS[2].it.push('🚕','🚓','🚑','🚒','🚜','🛵','🚤','🛴');
CATS[3].it.push('👔','🧥','👚','👒','🎩','👠','👢');
CATS.push({en:'vegetable',enp:'vegetables',he:'הירק',hep:'ירקות',it:['🥕','🥦','🌽','🍆','🥒','🧅','🥔','🧄']},{en:'musical instrument',enp:'instruments',he:'כלי הנגינה',hep:'כלי נגינה',it:['🎸','🎹','🥁','🎺','🎻','🎷']},{en:'ball',enp:'balls',he:'הכדור',hep:'כדורים',it:['⚽','🏀','🎾','🏈','⚾','🏐','🎱']});
const HARD=[[CATS[1].it.slice(0,10),CATS[4].it],[['🐶','🐱','🐴','🐘','🦁','🐰','🦒'],['🐟','🐬','🐳','🐙','🦈','🦀','🐠']],[['🐄','🐷','🐔','🐑','🐐','🐴'],['🦁','🐯','🐘','🦒','🦓','🐵']],[['🦅','🦜','🦉','🦆','🐦','🐧'],['🐝','🦋','🐜','🐞','🦗','🦟']]];
GOES.push(['🦴','🐶'],['🥕','🐰'],['🎸','🎵'],['👁️','👓'],['🌻','☀️'],['👑','🤴'],['🎨','🖌️']);
NAT.fly[0].push('🦆','🦉');NAT.fly[1].push('🐰','🐱','🐮','🦒');NAT.swim[0].push('🐡','🦑');NAT.swim[1].push('🦒','🐵','🐮');
NAT.eat.push(['🐻','🍯'],['🦒','🌳'],['🐘','🥜']);
NAT.home.push(['🦀','🌊'],['🐳','🌊'],['🦈','🌊'],['🐴','🚜'],['🐐','🚜'],['🦍','🌴'],['🐍','🌴'],['🐪','🏜️']);
NAT.legs.push(['🐱',4],['🦁',4],['🐸',4],['🦆',2],['🦉',2],['🐞',6],['🦀',10]);
// Forest is the 6th home, so "Animal homes" can ask 6 questions with 6 different answers.
NAT.home.push(['🐻','🌳'],['🐿️','🌳'],['🦊','🌳'],['🦉','🌳'],['🦭','❄️']);
NAT.egg=[['🐔','🐢','🐍','🐸','🐟','🦆','🐊','🦉','🐧'],['🐶','🐱','🐴','🐘','🐵','🐰','🐷','🦁','🐮']];
NAT.meat=[['🦁','🐯','🐺','🦈','🐊','🦅'],['🐰','🐄','🐴','🐘','🦒','🐑','🦓','🐢']];
WORDS.en.push(['🐑','sheep'],['🐔','chicken'],['🌽','corn'],['🐯','tiger'],['✈️','plane'],['🚲','bike'],['🐬','dolphin'],['🐻','bear'],['🐼','panda'],['🦀','crab'],['🍒','cherry']);
WORDS.he.push(['🍓','תות'],['🐑','כבשה'],['🐔','תרנגול'],['🌽','תירס'],['🍉','אבטיח'],['🚲','אופניים'],['✈️','מטוס'],['🐬','דולפין'],['🐯','נמר']);
const SHP_HE={circle:'עיגולים',square:'ריבועים',triangle:'משולשים',star:'כוכבים',heart:'לבבות',hexagon:'משושים'};
const stageVal=(wi,si)=>4+2*wi+Math.floor(si/2);
const PRACTICE=3;

export {CATS, COLORS, EGG, EN, EN_CASE, GEMS, GOES, HARD, HE, HE_FINAL, HE_NAMES, JUNGLE, KIND_IC, LS, MEM, MULTI, NAT, NSTK, PRACTICE, SHAPES, SHOP, SHP_HE, SIZES, STK, WORDS, WORLDS, needStars, pickSizes, rarity, skey, stageVal};

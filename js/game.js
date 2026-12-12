const $=q=>document.querySelector(q),KEY='infinite-maze-v1',C=3,clean=v=>String(v).replace(/[<>&"]/g,'');
const fresh=()=>({v:1,user:'Player',hero:'Arin',avatar:'🧙',coins:100,xp:0,level:1,points:0,up:{},weapon:0,weapons:[0],armor:0,armors:[0],abil:0,abils:[0],skin:0,skins:[0],hat:0,mask:0,torch:'#fff0d0',items:{hp:2,en:1,bat:1,key:0},gems:0,story:1,run:null,done:[],ach:[],st:{mazes:0,chests:0,kills:0,bosses:0,puzzles:0,deaths:0,best:0,top:0,total:0,clean:0},lang:0,vol:.6,mus:.3,msens:1,csens:1,q:1,fps:0,shadow:1,fog:1,fx:1,blur:0,invert:0,keys:'wasd'});
let S=fresh();const read=()=>{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v==1){S={...fresh(),...d};return 1}};try{read()}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){note('Saqlab bo‘lmadi')}};
let toastT;function note(m,ms=2800){$('#toast').textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>$('#toast').textContent='',ms)}
const up=k=>S.up[k]||0,maxHp=()=>100+up('Health')*20,maxSt=()=>100+up('Stamina')*20;
let mode='menu',view='menu',G=null,N=21,grid=[],seen=[],t=0,last=performance.now(),yaw=0,pitch=0,cam=0,frames=0,fpsT=0,fps=0,puzzle=null,saveT=0;
const keys=new Set,joy={x:0,y:0},level=new W.T.Group;W.scene.add(level);
function rng(a){return()=>{a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296}}
const free=(x,z)=>grid[z]&&grid[z][x]===0,D4=[[1,0],[-1,0],[0,1],[0,-1]];
function bfs(sx,sz){const d=Array.from({length:N},()=>Array(N).fill(-1)),q=[[sx,sz]];d[sz][sx]=0;for(let i=0;i<q.length;i++){const [x,z]=q[i];for(const [a,b] of D4)if(free(x+a,z+b)&&d[z+b][x+a]<0){d[z+b][x+a]=d[z][x]+1;q.push([x+a,z+b])}}return{d,q}}
// DFS backtracking + qo‘shimcha aylanma yo‘llar
function generate(n,r){N=n*2+1;grid=Array.from({length:N},()=>Array(N).fill(1));const s=[[1,1]];grid[1][1]=0;
while(s.length){const [x,z]=s[s.length-1],o=D4.filter(([a,b])=>{const X=x+a*2,Z=z+b*2;return X>0&&Z>0&&X<N&&Z<N&&grid[Z][X]});if(!o.length){s.pop();continue}const [a,b]=o[r()*o.length|0];grid[z+b][x+a]=0;grid[z+b*2][x+a*2]=0;s.push([x+a*2,z+b*2])}
for(let i=0;i<n*n*.12;i++){const x=1+(r()*(N-2)|0),z=1+(r()*(N-2)|0);if((x+z)%2)grid[z][x]=0}
for(let z=1;z<4;z++)for(let x=1;x<4;x++)grid[z][x]=0}
function clearLevel(){level.traverse(o=>{if(o.isInstancedMesh){o.material.dispose();o.dispose()}});level.clear()}
function build(run){clearLevel();const r=rng(run.seed),L=run.level,n=Math.min(35,5+L*5),th=THEMES[(L-1)%8];generate(n,r);const {d,q}=bfs(1,1),exit=q[q.length-1];if(d[exit[1]][exit[0]]<0)throw Error('Chiqish yo‘q');
seen=Array.from({length:N},()=>Array(N).fill(false));W.scene.background.set(th[3]);W.scene.fog.color.set(th[3]);W.torches.forEach(l=>l.color.set(th[4]));
const cells=q.filter(([x,z])=>d[z][x]>5&&!(x==exit[0]&&z==exit[1])),used=new Set,pick=()=>{for(let i=0;i<200;i++){const c=cells[r()*cells.length|0],k=c+'';if(!used.has(k)){used.add(k);return c}}return cells[0]};
const inst=(g,m,list,fn)=>{const mesh=new W.T.InstancedMesh(g,m,list.length),o=new W.T.Object3D;list.forEach((c,i)=>{fn(o,c);o.updateMatrix();mesh.setMatrixAt(i,o.matrix)});mesh.receiveShadow=true;level.add(mesh);return mesh};
const walls=[];grid.forEach((row,z)=>row.forEach((v,x)=>v&&walls.push([x,z])));inst(W.box,W.M(th[1]),walls,(o,[x,z])=>{const h=3.2+((x*7+z*13)%4)*.25;o.position.set(x*C,h/2,z*C);o.scale.set(C,h,C)});
W.add(level,W.box,W.M(th[2]),N*C,.2,N*C,(N-1)*C/2,-.1,(N-1)*C/2);
const torch=walls.filter(([x,z])=>free(x,z+1)&&r()<.12);inst(W.cone,W.glow(th[4]),torch,(o,[x,z])=>{o.position.set(x*C,2.3,z*C+C/2+.15);o.scale.set(.25,.55,.25)});
const deco=Array.from({length:n},pick);inst(W.cone,W.M(th[4],{emissive:th[4],emissiveIntensity:.3}),deco,(o,[x,z])=>{o.position.set(x*C+1,.35,z*C+1);o.scale.set(.35,.7,.35)});
const put=(o,[x,z])=>{o.position.set(x*C,0,z*C);level.add(o);return o};
const door=new W.T.Group;W.add(door,W.box,W.glow(0x3ee08f),1.8,3,.3,0,1.5,0);put(door,exit);
const keyCell=pick(),keyM=W.add(level,W.box,W.glow(0xffd700),.25,.25,.8,keyCell[0]*C,1,keyCell[1]*C);keyM.visible=!run.got;
const pz=L%2==0||run.mode=='story'?pick():null;let altar=null;if(pz){altar=new W.T.Group;W.add(altar,W.box,W.M(0x999999),1,.8,1,0,.4,0);W.add(altar,W.ball,W.glow(0x8f6bff),.6,.6,.6,0,1.2,0);put(altar,pz)}
const chests=Array.from({length:3+(L>>1)},(_,i)=>{const c=pick(),x=r(),tier=x<.45?0:x<.7?1:x<.85?2:x<.96?3:4,m=put(W.chest([0xcd7f32,0xc0c0c0,0xffd700,0x8f6bff,0xff3d7f][tier]),c);m.visible=!run.opened.includes(i);return{i,c,tier,m}});
const traps=Array.from({length:run.mode=='quick'?5:3+L*2},()=>{const c=pick(),type=r()*5|0,m=W.add(level,type==3?W.box:W.cone,W.glow([0xbbbbbb,0xff5500,0x55dd33,0xff0044,0x553311][type]),1.6,type==3?.1:.9,type==3?.15:1.6,c[0]*C,0,c[1]*C);return{c,type,m,off:r()*4}});
const count=Math.min(30,(run.mode=='survival'?8:2)+L*2),foes=[];for(let i=0;i<count;i++){const c=pick(),k=Math.min(9,r()*(L+2)|0);if(!run.killed.includes(i))foes.push(mk(i,k,c,1+L*.12,put))}
if(L%5==0&&!run.killed.includes(99)){const b=mk(99,9,exit,2+L*.3,put);b.boss=BOSSES[(L/5-1)%5];b.m.scale.setScalar(2);b.max=b.hp*=2;foes.push(b)}
const me=W.person(SKINS[S.skin][2],WEAPONS[S.weapon][5],S.hat,S.mask);level.add(me);W.lamp.color.set(S.torch);
return{run,th,exit,keyCell,keyM,pz,altar,door,chests,traps,foes,me}}
function mk(i,k,c,pow,put){const f=FOES[k],m=put(W.foe(f[5],f[6]),c);return{i,k,m,hp:f[1]*pow,max:f[1]*pow,dmg:f[3]*(1+pow*.1),cd:0,slow:0,burn:0,goal:null,boss:null}}
const MIS=[['mazes','Labirintdan chiqish',[1,5,10,25]],['chests','Sandiq ochish',[5,20,50,100]],['kills','Dushman yengish',[10,30,100,250]],['bosses','Boss yengish',[1,2,3,5]],['puzzles','Jumboq yechish',[1,3,10,25]],['total','Jami coin yig‘ish',[1000,5000,15000,50000]],['top','Bosqichga yetish',[3,5,10,20]],['weapons','Qurol egaligi',[2,4,6,8]],['clean','Zararsiz bosqich',[1,3,5,10]],['level','Qahramon darajasi',[3,5,10,20]]].flatMap(([k,n,v])=>v.map((goal,i)=>({k,goal,title:`${n}: ${goal}`,pay:[100,300,800,2000][i]})));
const ACH=['FIRST ESCAPE','MAZE RUNNER','PATHFINDER','MAZE MASTER','TREASURE SEEKER','TREASURE HUNTER','GOLD RUSH','FIRST BLOOD','MONSTER SLAYER','BEAST BANE','BOSS DESTROYER','BOSS CRUSHER','RIDDLER','SAGE','WEALTHY','TYCOON','DEEP DIVER','ABYSS WALKER','COLLECTOR','ARSENAL','NO DAMAGE','UNTOUCHABLE','RISING HERO','VETERAN','LEGENDARY EXPLORER'].map((n,i)=>({n,m:MIS[[0,1,2,3,4,5,6,8,9,10,12,13,16,17,20,21,24,25,28,29,32,33,36,37,27][i]]}));
const stat=k=>k=='weapons'?S.weapons.length:k=='level'?S.level:S.st[k];
function check(){MIS.forEach((m,i)=>{if(!S.done.includes(i)&&stat(m.k)>=m.goal){S.done.push(i);S.coins+=m.pay;note('Missiya bajarildi: '+m.title)}});ACH.forEach((a,i)=>{if(!S.ach.includes(i)&&stat(a.m.k)>=a.m.goal){S.ach.push(i);S.coins+=50;note('Yutuq: '+a.n)}})}
function coin(n){S.coins+=n;S.st.total+=n}
function xp(n){S.xp+=n;while(S.xp>=S.level*200){S.xp-=S.level*200;S.level++;S.points++;note('Yangi daraja! 1 ball berildi');Sound.good()}}
const B=(a,txt,v='')=>`<button data-a="${a}" data-v="${v}">${txt}</button>`,go=(p,txt)=>B('go',txt,p);
const sel=(k,list)=>`<select data-s="${k}">${list.map(([v,n])=>`<option value="${v}" ${v==S[k]?'selected':''}>${n}</option>`).join('')}</select>`;
const LANG=[['Yangi o‘yin','Новая игра','New game'],['Davom etish','Продолжить','Continue'],['Tezkor o‘yin','Быстрая игра','Quick play'],['Cheksiz rejim','Бесконечный','Endless'],['Hikoya','Сюжет','Story'],['Sinovlar','Испытания','Challenges'],['Kunlik sinov','Ежедневный','Daily'],['Qahramon','Персонаж','Character'],['Inventar','Инвентарь','Inventory'],['Do‘kon','Магазин','Shop'],['Yutuqlar','Достижения','Achievements'],['Reyting','Рейтинг','Leaderboard'],['Sozlamalar','Настройки','Settings'],['Loyiha haqida','О проекте','About']];
const L=i=>LANG[i][S.lang];
const own=(list,have,cur,buy,use,desc)=>`<div class="grid">${list.map((x,i)=>`<div class="card"><b>${x[0]}</b><br>${desc(x)}<br>${have.includes(i)?(cur==i?'Tanlangan ✔':B(use,'Tanlash',i)):B(buy,x[1]+' coins',i)}</div>`).join('')}</div>`;
const P={
menu:()=>`<h1>INFINITE MAZE<small>THE ENDLESS LABYRINTH</small></h1><p>${S.avatar} ${clean(S.user)}, daraja ${S.level}, ${S.coins} coins</p><div class="menu">${go('new',L(0))}${S.run?B('cont',L(1)):''}${B('play',L(2),'quick')}${B('play',L(3),'endless')}${B('play',L(4),'story')}${go('challenge',L(5))}${B('play',L(6),'daily')}${go('character',L(7))}${go('inventory',L(8))}${go('shop',L(9))}${go('ach',L(10))}${go('board',L(11))}${go('settings',L(12))}${go('about',L(13))}</div>`,
new:()=>`<h2>${L(0)}</h2><p>Tasdiqlasangiz, eski progress o‘chadi.</p><label>Username <input id="nu" maxlength="16" value="Player"></label><label>Qahramon ismi <input id="nh" maxlength="16" value="Arin"></label><label>Avatar <select id="na"><option>🧙</option><option>🥷</option><option>🧝</option><option>🤠</option></select></label>${B('create','Tasdiqlash va boshlash')}`,
challenge:()=>`<h2>${L(5)}</h2><div class="menu">${B('play','Time Attack: vaqtga qarshi','time')}${B('play','Survival: 3 daqiqa omon qoling','survival')}${B('play','Darkness: fonar energiyasi cheklangan','dark')}${B('play','Challenge: 4-bosqich, dorisiz','hard')}</div>`,
shop:()=>`<h2>${L(9)}: ${S.coins} coins</h2><h2>Qurollar</h2>${own(WEAPONS,S.weapons,S.weapon,'bw','uw',w=>`Zarar ${w[2]}, masofa ${w[3]} ${w[6]}`)}<h2>Zirh</h2>${own(ARMOR,S.armors,S.armor,'ba','ua',a=>'Himoya '+a[2])}<h2>Qobiliyatlar</h2>${own(ABIL,S.abils,S.abil,'bq','uq',a=>`Energiya ${a[2]}, kutish ${a[3]}s`)}<h2>Skinlar</h2>${own(SKINS,S.skins,S.skin,'bs','us',s=>`<span style="color:#${s[2].toString(16).padStart(6,'0')}">██████</span>`)}<h2>Dori va maxsus buyumlar</h2>${Object.entries(POTIONS).map(([k,[n,p]])=>B('bp',`${n}, ${p} (bor: ${S.items[k]})`,k)).join(' ')}`,
inventory:()=>`<h2>${L(8)}</h2><p>Qurol: ${WEAPONS[S.weapon][0]}, zirh: ${ARMOR[S.armor][0]}, qobiliyat: ${ABIL[S.abil][0]}</p><h2>Qurollar</h2>${S.weapons.map(i=>B('uw',WEAPONS[i][0]+(i==S.weapon?' ✔':''),i)+(i&&i!=S.weapon?B('sw','Sotish '+WEAPONS[i][1]/2,i):'')).join(' ')}<h2>Zirh</h2>${S.armors.map(i=>B('ua',ARMOR[i][0]+(i==S.armor?' ✔':''),i)).join(' ')}<h2>Dorilar va kalitlar</h2>${Object.entries(POTIONS).map(([k,[n]])=>B('use',`${n}: ${S.items[k]}`,k)).join(' ')}<h2>Xazina</h2><p>Qimmatbaho toshlar: ${S.gems} ${S.gems?B('gem','Sotish (har biri 75)'):''}</p>${mode!='menu'?B('resume','O‘yinga qaytish'):go('shop',L(9))}`,
character:()=>`<h2>${L(7)}: ${clean(S.hero)}</h2><p>XP ${S.xp}/${S.level*200}. Bo‘sh ballar: ${S.points}</p><div class="grid">${UPS.map(k=>`<div class="card">${k} ${up(k)}/5<br>${S.points&&up(k)<5?B('upg','+1',k):''}</div>`).join('')}</div><label>Bosh kiyim ${sel('hat',[[0,'Yo‘q'],[1,'Sehrgar'],[2,'Toj']])}</label><label>Niqob ${sel('mask',[[0,'Yo‘q'],[1,'Bor']])}</label><label>Fonar rangi <input type="color" data-s="torch" value="${S.torch}"></label><p>Skin va zirhni do‘kon yoki inventardan tanlang.</p>`,
ach:()=>`<h2>${L(10)} ${S.ach.length}/25</h2><div class="grid">${ACH.map((a,i)=>`<div class="card"><b>${a.n}</b><br>${a.m.title}<br>${S.ach.includes(i)?'Ochildi ✔':Math.min(stat(a.m.k),a.m.goal)+' / '+a.m.goal}</div>`).join('')}</div>${P.missions()}`,
missions:()=>`<h2>Missiyalar ${S.done.length}/40</h2><div class="grid">${MIS.map((m,i)=>`<div class="card">${m.title}<br>${m.pay} coins, ${S.done.includes(i)?'bajarildi ✔':Math.min(stat(m.k),m.goal)+'/'+m.goal}</div>`).join('')}</div>${mode!='menu'?B('resume','O‘yinga qaytish'):''}`,
board:()=>`<h2>${L(11)}</h2>${[['NightFox (bot)',14,22],['Zarina (bot)',9,13],['Bolt (bot)',4,5],[clean(S.user)+' (siz)',S.st.top,S.st.mazes]].sort((a,b)=>b[1]-a[1]).map(x=>`<p>${x[0]}: eng yuqori bosqich ${x[1]}, labirintlar ${x[2]}</p>`).join('')}<p>Eng yaxshi vaqt ${S.st.best||'-'} s, bosslar ${S.st.bosses}, jami coin ${S.st.total}, o‘limlar ${S.st.deaths}. Global reyting server talab qiladi.</p>`,
settings:()=>`<h2>${L(12)}</h2><label>Til ${sel('lang',[[0,'O‘zbekcha'],[1,'Русский'],[2,'English']])}</label>${[['q','Grafika LOW..ULTRA',[.6,1,1.5,2]],['vol','Ovoz',[0,.3,.6,1]],['mus','Musiqa',[0,.3,.6,1]],['msens','Sichqoncha sezgirligi',[.5,1,2]],['csens','Kamera sezgirligi',[.5,1,2]]].map(([k,n,v])=>`<label>${n} ${sel(k,v.map(x=>[x,x]))}</label>`).join('')}${[['fps','FPS'],['shadow','Soyalar'],['fog','Tuman'],['fx','Miltillash effektlari'],['blur','Motion blur'],['invert','Sichqonchani teskari']].map(([k,n])=>`<label>${n} ${sel(k,[[0,'OFF'],[1,'ON']])}</label>`).join('')}<label>Boshqaruv ${sel('keys',[['wasd','WASD'],['arrows','Strelkalar']])}</label>${B('full','To‘liq ekran')} ${B('save','Saqlash')} ${mode!='menu'?B('pause','Orqaga'):''}`,
about:()=>`<h2>${L(13)}</h2><p>Har safar yangidan quriladigan 3D labirint. Kalitni toping, jumboqni yeching, yashil eshikka boring.</p>`,
pause:()=>`<h2>Pauza</h2><div class="menu">${B('resume','Davom etish')}${B('restart','Bosqichni qayta boshlash')}${go('settings',L(12))}${B('quit','Saqlab bosh menyuga')}</div>`,
map:()=>`<h2>Xarita</h2><canvas id="big" width="${N*8}" height="${N*8}"></canvas><br>${B('resume','Yopish')}`,
story:s=>`<h2>${s.title}</h2><p>${s.text}</p>${B('resume','Davom etish')}`,
result:s=>`<h2>${s.title}</h2><p>${s.text}</p>${s.next?B('next','Keyingi bosqich'):B('restart','Qayta urinish')} ${B('quit','Bosh menyu')}`};
function show(p,a){view=p;$('#ui').hidden=false;$('#ui').innerHTML=`<div class="panel">${P[p](a)}${mode=='menu'&&p!='menu'?'<p>'+go('menu','← Orqaga')+'</p>':''}</div>`;if(p=='map')draw($('#big'),8,0,0)}
function overlay(p,a){mode='pause';keys.clear();document.exitPointerLock?.();show(p,a)}
function start(run){G=build(run);S.run=run;const p=G.me.position;p.set((run.x??1)*C,0,(run.z??1)*C);Object.assign(G,{vy:0,hp:run.hp??maxHp(),st:maxSt(),en:100,bat:100,cd:0,acd:0,abT:0,hurt:0,light:true,crouch:false});mode='play';yaw=-2.35;pitch=0;$('#ui').hidden=true;$('#hud').hidden=false;save();
if(run.mode=='story'){const i=Math.min(4,(run.level-1)/2|0);overlay('story',{title:`${i+1}-bo‘lim: ${G.th[0]}`,text:STORY[i]})}else note(`${run.level}-bosqich: ${G.th[0]}`)}
function newRun(m,level){const day=+new Date().toISOString().slice(0,10).replace(/-/g,'');return{mode:m,level:level??({quick:2,time:2,survival:3,dark:2,hard:4,story:S.story,daily:3}[m]||1),seed:m=='daily'?day:Math.random()*1e9|0,opened:[],killed:[],got:false,solved:false,time:0,hit:false}}
function quit(){if(G){const p=G.me.position;if(S.run)Object.assign(S.run,{x:p.x/C,z:p.z/C,hp:G.hp})}mode='menu';$('#hud').hidden=true;save();backdrop();show('menu')}
function backdrop(){G=build({...newRun('menu',1),seed:7});G.me.visible=false}
function finish(win,why){const run=G.run;mode='end';S.run=null;if(win){const reward=100+run.level*60;coin(reward);xp(100+run.level*30);const s=S.st;s.mazes++;s.top=Math.max(s.top,run.level+1);if(!run.hit)s.clean++;const sec=Math.round(run.time);if(!s.best||sec<s.best)s.best=sec;if(run.mode=='story')S.story=run.level+1;check();Sound.good();G.next=newRun(run.mode,run.level+1);if(run.mode!='daily'&&run.mode!='quick')S.run=G.next;overlay('result',{title:'Bosqich tugadi!',text:`Vaqt ${sec} s. Mukofot ${reward} coins.${run.mode=='story'&&run.level==9?' Siz labirintning yakuniy sirini ochdingiz!':''}`,next:1})}
else{S.st.deaths++;overlay('result',{title:'Mag‘lubiyat',text:why})}mode='end';save()}
function hurt(n){if(G.abT>0&&S.abil==1)return;G.hp-=Math.max(1,n-ARMOR[S.armor][2]-up('Defense')*1.5);G.run.hit=true;G.hurt=.3;Sound.tone(120,.2,'sawtooth',.25,50)}
const near=(c,d=2)=>Math.hypot(G.me.position.x-c[0]*C,G.me.position.z-c[1]*C)<d;
function interact(){const run=G.run;const ch=G.chests.find(c=>c.m.visible&&near(c.c));if(ch){ch.m.visible=false;run.opened.push(ch.i);S.st.chests++;const gold=(ch.tier+1)*40;coin(gold);xp(20*(ch.tier+1));const bonus=['hp','en','bat','key','hp'][ch.tier];S.items[bonus]++;if(ch.tier>2)S.gems+=ch.tier-2;let extra='';if(ch.tier==4){const w=[...WEAPONS.keys()].find(i=>!S.weapons.includes(i));if(w!=null){S.weapons.push(w);extra=', '+WEAPONS[w][0]}}else if(ch.tier==3&&!S.armors.includes(1)){S.armors.push(1);extra=', Charm zirh'}Sound.good();note(`${['Bronze','Silver','Gold','Ancient','Legendary'][ch.tier]} sandiq: ${gold} coins, ${POTIONS[bonus][0]}${extra}`);check();save();return}
if(G.pz&&!run.solved&&near(G.pz))return startPuzzle();
if(near(G.exit,3.5)){if(!run.got){if(S.items.key){S.items.key--;run.got=true}else return note('Eshik qulflangan: oltin kalitni toping')}if(G.pz&&!run.solved)return note('Avval sehrli mehrobdagi jumboqni yeching');if(G.foes.some(f=>f.boss))return note('Avval bossni yenging');return finish(true)}
note('Yaqinda ochiladigan narsa yo‘q')}
function startPuzzle(){const type=(G.run.seed+G.run.level)%5,r=rng(G.run.seed+5),n=3+Math.min(4,G.run.level>>1);puzzle={type,input:[]};
if(type==0)puzzle.ans=Array.from({length:n},()=>['Qizil','Ko‘k','Yashil','Sariq'][r()*4|0]);
if(type==1){const a=10+(r()*40|0),b=2+(r()*8|0);puzzle.q=`${a} × ${b} + ${n}`;puzzle.ans=a*b+n}
if(type==2){puzzle.ans=['☀','☾','★','♦','♣'].slice(0,n);puzzle.q=puzzle.ans.join(' ')}
if(type==3){puzzle.cells=Array(9).fill(0);for(const i of[r()*9|0,(r()*9|0),4])toggle(i);if(puzzle.cells.every(v=>!v))toggle(0)}
if(type==4){puzzle.ans=Array.from({length:n},(_,i)=>(i+1)*7+(r()*5|0));puzzle.q=[...puzzle.ans].sort(()=>r()-.5)}
overlay('puzzle')}
function toggle(i){const x=i%3,y=i/3|0;puzzle.cells.forEach((v,j)=>{if(Math.abs(j%3-x)+Math.abs((j/3|0)-y)<2)puzzle.cells[j]^=1})}
P.puzzle=()=>{const p=puzzle,opts=list=>list.map(v=>B('pin',v,v)).join(' ');return`<h2>Jumboq</h2>`+[()=>`<p>Kristallarni shu tartibda bosing: ${p.ans.join(', ')}</p>${opts(['Qizil','Ko‘k','Yashil','Sariq'])}`,()=>`<p>Eshik kodi: ${p.q} = ?</p><input id="code" inputmode="numeric"> ${B('code','Tekshirish')}`,()=>`<p>Qadimiy yozuv chapdan o‘ngga: ${p.q}. Belgilarni TESKARI tartibda bosing.</p>${opts(['★','♣','☀','♦','☾'])}`,()=>`<p>Barcha mash’alalarni o‘chiring. Har bosish qo‘shnilarini ham almashtiradi.</p><div style="display:grid;grid-template-columns:repeat(3,60px);gap:4px">${p.cells.map((v,i)=>B('tog',v?'🔥':'·',i)).join('')}</div>`,()=>`<p>Haykallarni kichigidan kattasiga bosing.</p>${opts(p.q)}`][p.type]()+`<p>${p.input.join(' ')}</p>${B('resume','Keyinroq')}`};
function solved(){G.run.solved=true;S.st.puzzles++;coin(120);xp(80);Sound.good();check();A.resume();note('Jumboq yechildi! Eshik sehri yo‘qoldi')}
function ability(){const a=ABIL[S.abil];if(G.acd>0)return note(`Kutish: ${Math.ceil(G.acd)} s`);if(G.en<a[2])return note('Energiya yetarli emas');G.en-=a[2];G.acd=a[3];G.abT=a[4]+up('Ability')*(a[4]?1:0);Sound.tone(300,.5,'sine',.25,1200);note(a[0]);
if(S.abil==4){const p=G.me.position,fx=-Math.sin(yaw),fz=-Math.cos(yaw);for(let d=9+up('Ability');d>1;d--)if(free(Math.round((p.x+fx*d)/C),Math.round((p.z+fz*d)/C))){p.x=Math.round((p.x+fx*d)/C)*C;p.z=Math.round((p.z+fz*d)/C)*C;break}}}
function attack(){if(G.cd>0)return;const w=WEAPONS[S.weapon];G.cd=w[4];Sound.tone(500,.15,'sawtooth',.12,120);const p=G.me.position,fx=-Math.sin(yaw),fz=-Math.cos(yaw);
for(const f of[...G.foes]){const dx=f.m.position.x-p.x,dz=f.m.position.z-p.z,d=Math.hypot(dx,dz);if(d>w[3]+(f.boss?1.5:.4)||(d>1&&(dx*fx+dz*fz)/d<.5))continue;let clear=true;for(let s=.5;s<d;s+=.5)if(!free(Math.round((p.x+dx*s/d)/C),Math.round((p.z+dz*s/d)/C)))clear=false;if(!clear)continue;
let dmg=w[2]*(1+up('Attack')*.15);if(w[6]=='crit'&&Math.random()<.3)dmg*=2;if(w[6]=='slow')f.slow=3;if(w[6]=='burn')f.burn=3;f.hp-=dmg;f.m.position.x+=dx/d*.3*(free(Math.round((f.m.position.x+dx/d)/C),Math.round(f.m.position.z/C))?1:0);Sound.tone(200,.1,'square',.2,60)}}
function drink(){if(G.run.mode=='hard')return note('Bu sinovda dori mumkin emas');if(!S.items.hp)return note('Hayot dorisi qolmadi');if(G.hp>=maxHp())return note('Hayot to‘la');S.items.hp--;G.hp=Math.min(maxHp(),G.hp+50);Sound.good()}
const A={go:p=>show(p),
create:()=>{const d=fresh();d.user=$('#nu').value||d.user;d.hero=$('#nh').value||d.hero;d.avatar=$('#na').value;d.lang=S.lang;S=d;start(newRun('story'))},
play:m=>start(newRun(m)),cont:()=>start(S.run),next:()=>start(G.next),
restart:()=>{const r=G.run;start({...newRun(r.mode,r.level),seed:r.seed})},
resume:()=>{mode='play';$('#ui').hidden=true},pause:()=>show('pause'),quit,
pin:v=>{const p=puzzle,want=p.type==2?[...p.ans].reverse():p.ans;p.input.push(p.type==4?+v:v);if(p.input[p.input.length-1]!==want[p.input.length-1]){p.input=[];Sound.tone(90,.3,'square');note('Noto‘g‘ri, qaytadan boshlang')}else if(p.input.length==want.length)return solved();show('puzzle')},
code:()=>{+$('#code').value===puzzle.ans?solved():note('Kod noto‘g‘ri')},tog:i=>{toggle(+i);puzzle.cells.every(v=>!v)?solved():show('puzzle')},
upg:k=>{if(S.points&&up(k)<5){S.points--;S.up[k]=up(k)+1}show('character')},
bw:i=>buy(WEAPONS[i][1],()=>S.weapons.push(+i)),ba:i=>buy(ARMOR[i][1],()=>S.armors.push(+i)),bq:i=>buy(ABIL[i][1],()=>S.abils.push(+i)),bs:i=>buy(SKINS[i][1],()=>S.skins.push(+i)),bp:k=>buy(POTIONS[k][1],()=>S.items[k]++),
uw:i=>equip('weapon',i),ua:i=>equip('armor',i),uq:i=>equip('abil',i),us:i=>equip('skin',i),
sw:i=>{S.weapons=S.weapons.filter(x=>x!=i);S.coins+=WEAPONS[i][1]/2;show(view)},gem:()=>{coin(S.gems*75);S.gems=0;show(view)},
use:k=>{if(mode=='menu')return note('Buyumlar o‘yin ichida ishlatiladi');if(!S.items[k])return note('Bu buyum yo‘q');if(k=='hp')drink();else if(k=='key')return note('Kalit eshik oldida avtomatik ishlatiladi');else{S.items[k]--;if(k=='en')G.en=100;else G.bat=100;Sound.good()}show(view)},
save:()=>{save();note('Saqlandi')},full:()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?document.documentElement.requestFullscreen():note('To‘liq ekran qo‘llanmaydi')}};
function buy(price,fn){if(S.coins<price)return note('Coins yetarli emas');S.coins-=price;fn();Sound.good();check();show(view)}
function equip(k,i){S[k]=+i;if(mode!='menu'){const p=G.me.position.clone();level.remove(G.me);G.me=W.person(SKINS[S.skin][2],WEAPONS[S.weapon][5],S.hat,S.mask);G.me.position.copy(p);level.add(G.me)}show(view)}
function apply(){Sound.vol=S.vol;Sound.mus=S.mus;W.R.setPixelRatio(S.q);$('#gl').style.filter=S.blur&&mode=='play'?'blur(.7px)':''}
$('#ui').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;Sound.init();Sound.tone(600,.05,'triangle',.1);A[b.dataset.a](b.dataset.v);save()};
$('#ui').onchange=e=>{const k=e.target.dataset.s;if(!k)return;const v=e.target.value;S[k]=['torch','keys'].includes(k)?v:+v;apply();save();if(k=='lang')show('settings')};
function press(k){Sound.init();if(mode=='pause'){if(['Escape','KeyM','KeyI','Tab'].includes(k))A.resume();return}if(mode!='play')return;
if(k=='KeyJ')attack();if(k=='Space'&&G.me.position.y<=0)G.vy=7+up('Jump')*.5;if(k=='KeyE')interact();if(k=='KeyF')G.light=!G.light;if(k=='KeyH')drink();if(k=='KeyQ')ability();if(k=='KeyI')overlay('inventory');if(k=='KeyM')overlay('map');if(k=='Tab')overlay('missions');if(k=='KeyC'){cam=(cam+1)%4;note(['Birinchi shaxs','Uchinchi shaxs','Kino','Tepadan'][cam])}if(k=='Escape')overlay('pause')}
addEventListener('keydown',e=>{if(mode=='menu')return;if(['Space','Tab'].includes(e.code)||e.code.startsWith('Arrow'))e.preventDefault();keys.add(e.code);if(!e.repeat)press(e.code)});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
document.querySelectorAll('[data-k]').forEach(b=>b.onpointerdown=e=>{e.preventDefault();press(b.dataset.k)});
const J=$('#joy');J.onpointerdown=J.onpointermove=e=>{if(!e.buttons)return;J.setPointerCapture(e.pointerId);const r=J.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v));joy.x=c((e.clientX-r.x-57)/48);joy.y=c((e.clientY-r.y-57)/48);J.firstChild.style.transform=`translate(${joy.x*36}px,${joy.y*36}px)`};
J.onpointerup=J.onpointercancel=()=>{joy.x=joy.y=0;J.firstChild.style.transform=''};
$('#gl').onpointermove=e=>{if(mode=='play'&&(e.buttons||document.pointerLockElement)){yaw-=e.movementX*.004*S.msens*S.csens;pitch=Math.max(-1,Math.min(1,pitch-e.movementY*.003*S.msens*(S.invert?-1:1)))}};
$('#gl').onpointerdown=e=>{if(mode=='play'&&e.pointerType=='mouse'){if(document.pointerLockElement)attack();else e.target.requestPointerLock?.()}};
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&mode=='play')overlay('pause')});
function move(o,dx,dz,r){const hit=(x,z)=>[[r,r],[r,-r],[-r,r],[-r,-r]].some(([a,b])=>!free(Math.round((x+a)/C),Math.round((z+b)/C)));if(!hit(o.x+dx,o.z))o.x+=dx;if(!hit(o.x,o.z+dz))o.z+=dz}
function play(dt){const p=G.me.position,run=G.run,h=k=>keys.has(k)?1:0,k=S.keys=='wasd'?['KeyW','KeyS','KeyA','KeyD']:['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
let fz=h(k[0])-h(k[1])-joy.y,fx=h(k[3])-h(k[2])+joy.x;const len=Math.hypot(fx,fz);if(len>1){fx/=len;fz/=len}
G.crouch=h('ControlLeft')||h('KeyX');const sprint=(h('ShiftLeft')||h('ShiftRight')||len>.97&&joy.y)&&G.st>1&&len&&!G.crouch,sp=(4.5+up('Speed')*.4)*(sprint?1.6:1)*(G.crouch?.5:1)*(G.abT>0&&S.abil==0?1.6:1)*dt;
G.st=Math.max(0,Math.min(maxSt(),G.st+dt*(sprint?-25:15)));G.en=Math.min(100,G.en+dt*4);for(const q of['cd','acd','abT','hurt'])G[q]=Math.max(0,G[q]-dt);
const s=Math.sin(yaw),c=Math.cos(yaw);move(p,(-s*fz+c*fx)*sp,(-c*fz-s*fx)*sp,.45);G.me.rotation.y=yaw+Math.PI;G.vy-=20*dt;p.y=Math.max(0,p.y+G.vy*dt);G.me.scale.y=G.crouch?.65:1;
if(len){G.me.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*10+i*3.14)*.6);if(p.y==0&&Math.sin(t*10)>.97)Sound.tone(70,.05,'triangle',.15)}G.me.blade.rotation.x=G.cd>WEAPONS[S.weapon][4]*.6?.9:0;
run.time+=dt;if(G.light&&run.mode=='dark')G.bat=Math.max(0,G.bat-dt*1.2);
const gx=Math.round(p.x/C),gz=Math.round(p.z/C);for(let z=gz-3;z<=gz+3;z++)for(let x=gx-3;x<=gx+3;x++)if(seen[z]?.[x]===false)seen[z][x]=true;
if(!run.got&&near(G.keyCell,1.3)){run.got=true;G.keyM.visible=false;Sound.good();note('Oltin kalit topildi')}
for(const tr of G.traps){const phase=(t+tr.off)%4,on=phase>2.4,warn=phase>1.6;tr.m.position.y=on?.45:warn?-.25+Math.sin(t*40)*.05:-.4;if(tr.type==3)tr.m.position.y=on?.6:warn?.05:-.2;
if(on&&!tr.was&&near(tr.c,8))Sound.tone([800,200,300,1200,90][tr.type],.2,'sawtooth',.08);tr.was=on;if(on&&near(tr.c,1.2)&&p.y<.7&&!(tr.type==3&&G.crouch))hurt(dt*[30,35,20,40,45][tr.type]+ARMOR[S.armor][2]*dt)}
const hidden=G.abT>0&&S.abil==3,flow=bfs(gx,gz).d;
for(const f of[...G.foes]){const d=FOES[f.k],m=f.m.position,x=Math.round(m.x/C),z=Math.round(m.z/C),dist=Math.hypot(p.x-m.x,p.z-m.z);f.cd-=dt;f.slow-=dt;if(f.burn>0){f.burn-=dt;f.hp-=dt*8}
if(f.hp<=0){level.remove(f.m);G.foes.splice(G.foes.indexOf(f),1);run.killed.push(f.i);S.st.kills++;coin(f.boss?500:15+f.k*3);xp(f.boss?300:25);if(f.boss){S.st.bosses++;Sound.good();note(f.boss+' mag‘lub! Eshik ochiq')}check();continue}
const sees=!hidden&&flow[z][x]>=0&&flow[z][x]<d[4]/2;if(sees)f.goal=[gx,gz];
if(!f.goal||(x==f.goal[0]&&z==f.goal[1])){const o=D4.filter(([a,b])=>free(x+a,z+b));const [a,b]=o[Math.random()*o.length|0]||[0,0];f.goal=[x+a,z+b]}
const phase2=f.boss&&f.hp<f.max/2,range=f.boss?3:1.5;
if(!(sees&&dist<range*.8)){let tx=f.goal[0],tz=f.goal[1];if(sees){let best=flow[z][x];for(const [a,b] of D4){const v=flow[z+b]?.[x+a];if(v>=0&&v<best){best=v;tx=x+a;tz=z+b}}if(flow[z][x]==0){tx=p.x/C;tz=p.z/C}}
const dx=tx*C-m.x,dz=tz*C-m.z,l=Math.hypot(dx,dz);if(l>.1){const v=d[2]*(f.slow>0?.4:1)*(phase2?1.5:1)*dt;const off=sees&&tx!=x?Math.abs(m.z-z*C):tz!=z?Math.abs(m.x-x*C):0;if(off>.2){m.x+=(x*C-m.x)*dt*4;m.z+=(z*C-m.z)*dt*4}else move(m,dx/l*v,dz/l*v,.35);f.m.rotation.y=Math.atan2(dx,dz)}else if(!sees)f.goal=null}
f.m.position.y=d[5]=='p'?.2+Math.sin(t*3)*.2:Math.abs(Math.sin(t*6+f.i))*.08;
if(sees&&dist<range&&f.cd<=0){f.cd=phase2?.8:1.4;hurt(f.dmg*(f.boss?1.5:1));Sound.tone(150,.3,'square',.15,70)}
if(f.boss&&sees&&dist<7&&Math.sin(t*1.5)>.98&&f.cd<=0){f.cd=2;note(f.boss+': zarba to‘lqini! Sakrang');if(p.y<.5)hurt(f.dmg)}}
const boss=G.foes.find(f=>f.boss);$('#boss').textContent=boss?`${boss.boss}: ${Math.max(0,boss.hp|0)} / ${boss.max|0}`:'';
const limit=60+N*5;if(run.mode=='time'&&run.time>limit)return finish(false,'Vaqt tugadi');if(run.mode=='survival'&&run.time>=180)return finish(true);if(G.hp<=0)return finish(false,'Hayot tugadi. Dori iching va tuzoqlarni kuzating.');
$('#hud').classList.toggle('hurt',G.hurt>0);$('#stats').innerHTML=`${clean(S.hero)}, daraja ${S.level}`+[[G.hp/maxHp(),'#ff4d5e'],[G.st/maxSt(),'#ffd34d'],[G.en/100,'#5ad1ff'],...(run.mode=='dark'?[[G.bat/100,'#fff']]:[])].map(([v,c])=>`<i><b style="width:${Math.max(0,v)*100}%;background:${c}"></b></i>`).join('')+`${S.coins} coins, dori ${S.items.hp}<br>${WEAPONS[S.weapon][0]}, ${ABIL[S.abil][0]} ${G.acd>0?Math.ceil(G.acd)+'s':''}`;
$('#goal').textContent=`${run.level}-bosqich. ${run.mode=='survival'?'Omon qoling: '+Math.ceil(180-run.time)+' s':!run.got?'Oltin kalitni toping':G.pz&&!run.solved?'Jumboqni yeching':boss?'Bossni yenging':'Yashil eshikka boring'}${run.mode=='time'?' | '+Math.ceil(limit-run.time)+' s':''}${S.fps?' | FPS '+fps:''}`;
draw($('#mini'),8,gx*8-80,gz*8-80);saveT+=dt;if(saveT>5){saveT=0;Object.assign(run,{x:gx,z:gz,hp:G.hp});save()}}
function draw(cv,s,ox,oz){const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);const dot=(c,color,size=s)=>{if(!seen[Math.round(c[1])]?.[Math.round(c[0])])return;x.fillStyle=color;x.fillRect(c[0]*s-ox+(s-size)/2,c[1]*s-oz+(s-size)/2,size,size)};
for(let z=0;z<N;z++)for(let i=0;i<N;i++)dot([i,z],grid[z][i]?'#8f6bff':'#221b3a');G.chests.forEach(c=>c.m.visible&&dot(c.c,'#ffd34d',5));if(!G.run.got)dot(G.keyCell,'#fff',6);if(G.pz&&!G.run.solved)dot(G.pz,'#ff7ad9',6);dot(G.exit,'#3ee08f');
const p=G.me.position;dot([p.x/C,p.z/C],'#5ad1ff');if(G.abT>0&&S.abil==5)G.foes.forEach(f=>{x.fillStyle='#f44';x.fillRect(f.m.position.x/C*s-ox,f.m.position.z/C*s-oz,5,5)})}
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;frames++;if(now-fpsT>1000){fps=frames;frames=0;fpsT=now}if(mode=='pause'||mode=='end')return;t+=dt;Sound.music(t);apply();
const cm=W.cam,p=G.me.position;if(mode=='play')play(dt);
const night=G.abT>0&&S.abil==2&&mode=='play',dark=mode=='play'&&G.run.mode=='dark';W.amb.intensity=night?1.6:dark?.08:.55;W.scene.fog.near=4;W.scene.fog.far=!S.fog||night||cam==3?200:dark?18:40;
W.lamp.intensity=mode=='play'&&G.light?(dark?G.bat/100:1)*1.1:0;W.lamp.position.set(p.x,2.4,p.z);
const bx=Math.round(p.x/C)*C,bz=Math.round(p.z/C)*C;W.torches.forEach((l,i)=>{l.position.set(bx+(i%2?6:-6),2.6,bz+(i<2?6:-6));l.intensity=(dark?.25:.9)+(S.fx?Math.sin(t*9+i*2)*.15:0)});
G.keyM.rotation.y=t*2;G.door.children[0].material.color.set(G.run.got?0x3ee08f:0xb3261e);
if(mode=='menu'){const c=(N-1)*C/2;cm.position.set(c+Math.sin(t*.1)*22,15,c+Math.cos(t*.1)*22);cm.lookAt(c,0,c)}
else{const s=Math.sin(yaw),c=Math.cos(yaw);G.me.visible=cam!=0;
if(cam==0){cm.position.set(p.x,p.y+(G.crouch?1:1.7),p.z);cm.rotation.set(pitch,yaw,0,'YXZ')}else if(cam==3){cm.position.set(p.x,28,p.z+.1);cm.lookAt(p)}
else{const a=cam==2?yaw+Math.sin(t*.4)*.8:yaw;let d=0;while(d<4.5&&free(Math.round((p.x+Math.sin(a)*(d+.4))/C),Math.round((p.z+Math.cos(a)*(d+.4))/C)))d+=.2;cm.position.set(p.x+Math.sin(a)*d,p.y+2.4+(4.5-d)*.6+(cam==2?1.5:0),p.z+Math.cos(a)*d);cm.lookAt(p.x,p.y+1.3,p.z)}}
if(W.R.shadowMap.enabled!=!!S.shadow){W.R.shadowMap.enabled=!!S.shadow;W.lamp.castShadow=!!S.shadow;level.traverse(o=>{if(o.material)o.material.needsUpdate=true})}
W.R.render(W.scene,cm)}
let pct=0,entered=false;function enter(){if(entered)return;entered=true;clearInterval(iv);$('#load').hidden=true;show('menu')}
const iv=setInterval(()=>{pct+=2;$('#prog').style.width=$('#pct').textContent=pct+'%';if(pct>=100)enter()},50);
$('#skip').onclick=()=>{Sound.init();enter()};apply();backdrop();requestAnimationFrame(loop);

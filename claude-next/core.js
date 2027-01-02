(function(){
"use strict";
function $(i){return document.getElementById(i);}
var cv=$("c"),g=cv.getContext("2d"),menu=$("menu"),inp=$("k"),wrap=$("wrap"),pb=$("pause");
var FING={a:"左手小指",s:"左手無名指",d:"左手中指",f:"左手食指",j:"右手食指",k:"右手中指",l:"右手無名指",";":"右手小指"};
var COL={"左手小指":"#ff8fab","左手無名指":"#ffb347","左手中指":"#ffe45e","左手食指":"#8ce99a","右手食指":"#66d9e8","右手中指":"#91a7ff","右手無名指":"#d0a2f7","右手小指":"#ff8fab"};
var ROWS=["qwertyuiop","asdfghjkl;","zxcvbnm"];
var ZONE=["qaz","wsx","edc","rfvtgb","yhnujm","ik","ol","p;"];
var NAMES=["左手小指","左手無名指","左手中指","左手食指","右手食指","右手中指","右手無名指","右手小指"];
function fingerOf(c){for(var i=0;i<8;i++){if(ZONE[i].indexOf(c)>=0)return NAMES[i];}return "";}
var WORDS=[["cat","🐱","貓"],["dog","🐶","狗"],["sun","☀️","太陽"],["car","🚗","汽車"],["egg","🥚","蛋"],["apple","🍎","蘋果"],["book","📖","書"],["fish","🐟","魚"]];
var MODES={},REG={},ORDER=[];
window.LTR={get:function(id){return REG[id];},register:function(m){if(!REG[m.id])ORDER.push(m.id);REG[m.id]=m;MODES[m.id]=m.name;}};
var memory=null;
function fresh(){return {stars:0,items:[],letters:{},chordOk:0,chordTry:0,words:{},rt:0,rtn:0,runs:[],done:{},best:0,
set:{tempo:1,level:1,time:60,walls:0,len:10,speed:1,range:"home",word:"short",timed:0,chord:2,sound:1,cs:0}};}
function read(k){try{var r=window.localStorage.getItem(k);return r?JSON.parse(r):null;}catch(e){memory="x";return null;}}
function write(k,v){try{window.localStorage.setItem(k,JSON.stringify(v));}catch(e){memory="x";}}
function dataKey(id){return id===1?"ltr1":"ltr1_"+id;}
var P=read("ltr_players")||[],cur=null,cache={},D=fresh();
var AV=["🐰","🐱","🐶","🐼","🦊","🐸","🐯","🐵","🦁","🐨","🐷","🐤"];
function use(pl){
var o,k;cur=pl;
if(!cache[pl.id]){cache[pl.id]=fresh();o=read(dataKey(pl.id));for(k in o){cache[pl.id][k]=o[k];}}
D=cache[pl.id];
if(o&&o.set&&o.set.level===undefined)preset(1);
o=fresh().set;for(k in o){if(D.set[k]===undefined)D.set[k]=o[k];}
}
function preset(n){
var P3=[{speed:1,range:"home",cs:0,walls:0,timed:0,chord:2,reach:0},{speed:2,range:"am",cs:1,walls:1,timed:0,chord:2,reach:1},{speed:3,range:"all",cs:1,walls:2,timed:1,chord:3,reach:4}][n-1],k;
for(k in P3){D.set[k]=P3[k];}D.set.level=n;
}
function save(){if(cur)write(dataKey(cur.id),D);}
function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function players(){
S.mode=null;S.on=false;pb.style.display="none";
var b=P.map(function(pl){return ["<div style='font-size:110px;line-height:130px'>"+pl.av+"</div>"+esc(pl.name),function(){use(pl);home();}];});
if(P.length<4)b.push(["＋ 新玩家",function(){pickAvatar(null);},1]);
show("<h1 style='margin-top:60px'>👇 你是誰？</h1><p style='font-size:34px'>按鍵盤上的數字 1️⃣ 2️⃣</p>",b);
if(P.length)say("你是誰？按數字","zh-TW");
}
function pickAvatar(pl){
show("<h1>選一個可愛頭貼</h1><p>按數字，或用方向鍵加 Enter</p>",AV.map(function(a){return [a,function(){pickName(pl,a);},1];}));
}
function pickName(pl,av){
show("<h1>"+av+"</h1><p>打上暱稱（可不填），再按 Enter</p><input id='nm' type='text' maxlength='8' autocomplete='off' autocorrect='off' style='font-size:32px;width:320px;text-align:center'><br>",[["好了",function(){
var name=$("nm").value.replace(/^\s+|\s+$/g,""),id=1;
if(!pl){while(P.some(function(x){return x.id===id;}))id++;pl={id:id};P.push(pl);pl.name="玩家"+id;}
if(name)pl.name=name;
pl.av=av;write("ltr_players",P);use(pl);focusKey();home();
}]]);
try{var el=$("nm");el.value=pl?pl.name:"";el.focus();}catch(e){}
}
function removeAsk(){
show("<h1>確定刪除 "+esc(cur.name)+"？</h1><p>星星和紀錄都會清掉，無法復原。</p>",[["取消",parent],["確定刪除",function(){
try{window.localStorage.removeItem(dataKey(cur.id));}catch(e){}
delete cache[cur.id];P.splice(P.indexOf(cur),1);write("ltr_players",P);cur=null;D=fresh();players();},1]]);
}
var S={mode:null,on:false,i:0,total:10,t:null,x:1100,jy:0,vy:0,scroll:0,msg:"",msgT:0,streak:0,got:0,start:0,born:0,elapsed:0,err:0};
var held={},gotUp=false,last=0;

function say(w,lang){
if(!D.set.sound)return;
try{if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
window.speechSynthesis.cancel();var u=new window.SpeechSynthesisUtterance(w);u.lang=lang||"en-US";u.rate=lang?0.9:0.7;window.speechSynthesis.speak(u);}}catch(e){}
}
var lastPick="",lockUntil=0,ac=null;
function rnd(a){
var i,r,w=[],sum=0,x,list=a.length>1?a.filter(function(v){return v!==lastPick;}):a;
for(i=0;i<list.length;i++){r=D.letters[list[i]];x=r&&r[1]?1+3*(1-r[0]/r[1]):1;w.push(x);sum+=x;}
x=Math.random()*sum;
for(i=0;i<list.length-1;i++){x-=w[i];if(x<=0)break;}
lastPick=list[i];return list[i];
}
function audio(){
try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
if(!ac)ac=new C();if(ac.state==="suspended"&&ac.resume)ac.resume();}catch(e){}
return ac;
}
function sfx(notes,step){
if(!D.set.sound||!audio())return;
try{notes.forEach(function(f,i){
var o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*step;
o.type="triangle";o.frequency.value=f;
v.gain.setValueAtTime(0.25,t);v.gain.exponentialRampToValueAtTime(0.01,t+step*1.5);
o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+step*1.6);});}catch(e){}
}
function pool(){
var r=D.set.range;
if(r==="home")return "asdfjkl".split("");
if(r==="am")return "abcdefghijklm".split("");
return "abcdefghijklmnopqrstuvwxyz".split("");
}
function nextTarget(){
var t=REG[S.mode].next(S.i,{set:D.set,pool:pool,rnd:rnd,say:say,letters:D.letters});
t.n=0;S.t=t;S.bad="";
if(t.fade>0.5)say(fingerOf(t.keys[0]),"zh-TW");S.x=1100;S.born=Date.now();S.err=0;
S.intro=0;
if(t.word){
S.intro=S.born+2600;S.born=S.intro;
setTimeout(function(){if(S.t===t&&S.on&&S.mode)say(t.word[0]);},1400);
}
S.limit=!!t.timed;
}
var lastScore="";
function eapi(){return {now:S.elapsed,set:D.set,sfx:sfx,jump:jump,target:function(t){S.t=t;},add:function(){S.got++;D.stars++;},done:function(msg){S.mode=null;S.on=false;pb.style.display="none";show("<h1>"+msg+"</h1>",[["返回",parent]]);}};}
function start(m){
if(window.LTR_MAP&&window.LTR_MAP.on)window.LTR_MAP.leave();
S.mode=m;S.on=true;S.i=0;S.got=0;S.streak=0;S.elapsed=0;S.jy=0;S.vy=0;S.total=9999;
held={};lockUntil=0;menu.style.display="none";pb.style.display=m?"block":"none";focusKey();
if(m&&REG[m].free){S.t=null;S.msg="👉 按按看！";S.msgT=99999;}else{S.t=null;S.msgT=0;if(m&&REG[m].engine)REG[m].engine.start(eapi());else if(m)nextTarget();}
}
function focusKey(){try{inp.value="";inp.focus();}catch(e){}}
function jump(){if(S.jy===0){S.vy=17;sfx([392,784],0.08);}}
function cheer(s){S.msg=s;S.msgT=70;}
function record(c,ok){var r=D.letters[c]||(D.letters[c]=[0,0]);r[1]++;if(ok)r[0]++;}
function success(){
var t=S.t;
D.rt+=Date.now()-S.born;D.rtn++;
if(t.word)D.words[t.word[0]]=1;
sfx([523,659,784],0.1);S.mood=1;S.moodT=Date.now()+900;S.streak++;if(S.streak>D.best)D.best=S.streak;
S.got++;D.stars+=1+(t.bonus||0);jump();S.t=null;S.i++;
cheer(rnd(["👍 好棒！","🎉 太棒了！","🌟 好厲害！","👏 做到了！"]));
save();
setTimeout(nextWhenReady,900);
}
function nextWhenReady(){
if(S.t||!S.mode||REG[S.mode].free)return;
if(!S.on){setTimeout(nextWhenReady,400);return;}
if(S.elapsed>=D.set.time*1000)finish();else nextTarget();
}
function logRun(){
if(!S.mode)return;
D.runs.unshift([MODES[S.mode],Math.round(S.elapsed/1000),S.got]);D.runs=D.runs.slice(0,8);save();
}
function finish(){
D.done[S.mode]=(D.done[S.mode]||0)+1;logRun();
sfx([523,659,784,1047,784,1047],0.13);var m=S.mode;S.mode=null;S.on=false;pb.style.display="none";
if(m!=="calib"){
if(!D.today||D.today.d!==today())D.today={d:today(),m:{}};
D.today.m[m==="drum"?"rhythm":m]=1;save();
}
var en=REG[m].engine;lastScore=en?en.score():"";
if(en&&m!=="calib"){if(en.points()>(D.hi||0)){D.hi=en.points();lastScore+="　🏆 新紀錄！";save();}else lastScore+="　最高 "+(D.hi||0);}
if(m!=="free"&&S.got>0){gift(m);return;}
show("<h1>🎈 玩好了！</h1>"+(lastScore?"<p>"+lastScore+"</p>":""),[["🗺 回地圖",home],["🔁 再玩一次",function(){start(m);}]]);
}
function press(c){
var t=S.t;
if(!S.on)return;
if(S.mode&&REG[S.mode].engine){REG[S.mode].engine.hit(c,eapi());return;}
if(S.mode&&REG[S.mode].free){jump();D.stars++;cheer(c.toUpperCase()+" ⭐");say(c);save();return;}
if(!t)return;
if(t.chord){chordCheck(c);return;}
var want=t.keys[t.n],now=Date.now();
if(t.beat){
if(c!==want){S.bad=c;S.badT=now+800;cheer("✋ 找 "+want.toUpperCase());}
else if(t.at!==undefined&&Math.abs(S.elapsed-t.at)<=450){record(want,true);t.n++;success();}
else cheer("👂 聽鼓聲～");
return;
}
if(now<S.intro)return;
if(now<lockUntil){lockUntil=Math.max(lockUntil,now+600);return;}
if(c===want){
record(want,true);t.n++;
if(t.n>=t.keys.length){if(t.word)say(t.word[0]);success();}else if(t.word){sfx([392,784],0.08);}
}else{
record(want,false);S.mood=2;S.moodT=Date.now()+1200;S.bad=c;S.badT=Date.now()+1200;if(t.fade!==undefined)t.fade=1;S.streak=0;S.err++;
lockUntil=now+1200;sfx([220,185],0.15);
cheer("✋ 找 "+want.toUpperCase());
say("用"+fingerOf(want),"zh-TW");
}
}
function chordCheck(c){
var t=S.t,i,h,min=1e15,max=0;
if(t.keys.indexOf(c)<0){S.bad=c;S.badT=Date.now()+1200;D.chordTry++;S.streak=0;cheer("看看亮起來的按鍵喔");return;}
for(i=0;i<t.keys.length;i++){
h=held[t.keys[i]];
if(!h){cheer("按住不放，再按下一個！");return;}
min=Math.min(min,h.t0);max=Math.max(max,h.t0);
}
if(!gotUp&&max-min>400){held={};cheer("請同時按下喔");return;}
D.chordTry++;D.chordOk++;success();held={};
}
function keyName(e){
var n=e.keyCode||e.which;
if(e.target&&e.target.id==="nm"){if(n===13){e.preventDefault();if(nav[0])nav[0].onclick();}return;}
if(n>=65&&n<=90)return String.fromCharCode(n+32);
if(n===186||n===59)return ";";
return "";
}
function down(c){
var now=Date.now(),h=held[c];
if(h&&now-h.t<600){h.t=now;return;}
held[c]={t0:now,t:now};press(c);
}
var seen=0;
document.addEventListener("keydown",function(e){
if(e.metaKey||e.ctrlKey)return;
var n=e.keyCode||e.which;
if(window.LTR_MAP&&window.LTR_MAP.on){if(window.LTR_MAP.down(n))e.preventDefault();return;}
if(menu.style.display!=="none"){if(e.target&&/SELECT|TEXTAREA/.test(e.target.tagName))return;if(menuKey(n))e.preventDefault();return;}
if(n===27||n===13){e.preventDefault();if(pb.style.display!=="none")pb.onclick();return;}
var c=keyName(e);
if(c){e.preventDefault();seen=Date.now();down(c);}
},false);
document.addEventListener("keypress",function(e){
if(e.target&&(e.target.id==="nm"||e.target.tagName==="TEXTAREA"))return;
var c=String.fromCharCode(e.charCode||e.which).toLowerCase();
if(Date.now()-seen>50&&/^[a-z;:]$/.test(c)){down(c===":"?";":c);}
},false);
document.addEventListener("keyup",function(e){if(window.LTR_MAP&&window.LTR_MAP.on)window.LTR_MAP.up(e.keyCode||e.which);var c=keyName(e);if(c){gotUp=true;delete held[c];}inp.value="";},false);
window.addEventListener("blur",function(){held={};},false);

var nav=[],sel=0,unlocked=false;
var walker=null,lastSel=1;
function mark(){
nav.forEach(function(el,i){el.style.outline=i===sel?"8px solid #e8467c":"none";if(!el.pos)el.style.webkitTransform=el.style.transform=i===sel?"scale(1.12)":"none";});
var p=nav[sel]&&nav[sel].pos;
if(walker&&p){walker.style.left=(p[0]+p[2]/2-35)+"px";walker.style.top=(p[1]-48)+"px";}
}
function step(n){
var a=nav[sel].pos,best=-1,bs=1e9;
nav.forEach(function(el,i){
var b=el.pos,dx=b[0]+b[2]/2-a[0]-a[2]/2,dy=b[1]+b[3]/2-a[1]-a[3]/2;
var main=n===37?-dx:n===39?dx:n===38?-dy:dy,side=(n===37||n===39)?Math.abs(dy):Math.abs(dx),sc=main+side*2;
if(i!==sel&&main>30&&sc<bs){bs=sc;best=i;}
});
if(best>=0){sel=best;mark();}
}
function show(html,btns){
if(window.LTR_MAP&&window.LTR_MAP.on)window.LTR_MAP.leave();
menu.innerHTML=html;menu.style.display="block";menu.scrollTop=0;nav=[];sel=0;walker=null;
btns.forEach(function(b){
var el=document.createElement("button");el.innerHTML=b[0];if(b[2])el.className="w";
el.onclick=b[1];menu.appendChild(el);
if(b[3]){el.pos=b[5]?null:b[3];el.style.cssText="position:absolute;margin:0;padding:4px;min-width:0;overflow:hidden;font-size:28px;border-radius:40px;background:"+b[4]+";left:"+b[3][0]+"px;top:"+b[3][1]+"px;width:"+b[3][2]+"px;height:"+b[3][3]+"px";}
if(b[1]!==parent){nav.push(el);if(!b[5])el.innerHTML=(nav.length%10)+". "+b[0];}
});
mark();
}
function menuKey(n){
var d=n===48||n===96?9:n>=97?n-97:n-49;
if(d>=0&&d<nav.length){nav[d].onclick();return true;}
if(n===13||n===32){if(nav[sel])nav[sel].onclick();return true;}
if(n>=37&&n<=40&&nav.length){if(nav[sel].pos){step(n);return true;}sel=(sel+(n<39?nav.length-1:1))%nav.length;mark();return true;}
return false;
}
document.addEventListener("click",function(e){
if(e&&e.target&&/SELECT|OPTION|INPUT|TEXTAREA/.test(e.target.tagName))return;
var nm=$("nm");if(nm){nm.focus();}else{focusKey();}
if(!unlocked){unlocked=true;say(" ");sfx([1],0.05);}
audio();
},false);
var GIFTS=["🌱","🏠","🐣","🌷","🐛","🐶","🐱","🐰","⛲","🎡","🎠","🚀","🎈","🌈"];
function land(list,size){return "<div style='font-size:"+size+"px;line-height:1.3'>"+(list.join(" ")||"🌱")+"</div>";}
var played=0;
function home(){
S.mode=null;S.on=false;pb.style.display="none";
if(played>=900000){
played=0;say("玩好久了，讓眼睛休息一下吧","zh-TW");
show("<div style='font-size:150px;margin-top:60px'>"+cur.av+"🥱💤</div><h1>休息一下吧</h1>",[["😊 好",home]]);return;
}
show("",[]);
if(D.pending){window.LTR_ISLAND.place(ctx(),D.pending,home);return;}
var got=window.LTR_STICKERS.fresh(D);
if(got.length){
save();sfx([523,659,784,1047],0.14);say("你拿到新貼紙了","zh-TW");
show("<h1 style='margin-top:60px'>🎉 新貼紙！</h1><div style='font-size:110px'>"+got.map(function(s){return s[1];}).join(" ")+"</div>",[["😊 收下（⏎）",home]]);return;
}
var info={finger:["✋","手指村",150,200],chord:["🤝","雙手橋",150,360],letter:["🔤","字母森林",150,520],word:["🏃","跑酷城",874,200],speed:["⚡","閃電山",874,360],free:["🎈","氣球樂園",874,520],mix:["🌀","混合港",512,520],rhythm:["🥁","節奏島",340,520]};
var list=[{icon:"🏠",name:"我的家",x:512,y:300,go:island}];
ORDER.forEach(function(m){var c=info[m];if(c)list.push({done:!!(D.today&&D.today.d===today()&&D.today.m[m]),icon:c[0],name:c[1],x:c[2],y:c[3],go:function(){enter(m);}});});
list.push({icon:"👥",name:"換玩家",x:512,y:150,go:players});
list.push({icon:"📒",name:"貼紙簿",x:690,y:520,go:book});
window.LTR_MAP.open({box:menu,items:window.LTR_ISLAND.all(D),places:list,avatar:cur.av,title:cur.av+" "+esc(cur.name)+"　⭐ "+D.stars,adult:parent,say:function(t){say(t,"zh-TW");}});
}
function ctx(){return {say:function(t){say(t,"zh-TW");},show:show,menu:menu,D:D,save:save,sfx:sfx,home:home,name:esc(cur.name)};}
function island(){lastSel=0;window.LTR_ISLAND.view(ctx());}
var UNLOCK=[[50,"🐼"],[150,"🐘"],[300,"🏯"],[500,"🐳"],[700,"🚁"],[1000,"🦄"]];
function gift(m){
var open=UNLOCK.filter(function(u){return D.stars>=u[0];}).map(function(u){return u[1];});
var fresh1=open.slice(D.seen||0),pool=GIFTS.concat(open),three=fresh1.slice(-2),g,next=UNLOCK[open.length];
while(three.length<3){g=rnd(pool);if(three.indexOf(g)<0)three.push(g);}
if(fresh1.length){D.seen=open.length;save();sfx([523,659,784,1047,1319,1568],0.14);say("新朋友來了","zh-TW");}
var head=fresh1.length?"<h1>🎊 解鎖 "+fresh1.join(" ")+" 🎊</h1>":"<h1>🎉 過關了！</h1>";
head+="<p style='font-size:40px'>🎁 1️⃣ 2️⃣ 3️⃣　"+(next?"⭐ "+D.stars+" / "+next[0]+" → ❓":"⭐ "+D.stars)+"</p>";
if(!fresh1.length)say("過關了，選一個禮物","zh-TW");
if(lastScore)head+="<p>"+lastScore+"</p>";
show(head,three.map(function(x){
var h=window.LTR_ISLAND.hint(D,x);
return ["<span style='font-size:80px'>"+x+"</span><br><span style='font-size:22px'>"+(h||"&nbsp;")+"</span>",function(){D.pending=x;save();window.LTR_ISLAND.place(ctx(),x,function(){start(m);});}];
}));
}
var demoTimer=null;
function demo(m){
var tip={chord:["F J","兩隻手，一起按住"],rhythm:["F","聽鼓聲，圈圈到了就按"],drum:["F","聽鼓聲，圈圈到了就按"],word:["C","照順序，一個一個按"],free:["A","喜歡哪個就按哪個"]}[m]||["F","看到哪個字母，就按哪個"];
var down=false;
D.demo=D.demo||{};D.demo[m]=1;save();
show("<h1 style='font-size:44px'>"+tip[1]+"</h1><div id='dm' style='height:250px'></div>",[["▶ 我會了（⏎）",function(){clearInterval(demoTimer);if(m==="rhythm"||m==="drum")songPick(m);else start(m);}]]);
say(tip[1],"zh-TW");
clearInterval(demoTimer);
demoTimer=setInterval(function(){
var el=$("dm");if(!el||menu.style.display==="none"){clearInterval(demoTimer);return;}
down=!down;
el.innerHTML="<div style='font-size:80px;height:100px;padding-top:"+(down?40:0)+"px'>👇</div>"+tip[0].split(" ").map(function(c){return "<span style='display:inline-block;width:100px;height:100px;line-height:100px;margin:0 20px;font-size:60px;font-weight:bold;border-radius:18px;border:4px solid #17324d;background:"+(down?"#8ce99a":"#fff")+"'>"+c+"</span>";}).join("");
},600);
}
function enter(m){
if(!(D.demo&&D.demo[m]))demo(m);
else if(m==="rhythm")rhythmPick();
else start(m);
}
function songPick(m){
show("<h1>🎵 選一首歌</h1>",[["⭐","小星星"],["🐯","兩隻老虎"],["🐑","小綿羊"],["🌉","倫敦鐵橋"],["🔔","鈴兒響"]].map(function(x,i){
return ["<div style='font-size:90px'>"+x[0]+"</div>"+x[1],function(){window.LTR_SONG=i;start(m);}];
}));
}
function rhythmPick(){
show("<h1>🥁 節奏島</h1>",[["<div style='font-size:90px'>🥁</div>敲鼓",function(){songPick("drum");}],["<div style='font-size:90px'>🏃</div>跑酷",function(){songPick("rhythm");}],["🗺 回地圖",home]]);
}
function book(){
var cells=window.LTR_STICKERS.list.map(function(s){
var on=D.stk&&D.stk[s[0]];
return "<div style='display:inline-block;width:160px;height:170px;margin:10px;background:"+(on?"#fff":"#dde8ee")+";border-radius:28px;vertical-align:top'><div style='font-size:80px;line-height:110px;opacity:"+(on?1:0.2)+"'>"+s[1]+"</div><div style='font-size:28px'>"+(on?"✅":s[2])+"</div></div>";
}).join("");
show("<h1 style='font-size:40px;margin:10px'>📒 "+esc(cur.name)+" 的貼紙</h1><div style='margin:0 40px'>"+cells+"</div>",[["🗺 回地圖（⏎）",home]]);
}
function levelList(){
var b=ORDER.filter(function(m){return m!=="calib";}).map(function(m){return [MODES[m],function(){start(m);}];});
b.push(["鍵盤測試",test,1],["返回",parent,1]);
show("<h1>直接選關卡</h1>",b);
}
function hush(){try{if(window.speechSynthesis)window.speechSynthesis.cancel();}catch(e){}}
function pause(){
if(!S.mode||!S.on)return;
hush();
S.on=false;held={};
show("<h1 style='font-size:90px'>⏸</h1>",[["<div style='font-size:90px'>▶️</div>繼續",function(){menu.style.display="none";S.on=true;focusKey();}],["<div style='font-size:90px'>🔁</div>重來",function(){start(S.mode);}],["<div style='font-size:90px'>🗺</div>地圖",function(){logRun();home();}]]);
}
pb.onclick=pause;
function test(){
start(null);pb.style.display="block";S.on=false;
menu.style.display="none";S.msg="同時按住幾個鍵，亮起的就是有偵測到。按 Enter 離開";S.msgT=99999;
pb.innerHTML="離開";pb.onclick=function(){pb.innerHTML="暫停";pb.onclick=pause;S.msgT=0;home();};
}
function opt(k,label,list){
return "<p>"+label+" <select id='o_"+k+"'>"+list.map(function(x){return "<option value='"+x[0]+"'"+(String(D.set[k])===String(x[0])?" selected":"")+">"+x[1]+"</option>";}).join("")+"</select></p>";
}
function note(t){return "<p style='font-size:17px;margin:0 0 10px;color:#456'>"+t+"</p>";}
function readOpts(names){
var changed=false;
names.forEach(function(n){var el=$("o_"+n),v;if(!el)return;v=el.value;v=isNaN(Number(v))?v:Number(v);if(D.set[n]!==v){D.set[n]=v;changed=true;}});
return changed;
}
function area(value){
var el=$("bk");el.value=value;
el.style.cssText="width:800px;height:240px;font-size:14px;-webkit-user-select:text;user-select:text";
return el;
}
function backupScreen(){
var o={app:"ltr",players:P,data:{},lag:0};
save();
P.forEach(function(pl){o.data[pl.id]=cache[pl.id]||read(dataKey(pl.id))||fresh();});
try{o.lag=Number(window.localStorage.getItem("ltr_offset"))||0;}catch(e){}
show("<h1>💾 備份</h1><p>長按文字框 → 全選 → 拷貝，貼到備忘錄保存。</p><textarea id='bk' readonly></textarea><br>",[["返回",parent],["📥 從備份還原",restoreScreen,1]]);
area(JSON.stringify(o));
}
function restoreScreen(){
show("<h1>📥 還原</h1><p id='bkm'>把備份文字貼在下面。</p><textarea id='bk'></textarea><br>",[["返回",parent],["下一步",function(){
var o=window.LTR_BACKUP.check($("bk").value,AV);
if(!o){$("bkm").innerHTML="❌ 看不懂這段文字，請確認整段都有貼上。";return;}
restoreAsk(o);
},1]]);
area("");
}
function restoreAsk(o){
show("<h1>確定還原？</h1><p>目前這台裝置的玩家和紀錄會被取代。</p><p>"+o.players.map(function(p){return p.av+" "+esc(p.name)+" ⭐"+Number(o.data[p.id].stars);}).join("　")+"</p>",[["取消",parent],["確定還原",function(){
[1,2,3,4].forEach(function(i){try{window.localStorage.removeItem(dataKey(i));}catch(e){}});
o.players.forEach(function(p){write(dataKey(p.id),o.data[p.id]);});
write("ltr_players",o.players);
try{window.localStorage.setItem("ltr_offset",Number(o.lag)||0);}catch(e){}
P=o.players;cache={};cur=null;D=fresh();players();
},1]]);
}
function today(){var d=new Date();return d.getFullYear()+"-"+d.getMonth()+"-"+d.getDate();}
function parent(){
var levels=[[1,"剛開始"],[2,"熟悉中"],[3,"挑戰"]];
if(!D.set.level)levels.push([0,"自訂"]);
var h="<h1>家長專區："+esc(cur.name)+"</h1>";
h+=opt("time","每一關玩多久",[[30,"30 秒"],[60,"1 分鐘"],[120,"2 分鐘"],[180,"3 分鐘"]])+note("時間到了，打完眼前這一題就過關。");
h+=opt("level","孩子的程度",levels)+note("剛開始：只用中間一排，慢慢來。熟悉中：字母變多。挑戰：全部字母、限時。");
h+=opt("sound","聲音",[[1,"開"],[0,"關"]]);
function keep(){var old=D.set.level;readOpts(["time","sound","level"]);if(D.set.level&&D.set.level!==old)preset(D.set.level);save();}
show(h,[["儲存並返回",function(){keep();home();}],["🎯 對拍校正",function(){keep();start("calib");},1],["💾 備份還原",function(){keep();backupScreen();},1],["直接選關卡",function(){keep();levelList();},1],["學習紀錄",function(){keep();report();},1],["進階設定",function(){keep();advanced();},1],["改暱稱／頭貼",function(){pickAvatar(cur);},1],["刪除這位玩家",removeAsk,1]]);
}
function advanced(){
var h="<h1>進階設定</h1>"+note("平常不用調整。改過之後，程度會顯示「自訂」。");
h+=opt("tempo","節奏島速度",[[1,"慢"],[2,"中"],[3,"快"]]);
h+=opt("speed","跑步速度",[[1,"慢"],[2,"中"],[3,"快"]]);
h+=opt("reach","手指練習的按鍵",[[0,"中間一排（自動增加）"],[1,"加上 E I"],[2,"再加 R U T Y"],[3,"再加 Q W O P"],[4,"全部字母"]]);
h+=opt("range","字母關出哪些字母",[["home","中間一排"],["am","A 到 M"],["all","A 到 Z"],["abc","照順序 A 到 J"]]);
h+=opt("cs","出現小寫字母",[[1,"開"],[0,"關"]]);
h+=opt("walls","長單字（5 個字母以上）",[[0,"不出現"],[1,"偶爾"],[2,"常常"]]);
h+=opt("timed","字母和單字要限時",[[0,"關"],[1,"開"]]);
h+=opt("chord","雙手合作最多同時按",[[2,"兩鍵"],[3,"三鍵"],[4,"四鍵"]]);
show(h,[["儲存",function(){if(readOpts(["tempo","speed","reach","range","cs","walls","timed","chord"]))D.set.level=0;save();parent();}]]);
}
function report(){
var k,r,good=[],more=[],fresh1=[],h="<h1>"+esc(cur.name)+" 的學習紀錄</h1>";
for(k in D.letters){
r=D.letters[k];
(r[1]<5?fresh1:r[0]/r[1]>=0.8?good:more).push(k.toUpperCase());
}
h+="<p>😀 已經熟悉："+(good.join(" ")||"還沒有")+"</p><p>💪 還要多練："+(more.join(" ")||"目前沒有")+"</p><p>🌱 剛接觸："+(fresh1.join(" ")||"沒有")+"</p>";
h+="<p>📖 打過的單字："+Object.keys(D.words).length+" 個　⭐ "+D.stars+"</p>";
h+="<table><tr><th>最近玩的</th><th>秒</th><th>完成題數</th></tr>"+D.runs.map(function(x){return "<tr><td>"+x[0]+"</td><td>"+x[1]+"</td><td>"+x[2]+"</td></tr>";}).join("")+"</table>";
var ZN=["左手小指","左手無名指","左手中指","左手食指","右手食指","右手中指","右手無名指","右手小指"],F=[],hand=[[0,0],[0,0]],i,x,pct=function(a){return a[1]?Math.round(100*a[0]/a[1])+"%":"－";};
for(i=0;i<8;i++)F.push([0,0]);
for(k in D.letters){x=ZN.indexOf(fingerOf(k));if(x<0)continue;r=D.letters[k];F[x][0]+=r[0];F[x][1]+=r[1];hand[x<4?0:1][0]+=r[0];hand[x<4?0:1][1]+=r[1];}
h+="<table><tr><th>手指（依按鍵推算）</th><th>練習次數</th><th>正確率</th></tr><tr><th>左手合計</th><th>"+hand[0][1]+"</th><th>"+pct(hand[0])+"</th></tr><tr><th>右手合計</th><th>"+hand[1][1]+"</th><th>"+pct(hand[1])+"</th></tr>";
for(i=0;i<8;i++)h+="<tr><td>"+ZN[i]+"</td><td>"+F[i][1]+"</td><td>"+pct(F[i])+"</td></tr>";
h+="</table>";
if(memory)h+="<p>此瀏覽器無法儲存，關閉頁面後紀錄會消失。</p>";
show(h,[["返回",parent]]);
}

function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
var IMG={};
function loadImages(){
(window.LTR_IMAGES||[]).forEach(function(name){
if(!window.Image)return;
(window.LTR_WORDS||[]).forEach(function(w){
if(w[0]!==name)return;
var im=new window.Image();im.onload=function(){IMG[w[1]]=im;};im.src=name+".png";
});
});
}
function text(s,x,y,size,c){
if(IMG[s]){g.drawImage(IMG[s],x-size/2,y-size/2,size,size);return;}g.fillStyle=c||"#17324d";g.font="bold "+size+"px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(s,x,y);}
function draw(n){
var i,x,t=S.t,run=Math.sin(n/70);
var M=S.mode&&REG[S.mode];
if(M){box(0,0,1024,660,"#bfe8ff");(M.draw||window.LTR_ROAD)(g,{mood:Date.now()<S.moodT?S.mood:0,now:S.elapsed,beat:S.t&&S.t.beat?{pulse:1-(S.elapsed%S.t.beat)/S.t.beat,ready:S.t.at!==undefined&&Math.abs(S.elapsed-S.t.at)<=450}:null,frac:Math.min(1,S.elapsed/(D.set.time*1000)),id:S.mode,t:t,x:S.x,jy:S.jy,free:!!M.free,held:held,got:S.got,total:S.total,av:cur?cur.av:"🐰",box:box,circle:circle,text:text});}else{
box(0,0,1024,660,"#bfe8ff");circle(900,110,45,"#ffd23f");
for(i=0;i<5;i++){x=((i*300-S.scroll*0.3)%1500+1500)%1500-200;circle(x,370,150,"#a5dcae");}
for(i=0;i<8;i++){x=((i*170-S.scroll*0.7)%1360+1360)%1360-100;box(x-6,310,12,65,"#9a6b45");circle(x,295,35,"#4fb477");}
box(0,372,1024,58,"#e9b872");box(0,372,1024,10,"#5fbf5f");
for(i=0;i<12;i++){x=((i*100-S.scroll)%1200+1200)%1200-80;box(x,405,35,7,"#c99455");}
var y=332-S.jy,leg=S.jy?0:run*14;
circle(160+leg,y+36,13,"#f4f4f4");circle(200-leg,y+36,13,"#f4f4f4");
circle(175,y,36,"#fff");box(150,y-12,55,10,"#ff5964");
text(cur?cur.av:"🐰",192,y-42,72);
if(D.stars>=20)text(D.stars>=100?"👑":D.stars>=50?"🎩":"🎀",192,y-90,34);
if(t){
box(S.x-28,315,56,58,"#8d6e63");box(S.x-36,307,72,16,"#a1887f");
var want=t.keys[t.n]||t.keys[0];
if(t.word){
text(t.word[1],512,85,90);text(t.word[2],512,158,28);
for(i=0;i<t.keys.length;i++){x=512+(i-(t.keys.length-1)/2)*75;box(x-32,185,64,70,i<t.n?"#8ce99a":i===t.n?"#ffd23f":"#fff");text(t.keys[i].toUpperCase(),x,222,48);}
}else if(t.chord){
text("兩手一起按住",512,75,32);
for(i=0;i<t.keys.length;i++){x=512+(i-(t.keys.length-1)/2)*120;box(x-52,115,104,104,held[t.keys[i]]?"#8ce99a":COL[FING[t.keys[i]]]);text(t.keys[i].toUpperCase(),x,170,70);}
}else{
circle(512,155,90,"#fff");text(t.lower?t.keys[0]:t.keys[0].toUpperCase(),512,160,120);
if(FING[want])text(FING[want],512,275,30);
}
text(S.got+" / "+S.total+" ⭐",90,40,30);
}
}
if(S.mode&&S.t&&S.t.word&&Date.now()<S.intro){
var w=S.t.word;
circle(512,215,190,"#fff");text(w[1],512,170,180);
text(w[0].toUpperCase(),512,305,64,"#e8467c");text(w[2],512,362,32);text("👂",745,215,70);
}
if(S.msgT>0){text(S.msg,M?870:512,M?150:t?290:120,32,"#8a2846");S.msgT--;}
box(0,430,1024,230,"#eef8ff");
ROWS.forEach(function(row,r){
for(var j=0;j<row.length;j++){
var c=row.charAt(j),kx=170+j*70+r*25,ky=442+r*70;
var lit=t&&(t.chord?t.keys.indexOf(c)>=0:t.keys[t.n]===c);
box(kx,ky,62,62,c===S.bad&&Date.now()<S.badT?"#e03131":held[c]?"#2f9e44":lit?COL[fingerOf(c)]:"#fff");
g.strokeStyle=lit?"#17324d":COL[fingerOf(c)];g.lineWidth=lit?6:3;g.strokeRect(kx,ky,62,62);
text(c.toUpperCase(),kx+31,ky+32,30);
if(c==="f"||c==="j")box(kx+20,ky+50,22,4,"#17324d");
}
});
hands(t);
}
function hands(t){
var h,j,i,x,len,on,up,lit=[];
if(t&&!(t.fade<0.3))(t.chord?t.keys:[t.keys[t.n]||t.keys[0]]).forEach(function(c){lit.push(NAMES.indexOf(fingerOf(c)));});
for(h=0;h<2;h++){
x=h?905:25;
for(j=0;j<4;j++){
i=h*4+j;on=lit.indexOf(i)>=0;len=(h?[65,75,65,45]:[45,65,75,65])[j];
up=on?8+Math.sin(Date.now()/150)*5:0;
box(x+j*26,545-len-up,22,len+up,on?COL[NAMES[i]]:"#ffd9b8");
circle(x+j*26+11,545-len-up,11,on?COL[NAMES[i]]:"#ffd9b8");
}
box(x,540,100,50,"#ffd9b8");box(h?x-20:x+100,548,24,30,"#ffd9b8");
}
}
var gear=document.createElement("div");
gear.innerHTML="⚙";
gear.style.cssText="position:absolute;right:12px;top:80px;width:58px;height:52px;line-height:52px;text-align:center;font-size:32px;background:#fff;border-radius:16px;display:none;cursor:pointer";
wrap.appendChild(gear);window.LTR_GEAR=gear;
var DEF={
time:["每一關玩多久",[[30,"30 秒"],[60,"1 分鐘"],[120,"2 分鐘"],[180,"3 分鐘"]]],
sound:["聲音",[[1,"開"],[0,"關"]]],
speed:["跑步速度",[[1,"慢"],[2,"中"],[3,"快"]]],
reach:["手指練習的按鍵",[[0,"中間一排（自動增加）"],[1,"加上 E I"],[2,"再加 R U T Y"],[3,"再加 Q W O P"],[4,"全部字母"]]],
range:["出哪些字母",[["home","中間一排"],["am","A 到 M"],["all","A 到 Z"],["abc","照順序 A 到 J"]]],
cs:["出現小寫字母",[[1,"開"],[0,"關"]]],
walls:["長單字",[[0,"不出現"],[1,"偶爾"],[2,"常常"]]],
timed:["限時",[[0,"關"],[1,"開"]]],
chord:["最多同時按",[[2,"兩鍵"],[3,"三鍵"],[4,"四鍵"]]],
tempo:["節奏速度",[[1,"慢"],[2,"中"],[3,"快"]]],
style:["玩法",[["drum","敲鼓"],["rhythm","跑酷"]]],
song:["歌曲",[[0,"小星星"],[1,"兩隻老虎"],[2,"小綿羊"],[3,"倫敦鐵橋"],[4,"鈴兒響"]]]
};
var PICK={finger:["reach","speed"],chord:["chord","speed"],letter:["range","cs","timed","speed"],word:["walls","timed","speed"],speed:["range","speed"],rhythm:["style","song","tempo"],drum:["style","song","tempo"],mix:["reach","range","cs","walls","chord","speed"],free:[]};
function modeSettings(){
var m=S.mode;if(!m||!S.on)return;
S.on=false;held={};
var names=["time","sound"].concat(PICK[m]||[]);
D.set.style=m;D.set.song=window.LTR_SONG||0;
var btns=[["▶ 不改，繼續玩",function(){menu.style.display="none";S.on=true;focusKey();}],["✔ 儲存並重新開始",function(){
var next=D.set.style,before=JSON.stringify(PICK[m]||[]),old=(PICK[m]||[]).map(function(n){return D.set[n];}).join();
readOpts(names);
if((PICK[m]||[]).map(function(n){return D.set[n];}).join()!==old&&m!=="rhythm"&&m!=="drum")D.set.level=0;
if(m==="rhythm"||m==="drum"){window.LTR_SONG=D.set.song;next=D.set.style;}else next=m;
save();logRun();start(next);
}]];
if(m==="rhythm"||m==="drum")btns.push(["🎯 對拍校正",function(){logRun();start("calib");},1]);
show("<h1 style='font-size:40px'>⚙ "+MODES[m]+" 設定</h1>"+names.map(function(n){return opt(n,DEF[n][0],DEF[n][1]);}).join(""),btns);
}
gear.onclick=modeSettings;
function loop(){
gear.style.display=S.mode&&S.on&&S.mode!=="calib"&&menu.style.display==="none"?"block":"none";
var now=Date.now(),dt=Math.min(50,now-(last||now)),k=dt/16.7,v;last=now;
if(S.on&&S.mode){
S.elapsed+=dt;played+=dt;
if((REG[S.mode].free||REG[S.mode].engine)&&S.elapsed>=D.set.time*1000){finish();}
else if(REG[S.mode].engine){REG[S.mode].engine.update(eapi());}v=D.set.speed*2.2*k;
if(S.t){
if(!S.mode||REG[S.mode].engine){}
else if(S.t.beat){
var P=S.t.beat,left;
if(S.t.at===undefined)S.t.at=(Math.ceil(S.elapsed/P)+2)*P;
if(S.elapsed>S.t.at+450){S.t.at+=P*2;cheer("🥁 下一拍再來");}
left=S.t.at-S.elapsed;
S.x=330+770*Math.max(0,Math.min(1,left/(P*2)));
if(left>0)S.scroll+=v*2;
if(Math.floor(S.elapsed/P)!==Math.floor((S.elapsed-dt)/P))sfx([110],0.14);
}
else if(Date.now()<S.intro){}
else if(S.x>330){S.x-=v*(S.limit?1:2.2);S.scroll+=v*2;}
else if(S.limit){S.x-=v;S.scroll+=v*2;if(S.x<230){S.streak=0;cheer("沒關係，再來一次！");S.x=1100;S.t.n=0;}}
}else{S.scroll+=v*2;S.x-=v*5;}
if(S.jy>0||S.vy>0){S.jy+=S.vy*k;S.vy-=0.9*k;if(S.jy<=0){S.jy=0;S.vy=0;}}
}
if(menu.style.display==="none")draw(now);
window.requestAnimationFrame(loop);
}
function fit(){
var s=Math.min(window.innerWidth/1024,window.innerHeight/660);
var tr="translate(-512px,-330px)",full="scale("+s+")";
wrap.style.webkitTransformOrigin="512px 330px";wrap.style.transformOrigin="512px 330px";
wrap.style.webkitTransform=tr+" "+full;wrap.style.transform=tr+" "+full;
}
window.addEventListener("resize",fit,false);
window.addEventListener("orientationchange",function(){setTimeout(fit,300);},false);
cv.onclick=focusKey;
window.addEventListener("load",function(){loadImages();fit();players();loop();},false);
})();

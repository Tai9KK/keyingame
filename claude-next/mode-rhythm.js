(function(){
var NOTE={C:262,D:294,E:330,F:349,G:392,A:440};
var SONG=("CCGGAAG-FFEEDDC-"+"CDECCDECEFG-EFG-"+"EDCDEEE-DDD-EGG-"+"GAGFEFG-DEF-EFG-"+"EEE-EEE-EGCDE---").split("");
var PAT=["f","j","f","j","f","f","j","j"],st={},plays=0;
function B(set){return [900,720,600][(set.tempo||1)-1];}
function note(k,b){return {keys:[PAT[k%8]],n:0,k:k,time:(4+2*k)*b,hit:0};}
function lag(){try{return Number(window.localStorage.getItem("ltr_offset"))||0;}catch(e){return window.LTR_LAG||0;}}
function judge(text,a){st.text=text;st.textAt=a.now;}
var engine={
start:function(a){var b=B(a.set);st={b:b,beat:-1,notes:[note(0,b)],next:1,score:0,combo:0,perfect:0,good:0,text:"",textAt:-9999,off:(window.LTR_SONG||0)*16,lag:lag(),total:0};a.target(st.notes[0]);},
update:function(a){
var b=st.b,n=Math.floor(a.now/b),c,cur;
st.now=a.now;
if(n!==st.beat){
st.beat=n;a.sfx([n<4?[330,330,392,523][n]:90],n<4?0.12:0.06);
if(n>=4&&n%2===0){c=SONG[st.off+Math.floor((n-4)/4)*4%16];a.sfx([{D:98,F:87,G:98,A:87}[c]||131],b/1000*0.8);}
if(n>=4){c=SONG[st.off+(n-4)%16];if(NOTE[c])a.sfx([NOTE[c]],b/1000*0.55);}
}
while(st.next<st.notes[0].k+5)st.notes.push(note(st.next++,b));
cur=st.notes[0];
if(a.now>cur.time+(cur.hit?250:400+Math.max(0,st.lag))){
st.total++;
if(!cur.hit){st.combo=0;judge("💨 下一個！",a);}
st.notes.shift();a.target(st.notes[0]);
}
},
hit:function(c,a){
var cur=st.notes[0],d=Math.abs(a.now-st.lag-cur.time),p;
a.sfx([c==="f"?180:c==="j"?260:130],0.09);st.tapAt=a.now;
if(cur.hit||d>400||c!==cur.keys[0])return;
p=d<=180;cur.hit=1;st.combo++;st.hitAt=a.now;st.big=p;
if(p){st.perfect++;st.score+=100;judge("🌟 Perfect!",a);}else{st.good++;st.score+=50;judge("👍 Good!",a);}
a.add();a.jump();
},
score:function(){
var hits=st.perfect+st.good,all=st.total+((st.notes[0].hit||st.now>=st.notes[0].time)?1:0),r=all?hits/all:0,n=r>=0.8?3:r>=0.5?2:1;
return "<span style='font-size:90px'>"+["⭐","⭐⭐","⭐⭐⭐"][n-1]+"</span><br>🎵 "+st.score+" 分　🌟"+st.perfect+"　👍"+st.good;
},
points:function(){return st.score;}
};
var cal={};
LTR.register({id:"calib",name:"🎯 對拍校正",engine:{
start:function(a){cal={beat:-1,d:[]};a.target({keys:["f"],n:0});},
update:function(a){var n=Math.floor(a.now/900);if(n!==cal.beat){cal.beat=n;a.sfx([n%4?220:330],0.07);}},
hit:function(c,a){
var d=a.now-Math.round(a.now/900)*900,m;
if(a.now<3000||c!=="f")return;
cal.d.push(d);
if(cal.d.length<8)return;
cal.d.sort(function(x,y){return x-y;});
m=Math.round(Math.max(-250,Math.min(350,(cal.d[3]+cal.d[4])/2)));
window.LTR_LAG=m;
try{window.localStorage.setItem("ltr_offset",m);}catch(e){}
a.done("🎯 校正好了（"+m+" 毫秒）");
},
score:function(){return "";},points:function(){return 0;}
},draw:function(g,v){
var p=1-(v.now%900)/900;
v.box(0,0,1024,430,"#fff1d6");
v.text("跟著鼓聲按 F 鍵，共 8 下",512,80,40);
v.circle(512,240,70+p*50,"#ffd23f");v.text("🥁",512,245,100);
v.text(cal.d.length+" / 8",512,390,44);
}});
function hud(v){
var i,n=Math.floor(v.now/st.b);
if(st.b&&n>=1&&n<4){v.circle(512,215,95+(1-(v.now%st.b)/st.b)*20,"#fff");v.text(String(4-n),512,222,150,"#e8467c");}
if(v.now-st.textAt<700)v.text(st.text,512,95,64,"#e8467c");
v.text("🎵 "+st.score,850,100,40);
if(st.combo>=3){v.text("x"+st.combo,850,150,40,"#e8467c");for(i=0;i<5;i++)v.text(i%2?"🌟":"✨",200+i*160,385+Math.sin(v.now/120+i)*18,44);}
}
LTR.register({id:"rhythm",name:"🏃 節奏跑酷",engine:engine,draw:function(g,v){
var cur=st.notes&&st.notes[0];
if(!cur)return;
v.t=cur;v.got=Math.min(v.got,v.total-1);
v.x=330+770*Math.max(-0.1,Math.min(1,(cur.time-v.now)/(st.b*2)));
v.beat={pulse:1-(v.now%st.b)/st.b,ready:!cur.hit&&Math.abs(v.now-cur.time)<=400};
window.LTR_ROAD(g,v);
hud(v);
}});
LTR.register({id:"drum",name:"🥁 節奏敲鼓",engine:engine,draw:function(g,v){
var i,o,x,ready,t,dx,age;
if(!st.notes)return;
t=v.now-(st.tapAt===undefined?-999:st.tapAt);dx=t<220?Math.sin(t/18)*10:0;
age=v.now-(st.hitAt===undefined?-999:st.hitAt);
v.box(0,0,1024,430,"#fff1d6");v.box(0,165,1024,150,"#5b3a29");v.box(0,175,1024,130,"#7a5038");
o=st.notes[0];ready=!o.hit&&Math.abs(v.now-o.time)<=400;
v.circle(240+dx,240,68+(1-(v.now%st.b)/st.b)*10,t<120?"#ffd23f":ready?"#8ce99a":"#fff");v.circle(240+dx,240,55,t<120?"#fff3b0":"#c9b79c");
v.text("🥁",90,235,100);v.text(v.av,90,110,80);
for(i=st.notes.length-1;i>=0;i--){
o=st.notes[i];x=240+(o.time-v.now)*(130/st.b);
if(x>1090)continue;
if(o.hit){v.text("💥",240,240,130);continue;}
v.circle(x,240,54,"#fff");v.circle(x,240,48,o.keys[0]==="f"?"#8ce99a":"#66d9e8");
v.text(o.keys[0].toUpperCase(),x,243,60);
}
if(age<450&&st.big){for(i=0;i<8;i++){x=i*0.785;v.text(i%2?"⭐":"🌟",240+Math.cos(x)*(60+age*0.4),240+Math.sin(x)*(50+age*0.25),54);}}
v.box(262,12,500,16,"#fff");v.box(262,12,500*v.frac,16,"#ffb100");v.text("🏁",784,20,30);
hud(v);
}});
})();

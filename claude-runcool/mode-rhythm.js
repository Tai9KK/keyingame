(function(){
var NOTE={C:262,D:294,E:330,F:349,G:392,A:440};
var SONG=("CCGGAAG-FFEEDDC-"+"CDECCDECEFG-EFG-"+"EDCDEEE-DDD-EGG-").split("");
var PAT=["f","j","f","j","f","f","j","j"],st={},plays=0;
function B(set){return [900,720,600][(set.tempo||1)-1];}
function note(k,b){return {keys:[PAT[k%8]],n:0,k:k,time:(4+2*k)*b,hit:0};}
function judge(text,a){st.text=text;st.textAt=a.now;}
var engine={
start:function(a){var b=B(a.set);st={b:b,beat:-1,notes:[note(0,b)],next:1,score:0,combo:0,perfect:0,good:0,text:"",textAt:-9999,off:(plays++%3)*16};a.target(st.notes[0]);},
update:function(a){
var b=st.b,n=Math.floor(a.now/b),c,cur;
if(n!==st.beat){
st.beat=n;a.sfx([90],0.06);
if(n>=4){c=SONG[(n-4+st.off)%SONG.length];if(NOTE[c])a.sfx([NOTE[c]],b/1000*0.55);}
}
while(st.next<st.notes[0].k+5)st.notes.push(note(st.next++,b));
cur=st.notes[0];
if(a.now>cur.time+(cur.hit?250:400)){
if(!cur.hit){st.combo=0;judge("💨 下一個！",a);}
st.notes.shift();a.target(st.notes[0]);
}
},
hit:function(c,a){
var cur=st.notes[0],d=Math.abs(a.now-cur.time),p;
a.sfx([c==="f"?180:c==="j"?260:130],0.09);
if(cur.hit||d>400||c!==cur.keys[0])return;
p=d<=180;cur.hit=1;st.combo++;
if(p){st.perfect++;st.score+=100;judge("🌟 Perfect!",a);}else{st.good++;st.score+=50;judge("👍 Good!",a);}
a.add();a.jump();
},
score:function(){return st.score?"🎵 "+st.score+" 分　🌟"+st.perfect+"　👍"+st.good:"";},
points:function(){return st.score;}
};
function hud(v){
var i;
if(v.now-st.textAt<700)v.text(st.text,512,95,64,"#e8467c");
v.text("🎵 "+st.score,900,100,40);
if(st.combo>=3){v.text("x"+st.combo,900,150,40,"#e8467c");for(i=0;i<5;i++)v.text(i%2?"🌟":"✨",200+i*160,385+Math.sin(v.now/120+i)*18,44);}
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
var i,o,x,ready;
if(!st.notes)return;
v.box(0,0,1024,430,"#fff1d6");v.box(0,165,1024,150,"#5b3a29");v.box(0,175,1024,130,"#7a5038");
o=st.notes[0];ready=!o.hit&&Math.abs(v.now-o.time)<=400;
v.circle(240,240,68+(1-(v.now%st.b)/st.b)*10,ready?"#8ce99a":"#fff");v.circle(240,240,55,"#c9b79c");
v.text("🥁",90,235,100);v.text(v.av,90,110,80);
for(i=st.notes.length-1;i>=0;i--){
o=st.notes[i];x=240+(o.time-v.now)*(130/st.b);
if(x>1090)continue;
if(o.hit){v.text("💥",240,240,130);continue;}
v.circle(x,240,54,"#fff");v.circle(x,240,48,o.keys[0]==="f"?"#8ce99a":"#66d9e8");
v.text(o.keys[0].toUpperCase(),x,243,60);
}
v.box(262,12,500,16,"#fff");v.box(262,12,500*v.frac,16,"#ffb100");v.text("🏁",784,20,30);
hud(v);
}});
})();

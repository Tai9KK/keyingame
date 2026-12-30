(function(){
var PAT=["f","j","f","j","f","f","j","j"],P=1200,idx=0,lastAt=null;
function next(i){idx=i;if(i===0)lastAt=null;return {keys:[PAT[i%8]],beat:P};}
LTR.register({id:"rhythm",name:"🏃 節奏跑酷",next:next});
LTR.register({id:"drum",name:"🥁 節奏敲鼓",next:next,draw:function(g,v){
var k,x,time,key,hit=!v.t&&lastAt!==null;
if(v.t&&v.t.at!==undefined)lastAt=v.t.at;
v.box(0,0,1024,430,"#fff1d6");
v.box(0,165,1024,150,"#5b3a29");v.box(0,175,1024,130,"#7a5038");
v.circle(240,240,70,v.beat&&v.beat.ready?"#8ce99a":"#fff");v.circle(240,240,55,"#c9b79c");
v.text("🥁",90,235,100);v.text(v.av,90,110,80);
if(lastAt!==null){
for(k=3;k>=0;k--){
if(k===0&&hit)continue;
time=lastAt+k*P*3;x=240+(time-v.now)*0.1;
if(x>1090)continue;
key=PAT[(idx+k)%8];
v.circle(x,240,54,"#fff");v.circle(x,240,48,key==="f"?"#8ce99a":"#66d9e8");
v.text(key.toUpperCase(),x,243,60);
}
}
if(hit)v.text("💥",240,240,130);
else if(v.beat&&v.beat.ready)v.text("👏",240,100,90);
v.box(262,12,500,16,"#fff");v.box(262,12,500*v.frac,16,"#ffb100");
v.text("🏁",784,20,30);v.text("⭐ "+v.got,860,24,30);
}});
})();

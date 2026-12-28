(function(){
var used={},now=null,pos=0,app=1,d=0,run=0,lane=0,px=0,end=0,tick=0,fly=[],bag=[],lastN=0;
var TH=[["#bfe8ff","#8fd18a","#c9b79c",["🌳","🌷","🍄","🏠"]],["#aee6ff","#f6dd9b","#d9c3a0",["🌴","🐚","🦀","⛱"]],["#2c3a6b","#3d6b57","#8b83a0",["🌲","🏠","🌟","🌲"]]];
function pick(wall,rnd){
function fit(){return window.LTR_WORDS.filter(function(w){return (wall?w[0].length>=5:w[0].length<=4)&&!used[w[0]];});}
var list=fit();
if(!list.length){used={};list=fit();}
var w=rnd(list);used[w[0]]=1;return w;
}
function sc(z){return 1/(1+3*z);}
function py(z){return 200+200*sc(z);}
function half(z){return 30+338*sc(z);}
LTR.register({id:"road",name:"立體跑酷",total:6,
next:function(i,api){
var wall=i%3===2,w=pick(wall,api.rnd);api.say(w[0]);
if(i===0){lane=0;px=0;bag=[];fly=[];}
if(wall)lane=0;else if(i>0&&Math.random()<0.7){var to=[-1,0,1].filter(function(n){return n!==lane;});lane=to[Math.floor(Math.random()*to.length)];}
return {keys:w[0].split(""),word:w,wall:wall,bonus:wall?4:w[0].length-1};
},
draw:function(g,v){
var i,k,z,s,y,x,L,side,jump,dir,cw,hw,h,c,f,T,r;
if(v.t&&v.t!==now){now=v.t;pos=0;app=1;d=0;end=0;lastN=0;}
if(!now)return;
L=now.keys.length;tick++;T=TH[Math.floor(Math.min(v.got,v.total-1)/2)%3];
if(app>0){app=Math.max(0,app-0.015);run+=0.015;}
if(Math.abs(now.n-pos)>0.02){run+=(now.n-pos)*0.03;pos+=(now.n-pos)*0.08;}else pos=now.n;
if(now.n>lastN){fly.push(0);lastN=now.n;}
if(now.n>=L){end++;if(now.wall){d++;run+=0.03;}if(end===45)bag.push(now.word[1]);}
v.box(0,0,1024,430,T[0]);v.box(0,200,1024,230,T[1]);
g.fillStyle=T[2];g.beginPath();g.moveTo(482,200);g.lineTo(542,200);g.lineTo(880,430);g.lineTo(144,430);g.closePath();g.fill();
for(i=5;i>=0;i--){
z=((i*0.5-run)%3+3)%3;s=sc(z);y=py(z);
v.box(512-half(z)/3-4*s,y,8*s,36*s,"#fff");v.box(512+half(z)/3-4*s,y,8*s,36*s,"#fff");
for(side=-1;side<=1;side+=2)v.text(T[3][(i+(side>0?2:0))%4],512+side*(half(z)+40+120*s),y-55*s,Math.round(24+120*s));
}
if(now.wall){
z=0.45+app;s=sc(z);y=py(z);cw=Math.min(150,780/L);
for(i=0;i<L;i++){
dir=i-(L-1)/2;x=512+(dir*cw+dir*d*14)*s;c=i===now.n;
h=(c?220+Math.sin(tick/8)*12:190);f=d*9-d*d*0.4;
v.box(x-(cw/2-3)*s,y-(h+f)*s,(cw-6)*s,h*s,i<now.n?"#8ce99a":c?"#ffd23f":"#d9775b");
v.text(now.keys[i].toUpperCase(),x,y-(h/2+f)*s,Math.round(cw*(c?1:0.7)*s));
}
}else{
for(k=L-1;k>=now.n;k--){
z=0.45+app+(k-pos)*0.45;
if(z<-0.1)continue;
s=sc(z);y=py(z);hw=half(z);x=512+lane*hw*0.62;c=k===now.n;
r=c?1+Math.sin(tick/8)*0.07:0.7;
g.globalAlpha=c?1:0.55;
if(c)v.circle(x,y-95*s,115*s*r,"#fff8c5");
v.box(x-hw*0.34*r,y-180*s*r,hw*0.68*r,180*s*r,c?"#ffd23f":"#fff");
v.text(now.keys[k].toUpperCase(),x,y-90*s*r,Math.round(150*s*r));
g.globalAlpha=1;
}
}
px+=(lane*200-px)*0.08;
jump=now.wall?0:Math.sin((pos-Math.floor(pos))*Math.PI)*100;
s=Math.sin(run*18)*10;
v.circle(490+px,405-jump+s,13,"#17324d");v.circle(534+px,405-jump-s,13,"#17324d");
v.circle(512+px,377-jump,34,"#ff5964");
v.text(v.av,512+px,325-jump,70);
v.text(now.word[1],512,105,90);v.text(now.word[2],640,110,26,T===TH[2]?"#fff":"#17324d");
for(i=0;i<L;i++){
x=512+(i-(L-1)/2)*52;
v.circle(x,180,i===now.n?26+Math.sin(tick/8)*3:22,i<now.n?"#8ce99a":i===now.n?"#ffd23f":"#fff");
v.text(now.keys[i].toUpperCase(),x,182,28);
}
for(i=0;i<v.total;i++)v.text(i<v.got?"⭐":"☆",512+(i-(v.total-1)/2)*56,30,42,"#e8a400");
for(i=fly.length-1;i>=0;i--){
f=fly[i]+=0.035;
if(f>=1){fly.splice(i,1);continue;}
x=512+(Math.min(v.got,v.total-1)-(v.total-1)/2)*56;
v.text("⭐",512+px+(x-512-px)*f,290+(30-290)*f,46);
}
v.text("🎒",55,50,60);
for(i=0;i<bag.length;i++)v.text(bag[i],120+i*46,55,36);
if(now.wall&&end>0&&end<45){
f=Math.max(0,(end-25)/20);
v.text(now.word[1],512+(55-512)*f,280+(50-280)*f-Math.abs(Math.sin(end/6))*40*(1-f),Math.round(170-120*f));
v.text("🎉",330,250,70);v.text("🎉",694,250,70);
}
}});
})();

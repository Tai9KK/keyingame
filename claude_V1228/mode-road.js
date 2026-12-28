(function(){
var used={},now=null,pos=0,app=1,d=0,run=0,lane=0,px=0;
function half(z){return 30+338*sc(z);}
function pick(wall,rnd){
function fit(){return window.LTR_WORDS.filter(function(w){return (wall?w[0].length>=5:w[0].length<=4)&&!used[w[0]];});}
var list=fit();
if(!list.length){used={};list=fit();}
var w=rnd(list);used[w[0]]=1;return w;
}
function sc(z){return 1/(1+3*z);}
function py(z){return 110+290*sc(z);}
LTR.register({id:"road",name:"立體跑酷",total:6,
next:function(i,api){
var wall=i%3===2,w=pick(wall,api.rnd);api.say(w[0]);
if(i===0){lane=0;px=0;}
if(wall)lane=0;else if(i>0&&Math.random()<0.7){var to=[-1,0,1].filter(function(n){return n!==lane;});lane=to[Math.floor(Math.random()*to.length)];}
return {keys:w[0].split(""),word:w,wall:wall,bonus:wall?4:w[0].length-1};
},
draw:function(g,v){
var i,k,z,s,y,x,L,side,jump,dir,cw,hw;
function quad(a,b,c,e,col){g.fillStyle=col;g.beginPath();g.moveTo(a,b);g.lineTo(c,b);g.lineTo(e,400+30);g.lineTo(1024-e,430);g.closePath();g.fill();}
if(v.t&&v.t!==now){now=v.t;pos=0;app=1;d=0;}
if(!now)return;
L=now.keys.length;
if(app>0){app=Math.max(0,app-0.015);run+=0.015;}
if(Math.abs(now.n-pos)>0.02){run+=(now.n-pos)*0.03;pos+=(now.n-pos)*0.08;}else pos=now.n;
if(now.wall&&now.n>=L){d++;run+=0.03;}
v.box(0,0,1024,430,"#bfe8ff");v.box(0,110,1024,320,"#8fd18a");
quad(482,110,542,880,"#c9b79c");
for(i=5;i>=0;i--){
z=((i*0.5-run)%3+3)%3;s=sc(z);y=py(z);
v.box(512-half(z)/3-4*s,y,8*s,36*s,"#fff");v.box(512+half(z)/3-4*s,y,8*s,36*s,"#fff");
for(side=-1;side<=1;side+=2)v.text("🌳",512+side*(60+410*s),y-60*s,Math.round(20+110*s));
}
if(now.wall){
z=0.45+app;s=sc(z);y=py(z);cw=Math.min(150,780/L);
for(i=0;i<L;i++){
dir=i-(L-1)/2;
x=512+(dir*cw+dir*d*14)*s;
v.box(x-(cw/2-3)*s,y-(200+d*9-d*d*0.4)*s,(cw-6)*s,200*s,i<now.n?"#8ce99a":i===now.n?"#ffd23f":"#d9775b");
v.text(now.keys[i].toUpperCase(),x,y-(100+d*9-d*d*0.4)*s,Math.round(cw*0.8*s));
}
}else{
for(k=L-1;k>=0;k--){
z=0.45+app+(k-pos)*0.45;
if(z<-0.1)continue;
s=sc(z);y=py(z);hw=half(z);x=512+lane*hw*0.62;
v.box(x-hw*0.32,y-130*s,hw*0.64,130*s,k===now.n?"#ffd23f":"#fff");
v.text(now.keys[k].toUpperCase(),x,y-65*s,Math.round(100*s));
v.text("⭐",x,y-165*s,Math.round(48*s));
}
}
px+=(lane*200-px)*0.08;
jump=now.wall?0:Math.sin((pos-Math.floor(pos))*Math.PI)*110;
s=Math.sin(run*18)*10;
v.circle(490+px,405-jump+s,13,"#17324d");v.circle(534+px,405-jump-s,13,"#17324d");
v.circle(512+px,377-jump,34,"#ff5964");
v.text(v.av,512+px,325-jump,70);
v.text(now.word[1],150,110,80);v.text(now.word[2],150,185,30);
for(i=0;i<L;i++){x=512+(i-(L-1)/2)*48;v.box(x-22,62,44,48,i<now.n?"#8ce99a":"#fff");v.text(now.keys[i].toUpperCase(),x,87,32);}
v.text(v.got+" / "+v.total+" ⭐",90,40,30);
}});
})();

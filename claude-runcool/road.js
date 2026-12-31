(function(){
var now=null,pos=0,app=1,run=0,lane=0,px=0,end=0,tick=0,fly=[],bag=[],lastN=0,d=0;
var TH=[["#bfe8ff","#8fd18a","#c9b79c",["🌳","🌷","🍄","🏠"]],["#aee6ff","#f6dd9b","#d9c3a0",["🌴","🐚","🦀","⛱"]],["#2c3a6b","#3d6b57","#8b83a0",["🌲","🏠","🌟","🌲"]]];
function sc(z){return 1/(1+3*z);}
function py(z){return 200+200*sc(z);}
function half(z){return 30+338*sc(z);}
function bigHands(g,v,key,fade){
var zone=["qaz","wsx","edc","rfvtgb","yhnujm","ik","ol","p;"],h,j,i,x,len,on,col;
for(h=0;h<2;h++){
for(j=0;j<4;j++){
i=h*4+j;on=zone[i].indexOf(key)>=0;len=(h?[50,62,55,35]:[35,55,62,50])[j];
x=(h?560:330)+j*34;
v.box(x,165-len,30,len,"#ffd9b8");v.circle(x+15,165-len,15,"#ffd9b8");
if(on){g.globalAlpha=fade;v.box(x,165-len,30,len,"#ff5964");v.circle(x+15,165-len,15,"#ff5964");}
if(on){v.circle(x+15,165-len-42,26+Math.sin(Date.now()/150)*3,"#ffd23f");v.text(key.toUpperCase(),x+15,165-len-40,36);g.globalAlpha=1;}
}
v.box(h?560:330,160,132,35,"#ffd9b8");v.box(h?532:462,166,28,24,"#ffd9b8");
}
}
function colOf(k){var r=["qwertyuiop","asdfghjkl;","zxcvbnm"],i,c;for(i=0;i<3;i++){c=r[i].indexOf(k);if(c>=0)return c;}return 4.5;}
function lanes(g,v){
var LC=["#ff8fab","#ffb347","#ffe45e","#8ce99a","#8ce99a","#66d9e8","#66d9e8","#91a7ff","#d0a2f7","#ff8fab"],i,j,on;
var keys=v.t?(now.chord?now.keys:[now.keys[0]]):[];
for(i=0;i<10;i++){
on=false;for(j=0;j<keys.length;j++){if(colOf(keys[j])===i)on=true;}
g.globalAlpha=on?1:0.3;g.fillStyle=LC[i];
g.beginPath();g.moveTo(482+i*6,200);g.lineTo(488+i*6,200);g.lineTo(144+(i+1)*73.6,430);g.lineTo(144+i*73.6,430);g.closePath();g.fill();
g.globalAlpha=1;g.strokeStyle="#fff";g.lineWidth=2;g.stroke();
}
g.strokeStyle="#17324d";g.lineWidth=6;g.beginPath();g.moveTo(512,200);g.lineTo(512,430);g.stroke();
}
window.LTR_ROAD=function(g,v){
var i,k,z,s,y,x,L=0,n=0,side,jump,dir,cw,h,c,f,T,r,hw,wall=false,word=null;
if(v.t&&v.t!==now){
now=v.t;pos=0;app=1;d=0;end=0;lastN=0;
if(v.got===0){bag=[];fly=[];lane=0;px=0;}
if(now.chord||(now.word&&now.keys.length>=5))lane=0;
else if(v.got>0&&Math.random()<0.6){var to=[-1,0,1].filter(function(m){return m!==lane;});lane=to[Math.floor(Math.random()*to.length)];}
}
if(v.free){now=null;lane=0;}
tick++;T=TH[Math.floor(Math.min(v.got,v.total-1)/3)%3];
if(now){
L=now.keys.length;n=v.t?now.n:L;word=now.word;
wall=now.chord||!!(word&&L>=5);
if(v.t){z=Math.max(-0.1,(v.x-330)/770);if(z>0&&z<app)run+=app-z;app=z;}
}else run+=0.012;
if(Math.abs(n-pos)>0.02){run+=(n-pos)*0.03;pos+=(n-pos)*0.08;}else pos=n;
if(n>lastN){fly.push(0);lastN=n;}
if(now&&n>=L){end++;run+=0.012;if(wall)d++;if(end===45&&word)bag.push(word[1]);if(bag.length>7)bag.shift();}
v.box(0,0,1024,430,T[0]);v.box(0,200,1024,230,T[1]);
g.fillStyle=T[2];g.beginPath();g.moveTo(482,200);g.lineTo(542,200);g.lineTo(880,430);g.lineTo(144,430);g.closePath();g.fill();
var ln=!!(now&&!now.word);
if(ln)lanes(g,v);
for(i=5;i>=0;i--){
z=((i*0.5-run)%3+3)%3;s=sc(z);y=py(z);
if(!ln){v.box(512-half(z)/3-4*s,y,8*s,36*s,"#fff");v.box(512+half(z)/3-4*s,y,8*s,36*s,"#fff");}
for(side=-1;side<=1;side+=2)v.text(T[3][(i+(side>0?2:0))%4],512+side*(half(z)+40+120*s),y-55*s,Math.round(24+120*s));
}
if(now&&wall){
z=0.45+app;s=sc(z);y=py(z);cw=Math.min(150,780/L);
for(i=0;i<L;i++){
dir=i-(L-1)/2;x=now.chord?512+(colOf(now.keys[i])-4.5)*62+dir*d*14*s:512+(dir*cw+dir*d*14)*s;c=now.chord?!v.held[now.keys[i]]:i===n;
h=(c?220+Math.sin(tick/8)*12:190);f=d*9-d*d*0.4;
r=now.chord?58:(cw-6)*s;
v.box(x-r/2,y-(h+f)*s,r,h*s,(now.chord?(!c||n>=L):i<n)?"#8ce99a":c?"#ffd23f":"#d9775b");
v.text(now.keys[i].toUpperCase(),x,y-(h/2+f)*s,now.chord?(c?54:44):Math.round(cw*(c?1:0.7)*s));
}
}else if(now){
for(k=L-1;k>=Math.min(n,L-1);k--){
z=0.45+app+(k-pos)*0.45;
if(z<-0.1||k<pos-1)continue;
s=sc(z);y=py(z);hw=half(z);x=ln?512+(colOf(now.keys[k])-4.5)*hw/5:512+lane*hw*0.62;c=k===n;
r=c?1+Math.sin(tick/8)*0.07:0.7;
g.globalAlpha=c||n>=L?1:0.55;
if(c)v.circle(x,y-95*s,115*s*r,"#fff8c5");
f=ln?220*s*r:hw*0.68*r;
v.box(x-f/2,y-180*s*r,f,180*s*r,c?"#ffd23f":"#fff");
v.text(now.lower?now.keys[k]:now.keys[k].toUpperCase(),x,y-90*s*r,Math.round(150*s*r));
g.globalAlpha=1;
}
}
px+=((ln?(now.chord?0:(colOf(now.keys[0])-4.5)*73):lane*200)-px)*0.12;
jump=v.jy*5;if(now&&!wall)jump=Math.max(jump,Math.sin((pos-Math.floor(pos))*Math.PI)*100);
jump=Math.min(jump,130);
s=Math.sin(run*18)*10;
v.circle(490+px,405-jump+s,13,"#17324d");v.circle(534+px,405-jump-s,13,"#17324d");
v.circle(512+px,377-jump,34,"#ff5964");
f=v.mood===1?Math.sin(tick/2)*16:v.mood===2?14:0;
v.text(v.av,512+px+f,325-jump,70);
if(v.mood===1){v.text("✨",452+px,300-jump,40);v.text("💕",576+px,300-jump,40);}
if(v.mood===2)v.text("❓",580+px,290-jump,50);
if(word){
v.text(word[1],512,105,90);v.text(word[2],640,110,26,T===TH[2]?"#fff":"#17324d");
for(i=0;i<L;i++){
x=512+(i-(L-1)/2)*52;
v.circle(x,180,i===n?26+Math.sin(tick/8)*3:22,i<n?"#8ce99a":i===n?"#ffd23f":"#fff");
v.text(word[0].charAt(i).toUpperCase(),x,182,28);
}
}else if(now&&now.chord)v.text("🤝",512,105,90);
else if(now&&(now.kind||v.id)==="finger")bigHands(g,v,now.keys[0],now.fade===undefined?1:now.fade);
else if(now&&(now.kind||v.id)==="letter"){
c=now.keys[0];
v.box(330,55,240,130,"#fff");v.text(c.toUpperCase()+" "+c,450,122,90,"#e8467c");
if(now.pic){v.box(590,55,160,130,"#fff");v.text(now.pic[0],670,110,80);v.text(now.pic[1],670,168,24);}
}
if(now&&now.kind){
v.circle(170,110,52+Math.sin(tick/8)*4,"#fff");
v.text({finger:"✋",letter:"🔤",word:"🏃",chord:"🤝"}[now.kind],170,113,60);
}
if(v.beat){
v.circle(170,110,44+v.beat.pulse*22,v.beat.ready?"#8ce99a":"#fff");
v.text("🥁",170,113,60);
if(v.beat.ready)v.text("👏",854,113,90);
}
if(v.free){for(i=0;i<5;i++)v.text("⭐",232+i*140,120+Math.sin(tick/20+i)*20,50);}
else{
for(i=fly.length-1;i>=0;i--){
f=fly[i]+=0.035;
if(f>=1){fly.splice(i,1);continue;}
x=850;
v.text("⭐",512+px+(x-512-px)*f,290+(30-290)*f,46);
}
}
v.box(262,12,500,16,"#fff");v.box(262,12,500*v.frac,16,"#ffb100");
v.text("🏁",784,20,30);v.text(v.av,262+500*v.frac,22,30);
if(!v.free)v.text("⭐ "+v.got,860,24,30);
v.text("🎒",55,50,60);
for(i=0;i<bag.length;i++)v.text(bag[i],55,115+i*42,34);
if(word&&wall&&end>0&&end<45){
f=Math.max(0,(end-25)/20);
v.text(word[1],512+(55-512)*f,280+(50-280)*f-Math.abs(Math.sin(end/6))*40*(1-f),Math.round(170-120*f));
v.text("🎉",330,250,70);v.text("🎉",694,250,70);
}
};
})();

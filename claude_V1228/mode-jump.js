(function(){
var used={},now=null,pos=0,d=0;
function pick(wall,rnd){
function fit(){return window.LTR_WORDS.filter(function(w){return (wall?w[0].length>=5:w[0].length<=4)&&!used[w[0]];});}
var list=fit();
if(!list.length){used={};list=fit();}
var w=rnd(list);used[w[0]]=1;return w;
}
function sx(k){return k===0?300:(k%2?450:620);}
function sy(k){return 385-k*72;}
LTR.register({id:"jump",name:"跳跳高塔",total:6,
next:function(i,api){
var wall=i%3===2,w=pick(wall,api.rnd);api.say(w[0]);
return {keys:w[0].split(""),word:w,wall:wall,bonus:wall?4:w[0].length-1};
},
draw:function(g,v){
var i,k,x,y,a,b,f,L,dir;
if(v.t&&v.t!==now){now=v.t;pos=0;d=0;}
if(!now)return;
L=now.keys.length;
v.box(0,0,1024,430,now.wall?"#ffe3c2":"#bfe8ff");
v.box(0,400,1024,30,"#e9b872");
v.text(now.word[1],140,150,90);v.text(now.word[2],140,235,32);
if(now.wall){
if(now.n>=L)d++;
v.text("拆掉這道牆！",850,120,30);
for(i=0;i<L;i++){
dir=i%2?1:-1;
x=600+d*9*dir;y=400-(L-i)*56-d*7+d*d*0.5;
v.box(x-75,y,150,52,i<now.n?"#8ce99a":i===now.n?"#ffd23f":"#d9775b");
v.text(now.keys[i].toUpperCase(),x,y+27,40);
}
v.text(v.av,250+d*8,370,70);
}else{
pos+=(now.n-pos)*0.15;if(now.n-pos<0.02)pos=now.n;
for(k=1;k<=L;k++){
x=sx(k);y=sy(k);
v.box(x-65,y,130,48,k<=now.n?"#8ce99a":k===now.n+1?"#ffd23f":"#fff");
v.text(now.keys[k-1].toUpperCase(),x,y+25,40);
if(k>now.n)v.text("⭐",x+95,y+20,34);
}
a=Math.floor(pos);b=Math.min(a+1,L);f=pos-a;
x=sx(a)+(sx(b)-sx(a))*f;y=(a?sy(a):400)+((b?sy(b):400)-(a?sy(a):400))*f-Math.sin(f*Math.PI)*50;
v.text(v.av,a&&f===0?x-95:x,a&&f===0?y+20:y-34,62);
}
v.text(v.got+" / "+v.total+" ⭐",90,40,30);
}});
})();

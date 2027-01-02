(function(){
var M={on:false},o,me,you,keys,guide,since0,told,places,tip,x=512,y=420,near=null,until=0,since=0,dir=0,timer=null,said=null;
var UP={"🌱":"🌳","🌳":"🎄","🏠":"🏡","🏡":"🏰","🐣":"🐤","🐤":"🐔","🌷":"🌻","🐛":"🦋"};
M.add=function(items,g){
var msg=[],n,i,t=g;items.push(g);
while(UP[t]){
n=items.filter(function(v){return v===t;}).length;
if(n<3)break;
for(i=items.length-1,n=0;i>=0&&n<3;i--){if(items[i]===t){items.splice(i,1);n++;}}
items.push(UP[t]);msg.push("✨ 3 個 "+t+" 變成 "+UP[t]);t=UP[t];
}
return msg.join("<br>");
};
function div(css,html){var d=document.createElement("div");d.style.cssText="position:absolute;"+css;d.innerHTML=html||"";o.box.appendChild(d);return d;}
function place(p){
var d=div("left:"+(p.x-75)+"px;top:"+(p.y-62)+"px;width:150px;height:124px;text-align:center;line-height:1.15;border-radius:30px",
"<div style='font-size:70px;line-height:84px'>"+p.icon+"</div><div style='display:inline-block;background:#fff;border-radius:14px;padding:2px 12px;font-size:24px;font-weight:bold;white-space:nowrap'>"+p.name+"</div>");
if(p.done){var ok=document.createElement("div");ok.style.cssText="position:absolute;right:6px;top:0;font-size:34px";ok.innerHTML="✅";d.appendChild(ok);}
d.onclick=p.go;p.el=d;
}
function move(){
me.style.left=(x-35)+"px";me.style.top=(y-45)+"px";
var found=null;
places.forEach(function(p){
var on=Math.abs(p.x-x)<80&&Math.abs(p.y-y)<70;
if(on)found=p;
p.el.style.background=on?"rgba(255,226,90,.85)":"transparent";
});
near=found;
tip.style.display=found?"block":"none";
if(found){tip.innerHTML=found.icon+"　按 <span style='background:#fff;border:3px solid #17324d;border-radius:8px;padding:0 14px'>⏎ Enter</span>";if(said!==found){said=found;o.say(found.name);}}else said=null;
}
function animate(){
var t=Date.now(),bob=Math.abs(Math.sin(t/220))*10,i,p;
me.style.webkitTransform=me.style.transform="translateY("+(-bob)+"px) rotate("+(dir?(Math.floor(t/120)%2?8:-8):0)+"deg) scale("+(1+Math.sin(t/300)*0.06)+")";
you.style.left=(x-45)+"px";you.style.top=(y-105-bob*1.6)+"px";
keys.style.display=M.moved||near?"none":"block";
keys.style.left=(x-90)+"px";keys.style.top=(y+52)+"px";keys.style.opacity=0.65+Math.abs(Math.sin(t/300))*0.35;
tip.style.webkitTransform=tip.style.transform="scale("+(1+Math.abs(Math.sin(t/250))*0.08)+")";
if(!near&&t-since0>6000){
for(i=0;i<places.length;i++){p=places[i];if(!p.done&&i>0)break;}
p=places[i]||places[1];
guide.style.display="block";guide.style.left=(p.x-140+Math.sin(t/150)*14)+"px";guide.style.top=(p.y-40)+"px";
if(!told){told=true;o.say("去"+p.name+"玩玩看");}
}else guide.style.display="none";
}
function tick(){
if(!M.on){clearInterval(timer);timer=null;return;}
animate();
if(!dir||Date.now()>until){dir=0;return;}
if(dir===37)x-=13;if(dir===39)x+=13;if(dir===38)y-=13;if(dir===40)y+=13;
x=Math.max(50,Math.min(974,x));y=Math.max(120,Math.min(600,y));
move();
}
M.down=function(n){
var i;
M.moved=true;since0=Date.now();
if(n>=37&&n<=40){if(dir!==n)since=Date.now();dir=n;until=Date.now()+650;return true;}
if(n===13||n===32){if(near)near.go();return true;}
i=n===48||n===96?9:n>=97?n-97:n-49;
if(i>=0&&i<places.length){x=places[i].x;y=places[i].y+20;dir=0;move();return true;}
return false;
};
M.up=function(n){if(n===dir)until=Math.max(since+160,Date.now());};
M.open=function(opt){
o=opt;M.on=true;dir=0;
o.box.style.background="#8fd3f4";
div("left:14px;top:74px;width:996px;height:576px;background:#a5dc86;border:12px solid #f2dc9b;box-sizing:border-box;border-radius:90px");
[[150,270,740,26],[150,500,740,26],[499,190,26,330],[140,190,26,330],[860,190,26,330]].forEach(function(r){div("left:"+r[0]+"px;top:"+r[1]+"px;width:"+r[2]+"px;height:"+r[3]+"px;background:#e8cc8f;border-radius:13px");});
[["🌳",300,150],["🌲",690,150],["🌷",300,400],["🍄",700,400],["🌻",300,575],["🌳",700,575]].forEach(function(d){div("left:"+d[1]+"px;top:"+d[2]+"px;font-size:42px",d[0]);});
o.items.slice(-16).forEach(function(v,i){
var a=i/16*6.283;div("left:"+(490+Math.cos(a)*135)+"px;top:"+(318+Math.sin(a)*80)+"px;font-size:36px",v);
});
places=o.places;places.forEach(place);
div("left:0;top:8px;width:1024px;text-align:center;font-size:36px;font-weight:bold",o.title);
var adult=div("right:14px;top:10px;background:#fff;border-radius:16px;padding:10px 18px;font-size:24px","⚙ 大人");adult.onclick=o.adult;
tip=div("left:312px;top:604px;width:400px;text-align:center;background:#ffd23f;border-radius:20px;font-size:28px;font-weight:bold;padding:6px 0;display:none");
me=div("width:90px;height:90px;margin:-10px 0 0 -10px;border-radius:45px;background:#fff;border:6px solid #e8467c;box-sizing:border-box;font-size:58px;line-height:78px;text-align:center;z-index:3;pointer-events:none",o.avatar);
you=div("width:90px;text-align:center;font-size:40px;line-height:40px;z-index:3;pointer-events:none","👇");
var k="display:inline-block;width:46px;height:46px;line-height:46px;margin:2px;background:#fff;border:3px solid #17324d;border-radius:10px;font-size:28px";
keys=div("width:180px;text-align:center;z-index:2;pointer-events:none","<div><span style='"+k+"'>⬆</span></div><div><span style='"+k+"'>⬅</span><span style='"+k+"'>⬇</span><span style='"+k+"'>➡</span></div>");
guide=div("font-size:64px;z-index:2;pointer-events:none;display:none","👉");
since0=Date.now();told=false;
if(!M.moved)o.say("按方向鍵，走去想玩的地方");
move();
if(!timer)timer=setInterval(tick,50);
};
M.leave=function(){M.on=false;M.pos=[x,y];if(o)o.box.style.background="";};
window.LTR_MAP=M;
})();

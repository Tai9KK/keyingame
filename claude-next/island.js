(function(){
var UP={"🌱":"🌳","🌳":"🎄","🏠":"🏡","🏡":"🏰","🐣":"🐤","🐤":"🐔","🌷":"🌻","🐛":"🦋"},N=16;
function blank(){var a=[],i;for(i=0;i<N;i++)a.push("");return a;}
function lands(D){
if(!D.lands){
D.lands=[blank()];
(D.items||[]).forEach(function(g){var s=spot(D);D.lands[s][D.lands[s].indexOf("")]=g;});
}
return D.lands;
}
function spot(D){
var i;for(i=0;i<D.lands.length;i++){if(D.lands[i].indexOf("")>=0)return i;}
D.lands.push(blank());return D.lands.length-1;
}
function xy(i){return [148+(i%4)*184,128+Math.floor(i/4)*130,170,118];}
function cell(c,i,html,bg){
var d=document.createElement("div"),p=xy(i);
d.style.cssText="position:absolute;left:"+p[0]+"px;top:"+p[1]+"px;width:"+p[2]+"px;height:"+p[3]+"px;line-height:"+p[3]+"px;font-size:72px;text-align:center;border-radius:30px;background:"+bg;
d.innerHTML=html;c.menu.appendChild(d);return d;
}
function side(label,fn,n){return [label,fn,1,[896,200+n*140,118,110],"#ffd23f",true];}
function count(land,g){return land.filter(function(v){return v===g;}).length;}
function bar(land,g){var n=count(land,g);return n?g+(n>1?g:"⬜")+"⬜→"+UP[g]:"";}
function hint(D,g){
var all=lands(D),land=all[spot(D)],n=UP[g]?count(land,g):0;
if(!UP[g])return "";
return n>=2?"✨→"+UP[g]:(n?g+g:g+"⬜")+"⬜→"+UP[g];
}
function draw(c,land,skipEmpty){
var i,out=[],h=Object.keys(UP).map(function(g){return bar(land,g);}).filter(function(t){return t;}).slice(0,6);
if(h.length){var d=document.createElement("div");d.style.cssText="position:absolute;left:4px;top:140px;width:142px;font-size:24px;line-height:2;text-align:center";d.innerHTML=h.join("<br>");c.menu.appendChild(d);}
for(i=0;i<N;i++){if(!(skipEmpty&&!land[i]))out[i]=cell(c,i,land[i],land[i]?"#ffe9a8":"#cdeeb0");}
return out;
}
function place(c,gift,again){
var D=c.D,all=lands(D),k=spot(D),land=all[k],btns=[];
land.forEach(function(v,i){
if(!v)btns.push(["<span style='opacity:.35;font-size:64px'>"+gift+"</span>",function(){drop(c,k,i,gift,again);},1,xy(i),"#fff6a8",true]);
});
c.say("按左右鍵選位置，再按確定");
c.show("<h1 style='font-size:56px'>"+gift+"　⬅️ ➡️　⏎</h1>",btns);
draw(c,land,true).forEach(function(d,i){if(d&&!land[i])d.style.display="none";});
}
function drop(c,k,at,gift,again){
var land=c.D.lands[k],t=gift,made="",n,i,cells,el;
land[at]=t;
while(UP[t]){
n=0;for(i=0;i<N;i++){if(land[i]===t)n++;}
if(n<3)break;
for(i=0,n=0;i<N&&n<2;i++){if(i!==at&&land[i]===t){land[i]="";n++;}}
t=UP[t];land[at]=t;c.D.merged=1;made="✨ 合成 "+t;
}
c.D.pending="";c.save();c.sfx([523,784,1047,1568],0.12);c.say(made?"哇，合成了":"放好了");
c.show("<h1 style='font-size:44px'>"+(made||"🎉 砰！")+"</h1>",[side("🗺",c.home,0),side("🔁",again,1)]);
cells=draw(c,land);el=cells[at];
el.style.webkitTransition=el.style.transition="all .35s";
el.style.webkitTransform=el.style.transform="scale(0.2)";
el.style.zIndex=2;
setTimeout(function(){el.style.webkitTransform=el.style.transform="scale(1.45)";},60);
setTimeout(function(){el.style.webkitTransform=el.style.transform="scale(1)";},460);
[[-20,-10],[130,-10],[-20,80],[130,80]].forEach(function(o){
var s=document.createElement("div"),p=xy(at);
s.style.cssText="position:absolute;z-index:3;font-size:40px;left:"+(p[0]+o[0])+"px;top:"+(p[1]+o[1])+"px";
s.innerHTML="✨";c.menu.appendChild(s);
});
}
function view(c,k){
var all=lands(c.D),btns;k=k||0;
btns=[side("🗺",c.home,0)];
if(all.length>1)btns.push(side("⛵",function(){view(c,(k+1)%all.length);},1));
c.show("<h1 style='font-size:44px'>🏝 "+c.name+(all.length>1?" "+(k+1)+"/"+all.length:"")+"</h1>",btns);
draw(c,all[k]);
}
window.LTR_ISLAND={hint:hint,place:place,view:view,all:function(D){return [].concat.apply([],lands(D)).filter(function(v){return v;});}};
})();

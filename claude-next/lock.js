(function(){
var locked=false,skip=false,timer=null;
var shield=document.createElement("div"),btn=document.createElement("div");
shield.style.cssText="position:fixed;left:0;top:0;right:0;bottom:0;z-index:10;display:none;background:transparent;cursor:pointer";
btn.style.cssText="position:fixed;right:10px;bottom:10px;z-index:11;padding:12px 16px;border-radius:14px;background:#fff;color:#17324d;font-size:18px;font-weight:bold;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none";
function paint(){
shield.style.display=locked?"block":"none";
btn.innerHTML=locked?"🔒 長按 3 秒解鎖":"🔓 鎖定觸控";
btn.style.opacity=locked?"0.6":"1";
}
function stop(e){e.preventDefault();}
function hold(e){
skip=false;
if(!locked)return;
e.preventDefault();
clearTimeout(timer);
timer=setTimeout(function(){locked=false;skip=true;paint();},3000);
}
function release(){clearTimeout(timer);}
shield.addEventListener("touchstart",stop,false);
shield.addEventListener("touchmove",stop,false);
btn.addEventListener("touchstart",hold,false);
btn.addEventListener("touchend",release,false);
btn.addEventListener("touchcancel",release,false);
btn.addEventListener("mousedown",hold,false);
btn.addEventListener("mouseup",release,false);
btn.addEventListener("mouseleave",release,false);
btn.onclick=function(){
if(skip){skip=false;return;}
if(!locked){locked=true;paint();}
};
paint();
document.body.appendChild(shield);
document.body.appendChild(btn);
})();

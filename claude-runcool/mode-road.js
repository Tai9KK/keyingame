(function(){
var used={},now=null,pos=0,app=1,d=0,run=0,lane=0,px=0,end=0,tick=0,fly=[],bag=[],lastN=0;
function pick(wall,rnd){
function fit(){return window.LTR_WORDS.filter(function(w){return (wall?w[0].length>=5:w[0].length<=4)&&!used[w[0]];});}
var list=fit();
if(!list.length){used={};list=fit();}
var w=rnd(list);used[w[0]]=1;return w;
}
LTR.register({id:"road",name:"單字大冒險",total:6,
next:function(i,api){
var wall=i%3===2,w=pick(wall,api.rnd);api.say(w[0]);
return {keys:w[0].split(""),word:w,bonus:wall?4:w[0].length-1};
}});
})();

(function(){
var used={};
function pick(wall,rnd){
function fit(){return window.LTR_WORDS.filter(function(w){return (wall?w[0].length>=5:w[0].length<=4)&&!used[w[0]];});}
var list=fit();
if(!list.length){used={};list=fit();}
var w=rnd(list);used[w[0]]=1;return w;
}
LTR.register({id:"word",name:"🏃 單字大冒險",next:function(i,api){
var every=api.set.walls===2?2:api.set.walls===0?0:3,wall=every>0&&i%every===every-1,w=pick(wall,api.rnd);
api.say(w[0]);
return {keys:w[0].split(""),word:w,bonus:wall?4:w[0].length-1,timed:!!api.set.timed};
}});
})();

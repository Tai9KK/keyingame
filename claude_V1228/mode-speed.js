LTR.register({id:"speed",name:"速度挑戰",next:function(i,api){
if(i<6)return {keys:[api.rnd(api.pool())],timed:true};
var w=window.LTR_WORD(3,api.rnd);api.say(w[0]);
return {keys:w[0].split(""),word:w,timed:true};
}});

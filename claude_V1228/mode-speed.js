LTR.register({id:"speed",name:"速度挑戰",next:function(i,api){
if(i<6)return {keys:[api.rnd(api.pool())],timed:true};
var w=[["cat","🐱","貓"],["dog","🐶","狗"],["sun","☀️","太陽"],["car","🚗","汽車"]][i-6];api.say(w[0]);
return {keys:w[0].split(""),word:w,timed:true};}});

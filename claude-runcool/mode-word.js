LTR.register({id:"word",name:"單字探險",next:function(i,api){
var w=window.LTR_WORD(api.set.word==="long"?6:4,api.rnd);api.say(w[0]);
return {keys:w[0].split(""),word:w,timed:!!api.set.timed};
}});

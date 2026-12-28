LTR.register({id:"word",name:"單字探險",next:function(i,api){
var list=[["cat","🐱","貓"],["dog","🐶","狗"],["sun","☀️","太陽"],["car","🚗","汽車"],["egg","🥚","蛋"],["apple","🍎","蘋果"],["book","📖","書"],["fish","🐟","魚"]].filter(function(w){return api.set.word==="long"||w[0].length===3;});
var w=list[i%list.length];api.say(w[0]);
return {keys:w[0].split(""),word:w,timed:!!api.set.timed};}});

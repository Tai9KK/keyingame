LTR.register({id:"letter",name:"字母探險",next:function(i,api){
var c=api.set.range==="abc"?"abcdefghij".charAt(i):api.rnd(api.pool());
return {keys:[c],lower:api.set.cs&&i%2===1,timed:!!api.set.timed};}});

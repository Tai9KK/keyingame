LTR.register({id:"chord",name:"雙手合作",total:8,next:function(i,api){
var list=[["f","j"],["d","k"],["s","l"],["a",";"]];
if(api.set.chord>=3)list.push(["s","d","f"],["j","k","l"]);
if(api.set.chord>=4)list.push(["a","s","d","f"],["j","k","l",";"]);
return {keys:list[i%list.length],chord:true};}});

LTR.register({id:"chord",name:"雙手合作",next:function(i,api){
var list=[["f","j"],["d","k"],["s","l"],["a",";"]];
if(api.set.chord>=3)list.push(["d","f","j"],["f","j","k"]);
if(api.set.chord>=4)list.push(["d","f","j","k"],["s","d","k","l"],["a","s","l",";"]);
return {keys:list[i%list.length],chord:true};
}});

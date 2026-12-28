LTR.register({id:"finger",name:"✋ 手指定位",next:function(i,api){
var pairs=[["f","j"],["d","k"],["s","l"],["a",";"]],more=["ei","ruty","qwop","ghzxcvbnm"],n=1,keys=[],level=api.set.reach||0;
function ok(c){var r=api.letters[c];return !!r&&r[1]>=5&&r[0]/r[1]>=0.8;}
if(level){
if(i%2===0)return {keys:[api.rnd(more[level-1].split(""))]};
return {keys:[api.rnd(("asdfjkl;"+more.slice(0,level).join("")).split(""))]};
}
while(n<4&&ok(pairs[n-1][0])&&ok(pairs[n-1][1]))n++;
pairs.slice(0,n).forEach(function(p){keys.push(p[0],p[1]);});
return {keys:[api.rnd(keys)]};
}});

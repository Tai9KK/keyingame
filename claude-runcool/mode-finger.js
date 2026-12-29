LTR.register({id:"finger",name:"✋ 手指定位",next:function(i,api){
function hint(c){
var r=api.letters[c];
if(!r||r[1]<5||r[0]/r[1]<0.8)return 1;
return Math.max(0,1-(r[0]-5)/10);
}
function make(c){return {keys:[c],fade:hint(c)};}
var pairs=[["f","j"],["d","k"],["s","l"],["a",";"]],more=["ei","ruty","qwop","ghzxcvbnm"],n=1,keys=[],level=api.set.reach||0;
function ok(c){var r=api.letters[c];return !!r&&r[1]>=5&&r[0]/r[1]>=0.8;}
if(level){
if(i%2===0)return make(api.rnd(more[level-1].split("")));
return make(api.rnd(("asdfjkl;"+more.slice(0,level).join("")).split("")));
}
while(n<4&&ok(pairs[n-1][0])&&ok(pairs[n-1][1]))n++;
pairs.slice(0,n).forEach(function(p){keys.push(p[0],p[1]);});
return make(api.rnd(keys));
}});

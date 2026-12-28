LTR.register({id:"finger",name:"手指定位",next:function(i,api){
var pairs=[["f","j"],["d","k"],["s","l"],["a",";"]],n=1,keys=[];
function ok(c){var r=api.letters[c];return !!r&&r[1]>=5&&r[0]/r[1]>=0.8;}
while(n<4&&ok(pairs[n-1][0])&&ok(pairs[n-1][1]))n++;
pairs.slice(0,n).forEach(function(p){keys.push(p[0],p[1]);});
return {keys:[api.rnd(keys)]};
}});

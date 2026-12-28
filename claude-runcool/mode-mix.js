LTR.register({id:"mix",name:"🌀 混合",next:function(i,api){
var order=["finger","letter","word","chord"],id=order[i%4],t=LTR.get(id).next(Math.floor(i/4),api);
t.kind=id;return t;
}});

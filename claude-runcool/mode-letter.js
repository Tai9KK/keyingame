(function(){
var extra={i:["🍦","ice cream"],j:["🍹","juice"],n:["👃","nose"],o:["🐙","octopus"],q:["👸","queen"],u:["☂","umbrella"],v:["🎻","violin"],w:["🍉","watermelon"],y:["💛","yellow"],z:["⭕","zero"]};
function pic(c){
var i,w=window.LTR_WORDS;
for(i=0;i<w.length;i++){if(w[i][0].charAt(0)===c)return [w[i][1],w[i][0]];}
return extra[c]||null;
}
LTR.register({id:"letter",name:"🔤 字母探險",next:function(i,api){
var c=api.set.range==="abc"?"abcdefghij".charAt(i%10):api.rnd(api.pool()),p=pic(c);
api.say(p?c+". "+p[1]:c);
return {keys:[c],pic:p,lower:api.set.cs&&i%2===1,timed:!!api.set.timed};
}});
})();

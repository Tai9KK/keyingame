(function(){
var raw="cat🐱貓,dog🐶狗,pig🐷豬,cow🐮牛,bee🐝蜜蜂,ant🐜螞蟻,bat🦇蝙蝠,fox🦊狐狸,owl🦉貓頭鷹,fish🐟魚,frog🐸青蛙,bear🐻熊,lion🦁獅子,duck🦆鴨子,bird🐦小鳥,crab🦀螃蟹,whale🐳鯨魚,tiger🐯老虎,horse🐴馬,sheep🐑綿羊,"+
"egg🥚蛋,pie🥧派,apple🍎蘋果,cake🍰蛋糕,milk🥛牛奶,rice🍚白飯,corn🌽玉米,pear🍐梨子,kiwi🥝奇異果,bread🍞麵包,grape🍇葡萄,peach🍑桃子,lemon🍋檸檬,banana🍌香蕉,candy🍬糖果,"+
"car🚗汽車,bus🚌公車,taxi🚕計程車,bike🚲腳踏車,ship🚢大船,boat⛵帆船,train🚆火車,truck🚚貨車,plane✈飛機,rocket🚀火箭,"+
"sun☀太陽,moon🌙月亮,star⭐星星,tree🌳大樹,rose🌹玫瑰,rain🌧下雨,snow⛄雪人,fire🔥火,leaf🍃葉子,"+
"hat🎩帽子,key🔑鑰匙,bed🛏床,cup☕杯子,pen🖊筆,bag👜包包,book📖書,ball⚽球,shoe👟鞋子,gift🎁禮物,bell🔔鈴鐺,drum🥁鼓,door🚪門,fan🌀風扇";
var all=raw.split(",").map(function(s){
var m=s.match(/^([a-z]+)([^\u4e00-\u9fff]+)(.+)$/);
return [m[1],m[2],m[3]];
});
var used={};
window.LTR_WORDS=all;
window.LTR_WORD=function(max,rnd){
function fit(){return all.filter(function(w){return w[0].length<=max&&!used[w[0]];});}
var list=fit();
if(!list.length){used={};list=fit();}
var w=rnd(list);used[w[0]]=1;return w;
};
})();

(function(){
function n(o){return Object.keys(o||{}).length;}
var L=[
["first","🐣","🏁",function(D){return n(D.done)>0;}],
["star50","🌟","⭐50",function(D){return D.stars>=50;}],
["star300","👑","⭐300",function(D){return D.stars>=300;}],
["hands","🤝","✋+✋",function(D){return D.chordOk>0;}],
["word10","📚","🐱×10",function(D){return n(D.words)>=10;}],
["row","🔥","✔×10",function(D){return D.best>=10;}],
["explore","🧭","🏝×5",function(D){return n(D.done)>=5;}],
["music","🎵","🥁500",function(D){return (D.hi||0)>=500;}],
["build","🏘","🎁×5",function(D){return window.LTR_ISLAND.all(D).length>=5;}],
["magic","🪄","🌱🌱🌱",function(D){return !!D.merged;}]
];
L[9][1]="✨";
window.LTR_STICKERS={list:L,fresh:function(D){
D.stk=D.stk||{};
return L.filter(function(s){if(D.stk[s[0]]||!s[3](D))return false;D.stk[s[0]]=1;return true;});
}};
})();

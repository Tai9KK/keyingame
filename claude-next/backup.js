window.LTR_BACKUP={
check:function(text,avatars){
var o,i,p,seen={};
try{o=JSON.parse(text);}catch(e){return null;}
if(!o||o.app!=="ltr"||!o.players||!o.data||!o.players.length||o.players.length>4)return null;
for(i=0;i<o.players.length;i++){
p=o.players[i];
if(!p||[1,2,3,4].indexOf(p.id)<0||seen[p.id]||typeof p.name!=="string"||avatars.indexOf(p.av)<0)return null;
if(!o.data[p.id]||typeof o.data[p.id].stars!=="number"||!o.data[p.id].set)return null;
seen[p.id]=1;
}
return o;
}
};

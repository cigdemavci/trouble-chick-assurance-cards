(function(root){'use strict';
const W=15,H=17,D={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},dirs=Object.keys(D),startPos=[1,1],exit=[13,15];
const levels=[
{title:'Operasyon katı',rank:'Junior Denetçi',rects:[[3,2,3,2],[9,2,3,2],[2,6,4,2],[8,5,5,2],[3,10,3,3],[9,10,3,3]],docs:[[7,1],[1,5],[13,4],[7,8],[2,14],[12,14]],staff:[{name:'Fikriye',initial:'👩🏻',color:'#e88942',pos:[13,1],speed:4,patrol:true},{name:'Finans AI Agentı',initial:'🤖',color:'#8595ec',pos:[1,15],speed:5,patrol:false}]},
{title:'Teknoloji laboratuvarı',rank:'Kıdemli Denetçi',rects:[[3,2,2,4],[7,2,2,3],[11,3,2,4],[2,8,5,2],[9,9,3,3],[4,12,3,2]],docs:[[6,2],[10,2],[13,8],[8,7],[1,12],[8,14],[12,13]],staff:[{name:'ChatGPT',initial:'AI',color:'#5bb4a2',pos:[13,1],speed:4,patrol:false},{name:'Nermin',initial:'N',color:'#e798be',pos:[1,15],speed:4,patrol:true}]},
{title:'Yönetim kurulu',rank:'Assurance Lead',rects:[[2,3,4,2],[9,2,3,4],[4,7,6,2],[2,11,3,3],[8,11,5,2],[2,7,1,2]],docs:[[7,2],[13,3],[7,6],[1,9],[12,9],[6,13],[9,14],[13,13]],staff:[{name:'Çiğdem',initial:'Ç',color:'#f2b84d',pos:[13,1],speed:3,patrol:false},{name:'Finans AI Agentı',initial:'🤖',color:'#8595ec',pos:[1,15],speed:4,patrol:true},{name:'Nermin',initial:'N',color:'#e798be',pos:[13,7],speed:5,patrol:true}]}
];
const cats=[[{"name":"Erik","emoji":"🐈‍⬛","route":[[1,3],[1,5],[7,5],[7,1]],"speed":5,"color":"#abb1c4","pos":[1,3],"target":[7,4],"issue":"Bütçe kaçağı","line":"Efendim, bütçe tablosunda aynı harcama iki kez görünüyor. Dosyayı işaretledim."},{"name":"Fındık","color":"#d9a55e","pos":[7,9],"target":[13,11],"issue":"Kayıp belge","line":"Salıncaktan bakarken arşivde unutulmuş bir onay formu gördüm!"}],[{"name":"Batman","color":"#68768e","pos":[6,1],"target":[6,7],"issue":"Güvenlik açığı","line":"Karanlık koridorda yetkisiz erişim kaydı buldum. Takip et!"},{"name":"Ponpon","color":"#e9d7c6","pos":[13,10],"target":[1,10],"issue":"Kalite uygunsuzluğu","line":"Bu rapordaki test kanıtı eksik. Ben bunu onaylamıyorum."}],[{"name":"Viva","color":"#d6ab87","pos":[7,3],"target":[7,10],"issue":"İş yükü dengesizliği","line":"Bir ekibe fazla görev verilmiş. İş yükü tablosunu buldum."},{"name":"Kraliçe","color":"#f4db9f","pos":[13,11],"target":[6,15],"issue":"Çıkar çatışması","line":"Yönetimin kararında bağımsızlık eksikliği var. Gizli tutanağı işaretledim."}]];levels.forEach((l,i)=>l.cats=cats[i]);
const id=p=>p[0]+','+p[1],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],move=(p,d)=>[p[0]+D[d][0],p[1]+D[d][1]];
function blocked(level,p){let [x,y]=p;return x<=0||x>=W-1||y<=0||y>=H-1||level.rects.some(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h)}
function path(level,from,to){if(eq(from,to))return [];let q=[{p:from,route:[]}],seen=new Set([id(from)]);for(let i=0;i<q.length;i++){let {p,route}=q[i];for(const d of dirs){let n=move(p,d);if(blocked(level,n)||seen.has(id(n)))continue;let r=[...route,d];if(eq(n,to))return r;seen.add(id(n));q.push({p:n,route:r})}}return null}
function spawn(i,score=0,lives=3,findings=[]){let level=levels[i];return {level:i,p:[...startPos],dir:null,want:null,docs:level.docs.map(p=>[...p]),staff:level.staff.map((e,i)=>({...e,p:[...e.pos],way:i})),cats:level.cats.map(c=>({...c,pos:[...c.pos],way:1,revealed:false,resolved:false})),findings:[...findings],score,lives,tick:0,freeze:0,cooldown:0,shield:0,status:'ready',message:'Belgeleri topla. Çıkış kapısını aç.'}}
function start(){return spawn(0)}
function begin(s){return s.status==='ready'?{...s,status:'playing'}:s}
function turn(s,d){if(!dirs.includes(d)||!['playing','ready'].includes(s.status))return s;return {...begin(s),want:d}}
function audit(s){if(s.status!=='playing'||s.cooldown>0)return s;return {...s,freeze:10,cooldown:28,message:'BAĞIMSIZ DENETİM! Ekip 1,6 saniye durdu.'}}
const patrol=[[13,1],[13,15],[1,15],[1,1]];
function step(s){if(s.status!=='playing')return s;let level=levels[s.level],n={...s,tick:s.tick+1,freeze:Math.max(0,s.freeze-1),cooldown:Math.max(0,s.cooldown-1),shield:Math.max(0,s.shield-1)};
if(n.want&&!blocked(level,move(n.p,n.want)))n.dir=n.want;
if(n.dir&&!blocked(level,move(n.p,n.dir)))n.p=move(n.p,n.dir);
let k=n.docs.findIndex(p=>eq(p,n.p));if(k>=0){n.docs=n.docs.filter((_,i)=>i!==k);n.score+=100;n.message=n.docs.length?'Kanıt toplandı. +100 XP':'Tüm kanıtlar tamam! Yeşil çıkışa ulaş.'}
n.cats=n.cats.map(cat=>{if(!cat.route||n.tick%cat.speed!==0)return cat;let way=cat.way,target=cat.route[way%cat.route.length];if(eq(cat.pos,target)){way++;target=cat.route[way%cat.route.length]}let r=path(level,cat.pos,target);return r&&r.length?{...cat,way,pos:move(cat.pos,r[0])}:{...cat,way}});
n.cats=n.cats.map(cat=>{if(!cat.revealed&&Math.abs(n.p[0]-cat.pos[0])+Math.abs(n.p[1]-cat.pos[1])<=1){n.message=cat.name+': '+cat.line;return {...cat,revealed:true}}return cat});
n.cats=n.cats.map(cat=>{if(cat.revealed&&!cat.resolved&&eq(n.p,cat.target)){n.score+=150;n.findings=[...n.findings,{level:n.level,name:cat.name,issue:cat.issue}];n.message=cat.name+' · '+cat.issue+' için kanıt alındı! +150 XP';return {...cat,resolved:true}}return cat});
if(n.docs.length===0&&eq(n.p,exit)){n.score+=250;n.status=n.level===levels.length-1?'won':'cleared';n.message=n.status==='won'?'Yönetim kurulu onayladı! Denetim Direktörü oldun.':'Kat tamamlandı! Terfi aldın.';return n}
let touched=n.staff.some(e=>eq(e.p,n.p));
n.staff=n.staff.map(e=>{if(s.freeze>0||n.tick%e.speed!==0)return e;let target=n.p,way=e.way;if(e.patrol){target=patrol[way%patrol.length];if(eq(e.p,target)){way++;target=patrol[way%patrol.length]}}let r=path(level,e.p,target);return r&&r.length?{...e,p:move(e.p,r[0]),way}:{...e,way}});
touched=touched||n.staff.some(e=>eq(e.p,n.p));if(touched&&s.shield===0&&s.freeze===0){n.lives--;n.message=n.lives?'Toplantıya yakalandın! Bir itibar hakkı kaybettin.':'İtibar tükendi. Denetim sona erdi.';n.dir=null;n.want=null;n.p=[...startPos];n.shield=15;n.staff=level.staff.map((e,i)=>({...e,p:[...e.pos],way:i}));if(!n.lives)n.status='lost'}
return n}
function next(s){return s.status==='cleared'?spawn(s.level+1,s.score,Math.min(3,s.lives+1),s.findings):s}
function pause(s){return s.status==='playing'?{...s,status:'paused'}:s.status==='paused'?{...s,status:'playing'}:s}
const api={W,H,D,levels,startPos,exit,blocked,path,start,begin,turn,audit,step,next,pause,spawn};if(typeof module!=='undefined')module.exports=api;else root.Arcade=api
})(typeof globalThis!=='undefined'?globalThis:this);
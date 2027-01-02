const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const gamePath=path.join(__dirname,fs.existsSync(path.join(__dirname,'../dist/game.js'))?'../dist/game.js':'../game.js');
const source=fs.readFileSync(gamePath,'utf8');
function boot(search=''){
  const elements=new Map(), cache=new Map();
  const node=()=>({innerHTML:'',textContent:'',setAttribute(k,v){this[k]=v},addEventListener(){},focus(){}});
  const doc={documentElement:{},querySelector(s){if(!elements.has(s))elements.set(s,node());return elements.get(s)},querySelectorAll(){return []},addEventListener(){}};
  const ctx=vm.createContext({document:doc,localStorage:{getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v)},location:{search},URLSearchParams,window:{scrollTo(){}},confirm:()=>true});
  vm.runInContext(source,ctx);
  return {run:s=>vm.runInContext(s,ctx),doc,cache};
}
test('Both localizations have ten aligned cases and matching answers',()=>{
  const {run}=boot();
  assert.equal(run("trCases.length"),10);assert.equal(run("enCases.length"),10);
  assert.equal(run("trCases.every((c,i)=>c.correct===enCases[i].correct&&c.e.length===3&&enCases[i].e.length===3)"),true);
});
for(const lang of ['tr','en'])test('Perfect audit in '+lang,()=>{
 const {run,doc,cache}=boot('?lang='+lang);
 assert.equal(doc.documentElement.lang,lang);
 run("for(let k=0;k<getCases().length;k++){choose(getCases()[k].correct);next()}");
 assert.equal(run('state.score'),1075);assert.equal(run('state.answers.length'),10);assert.equal(cache.get('corporate-lies-best'),'1075');
 assert.match(doc.querySelector('#game').innerHTML,lang==='en'?/Management's Worst Nightmare/:/Yönetimin kâbusu/);
 assert.match(run("reportText()"),lang==='en'?/NCR REPORT/:/NCR RAPORU/);
 run('reset()');assert.equal(run('state.score'),0);assert.equal(run('best'),1075);
});
test('Wrong choice, duplicate choice and switching languages preserve state',()=>{
 const {run,doc}=boot();
 run('choose(0);choose(1)');assert.equal(run('state.score'),0);assert.equal(run('state.answers.length'),1);
 run("setLanguage('en')");assert.equal(doc.documentElement.lang,'en');assert.match(doc.querySelector('#game').innerHTML,/Wrong evidence/);
 run("next();choose(2);setLanguage('tr')");assert.equal(run('state.score'),100);assert.equal(run('state.answers.length'),2);assert.match(doc.querySelector('#game').innerHTML,/NCR açıldı/);
});

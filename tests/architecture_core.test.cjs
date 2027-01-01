'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
function fn(src,name,indent){const start=src.search(new RegExp('^ {'+indent+'}function '+name+'\\(','m'));assert.ok(start>=0,'source function '+name);const end=src.indexOf('\n'+' '.repeat(indent)+'}',start);assert.ok(end>start,'source function closing '+name);return src.slice(start,end+indent+2)}
function block(src,label,indent){const start=src.indexOf(label);assert.ok(start>=0,label);const end=src.indexOf('\n'+' '.repeat(indent)+'};',start);assert.ok(end>start,label);return src.slice(start,end+indent+3)}
function sandbox(){const nodes=new Map();return vm.createContext({console,document:{getElementById(id){if(!nodes.has(id))nodes.set(id,{textContent:'',innerHTML:'',value:'',checked:false,className:''});return nodes.get(id)}},T:(tr,en)=>en,lang:'en',addLog(){},setScenarioBadge(){},triggerNewGossipWave(){},autoHealCooldown:0})}
function run(ctx,source){return vm.runInContext(source,ctx,{timeout:2000})}
function setup(){const c=vm.createContext({});for(const p of ['deck.js','content.js'])run(c,read(p));return c}
test('QA-01 all 15 teaching case verdict fixtures match independent expected labels',()=>{const c=setup();const expected={gates:'FAIL',oracle:'INCONCLUSIVE',lock:'PASS',mutant:'PASS',judge:'FAIL',eyes:'INCONCLUSIVE',tool:'PASS',box:'INCONCLUSIVE',note:'FAIL',dice:'FAIL',human:'PASS',seal:'INCONCLUSIVE',back:'PASS',moon:'INCONCLUSIVE',tree:'FAIL'};const r=JSON.parse(run(c,'JSON.stringify(Object.fromEntries(Object.entries(CASES).map(([id,x])=>[id,x.answer])))'));assert.deepEqual(r,expected)});
test('QA-02 bilingual fixture explanations exist for all cards',()=>{const c=setup();assert.equal(run(c,'Object.values(CASES).every(x=>x.en.length>=3&&x.tr.length>=3&&x.en[2].length>0&&x.tr[2].length>0)'),true)});
test('QA-03 application source parses and local progress key exists',()=>{for(const p of ['app.js','labs.js','portfolio.js','teacher.js','study.js'])new vm.Script(read(p));assert.match(read('app.js'),/tc\.progress\.v2/)});

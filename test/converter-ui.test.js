import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bindConverter} from '../converter-ui.js';
function fixture(){
 const map=new Map();
 function el(){return {value:'',textContent:'',disabled:false,children:[],listeners:{},addEventListener(k,f){this.listeners[k]=f},replaceChildren(...c){this.children=c},append(c){this.children.push(c)}}}
 const doc={getElementById(id){if(!map.has(id))map.set(id,el());return map.get(id)},createElement:el};doc.getElementById('wcExample').value='conditions';return {doc,$:id=>doc.getElementById(id)}
}
test('real converter UI displays source and output, mappings, copy and download',async()=>{
 const {doc,$}=fixture();let copied,downloaded;
 const ui=bindConverter({document:doc,clipboard:{writeText:async s=>{copied=s}},download:s=>{downloaded=s}});await ui.ready;
 assert.match($('wcTarget').value,/int vie = 100/);assert.match($('wcStatus').textContent,/non exécutée/);assert.ok($('wcChanges').children.length>0);assert.ok($('wcDictionary').children.length>30);
 await $('wcCopy').listeners.click();$('wcDownload').listeners.click();assert.equal(copied,$('wcTarget').value);assert.equal(downloaded,copied);
 $('wcSource').value='Entree.Inconnue();';$('wcSource').listeners.input();assert.equal($('wcTarget').value,'');assert.equal($('wcCopy').disabled,true);await ui.run();assert.match($('wcStatus').textContent,/refusée/);assert.ok($('wcDiagnostics').children.length);
 $('wcExample').value='movement';await $('wcExample').listeners.change();assert.match($('wcTarget').value,/transform.Translate/);
});
test('editing input invalidates an in-flight response',async()=>{
 const {doc,$}=fixture();let resolve;const ui=bindConverter({document:doc,converter:{convert:()=>new Promise(r=>{resolve=r})}});
 $('wcSource').value='different';$('wcSource').listeners.input();resolve({ok:true,source:'stale',diagnostics:[]});await ui.ready;assert.equal($('wcTarget').value,'');assert.equal($('wcDownload').disabled,true);
});
test('converter route has matching DOM bindings and no unsupported language selectors',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),js=readFileSync(new URL('../converter-ui.js',import.meta.url),'utf8');
 assert.match(html,/<section id="converter" hidden>/);assert.match(html,/href="#converter"/);
 for(const m of js.matchAll(/\$\('([^']+)'\)/g))assert.ok(html.includes('id="'+m[1]+'"'),m[1]);
 assert.match(html,/src="\.\/converter-ui\.js"/);assert.match(html,/id="wcTarget" readonly/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {translateFrench,frenchApi,originalPosition} from '../src/french.js';
import {createWarConverter} from '../src/war-converter.js';
import {createFrenchWarConverter} from '../src/french-converter.js';
test('French keywords, aliases, lifecycle and path conversion',()=>{
 const s='public classe Joueur : Comportement { réel vitesse = 5.0; vide Actualiser() { si (Entrée.Touche("z")) { transformation.Déplacer(0, 0, vitesse * Temps.deltaTemps); } } }';
 const r=translateFrench(s);assert.equal(r.ok,true);
 assert.equal(r.source,'public class Joueur : MonoBehaviour { float vitesse = 5.0; void Update() { if (Input.GetKey("z")) { transform.Translate(0, 0, vitesse * Time.deltaTime); } } }');
 assert.equal(r.validation,'not-run');assert.equal(frenchApi.version,1);
});
test('comments, strings and unrelated member identifiers are untouched',()=>{
 const s='// classe si vrai\nchaine texte = "si vrai Journal.Ecrire"; /* vide */ objet.si(); Journal /* note */ . Ecrire(texte);';
 assert.equal(translateFrench(s).source,'// classe si vrai\nstring texte = "si vrai Journal.Ecrire"; /* vide */ objet.si(); Debug /* note */ . Log(texte);');
});
test('unknown French APIs and unsupported literals fail explicitly',()=>{
 for(const s of ['Entree.Inconnue();','"unterminated','/* unterminated','var café = 1;','$"si {vrai}"',"'a'"])assert.equal(translateFrench(s).ok,false,s);
});
test('diagnostic source map accounts for changed token lengths',()=>{
 const s='vide Actualiser() { Journal.Ecrire("x"); }',r=translateFrench(s);
 const p=originalPosition(s,r.source,r.changes,1,r.source.indexOf('Log')+1);
 assert.equal(p.column,s.indexOf('Ecrire')+1);
});
test('converter does not pretend unsupported language pairs work',async()=>{
 const c=createFrenchWarConverter();
 assert.deepEqual(c.list(),[{from:'warscript-fr',to:'warscript'}]);
 assert.equal((await c.convert({from:'python',to:'csharp',source:'print(1)'})).ok,false);
 assert.equal((await c.convert({from:'warscript-fr',to:'warscript',source:'entier a = 1;'})).source,'int a = 1;');
});
test('validation is delegated to the real target compiler when supplied',async()=>{
 const c=createFrenchWarConverter({compileWarScript:s=>({ok:false,diagnostics:[{severity:'error',message:'test',line:1,column:s.indexOf('Log')+1}]})});
 const original='Journal.Ecrire("x");',r=await c.convert({from:'warscript-fr',to:'warscript',source:original});
 assert.equal(r.ok,false);assert.equal(r.source,'');assert.equal(r.validation,'failed');assert.equal(r.diagnostics[0].column,original.indexOf('Ecrire')+1);
});
test('portable registry rejects duplicate routes and supports independent adapters',async()=>{
 const c=createWarConverter();c.register({from:'a',to:'b',convert:s=>({ok:true,source:s,diagnostics:[]})});
 assert.throws(()=>c.register({from:'a',to:'b',convert:()=>{}}),/déjà/);
 assert.equal((await c.convert({from:'a',to:'b',source:'example'})).source,'example');
});

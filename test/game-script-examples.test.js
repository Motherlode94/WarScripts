import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const root=new URL('../examples/game-scripts/',import.meta.url);
const manifest=JSON.parse(await readFile(new URL('manifest.json',root),'utf8'));
test('manifest paths are unique and files exist',async()=>{assert.equal(new Set(manifest.scripts.map(s=>s.path)).size,manifest.scripts.length);for(const s of manifest.scripts){assert.ok(s.path.endsWith('.wls'));assert.ok((await readFile(new URL(s.path,root),'utf8')).length>0)}});
test('compile and import using the pinned Engine compiler',{skip:!process.env.CI},async()=>{const {compileWarScript}=await import('../.engine-reference/script-editor/warscript.js');const {applyScriptSave}=await import('../.engine-reference/script-editor/core.js');for(const [i,s] of manifest.scripts.entries()){const source=await readFile(new URL(s.path,root),'utf8');const result=compileWarScript(source);assert.equal(result.ok,true,s.path+': '+JSON.stringify(result.diagnostics));const project={scripts:[]};const saved=applyScriptSave(project,{script:{id:'qa-'+i,name:s.path.split('/').at(-1),source},baseRevision:0});assert.equal(saved.ok,true,s.path);assert.equal(project.scripts[0].source,source)}});

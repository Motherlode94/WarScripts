import {createWarConverter} from './war-converter.js';
import {translateFrench,originalPosition} from './french.js';
// Optional validator is the actual target compiler supplied by the embedding application.
export function createFrenchWarConverter({compileWarScript}={}){
 const service=createWarConverter();
 service.register({from:'warscript-fr',to:'warscript',convert:async source=>{
  const result=translateFrench(source);if(!result.ok||!compileWarScript)return result;
  const checked=await compileWarScript(result.source);
  if(!checked||typeof checked.ok!=='boolean')throw Error('Le compilateur cible a renvoyé un résultat invalide.');
  const diagnostics=(checked.diagnostics||[]).map(d=>({...d,...originalPosition(source,result.source,result.changes,d.line||1,d.column||1)}));
  return {...result,ok:checked.ok,source:checked.ok?result.source:'',diagnostics,validation:checked.ok?'passed':'failed'};
 }});
 return service;
}

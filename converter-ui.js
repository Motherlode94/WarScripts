import {createFrenchWarConverter,frenchApi} from './src/index.js';
export const examples=Object.freeze({
 conditions:'entier vie = 100;\nsi (vie <= 0) {\n    Journal.Ecrire("Game Over");\n}',
 movement:'public classe Joueur : Comportement {\n    reel vitesse = 5.0;\n    vide Actualiser() {\n        si (Entree.Touche("z")) {\n            transformation.Deplacer(0, 0, vitesse * Temps.deltaTemps);\n        }\n    }\n}',
 loop:'entier i = 0;\ntantque (i < 10) {\n    Journal.Ecrire(i);\n    i += 1;\n}',
 lifecycle:'public classe Exemple : Comportement {\n    vide Demarrer() {\n        Journal.Ecrire("Bonjour WarLike");\n    }\n}'
});
export function bindConverter({document:doc=globalThis.document,converter=createFrenchWarConverter(),clipboard=globalThis.navigator?.clipboard,download}={}){
 const $=id=>doc.getElementById(id);
 const source=$('wcSource'),target=$('wcTarget'),status=$('wcStatus'),diagnostics=$('wcDiagnostics'),copy=$('wcCopy'),save=$('wcDownload'),changes=$('wcChanges'),example=$('wcExample');
 let sequence=0;
 const row=(a,b)=>{const tr=doc.createElement('tr');for(const value of [a,b]){const td=doc.createElement('td');td.textContent=value;tr.append(td)}return tr};
 $('wcDictionary').replaceChildren(...Object.entries({...frenchApi.keywords,...frenchApi.paths}).sort(([a],[b])=>a.localeCompare(b,'fr')).map(([a,b])=>row(a,b)));
 function clear(){target.value='';copy.disabled=true;save.disabled=true;diagnostics.replaceChildren();changes.replaceChildren()}
 function invalidate(){sequence++;clear();status.textContent='Source modifiée. Clique sur Convertir.'}
 async function run(){
  const request=++sequence,input=source.value;clear();status.textContent='Conversion…';
  let result;
  try{result=await converter.convert({from:'warscript-fr',to:'warscript',source:input})}
  catch(error){result={ok:false,source:'',diagnostics:[{message:String(error?.message||error)}]}}
  if(request!==sequence||source.value!==input)return;
  if(!result.ok){status.textContent='Conversion refusée.';for(const d of result.diagnostics){const li=doc.createElement('li');li.textContent=(d.line?'Ligne '+d.line+', colonne '+(d.column||1)+' : ':'')+d.message;diagnostics.append(li)}return}
  target.value=result.source;copy.disabled=!result.source;save.disabled=!result.source;
  status.textContent='Conversion lexicale réussie — validation Engine non exécutée.';
  const unique=new Map((result.changes||[]).map(c=>[c.from+'\u0000'+c.to,[c.from,c.to]]));changes.replaceChildren(...[...unique.values()].slice(0,1000).map(([a,b])=>row(a,b)));
 }
 function reset(){source.value=examples[example.value]||examples.conditions;return run()}
 source.addEventListener('input',invalidate);example.addEventListener('change',reset);
 $('wcConvert').addEventListener('click',run);$('wcReset').addEventListener('click',reset);
 copy.addEventListener('click',async()=>{if(copy.disabled)return;const value=target.value,request=sequence;try{if(!clipboard)throw Error('clipboard unavailable');await clipboard.writeText(value);if(request===sequence)status.textContent='WarScript copié — validation Engine non exécutée.'}catch{if(request===sequence)status.textContent='Copie indisponible. Utilise Exporter .wls.'}});
 save.addEventListener('click',()=>{if(save.disabled)return;if(download){download(target.value);return}const url=URL.createObjectURL(new Blob([target.value],{type:'text/plain;charset=utf-8'}));const a=doc.createElement('a');a.href=url;a.download='script-converti.wls';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 return {run,reset,ready:reset()};
}
if(typeof document!=='undefined')bindConverter();

// WarScripts French dialect v1. Aliases are reserved in this opt-in dialect.
const keywords=Object.freeze({
 classe:'class',prive:'private','privé':'private',protege:'protected','protégé':'protected',
 vide:'void',reel:'float','réel':'float',entier:'int',booleen:'bool','booléen':'bool',chaine:'string','chaîne':'string',
 variable:'var',constante:'const',statique:'static',utiliser:'using',
 si:'if',sinon:'else',tantque:'while',pour:'for',pourChaque:'foreach',dans:'in',
 retourner:'return',arreter:'break','arrêter':'break',continuer:'continue',
 vrai:'true',faux:'false',nul:'null',nouveau:'new',ceci:'this',
 Comportement:'MonoBehaviour',Vecteur2:'Vector2',Vecteur3:'Vector3',Couleur:'Color',ObjetJeu:'GameObject',
 Demarrer:'Start','Démarrer':'Start',Actualiser:'Update',ActualiserFixe:'FixedUpdate',
 ActualiserTard:'LateUpdate',Eveil:'Awake','Éveil':'Awake',LorsActivation:'OnEnable',LorsDesactivation:'OnDisable',LorsDestruction:'OnDestroy'
});
const paths=Object.freeze({
 'Entree.Touche':'Input.GetKey','Entrée.Touche':'Input.GetKey','Entree.TouchePressee':'Input.GetKeyDown','Entrée.TouchePressée':'Input.GetKeyDown',
 'Temps.deltaTemps':'Time.deltaTime','Temps.deltaTempsFixe':'Time.fixedDeltaTime','Temps.temps':'Time.time',
 'transformation.position':'transform.position','transformation.rotation':'transform.rotation',
 'transformation.Deplacer':'transform.Translate','transformation.Déplacer':'transform.Translate',
 'transformation.Tourner':'transform.Rotate','objetJeu.nom':'gameObject.name',
 'objetJeu.Activer':'gameObject.SetActive','objetJeu.estActif':'gameObject.activeSelf',
 'Journal.Ecrire':'Debug.Log','Journal.Écrire':'Debug.Log',
 'Maths.Sin':'Mathf.Sin','Maths.Cos':'Mathf.Cos','Maths.Abs':'Mathf.Abs','Maths.Min':'Mathf.Min','Maths.Max':'Mathf.Max','Maths.Borner':'Mathf.Clamp',
 'Animation.Jouer':'Animator.Play','Animation.DefinirReel':'Animator.SetFloat','Animation.DefinirEntier':'Animator.SetInteger',
 'Animation.DefinirBooleen':'Animator.SetBool','Animation.Declencher':'Animator.SetTrigger',
 'Audio.Jouer':'Audio.Play','Audio.Arreter':'Audio.Stop','Audio.Volume':'Audio.SetVolume',
 'Scene.Charger':'Scene.Load','Scene.Redemarrer':'Scene.Restart','Interface.DefinirTexte':'UI.SetText'
});
export const frenchApi=Object.freeze({version:1,keywords,paths});
const MAX=262144;
const idStart=/[\p{L}_]/u,idRest=/[\p{L}\p{M}\p{N}_]/u,ascii=/^[A-Za-z_][A-Za-z_0-9]*$/;
const roots=new Set(Object.keys(paths).map(k=>k.split('.')[0]));
const own=(o,k)=>Object.hasOwn(o,k);
function loc(s,i){const rows=s.slice(0,i).split('\n');return {line:rows.length,column:rows.at(-1).length+1}}
function fail(s,i,message){return {ok:false,source:'',diagnostics:[{severity:'error',message,...loc(s,i)}],changes:[]}}
function lex(s){
 const out=[];let i=0;
 while(i<s.length){
  const start=i,c=s[i],n=s[i+1];let kind='symbol';
  if(/\s/u.test(c)){kind='space';while(i<s.length&&/\s/u.test(s[i]))i++}
  else if(c==='/'&&n==='/'){kind='comment';i+=2;while(i<s.length&&s[i]!=='\n')i++}
  else if(c==='/'&&n==='*'){kind='comment';const end=s.indexOf('*/',i+2);if(end<0)return fail(s,i,'Commentaire non terminé.');i=end+2}
  else if(c==='"'){kind='string';i++;let closed=false;while(i<s.length){if(s[i]==='\n'||s[i]==='\r')break;if(s[i]==='\\'){i+=2;continue}if(s[i++]==='"'){closed=true;break}}if(!closed)return fail(s,start,'Chaîne non terminée.')}
  else if(c==='$'||c==='@'||c==="'"||c==='#')return fail(s,i,'Syntaxe littérale ou directive non prise en charge par le dialecte français v1.');
  else if(idStart.test(c)){kind='id';i++;while(i<s.length&&idRest.test(s[i]))i++}
  else i++;
  out.push({kind,text:s.slice(start,i),start,end:i});
 }
 return out;
}
// Pure source-to-source transform. No eval, no runtime, no implicit network call.
export function translateFrench(source){
 if(typeof source!=='string')return fail('',0,'Source textuelle attendue.');
 if(source.length>MAX)return fail('',0,'Source limitée à 262144 caractères.');
 const tokens=lex(source);if(!Array.isArray(tokens))return tokens;
 const significant=tokens.filter(t=>t.kind!=='space'&&t.kind!=='comment');
 const changes=[];
 const replace=(t,value)=>{if(t.text!==value)changes.push({start:t.start,end:t.end,from:t.text,to:value})};
 for(let i=0;i<significant.length;i++){
  const t=significant[i];if(t.kind!=='id')continue;
  const prev=significant[i-1]?.text,dot=significant[i+1],member=significant[i+2];
  if(prev!=='.'&&dot?.text==='.'&&member?.kind==='id'){
   const key=t.text.normalize('NFC')+'.'+member.text.normalize('NFC');
   if(own(paths,key)){
    const [root,method]=paths[key].split('.');
    replace(t,root);replace(member,method);i+=2;continue;
   }
   // Scene and Audio are shared English names; leave canonical calls for target validation.
   if(roots.has(t.text.normalize('NFC'))&&!['Scene','Audio'].includes(t.text))return fail(source,member.start,'API française inconnue : '+key);
  }
  const normalized=t.text.normalize('NFC');
  if(prev!=='.'&&own(keywords,normalized)){replace(t,keywords[normalized]);continue}
  if(!ascii.test(t.text))return fail(source,t.start,'Identifiant non compatible avec la cible : '+t.text+'. Utiliser un identifiant ASCII (les alias français accentués sont acceptés).');
 }
 let output='',cursor=0;
 for(const change of changes){output+=source.slice(cursor,change.start);change.targetStart=output.length;output+=change.to;change.targetEnd=output.length;cursor=change.end}
 output+=source.slice(cursor);
 return {ok:true,source:output,diagnostics:[],changes,validation:'not-run'};
}
// Remap canonical compiler positions to the original French source.
export function originalPosition(original,converted,changes,line,column){
 const rows=converted.split('\n');let target=0;
 for(let i=0;i<Math.max(0,Math.min(rows.length-1,line-1));i++)target+=rows[i].length+1;
 target+=Math.max(0,column-1);
 let shift=0;
 for(const c of changes){
  if(target<c.targetStart)break;
  if(target<c.targetEnd)return loc(original,c.start+Math.min(target-c.targetStart,c.end-c.start-1));
  shift+=(c.end-c.start)-(c.targetEnd-c.targetStart);
 }
 return loc(original,Math.min(original.length,target+shift));
}

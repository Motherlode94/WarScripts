// WarConverter portable core v0.1. No language/runtime dependencies.
export function createWarConverter(){
 const adapters=new Map();
 const key=(from,to)=>JSON.stringify([from,to]);
 const valid=id=>typeof id==='string'&&/^[a-z][a-z0-9-]*$/.test(id);
 return Object.freeze({
  register({from,to,convert}){
   if(!valid(from)||!valid(to)||from===to||typeof convert!=='function')throw TypeError('Adaptateur invalide.');
   const k=key(from,to);if(adapters.has(k))throw Error('Adaptateur déjà enregistré.');
   adapters.set(k,{from,to,convert});return this;
  },
  list(){return [...adapters.values()].map(({from,to})=>({from,to}))},
  async convert({from,to,source}={}){
   const failure=message=>({ok:false,source:'',diagnostics:[{severity:'error',message}],from,to});
   if(!valid(from)||!valid(to)||typeof source!=='string'||source.length>262144)return failure('Requête invalide ou source trop volumineuse.');
   const adapter=adapters.get(key(from,to));if(!adapter)return failure('Conversion non disponible : '+from+' → '+to);
   try{
    const result=await adapter.convert(source);
    if(!result||typeof result.ok!=='boolean'||typeof result.source!=='string'||!Array.isArray(result.diagnostics))return failure('Réponse d’adaptateur invalide.');
    return {...result,source:result.ok?result.source:'',from,to};
   }catch(e){return failure(String(e?.message||e))}
  }
 });
}

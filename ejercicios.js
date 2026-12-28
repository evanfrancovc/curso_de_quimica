// Convierte las preguntas y los elementos en ejercicios. No toca la pantalla.
const TEMAS=Object.assign({},...LECCIONES.map(l=>({[l.id]:l.t})),{simbolos:"Símbolos de los elementos",mezclado:"Mezclado"});
const subindices=f=>f.replace(/\d/g,d=>"₀₁₂₃₄₅₆₇₈₉"[d]);

// Azar con semilla: el mismo número da siempre la misma hoja.
function azar(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function revolver(l,r){const a=l.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

const itemPregunta=([t,a,falsas,exp])=>({t,a,ops:[a,...falsas],exp});
const itemsClasificar=c=>c.l.map(([cosa,a,exp])=>({t:`${cosa}. ${c.t}`,a,ops:c.ops,fijo:true,exp}));

// ----- Fórmulas: contar átomos -----
const atomosDe=f=>[...f.matchAll(/([A-Z][a-z]?)(\d*)/g)].map(([,s,n])=>[s,+(n||1)]);
function itemsFormula([nombre,f]){
 const lista=atomosDe(f),total=lista.reduce((x,[,n])=>x+n,0),ver=subindices(f);
 const cuenta=lista.map(([s,n])=>`${n} de ${POR_SIMBOLO.get(s).nombre.toLowerCase()}`).join(lista.length===2?" y ":", ");
 const cerca=(n,otros)=>[...new Set([...otros,n+1,n-1,n+2,n+3])].filter(x=>x>0&&x!==n).slice(0,2).map(String);
 return[...lista.map(([s,n])=>({t:`La fórmula de ${nombre} es ${ver}. ¿Cuántos átomos de ${POR_SIMBOLO.get(s).nombre.toLowerCase()} tiene cada molécula?`,a:String(n),ops:[String(n),...cerca(n,lista.map(x=>x[1]))],exp:`${ver} tiene ${cuenta}.`})),
  {t:`La fórmula de ${nombre} es ${ver}. ¿Cuántos átomos tiene en total cada molécula?`,a:String(total),ops:[String(total),...cerca(total,lista.map(x=>x[1]))],exp:`${ver} tiene ${cuenta}. En total: ${total}.`}];
}

// ----- Tabla: preguntas con los datos de cada elemento -----
const ESTUDIADOS=Object.keys(ESTUDIO).map(s=>POR_SIMBOLO.get(s));
const CONCLASE=["Metal","No metal","Gas noble"];
const itemsTabla=ESTUDIADOS.filter(e=>["metal","no","noble"].includes(e.clase)).map(e=>({t:`${e.nombre} (${e.s}). ¿Qué es?`,a:CLASES[e.clase],ops:CONCLASE,fijo:true,exp:`${e.nombre} es ${{metal:"un metal",no:"un no metal",noble:"un gas noble"}[e.clase]}. ${ESTUDIO[e.s]}`}));

// ----- Símbolos: se repasan con las 5 cajas -----
function itemSimbolo(s,r){
 const e=POR_SIMBOLO.get(s),mismos=ESTUDIADOS.filter(x=>x!==e);
 // Primero los que empiezan con la misma letra, que son los que más se confunden.
 const parecidos=revolver(mismos,r).sort((a,b)=>(b.nombre[0]===e.nombre[0]||b.s[0]===e.s[0])-(a.nombre[0]===e.nombre[0]||a.s[0]===e.s[0])).slice(0,3);
 const alReves=r()<.5,ver=x=>alReves?x.nombre:x.s;
 return{k:s,t:alReves?`¿Qué elemento es ${s}?`:`¿Cuál es el símbolo de ${e.nombre.toLowerCase()}?`,a:ver(e),ops:[e,...parecidos].map(ver),exp:`${e.nombre}: ${s}. ${ESTUDIO[s]}`};
}

const BANCO=Object.fromEntries(LECCIONES.map(({id})=>[id,[...PREGUNTAS[id].map(itemPregunta),...(CLASIFICAR[id]?itemsClasificar(CLASIFICAR[id]):[])]]));
const FORMULAS=MOLECULAS.map(itemsFormula);
const conOpciones=(x,r)=>x.fijo?x:Object.assign({},x,{ops:revolver(x.ops,r)});
// "vista" (opcional) dice qué símbolos ya salieron: los nuevos van primero.
function elegir(tema,n,r,vista){
 if(tema==="simbolos"){
  const l=revolver(Object.keys(ESTUDIO),r);
  return(vista?[...l.filter(s=>!vista(s)),...l.filter(s=>vista(s))]:l).slice(0,n).map(s=>itemSimbolo(s,r));
 }
 // Estos temas mezclan preguntas de pensar con ejercicios de contar o clasificar: la mitad de cada uno.
 const extra=tema==="formulas"?revolver(FORMULAS,r).map(l=>l[Math.floor(r()*l.length)]):tema==="tabla"?revolver(itemsTabla,r):[];
 const de=extra.length?Math.floor(n/2):0;
 return[...revolver(BANCO[tema],r).slice(0,n-de),...extra.slice(0,de)];
}
function tanda(tema,n,semilla,vista){
 const r=azar(semilla);
 const base=tema==="mezclado"?[...LECCIONES.map(l=>l.id),"simbolos"].flatMap(t=>elegir(t,2,r,vista)):elegir(tema,n,r,vista);
 return revolver(base,r).slice(0,n).map(x=>conOpciones(x,r));
}
function tandaRepaso(claves,semilla){const r=azar(semilla);return revolver(claves,r).map(s=>conOpciones(itemSimbolo(s,r),r))}

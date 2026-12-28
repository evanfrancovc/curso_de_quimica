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

// ----- Ejercicios con números. Cada función devuelve muchos ejercicios distintos -----
const al=(r,l)=>l[Math.floor(r()*l.length)];
// Opciones: la correcta y las dos primeras falsas que sean distintas.
const numero=(t,a,falsas,unidad,exp)=>{const ver=x=>String(x).replace(".",",")+unidad;return{t,a:ver(a),ops:[a,...[...new Set(falsas)].filter(x=>x!==a&&x>0).slice(0,2)].map(ver),exp}};
const OBJETOS=[["Un trozo de madera",.6],["Un corcho",.2],["Una vela",.9],["Una piedra",2.6],["Una llave de hierro",7.9],["Una pieza de plomo",11.3],["Una botella de vidrio llena de arena",2],["Un cubo de hielo",.92]];
const densidades=r=>[2,3,4,5,6,7,8,9].map(d=>{const v=al(r,[10,20,30,40]),m=d*v;return numero(`Un objeto tiene una masa de ${m} g y un volumen de ${v} cm³. ¿Cuál es su densidad?`,d,[d+1,m*v,m-v]," g/cm³",`Densidad = masa ÷ volumen: ${m} ÷ ${v} = ${d} g/cm³.`)})
 .concat(OBJETOS.map(([o,d])=>({t:`${o} tiene una densidad de ${String(d).replace(".",",")} g/cm³. El agua tiene 1 g/cm³. ¿Flota?`,a:d<1?"Flota":"Se hunde",ops:["Flota","Se hunde"],fijo:true,exp:d<1?"Es menos denso que el agua.":"Es más denso que el agua."})));
// Temperaturas de fusión y ebullición, redondeadas, a la presión del nivel del mar.
const PUNTOS=[["El alcohol",-114,78],["El mercurio",-39,357],["El estaño",232,2602],["El azufre",115,445],["El hierro",1538,2862],["El oxígeno",-218,-183],["El agua",0,100]];
const temperaturas=r=>PUNTOS.flatMap(([s,f,e])=>["Sólido","Líquido","Gas"].map((a,i)=>{const T=[f-al(r,[10,20,30]),Math.round((f+e)/2),e+al(r,[10,20,50])][i];
 return{t:`${s} se funde a ${f} °C y hierve a ${e} °C. ¿En qué estado está a ${T} °C?`,a,ops:["Sólido","Líquido","Gas"],fijo:true,exp:["Está por debajo de su punto de fusión: sólido.","Está entre el punto de fusión y el de ebullición: líquido.","Está por encima de su punto de ebullición: gas."][i]}}));
const NUCLEOS=[["Li",7],["B",11],["C",12],["C",14],["N",14],["O",16],["F",19],["Na",23],["Al",27],["P",31],["S",32],["Cl",35],["Fe",56]];
const nucleos=r=>NUCLEOS.map(([s,A])=>{const e=POR_SIMBOLO.get(s),N=A-e.n,nom=e.nombre.toLowerCase();return r()<.5
 ?numero(`El ${nom}-${A} tiene número másico ${A} y ${e.n} protones. ¿Cuántos neutrones tiene?`,N,[A,N+2],"",`Neutrones = número másico − protones: ${A} − ${e.n} = ${N}.`)
 :numero(`Un átomo de ${nom} tiene ${e.n} protones y ${N} neutrones. ¿Cuál es su número másico?`,A,[N,A+2],"",`Número másico = protones + neutrones: ${e.n} + ${N} = ${A}.`)});
const concentraciones=r=>[5,10,15,20,25,30,40,50].map(c=>{const v=al(r,[2,3,4,5]),m=c*v,que=al(r,["azúcar","sal"]);return r()<.6
 ?numero(`Hay ${m} g de ${que} en ${v} litros de disolución. ¿Cuál es la concentración?`,c,[m,c+5]," g/L",`Concentración = gramos ÷ litros: ${m} ÷ ${v} = ${c} g/L.`)
 :numero(`Una disolución tiene ${c} g/L de ${que}. ¿Cuántos gramos de ${que} hay en ${v} litros?`,m,[m+c,c]," g",`En cada litro hay ${c} g: ${c} × ${v} = ${m} g.`)});
// Reacciones ajustadas: [coeficiente, fórmula] de cada lado.
const REACCIONES=[[[[2,"H2"],[1,"O2"]],[[2,"H2O"]]],[[[1,"N2"],[3,"H2"]],[[2,"NH3"]]],[[[1,"CH4"],[2,"O2"]],[[1,"CO2"],[2,"H2O"]]],[[[4,"Fe"],[3,"O2"]],[[2,"Fe2O3"]]],[[[2,"Mg"],[1,"O2"]],[[2,"MgO"]]],[[[1,"C"],[1,"O2"]],[[1,"CO2"]]],[[[2,"H2O2"]],[[2,"H2O"],[1,"O2"]]],[[[2,"Na"],[1,"Cl2"]],[[2,"NaCl"]]],[[[6,"CO2"],[6,"H2O"]],[[1,"C6H12O6"],[6,"O2"]]]];
const contar=lado=>{const c={};lado.forEach(([k,f])=>atomosDe(f).forEach(([s,n])=>c[s]=(c[s]||0)+k*n));return c};
const ajustada=([a,b])=>{const x=contar(a),y=contar(b);return Object.keys({...x,...y}).every(s=>x[s]===y[s])};
const escribirReaccion=lados=>lados.map(l=>l.map(([k,f])=>(k>1?k+" ":"")+subindices(f)).join(" + ")).join(" → ");
function itemReaccion(lados){
 const x=contar(lados[0]),y=contar(lados[1]),mal=Object.keys(x).find(s=>x[s]!==y[s]),bien=!mal;
 return{t:`¿Está ajustada? ${escribirReaccion(lados)}`,a:bien?"Sí":"No",ops:["Sí","No"],fijo:true,exp:bien?`Hay los mismos átomos a los dos lados: ${Object.entries(x).map(([s,n])=>n+" de "+s).join(", ")}.`:`De ${mal} hay ${x[mal]} a la izquierda y ${y[mal]} a la derecha.`};
}
const ecuaciones=r=>REACCIONES.map(e=>itemReaccion(r()<.5?e:e.map(l=>l.map(([,f])=>[1,f])))).concat(["H2O","CO2","NH3","CH4","Fe2O3"].map(f=>{const k=al(r,[2,3,4,5]),[s,n]=al(r,atomosDe(f)),nom=POR_SIMBOLO.get(s).nombre.toLowerCase();
 return numero(`¿Cuántos átomos de ${nom} hay en ${k} ${subindices(f)}?`,k*n,[n,k+n,k,k*n+1,k*n+2],"",`Cada ${subindices(f)} tiene ${n} de ${nom}: ${k} × ${n} = ${k*n}.`)}));
// pH aproximado de cosas conocidas.
const PH=[["El jugo de limón",2],["El vinagre",3],["El café",5],["La leche de vaca",6.6],["El agua pura",7],["El agua con bicarbonato",8.5],["El agua con jabón",10],["La lavandina",13]];
const acidez=r=>{const com=x=>String(x).replace(".",",");return PH.map(([s,h])=>({t:`${s} tiene un pH de ${com(h)}, más o menos. ¿Qué es?`,a:h<7?"Ácido":h>7?"Básico":"Neutro",ops:["Ácido","Neutro","Básico"],fijo:true,exp:h<7?"Su pH es menor que 7.":h>7?"Su pH es mayor que 7.":"Su pH es justo 7."}))
 .concat([0,1,2].map(()=>{const l=revolver([1,2,3,4,5,6,8,9,10,11,12],r).slice(0,3),mas=r()<.5,a=(mas?Math.min:Math.max)(...l);return{t:`Tres líquidos tienen pH ${l.join(", ")}. ¿Cuál es el más ${mas?"ácido":"básico"}?`,a:"El de pH "+a,ops:l.map(x=>"El de pH "+x),exp:mas?"Cuanto más bajo el pH, más ácido.":"Cuanto más alto el pH, más básico."}}))};

const BANCO=Object.fromEntries(LECCIONES.map(({id})=>[id,[...PREGUNTAS[id].map(itemPregunta),...(CLASIFICAR[id]?itemsClasificar(CLASIFICAR[id]):[])]]));
const FORMULAS=MOLECULAS.map(itemsFormula);
const EXTRA={materia:densidades,estados:temperaturas,formulas:r=>FORMULAS.map(l=>al(r,l)),tabla:()=>itemsTabla,isotopos:nucleos,disoluciones:concentraciones,ecuaciones,acidos:acidez};
const conOpciones=(x,r)=>x.fijo?x:Object.assign({},x,{ops:revolver(x.ops,r)});
// "vista" (opcional) dice qué símbolos ya salieron: los nuevos van primero.
function elegir(tema,n,r,vista){
 if(tema==="simbolos"){
  const l=revolver(Object.keys(ESTUDIO),r);
  return(vista?[...l.filter(s=>!vista(s)),...l.filter(s=>vista(s))]:l).slice(0,n).map(s=>itemSimbolo(s,r));
 }
 // Estos temas mezclan preguntas de pensar con ejercicios de contar, calcular o clasificar: la mitad de cada uno.
 const extra=EXTRA[tema]?revolver(EXTRA[tema](r),r):[],de=Math.floor(Math.min(n/2,extra.length));
 return[...revolver(BANCO[tema],r).slice(0,n-de),...extra.slice(0,de)];
}
function tanda(tema,n,semilla,vista){
 const r=azar(semilla);
 const base=tema==="mezclado"?[...LECCIONES.map(l=>l.id),"simbolos"].flatMap(t=>elegir(t,2,r,vista)):elegir(tema,n,r,vista);
 return revolver(base,r).slice(0,n).map(x=>conOpciones(x,r));
}
function tandaRepaso(claves,semilla){const r=azar(semilla);return revolver(claves,r).map(s=>conOpciones(itemSimbolo(s,r),r))}

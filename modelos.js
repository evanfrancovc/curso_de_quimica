// Dibujos y juegos para mover dentro de las lecciones nuevas. Usa el, btn y p, que están en index.html.
// Balanza de átomos: cambia los números grandes hasta tener los mismos átomos a los dos lados.
function balanza(){
 const caja=el("div",{className:"card"}),usar=REACCIONES.slice(0,4);let n=0;
 function mostrar(){
  const lados=usar[n].map(l=>l.map(([,f])=>[1,f])),cuenta=el("div"),dice=p("");dice.setAttribute("role","status");
  const ver=()=>{
   const x=contar(lados[0]),y=contar(lados[1]),bien=ajustada(lados);
   cuenta.replaceChildren(...Object.keys(x).map(s=>p(`${POR_SIMBOLO.get(s).nombre}: ${x[s]} a la izquierda, ${y[s]} a la derecha ${x[s]===y[s]?"✅":"❌"}`)));
   dice.textContent=bien?"🎉 ¡Ajustada! "+escribirReaccion(lados):"Todavía no: cambia los números.";
   sig.hidden=!bien;
  };
  const lado=l=>l.flatMap((par,i)=>{
   const s=el("select");for(let k=1;k<=4;k++)s.add(new Option(k,k));s.setAttribute("aria-label","Cuántas moléculas de "+subindices(par[1]));
   s.onchange=()=>{par[0]=+s.value;ver()};
   return[...(i?[" + "]:[]),el("span",{className:"termino"},s,subindices(par[1]))];
  });
  const sig=btn(n<usar.length-1?"Otra reacción":"Empezar otra vez",()=>{n=(n+1)%usar.length;mostrar();caja.querySelector("select").focus()},"sec");
  caja.replaceChildren(el("h3",{textContent:`Prueba: ajusta la reacción ${n+1} de ${usar.length}`}),el("div",{className:"reaccion"},...lado(lados[0])," → ",...lado(lados[1])),cuenta,dice,sig);
  ver();
 }
 mostrar();return caja;
}
// Escala de pH: mueve el control y mira qué es.
function escalaPH(){
 const color=h=>h<7?`hsl(${Math.round(h*17)} 85% 45%)`:h>7?`hsl(${Math.round(150+(h-7)*17)} 70% 35%)`:"hsl(120 60% 35%)";
 const barra=el("div",{className:"ph"}),mover=el("input",{id:"ph",type:"range",min:0,max:14,step:1,value:7}),dice=p("");dice.setAttribute("role","status");barra.setAttribute("aria-hidden","true");
 for(let h=0;h<=14;h++){const c=el("span",{textContent:h});c.style.background=color(h);barra.append(c)}
 const ver=()=>{
  const h=+mover.value,cerca=PH.filter(([,x])=>Math.floor(x)===h).map(([s])=>s.toLowerCase());
  [...barra.children].forEach((c,i)=>c.classList.toggle("aqui",i===h));
  dice.textContent=`pH ${h}: ${h<7?"ácido":h>7?"básico":"neutro"}.`+(cerca.length?` Cerca de aquí está ${cerca.join(" y ")}.`:"");
 };
 mover.oninput=ver;ver();
 return el("div",{className:"card"},el("h3",{textContent:"Prueba: la escala de pH"}),el("label",{htmlFor:"ph",textContent:"Mueve el control"}),mover,barra,dice,p("Los valores son aproximados. Los colores dependen del indicador que se use.","tip"));
}

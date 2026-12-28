// Un dibujo por lección, hecho con SVG. Sirve en pantalla y en papel: lo importante va escrito, no solo en colores.
const dibujo=(()=>{
 const W=420,TINTA="#221d3f";
 const s=(tag,at,...kids)=>{const n=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const k in at)n.setAttribute(k,at[k]);n.append(...kids);return n};
 const t=(x,y,texto,at)=>s("text",Object.assign({x,y,"text-anchor":"middle","font-size":14,fill:TINTA},at),texto);
 const caja=(x,y,w,h,fill)=>s("rect",{x,y,width:w,height:h,rx:8,fill:fill||"#fff",stroke:"#5b45e0","stroke-width":2});
 const bola=(x,y,r,fill,letra)=>s("g",{},s("circle",{cx:x,cy:y,r,fill,stroke:TINTA,"stroke-width":1.2}),...(letra?[t(x,y+r*.36,letra,{"font-size":r*1.1,"font-weight":700})]:[]));
 const flecha=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),q=d=>`${x2-9*Math.cos(a+d)},${y2-9*Math.sin(a+d)}`;return s("g",{},s("line",{x1,y1,x2,y2,stroke:TINTA,"stroke-width":2}),s("polygon",{points:`${x2},${y2} ${q(.45)} ${q(-.45)}`,fill:TINTA}))};
 const COLOR={H:"#ffffff",O:"#ff9a8d",C:"#b9b9c4",N:"#a9c4ff"};
 const agua=(x,y,k=1)=>s("g",{},bola(x-16*k,y+11*k,9*k,COLOR.H,"H"),bola(x+16*k,y+11*k,9*k,COLOR.H,"H"),bola(x,y,13*k,COLOR.O,"O"));
 const par=(x,y,e,r)=>s("g",{},bola(x-r*.9,y,r,COLOR[e],e),bola(x+r*.9,y,r,COLOR[e],e));
 // Protones y neutrones juntos en el centro.
 const nucleo=(x,y,p,n)=>{const g=s("g",{});for(let i=0;i<p+n;i++){const d=8*Math.sqrt(i),a=i*2.4;const proton=i%2===0?i/2<p:(i-1)/2>=n;g.append(bola(x+d*Math.cos(a),y+d*Math.sin(a),7.5,proton?"#ff9a8d":"#d8d8e2",proton?"+":""))}return g};
 const vaso=(x,y,w,h,nivel,fill)=>s("g",{},s("rect",{x,y:y+nivel,width:w,height:h-nivel,fill}),s("path",{d:`M${x} ${y}V${y+h}H${x+w}V${y}`,fill:"none",stroke:TINTA,"stroke-width":2.5}));
 // Puntos repartidos sin azar, para que el dibujo salga siempre igual.
 const puntos=(x,y,w,h,n,r,fill)=>Array.from({length:n},(_,i)=>bola(x+w*((i*.618+.2)%1),y+h*((i+.5)/n),r,fill));
 const TODOS={
 quimica:[150,"Los pasos de un experimento. Si la hipótesis falla, se vuelve a pensar otra.","Seis pasos en orden: observo, pregunto, hipótesis, experimento, anoto y conclusión.",()=>[
  ...["1. Observo","2. Pregunto","3. Hipótesis"].flatMap((x,i)=>[caja(8+i*140,12,124,44,"#f3f1ff"),t(70+i*140,39,x)]),
  ...["6. Conclusión","5. Anoto","4. Experimento"].flatMap((x,i)=>[caja(8+i*140,92,124,44,"#eafaf0"),t(70+i*140,119,x)]),
  flecha(132,34,147,34),flecha(272,34,287,34),flecha(350,56,350,91),flecha(288,114,273,114),flecha(148,114,133,114)]],
 materia:[190,"El mismo tamaño, distinta masa. A la derecha: lo menos denso flota.","Dos cubos iguales, uno con pocas partículas y otro con muchas, y un vaso donde el corcho flota y la piedra se hunde.",()=>[
  caja(12,30,90,90),caja(122,30,90,90),...[0,1,2].flatMap(a=>[0,1,2].map(b=>bola(32+a*25,50+b*25,6,"#a9c4ff"))),
  ...[0,1,2,3,4,5].flatMap(a=>[0,1,2,3,4,5].map(b=>bola(133+a*13.6,41+b*13.6,6,"#a9c4ff"))),
  t(57,142,"menos denso"),t(167,142,"más denso"),t(112,170,"los dos: el mismo volumen"),
  vaso(258,20,140,125,30,"#cfe4ff"),s("rect",{x:276,y:40,width:36,height:20,rx:4,fill:"#d9a066",stroke:TINTA}),s("ellipse",{cx:358,cy:130,rx:22,ry:13,fill:"#9a9aa6",stroke:TINTA}),
  t(294,82,"corcho"),t(358,110,"piedra"),t(328,170,"agua: 1 g/cm³")]],
 particulas:[205,"Es un modelo: en un átomo de verdad, el núcleo sería muchísimo más pequeño.","Un átomo de carbono con 6 protones y 6 neutrones en el núcleo y 6 electrones alrededor, y una molécula de agua.",()=>[
  s("circle",{cx:105,cy:92,r:46,fill:"none",stroke:"#8d86b8","stroke-dasharray":"4 4"}),s("circle",{cx:105,cy:92,r:78,fill:"none",stroke:"#8d86b8","stroke-dasharray":"4 4"}),
  nucleo(105,92,6,6),...[[46,0],[46,Math.PI],[78,.8],[78,2.35],[78,3.95],[78,5.5]].map(([r,a])=>bola(105+r*Math.cos(a),92+r*Math.sin(a),7,"#ffe08a","−")),
  t(105,196,"átomo de carbono"),bola(222,34,8,"#ff9a8d","+"),t(238,39,"protón",{"text-anchor":"start"}),bola(222,60,8,"#d8d8e2"),t(238,65,"neutrón",{"text-anchor":"start"}),bola(322,34,8,"#ffe08a","−"),t(338,39,"electrón",{"text-anchor":"start"}),
  agua(310,118,2),t(310,196,"molécula de agua: H₂O")]],
 estados:[215,"Las mismas moléculas en los tres estados.","Tres cajas: sólido con partículas ordenadas, líquido con partículas juntas y sueltas, gas con partículas muy separadas. De sólido a líquido es fusión, de líquido a gas vaporización; al revés, solidificación y condensación.",()=>[
  ...["Sólido","Líquido","Gas"].flatMap((x,i)=>[caja(8+i*146,48,112,100),t(64+i*146,168,x,{"font-weight":700})]),
  ...[0,1,2,3].flatMap(a=>[0,1,2].map(b=>bola(37+a*18,137-b*18,8.5,"#a9c4ff"))),
  ...[[166,138],[184,137],[202,139],[221,137],[240,138],[256,134],[174,121],[193,120],[213,121],[231,122],[248,117],[184,104]].map(([x,y])=>bola(x,y,8.5,"#a9c4ff")),
  ...[[318,66],[392,78],[350,102],[322,134],[396,130]].map(([x,y])=>bola(x,y,8.5,"#a9c4ff")),
  t(137,16,"fusión"),flecha(98,28,176,28),t(283,16,"vaporización"),flecha(244,28,322,28),flecha(176,184,98,184),t(137,206,"solidificación"),flecha(322,184,244,184),t(283,206,"condensación")]],
 mezclas:[180,"¿Una sola sustancia? Pura. ¿Varias? Mira si distingues las partes.","Tres vasos: uno con un solo tipo de partícula, uno con dos tipos bien repartidos y uno con dos tipos en capas separadas.",()=>{const rej=(x,f)=>[0,1,2,3].flatMap(a=>[0,1,2,3].map(b=>bola(x+20+a*23,42+b*21,8,f(a,b))));const A="#a9c4ff",B="#ffd27a";
  return[vaso(15,14,110,104,10,"#fbfaff"),vaso(155,14,110,104,10,"#fbfaff"),vaso(295,14,110,104,10,"#fbfaff"),...rej(15,()=>A),...rej(155,(a,b)=>(a+2*b)%4===0?B:A),...rej(295,(a,b)=>b>1?B:A),
   t(70,140,"Pura",{"font-weight":700}),t(210,140,"Homogénea",{"font-weight":700}),t(350,140,"Heterogénea",{"font-weight":700}),t(70,160,"agua sola"),t(210,160,"agua con sal"),t(350,160,"agua con arena")]}],
 cambios:[215,"Arriba, las moléculas son las mismas. Abajo, los átomos se unen de otra manera.","Cambio físico: moléculas de agua juntas pasan a estar separadas. Cambio químico: dos moléculas de hidrógeno y una de oxígeno forman dos de agua.",()=>[
  t(8,18,"Cambio físico: el agua se evapora",{"text-anchor":"start","font-weight":700}),agua(42,44),agua(102,44),agua(72,76),flecha(170,60,225,60),agua(260,42),agua(345,72),agua(390,38),
  s("line",{x1:8,y1:104,x2:412,y2:104,stroke:"#dad5f5","stroke-width":2}),
  t(8,128,"Cambio químico: se forma agua",{"text-anchor":"start","font-weight":700}),par(36,162,"H",10),par(88,162,"H",10),t(121,168,"+",{"font-size":20}),par(155,162,"O",13),flecha(198,162,240,162),agua(290,157,1.1),agua(362,157,1.1),
  t(62,200,"hidrógeno"),t(155,200,"oxígeno"),t(326,200,"agua")]],
 formulas:[180,"El número pequeño cuenta los átomos de su izquierda.","La fórmula del agua, H₂O, con sus partes explicadas, y los dibujos de las moléculas de agua y de dióxido de carbono.",()=>[
  t(92,82,"H₂O",{"font-size":56,"font-weight":700}),flecha(92,120,92,98),t(100,138,"2 átomos de H"),flecha(134,22,134,36),t(134,16,"sin número: 1 de O"),t(100,166,"total: 2 + 1 = 3"),
  agua(330,34,1.4),t(330,80,"H₂O: agua"),bola(302,122,16,COLOR.O,"O"),bola(358,122,16,COLOR.O,"O"),bola(330,122,15,COLOR.C,"C"),t(330,162,"CO₂: dióxido de carbono",{"font-size":13})]],
 tabla:[215,"M: metal · N: no metal · S: metaloide · G: gas noble. En gris, los que todavía se conocen poco.","Tabla periódica en miniatura: metales a la izquierda y en el centro, metaloides en escalera, no metales arriba a la derecha y gases nobles en la última columna.",()=>{const C={metal:["#bcd2f7","M"],no:["#a9e3b6","N"],semi:["#ffe08a","S"],noble:["#e9b8ef","G"],raro:["#e4e4ea",""]};
  return[...ELEMENTOS.map(e=>{const x=34+(e.col-1)*21,y=26+(e.fila-1)*18+(e.fila>7?0:0),[f,l]=C[e.clase];return s("g",{},s("rect",{x,y,width:20,height:17,fill:f,stroke:"#8d86b8","stroke-width":.7}),...(l?[t(x+10,y+13,l,{"font-size":11})]:[]))}),
   ...[1,2,3,4,5,6,7].map(n=>t(22,21+n*18,n,{"font-size":12})),t(223,14,"18 grupos (columnas) →",{"font-size":13}),s("g",{transform:"translate(11 90) rotate(-90)"},t(0,0,"7 períodos",{"font-size":12}))]}],
 bolivia:[160,"De cada 100 kilogramos de una persona, más o menos.","Barras: oxígeno 65, carbono 18, hidrógeno 10, nitrógeno 3 y todos los demás 4.",()=>
  [["Oxígeno",65],["Carbono",18],["Hidrógeno",10],["Nitrógeno",3],["Los demás",4]].flatMap(([n,v],i)=>[t(92,24+i*30,n,{"text-anchor":"end"}),s("rect",{x:102,y:8+i*30,width:v*4,height:22,rx:3,fill:"#8f7ff0"}),t(110+v*4,24+i*30,v+" kg",{"text-anchor":"start"})])],
 isotopos:[185,"Los dos son carbono, porque tienen 6 protones.","Núcleo de carbono-12, con 6 protones y 6 neutrones, y núcleo de carbono-14, con 6 protones y 8 neutrones.",()=>[
  nucleo(110,58,6,6),nucleo(310,58,6,8),t(110,122,"carbono-12",{"font-weight":700}),t(310,122,"carbono-14",{"font-weight":700}),t(110,144,"6 protones + 6 neutrones"),t(310,144,"6 protones + 8 neutrones"),
  bola(130,168,8,"#ff9a8d","+"),t(145,173,"protón",{"text-anchor":"start"}),bola(230,168,8,"#d8d8e2"),t(245,173,"neutrón",{"text-anchor":"start"})]],
 disoluciones:[165,"La misma agua con cada vez más soluto.","Tres vasos: uno con pocas partículas de soluto, uno con muchas y uno con muchas y además soluto sin disolver en el fondo.",()=>[
  vaso(15,14,110,104,14,"#e6f1ff"),vaso(155,14,110,104,14,"#cfe4ff"),vaso(295,14,110,104,14,"#cfe4ff"),...puntos(25,36,90,74,5,5,"#ffd27a"),...puntos(165,36,90,74,16,5,"#ffd27a"),...puntos(305,34,90,62,18,5,"#ffd27a"),
  ...Array.from({length:10},(_,i)=>bola(302+i*10.6,112,5,"#ffd27a")),t(70,140,"Diluida",{"font-weight":700}),t(210,140,"Concentrada",{"font-weight":700}),t(350,140,"Saturada",{"font-weight":700}),t(350,158,"sobra en el fondo",{"font-size":13})]],
 ecuaciones:[170,"Ajustada: los mismos átomos a los dos lados.","Dos moléculas de hidrógeno y una de oxígeno a la izquierda; dos de agua a la derecha. A cada lado hay 4 hidrógenos y 2 oxígenos.",()=>[
  t(60,24,"2 H₂",{"font-size":20,"font-weight":700}),t(112,24,"+",{"font-size":20}),t(158,24,"O₂",{"font-size":20,"font-weight":700}),flecha(200,18,240,18),t(325,24,"2 H₂O",{"font-size":20,"font-weight":700}),
  par(60,60,"H",12),par(60,96,"H",12),par(158,78,"O",16),agua(285,72,1.4),agua(365,72,1.4),
  t(110,142,"4 de H y 2 de O"),t(210,142,"="),t(325,142,"4 de H y 2 de O")]],
 rapidez:[185,"La misma cantidad: al cortarla, hay más superficie donde chocar.","Un cuadrado grande con pocas partículas alrededor y el mismo cuadrado cortado en nueve trozos con muchas más partículas tocándolo.",()=>[
  s("rect",{x:60,y:35,width:84,height:84,fill:"#d9a066",stroke:TINTA,"stroke-width":2}),...[0,1,2].flatMap(k=>[[74+k*28,27],[74+k*28,127],[52,49+k*28],[152,49+k*28]]).map(([x,y])=>bola(x,y,6,"#a9c4ff")),
  ...[0,1,2].flatMap(a=>[0,1,2].flatMap(b=>{const x=250+a*48,y=13+b*48;return[s("rect",{x,y,width:28,height:28,fill:"#d9a066",stroke:TINTA,"stroke-width":2}),...(a<2?[bola(x+38,y+14,6,"#a9c4ff")]:[]),...(b<2?[bola(x+14,y+38,6,"#a9c4ff")]:[]),...(a===0?[bola(x-9,y+14,6,"#a9c4ff")]:[]),...(a===2?[bola(x+37,y+14,6,"#a9c4ff")]:[])]})),
  t(102,162,"Un trozo grande:"),t(102,179,"más lento"),t(312,162,"Trozos pequeños:"),t(312,179,"más rápido")]],
 acidos:[150,"La escala de pH, con valores aproximados.","Escala de 0 a 14: limón 2, café 5, agua pura 7, jabón 10 y lavandina 13. A la izquierda ácido, en el medio neutro, a la derecha básico.",()=>[
  ...Array.from({length:15},(_,h)=>s("g",{},s("rect",{x:7+h*27,y:54,width:27,height:30,fill:h<7?`hsl(${h*17} 85% 72%)`:h>7?`hsl(${150+(h-7)*17} 60% 72%)`:"hsl(120 50% 72%)",stroke:TINTA,"stroke-width":.8}),t(20.5+h*27,74,h))),
  ...[[2,"limón"],[5,"café"],[7,"agua pura"],[10,"jabón"],[13,"lavandina"]].flatMap(([h,n])=>[t(Math.min(20.5+h*27,384),20,n,{"font-size":13}),flecha(20.5+h*27,28,20.5+h*27,51)]),
  flecha(150,104,20,104),t(85,128,"más ácido"),t(210,128,"neutro"),flecha(270,104,400,104),t(335,128,"más básico")]],
 casa:[205,"Lo que se forma cuando arde el gas de la cocina, con aire y sin bastante aire.","Con bastante aire se forma dióxido de carbono y agua. Con poco aire se forma además monóxido de carbono, un gas venenoso.",()=>{const llama=(x,y,f)=>s("path",{d:`M${x} ${y-34}C${x+26} ${y-8} ${x+18} ${y+16} ${x} ${y+16}C${x-18} ${y+16} ${x-26} ${y-8} ${x} ${y-34}Z`,fill:f,stroke:TINTA,"stroke-width":2});
  return[caja(8,8,404,84,"#eafaf0"),caja(8,108,404,84,"#fdeeee"),llama(48,58,"#8fb8ff"),llama(48,158,"#ffc857"),t(128,46,"Gas +"),t(128,66,"bastante aire"),t(128,146,"Gas +"),t(128,166,"poco aire"),flecha(185,52,222,52),flecha(185,152,222,152),
   t(318,46,"dióxido de carbono"),t(318,66,"y agua"),t(318,136,"también"),t(318,156,"monóxido de carbono",{"font-weight":700}),t(318,176,"¡venenoso!",{"font-weight":700})]}]
 };
 return id=>{
  const [alto,pie,describe,partes]=TODOS[id],fig=document.createElement("figure"),cap=document.createElement("figcaption");
  cap.textContent=pie;fig.append(s("svg",{viewBox:`0 0 ${W} ${alto}`,role:"img","aria-label":describe},...partes()),cap);return fig;
 };
})();

// Material para aprender cada lección antes de practicar. La clave es el id de la lección.
// inicio: la idea en palabras muy fáciles. mas: más explicación, [subtítulo,[párrafos]]. vida: ejemplos de todos los días.
// resueltos: [ejercicio,[pasos],respuesta], del mismo tipo que los de práctica. errores: [lo que se suele creer, lo correcto].
// enlaces: [título, dirección, para qué sirve]. Se revisaron uno por uno el 28 de diciembre de 2026.
const APRENDER={
quimica:{
 inicio:"Hacer ciencia es como ser detective: miras, preguntas, haces una prueba y decides con lo que viste, no con lo que imaginas.",
 mas:[["Un experimento, paso a paso",[
   "Observas: dejaste dos panes iguales, uno en una bolsa y otro sin nada, y el de afuera se puso duro. Preguntas: ¿la bolsa evita que el pan se endurezca?",
   "Hipótesis: \"Si guardo el pan en una bolsa cerrada, se mantiene blando más tiempo\". Una buena hipótesis se puede comprobar. \"El pan de la bolsa es más feliz\" no se puede comprobar.",
   "Experimento: tomas dos trozos del mismo pan, del mismo tamaño, en el mismo lugar. Uno va en bolsa y otro no. Los tocas cada día y anotas. Conclusión: dices si los datos apoyan tu hipótesis."]],
  ["Las tres cosas que hay que cuidar",[
   "Lo que cambias: una sola cosa, en este caso la bolsa. Lo que mides: lo duro que está el pan. Lo que dejas igual: el tipo de pan, el tamaño, el lugar y el tiempo. Los científicos llaman variables a todo lo que puede cambiar.",
   "Si cambias dos cosas a la vez, no sabrás cuál causó el resultado. Y si el experimento sale distinto de lo que pensabas, no fallaste: aprendiste que tu hipótesis no servía. También conviene repetirlo, porque una sola vez puede ser casualidad."]]],
 vida:["Cocinar un huevo: la clara pasa de transparente a blanca porque sus sustancias cambian.","Lavarte las manos con jabón: el jabón ayuda a que la grasa se vaya con el agua.","Las pilas del control remoto: adentro ocurre una reacción que da electricidad.","El agua del caño: en la planta de tratamiento se limpia y se le agrega un poco de cloro para matar microbios."],
 resueltos:[
  ["Quieres saber si una planta crece más con más luz. Pones una planta grande al sol y una pequeña a la sombra. ¿Es un experimento justo?",["Busca qué cambia entre las dos: la luz y también el tamaño de la planta.","Son dos cosas distintas. Si una crece más, no sabrás por cuál de las dos fue."],"No. Hay que usar dos plantas iguales, con la misma tierra y la misma agua, y cambiar solo la luz."],
  ["\"Creo que la sal se disuelve más rápido si remuevo\". ¿Es observación, hipótesis o conclusión?",["¿Ya se hizo la prueba? No: dice \"creo\".","Es una respuesta posible que todavía hay que probar."],"Es una hipótesis."],
  ["Un laboratorio mide cuánto plomo hay en el agua de un río. ¿Qué rama de la química es?",["Pregúntate qué busca: averiguar qué hay en una muestra y cuánto.","Inorgánica estudia minerales y sales; orgánica, compuestos del carbono; bioquímica, sustancias de los seres vivos; analítica, qué contiene una muestra y cuánto."],"Es química analítica."]],
 errores:[["\"Lo químico es malo y lo natural es bueno\".","Todo está hecho de sustancias químicas, también el agua y las frutas. Hay venenos naturales y medicinas hechas en laboratorio."],["\"Una hipótesis es una respuesta segura\".","Es una respuesta posible. Se acepta o se descarta después de probarla."],["\"Si el resultado no es el que quería, lo cambio\".","Los datos se anotan como salieron. Un resultado inesperado también enseña."]],
 enlaces:[["NASA Space Place: ¿Qué es la ciencia?","https://spaceplace.nasa.gov/science/sp/","Lectura corta, con un ejemplo de experimento con árboles."],["Vikidia: Método científico","https://es.vikidia.org/wiki/M%C3%A9todo_cient%C3%ADfico","Enciclopedia para niños. Usa el azúcar en agua como ejemplo."]]},

materia:{
 inicio:"Si puedes pesarlo y ocupa un lugar, es materia. La densidad dice qué tan \"apretada\" está esa materia.",
 mas:[["Cómo se mide la masa y el volumen",[
   "La masa se mide con una balanza. 1 kilogramo (kg) son 1000 gramos (g). Una moneda tiene unos pocos gramos y tú tienes muchos kilogramos.",
   "El volumen de un líquido se mide con una jarra con rayitas. 1 litro (L) son 1000 mililitros (mL). Un mililitro ocupa lo mismo que un cubito de 1 centímetro de lado, que se llama centímetro cúbico: 1 mL = 1 cm³.",
   "¿Y el volumen de una piedra, que no tiene forma de caja? Pones agua en la jarra, miras el número, hundes la piedra y miras otra vez. Lo que subió el agua es el volumen de la piedra."]],
  ["La densidad se calcula",[
   "Densidad = masa ÷ volumen. Se lee \"gramos por cada centímetro cúbico\" y se escribe g/cm³. Dice cuántos gramos hay en un cubito de 1 cm de lado.",
   "El agua tiene 1 g/cm³. Ese número sirve para comparar: lo que tiene menos de 1 flota en el agua y lo que tiene más de 1 se hunde. Esto vale para objetos macizos. Un barco de hierro flota porque está lleno de aire, y el conjunto de hierro y aire es menos denso que el agua.",
   "La densidad es una propiedad específica: no depende del tamaño. Una viruta de hierro y una viga de hierro tienen la misma densidad."]]],
 vida:["Un globo inflado tiene un poquito más de masa que uno vacío: el aire también es materia.","El hielo flota en tu refresco porque es menos denso que el agua.","El aceite queda arriba en la sopa por la misma razón.","Un kilo de algodón y un kilo de hierro tienen la misma masa, pero el algodón ocupa mucho más lugar."],
 resueltos:[
  ["Una piedra tiene una masa de 75 g y un volumen de 25 cm³. ¿Cuál es su densidad?",["Escribe la cuenta: densidad = masa ÷ volumen.","Cambia las palabras por los números: 75 ÷ 25 = 3.","Pon la unidad: gramos entre centímetros cúbicos."],"3 g/cm³. Cada cubito de 1 cm³ de esa piedra tiene 3 gramos."],
  ["Un trozo de plástico tiene una densidad de 0,95 g/cm³. ¿Flota en el agua?",["Compara con el agua, que tiene 1 g/cm³.","0,95 es un poco menos que 1."],"Flota, aunque casi todo el trozo queda bajo el agua."],
  ["Una jarra tiene 200 mL de agua. Hundes una piedra y el agua sube a 230 mL. ¿Qué volumen tiene la piedra?",["El agua subió porque la piedra ocupa un lugar.","Resta: 230 − 200 = 30."],"30 mL, que es lo mismo que 30 cm³."],
  ["El color de un anillo, ¿es una propiedad general o específica?",["Pregúntate: si tengo el doble de material, ¿cambia? El color no cambia.","Lo que no depende de la cantidad es específico."],"Específica. La masa del anillo, en cambio, es general."]],
 errores:[["\"Lo pesado se hunde y lo liviano flota\".","Importa la densidad. Un tronco enorme flota y una moneda pequeña se hunde."],["\"El aire no pesa nada\".","Un litro de aire tiene más o menos 1 gramo. Es poco, pero no es cero."],["\"Divido el volumen entre la masa\".","Es al revés: masa ÷ volumen. La unidad te ayuda: primero gramos, después cm³."]],
 enlaces:[["PhET: Densidad","https://phet.colorado.edu/es_PE/simulations/density","Simulador: pon bloques en el agua, mide su masa y su volumen y descubre de qué están hechos."]]},

particulas:{
 inicio:"Todo está hecho de piezas pequeñísimas llamadas átomos. Unidos forman moléculas, como las letras forman palabras.",
 mas:[["Qué tan pequeño es un átomo",[
   "En el ancho de un cabello caben varios cientos de miles de átomos en fila. Por eso no los ves, y una sola gota de agua tiene una cantidad enorme de moléculas.",
   "El núcleo es todavía más pequeño. Si el átomo fuera del tamaño de un estadio, el núcleo sería como una arveja en el centro. En los dibujos se hace mucho más grande para que se vea."]],
  ["Cómo leer un átomo",[
   "Para describir un átomo, cuenta tres cosas. Protones: dicen qué elemento es. Neutrones: están con los protones en el núcleo. Electrones: se mueven alrededor.",
   "Los protones tienen carga positiva (+) y los electrones carga negativa (−). Si hay la misma cantidad, se compensan y el átomo es neutro: no tiene carga en total.",
   "Átomo no es lo mismo que molécula. El helio va suelto, átomo por átomo. El oxígeno que respiras va de dos en dos: una molécula O₂ tiene 2 átomos del mismo elemento. El agua tiene átomos de dos elementos distintos."]]],
 vida:["Hueles un perfume desde lejos porque sus moléculas llegan hasta tu nariz.","El azúcar desaparece en el té, pero el té queda dulce: sus moléculas siguen ahí, separadas.","Un globo se desinfla en unos días, aunque esté bien atado: las partículas del gas escapan poco a poco por la goma.","Te peinas en un día seco y el peine atrae papelitos: pasaron electrones de un lugar a otro."],
 resueltos:[
  ["Un átomo normal tiene 7 protones. ¿Cuántos electrones tiene? ¿Qué número atómico es?",["En un átomo sin carga hay tantos electrones como protones: 7.","El número atómico es el número de protones: también 7."],"Tiene 7 electrones y su número atómico es 7. Es nitrógeno."],
  ["La molécula de amoníaco tiene 1 átomo de nitrógeno y 3 de hidrógeno. ¿Cuántos átomos tiene en total?",["Suma los átomos de cada elemento: 1 + 3 = 4."],"4 átomos, de 2 elementos distintos."],
  ["¿El oxígeno del aire, O₂, es un átomo o una molécula?",["El 2 pequeño dice que hay 2 átomos unidos.","Un grupo de átomos unidos es una molécula."],"Es una molécula, aunque los dos átomos sean iguales."],
  ["Quieres separar el azúcar en moléculas. ¿Lo mueles o lo disuelves?",["Moler da polvo: cada granito todavía tiene muchísimas moléculas.","Al disolver, el agua separa las moléculas unas de otras."],"Hay que disolverlo."]],
 errores:[["\"Los átomos de una piedra están quietos\".","Siempre se mueven. En un sólido vibran sin cambiar de lugar."],["\"Un átomo de oro es dorado y brilla\".","El color y el brillo aparecen cuando hay muchísimos átomos juntos."],["\"Los electrones están en el núcleo\".","En el núcleo solo hay protones y neutrones. Los electrones van alrededor."]],
 enlaces:[["PhET: Construye un átomo","https://phet.colorado.edu/es/simulations/build-an-atom","Simulador: agrega protones, neutrones y electrones y mira qué elemento sale."],["Vikidia: Átomo","https://es.vikidia.org/wiki/%C3%81tomo","Lectura de una enciclopedia para niños."]]},

estados:{
 inicio:"Las mismas moléculas pueden estar ordenadas y juntas (sólido), juntas pero sueltas (líquido) o lejos unas de otras (gas). El calor las mueve más.",
 mas:[["Cómo reconocer cada estado",[
   "Hazte dos preguntas. ¿Conserva su forma? ¿Conserva su volumen? Sólido: sí y sí. Líquido: no conserva la forma, pero sí el volumen. Gas: ninguna de las dos.",
   "La arena parece un líquido porque se puede verter, pero cada granito es sólido y conserva su forma."]],
  ["Los dos números importantes: fusión y ebullición",[
   "Cada sustancia tiene una temperatura a la que se funde y otra a la que hierve. Son como dos puertas. Por debajo de la primera es sólida. Entre las dos es líquida. Por encima de la segunda es gas.",
   "Las temperaturas bajo cero llevan el signo menos. Cuanto más grande es el número después del menos, más frío hace: −20 °C es más frío que −5 °C. Dibuja una línea con el 0 en el medio, el frío a la izquierda y el calor a la derecha, y será más fácil."]],
  ["Por qué la temperatura se detiene",[
   "Mientras el hielo se derrite, la mezcla de agua y hielo se queda cerca de 0 °C aunque reciba calor. Ese calor se usa en separar las moléculas, no en calentar. Cuando ya no queda hielo, el agua empieza a calentarse. Con el agua que hierve pasa algo parecido."]]],
 vida:["El espejo empañado después de la ducha: el vapor se condensa en el vidrio frío.","La helada de la mañana en el Altiplano: el vapor del aire pasa directo a hielo sobre el pasto.","El hielo seco de los helados pasa de sólido a gas sin mojar: se sublima. No se toca, porque quema de tan frío.","Un vaso frío \"suda\": el agua viene del aire, no del interior del vaso."],
 resueltos:[
  ["Una sustancia se funde a −10 °C y hierve a 60 °C. ¿En qué estado está a 25 °C?",["Dibuja la línea: −10 … 25 … 60.","25 es mayor que −10: ya pasó la primera puerta, así que se fundió.","25 es menor que 60: todavía no hierve."],"Líquido."],
  ["La misma sustancia, ¿en qué estado está a −30 °C?",["−30 es más frío que −10, porque está más a la izquierda en la línea.","No llegó a la temperatura de fusión."],"Sólido."],
  ["El nitrógeno se funde a −210 °C y hierve a −196 °C. ¿En qué estado está a 20 °C?",["Compara con el punto de ebullición: 20 es mucho mayor que −196.","Ya pasó las dos puertas."],"Gas. Por eso el nitrógeno del aire es un gas."],
  ["Las gotas que aparecen en la tapa de una olla caliente, ¿qué cambio son?",["Al comienzo hay vapor, que es gas. Al final hay gotas, que son líquido.","De gas a líquido se llama condensación."],"Condensación."]],
 errores:[["\"El humo blanco de la olla es vapor\".","El vapor de agua no se ve. Lo blanco son gotitas de agua líquida que ya se condensaron."],["\"Las burbujas del agua que hierve son de aire\".","Las primeras burbujitas sí son de aire disuelto. Las grandes, cuando hierve, son de vapor de agua."],["\"Evaporar y hervir es lo mismo\".","La evaporación ocurre a cualquier temperatura y solo en la superficie. Al hervir hay burbujas en todo el líquido."]],
 enlaces:[["PhET: Estados de la materia, fundamentos","https://phet.colorado.edu/es_PE/simulations/states-of-matter-basics","Simulador: calienta y enfría moléculas y mira cómo cambian de estado."],["USGS: Propiedades del agua","https://water.usgs.gov/gotita/waterproperties.html","Lectura sobre el agua, para leer con ayuda. Donde dice \"carburador\", piensa en el radiador del auto."]]},

mezclas:{
 inicio:"Una sustancia pura es una sola cosa. Una mezcla junta varias, y a veces no se nota a simple vista.",
 mas:[["Tres preguntas para clasificar",[
   "Primera: ¿hay una sola sustancia? Si la respuesta es sí, es pura. Segunda: si hay varias, ¿puedes distinguir las partes? Si las ves, la mezcla es heterogénea. Si se ve igual por todos lados, es homogénea.",
   "Que algo se vea igual no significa que sea puro. El agua con sal y el agua sola se ven iguales. Hay que saber qué lleva. El aire limpio también es una mezcla homogénea: tiene nitrógeno, oxígeno y otros gases.",
   "Las aleaciones son mezclas homogéneas de metales. El bronce tiene cobre y estaño."]],
  ["Elemento y compuesto no son lo mismo que mezcla",[
   "En un compuesto, los átomos están unidos y siempre en la misma cantidad: el agua es siempre H₂O. En una mezcla puedes poner la cantidad que quieras: un jugo con mucho o con poco azúcar.",
   "Un compuesto solo se separa con una reacción química. Una mezcla se separa con métodos físicos, que no cambian las sustancias."]],
  ["Cómo elegir el método para separar",[
   "Busca en qué se diferencian las sustancias. ¿Tienen granos de distinto tamaño? Tamizado. ¿Hay un sólido sin disolver en un líquido? Filtración. ¿Uno baja o flota? Decantación. ¿Uno se evapora y el otro no? Evaporación. ¿Uno es hierro? Imán. ¿Son dos líquidos que hierven a distinta temperatura? Destilación.",
   "A veces hacen falta varios pasos, en orden."]]],
 vida:["Colar el té: es una filtración.","Cernir la harina: es un tamizado.","En los salares, el sol evapora el agua y queda la sal.","La leche parece homogénea, pero con un microscopio se ven gotitas de grasa: en realidad es heterogénea."],
 resueltos:[
  ["Clasifica: agua con azúcar bien disuelta.",["¿Una sola sustancia? No: hay agua y azúcar. Es una mezcla.","¿Se distinguen las partes? No, se ve igual por todos lados."],"Mezcla homogénea. El azúcar es el soluto y el agua, el solvente."],
  ["Clasifica: un alambre de cobre puro.",["¿Una sola sustancia? Sí, solo cobre.","Tiene un solo tipo de átomo."],"Sustancia pura, y además es un elemento."],
  ["Tienes arena, sal y limaduras de hierro mezcladas. ¿Cómo las separas?",["Pasa un imán: saca el hierro.","Echa agua y remueve: la sal se disuelve y la arena no.","Filtra: la arena queda en el papel.","Deja evaporar el agua al sol: queda la sal."],"Imán, disolver, filtrar y evaporar, en ese orden."],
  ["¿Cómo separas aceite y agua?",["No se mezclan: el aceite, menos denso, queda arriba.","Los dejas quietos y sacas una capa."],"Con decantación."]],
 errores:[["\"Si es transparente, es puro\".","El agua con sal es transparente y es una mezcla."],["\"Al disolver la sal, la sal desaparece\".","Sigue ahí, separada en partes pequeñísimas. Si evaporas el agua, la recuperas."],["\"El agua es una mezcla de hidrógeno y oxígeno\".","Es un compuesto: sus átomos están unidos. Es una sustancia distinta de esos dos gases."]],
 enlaces:[["Enciclopedia Concepto: Mezcla homogénea","https://concepto.de/mezcla-homogenea/","Lectura con ejemplos y una tabla. Puede tener publicidad. Recuerda: los limpiadores de la tabla nunca se mezclan."]]},

cambios:{
 inicio:"Si al final tienes la misma sustancia, el cambio es físico. Si tienes una sustancia nueva, es químico.",
 mas:[["Cómo decidir",[
   "Piensa en el comienzo y en el final, y pregunta: ¿es la misma sustancia? Mira la lista de pistas (gas nuevo, color, olor, luz, calor), pero no te quedes con una sola.",
   "\"¿Se puede volver atrás?\" ayuda, pero no siempre acierta. Un vaso roto no se puede volver a armar y sigue siendo vidrio: es un cambio físico."]],
  ["Qué pasa con los átomos",[
   "En un cambio físico, las moléculas se mueven o se separan, pero cada una queda igual. En un cambio químico, las moléculas se rompen y sus átomos se unen de otra manera, como si desarmaras una casa de bloques para hacer un auto: son los mismos bloques, pero es otra cosa.",
   "Como los bloques son los mismos, la masa total es igual. Si quemas un papel, la ceniza pesa menos que el papel porque una parte se fue como gas. Si pudieras pesar el papel y el oxígeno que usó, y después la ceniza y todos los gases, daría lo mismo."]],
  ["La energía entra o sale",[
   "Algunas reacciones sueltan energía: la combustión calienta y alumbra. Otras la necesitan: la fotosíntesis usa la luz. En tu cuerpo también hay reacciones que sueltan la energía de los alimentos."]]],
 vida:["Doblar una hoja, picar cebolla o derretir mantequilla: cambios físicos.","Freír un huevo, hornear pan o que una fruta madure: cambios químicos.","Un clavo que se oxida: el hierro se une con el oxígeno, con ayuda del agua.","La leche que se vuelve yogur: unas bacterias transforman su azúcar en un ácido."],
 resueltos:[
  ["Un chocolate se derrite en tu mano. ¿Cambio físico o químico?",["Comienzo: chocolate sólido. Final: chocolate líquido.","¿Hay una sustancia nueva? No. Si se enfría, sigue siendo chocolate."],"Cambio físico: es una fusión."],
  ["Un trozo de pan se quema en la tostadora. ¿Físico o químico?",["Comienzo: pan. Final: una capa negra con otro olor y otro sabor.","Hay sustancias nuevas, y no puedes volver a tener el pan."],"Cambio químico."],
  ["8 g de hidrógeno reaccionan con 64 g de oxígeno y se forma solo agua. ¿Cuánta agua hay al final?",["La masa total no cambia.","Suma los reactivos: 8 + 64 = 72."],"72 g de agua."],
  ["Al calentar 100 g de una roca quedan 56 g de sólido y el resto se va como gas. ¿Cuántos gramos de gas hay?",["La masa del comienzo es igual a la del final, con el gas incluido.","Resta: 100 − 56 = 44."],"44 g de gas."]],
 errores:[["\"Si hay burbujas, es un cambio químico\".","Depende. Al hervir agua, las burbujas son de agua. Con vinagre y bicarbonato, son de un gas nuevo."],["\"Al quemarse, la materia desaparece\".","Se transforma. Una gran parte pasa al aire como gases que no ves."],["\"Disolver azúcar es un cambio químico\".","Es físico: el azúcar sigue siendo azúcar y puedes recuperarlo."]],
 enlaces:[["INTEF: ¿Físico o químico?","https://descargas.intef.es/recursos_educativos/RED_ES/03_Eso/2/S_2_018_2025_0544/sesin_1_fsico_o_qumico.html","Material del Ministerio de Educación de España, con lectura fácil. Un detalle: además de los gases nobles, el oro también se encuentra sin combinar."]]},

formulas:{
 inicio:"El símbolo es como la inicial de un elemento. La fórmula es la lista de ingredientes de una molécula.",
 mas:[["Cómo leer una fórmula",[
   "Lee de izquierda a derecha. Cada letra mayúscula empieza un elemento nuevo. Si después hay una minúscula, es parte del mismo símbolo. El número pequeño, que se llama subíndice, cuenta los átomos del símbolo que tiene a su izquierda.",
   "Mira NaCl. Hay dos mayúsculas, N y C, así que hay dos elementos: Na (sodio) y Cl (cloro). No es nitrógeno, ni carbono. Es la sal de cocina."]],
  ["Moléculas y otras sustancias",[
   "En el agua, la fórmula H₂O dice cómo es cada molécula. En la sal no hay moléculas sueltas: hay un montón ordenado de sodio y cloro. Allí la fórmula NaCl dice que hay uno de cada uno.",
   "Cambiar un número cambia la sustancia. CO₂ es el gas que sueltas al respirar. CO, con un oxígeno menos, es un gas venenoso."]],
  ["Trucos para recordar los símbolos",[
   "Muchos empiezan como el nombre en español: O oxígeno, Ca calcio, Li litio. Otros vienen del latín: Fe, Ag, Au (oro, aurum), Cu (cobre, cuprum), Pb (plomo, plumbum), K (potasio, kalium), Na.",
   "Apréndelos de cinco en cinco y usa el repaso del menú: te vuelve a preguntar los que más te cuestan."]]],
 vida:["En la etiqueta de la sal dice cloruro de sodio: es NaCl.","En una pasta de dientes puedes leer flúor o fluoruro: es F.","En los joyeros, \"Ag 925\" significa que 925 partes de cada 1000 son plata.","En las pilas recargables dice Li-ion: usan litio."],
 resueltos:[
  ["La glucosa, un azúcar, es C₆H₁₂O₆. ¿Cuántos átomos tiene en total cada molécula?",["Separa los símbolos: C, H y O.","Mira el número de cada uno: 6 de carbono, 12 de hidrógeno y 6 de oxígeno.","Suma: 6 + 12 + 6 = 24."],"24 átomos."],
  ["¿Cuántos átomos de oxígeno hay en cada molécula de ácido sulfúrico, H₂SO₄?",["Busca la O. El número a su derecha es 4.","El 2 es del hidrógeno, y el azufre (S) no lleva número: hay 1."],"4 átomos de oxígeno."],
  ["¿Cuántos elementos distintos hay en CaCO₃, el material de la cáscara del huevo?",["Cuenta las mayúsculas: C de Ca, C y O.","Son calcio (Ca), carbono (C) y oxígeno (O)."],"3 elementos. En total hay 1 + 1 + 3 = 5 átomos."],
  ["¿Cuál está bien escrito para el calcio: CA, ca o Ca?",["Primera letra en mayúscula, segunda en minúscula."],"Ca."]],
 errores:[["\"En H₂O hay 2 oxígenos\".","El 2 está a la derecha de la H: cuenta los hidrógenos. Hay 1 oxígeno."],["\"Si no hay número, no hay átomos\".","Si el símbolo está escrito, hay 1."],["\"Co y CO son lo mismo\".","Co es cobalto, un metal. CO es una molécula de carbono y oxígeno."]],
 enlaces:[["PhET: Construye una molécula","https://phet.colorado.edu/es/simulations/build-a-molecule","Simulador: une átomos, arma moléculas y mira su fórmula."]]},

tabla:{
 inicio:"La tabla periódica es como un mapa: si sabes dónde está un elemento, ya sabes algo de cómo es.",
 mas:[["Cómo leer una casilla",[
   "Cada casilla tiene el símbolo, el nombre y el número atómico. En la casilla del oxígeno dice O y 8: todo átomo de oxígeno tiene 8 protones. Algunas tablas también ponen la masa, que casi siempre lleva decimales. No la confundas con el número atómico, que siempre es entero."]],
  ["Las zonas del mapa",[
   "Izquierda y centro: metales. Arriba a la derecha: no metales. Entre los dos, en escalera: metaloides. Última columna: gases nobles.",
   "Para saber si algo es metal, pregúntate: ¿brilla?, ¿conduce la electricidad?, ¿se puede doblar o aplastar sin romperse? El cobre cumple las tres. El azufre es amarillo, no conduce y se deshace: es un no metal.",
   "Las dos filas de abajo pertenecen a los períodos 6 y 7. Se dibujan aparte para que la tabla quepa en una hoja."]],
  ["Las familias",[
   "Los elementos de una columna reaccionan de forma parecida. Litio, sodio y potasio están en el grupo 1: son metales blandos que reaccionan con el agua. Flúor, cloro y yodo están en el grupo 17: se combinan fácilmente con los metales y forman sales.",
   "Así Mendeléiev pudo predecir cómo serían elementos que nadie había visto: miraba a sus vecinos."]]],
 vida:["Los cables son de cobre porque conduce muy bien la electricidad.","El mango de una olla es de plástico o madera porque conduce mal el calor.","Los letreros luminosos rojos llevan neón, un gas noble.","Los chips de los celulares se hacen con silicio, un metaloide."],
 resueltos:[
  ["El kriptón está en la última columna de la tabla. ¿Qué es?",["La última columna es el grupo 18.","En ella están los gases nobles, como el helio y el neón."],"Un gas noble: casi no reacciona."],
  ["Un elemento brilla, se puede estirar en hilos y conduce la electricidad. ¿Metal o no metal?",["Brillo, hilos y conducción son tres señales de metal."],"Metal, como el cobre."],
  ["El número atómico del hierro es 26. ¿Qué elemento sigue en la tabla y cuántos protones tiene?",["La tabla va en orden, de uno en uno: 26 + 1 = 27.","El 27 es el cobalto."],"Cobalto, con 27 protones."],
  ["El sodio está en el período 3 y el grupo 1. ¿Dónde lo buscas?",["Período es fila: baja hasta la tercera fila.","Grupo es columna: ve a la primera columna."],"Tercera fila, primera columna."]],
 errores:[["\"Todos los metales son sólidos\".","El mercurio es líquido a 20 °C."],["\"El hidrógeno es un metal porque está a la izquierda\".","Está ahí por su número atómico y sus electrones, pero es un no metal y es un gas."],["\"Grupo es fila\".","Grupo es columna, de arriba hacia abajo. Período es fila, como los renglones de un cuaderno."]],
 enlaces:[["Ptable: tabla periódica en español","https://ptable.com/?lang=es","Tabla interactiva muy completa. Empieza por el nombre y el número; lo demás es para cursos más altos. Algunas partes están en inglés."]]},

bolivia:{
 inicio:"El calcio de tus huesos, el hierro de tu sangre y el litio del salar están en la misma tabla periódica.",
 mas:[["Para qué sirve cada elemento en tu cuerpo",[
   "Oxígeno e hidrógeno: forman el agua, que es más de la mitad de tu cuerpo. Carbono: es la base de las grasas, las proteínas y los azúcares. Nitrógeno: está en las proteínas de los músculos. Calcio y fósforo: dan dureza a huesos y dientes.",
   "Otros hacen falta en cantidades muy pequeñas, pero sin ellos te enfermas. El hierro lleva el oxígeno en la sangre: si falta, aparece un tipo de anemia. El yodo hace falta para la tiroides, una glándula del cuello que ayuda a crecer."]],
  ["De la roca al metal",[
   "Casi nunca se encuentra un metal puro en la montaña. Está unido a otros elementos en un mineral. El estaño, por ejemplo, viene en la casiterita, SnO₂, que tiene estaño y oxígeno.",
   "Primero se saca la roca. Después se tritura y se separa la parte útil: son cambios físicos. Al final, con reacciones químicas, se obtiene el metal. Eso se llama metalurgia.",
   "El litio del Salar de Uyuni es distinto: está disuelto en la salmuera, que es agua muy salada bajo la costra de sal."]],
  ["Cuidar lo que no vuelve",[
   "Un mineral tarda millones de años en formarse. Por eso reciclar una lata ahorra roca y energía. El agua de las minas puede volverse ácida y arrastrar metales tóxicos, así que debe tratarse antes de llegar a un río."]]],
 vida:["Quinua, lentejas y carne tienen hierro. Leche y queso tienen calcio.","La sal de mesa lleva yodo agregado por salud.","Las latas de conserva llevan una capa fina de estaño para que el hierro no se oxide.","La batería de un celular lleva litio."],
 resueltos:[
  ["De cada 100 kg de una persona, unos 65 son oxígeno. ¿Cuánto oxígeno hay, más o menos, en alguien de 40 kg?",["De cada 100 hay 65. De cada 1 hay 0,65.","Multiplica por la masa: 40 × 0,65 = 26."],"Unos 26 kg de oxígeno, la mayor parte en el agua del cuerpo."],
  ["Suma los cuatro elementos principales: 65, 18, 10 y 3 de cada 100. ¿Cuánto queda para los demás?",["65 + 18 + 10 + 3 = 96.","100 − 96 = 4."],"Quedan unos 4 de cada 100 para calcio, fósforo, hierro y otros."],
  ["El agua, ¿es un recurso renovable? ¿Y el mineral de estaño?",["El agua vuelve con la lluvia, aunque se puede ensuciar.","El mineral tarda millones de años en formarse."],"El agua se renueva si se cuida. El mineral no es renovable."],
  ["La casiterita es SnO₂. ¿Qué elementos tiene?",["Sn es estaño (stannum, en latín). O es oxígeno."],"Estaño y oxígeno: 1 y 2 átomos."]],
 errores:[["\"Mineral y metal son lo mismo\".","El mineral es el sólido natural de la roca. El metal se obtiene de algunos minerales."],["\"Si el hierro es bueno, puedo comer clavos\".","El cuerpo aprovecha el hierro de los alimentos. Los objetos de metal hacen daño si se tragan."],["\"El litio del salar está en trozos de metal\".","Está disuelto en la salmuera como sal, no como metal."]],
 enlaces:[["Kiddle: Salar de Uyuni","https://ninos.kiddle.co/Salar_de_Uyuni","Enciclopedia para niños: cómo se formó el salar, sus animales y el litio. Las cifras son aproximadas y puede tener publicidad."],["Dciencia: Los elementos en los humanos","https://www.dciencia.es/los-elementos-en-los-humanos-o-c-h-n-ca-p/","Lectura más larga, para leer con ayuda. No sigas los enlaces de los comentarios."],["USGS: El agua en ti","https://water.usgs.gov/gotita/propertyyou.html","Cuánta agua hay en las partes de tu cuerpo."]]},

isotopos:{
 inicio:"Dos mochilas iguales, una con más cosas adentro: por fuera se parecen, pero una pesa más. Los isótopos son átomos del mismo elemento con distinta cantidad de neutrones.",
 mas:[["Las dos cuentas que necesitas",[
   "Número atómico = protones. Número másico = protones + neutrones. Con dos de los tres datos puedes hallar el otro. Si te faltan los neutrones: neutrones = número másico − protones.",
   "Los electrones no se suman, porque su masa es muy pequeña: harían falta unos 1800 electrones para igualar la masa de un protón.",
   "El nombre ya te da el número másico: en carbono-14, el 14 es la suma de protones y neutrones."]],
  ["Iones: cuando cambian los electrones",[
   "Un átomo empieza neutro, con tantas cargas + como −. Si pierde un electrón, le sobra una carga +. Si gana uno, le sobra una carga −. Parece al revés, pero tiene sentido: el electrón es negativo, así que perderlo te deja más positivo.",
   "Se escribe con el número y el signo arriba. Ca²⁺ es un calcio que perdió 2 electrones. O²⁻ es un oxígeno que ganó 2."]],
  ["Radiactivos o no",[
   "Muchos isótopos son estables: no cambian nunca. Otros son radiactivos: su núcleo se transforma con el tiempo y suelta energía. El carbono-14 es radiactivo y se transforma muy despacio, así que sirve de reloj para restos de hasta unos 50 000 años."]]],
 vida:["Los arqueólogos miden el carbono-14 de una madera o de un hueso para saber su edad.","En los hospitales se usan algunos isótopos radiactivos, con mucho control, para ver órganos por dentro.","La sal, el agua mineral y las bebidas para deportistas llevan iones de sodio y potasio.","Tus nervios funcionan con iones que entran y salen de las células."],
 resueltos:[
  ["El potasio-39 tiene 19 protones. ¿Cuántos neutrones tiene?",["El 39 es el número másico: protones + neutrones.","Resta los protones: 39 − 19 = 20."],"20 neutrones."],
  ["Un átomo tiene 10 protones y 12 neutrones. ¿Cuál es su número másico? ¿Qué elemento es?",["Suma: 10 + 12 = 22.","El elemento lo dicen los protones: el número 10 es el neón."],"Número másico 22. Es neón-22."],
  ["¿Son isótopos el cloro-35 (17 protones) y el cloro-37 (17 protones)?",["Los protones son iguales: es el mismo elemento.","Neutrones: 35 − 17 = 18 y 37 − 17 = 20. Son distintos."],"Sí, son isótopos del cloro."],
  ["Un átomo de magnesio tiene 12 protones y pierde 2 electrones. ¿Qué carga queda?",["Al comienzo tenía 12 electrones: 12 − 2 = 10.","Hay 12 cargas + y 10 cargas −. Sobran 2 positivas."],"Queda el ion Mg²⁺."]],
 errores:[["\"Si cambio los neutrones, es otro elemento\".","El elemento solo cambia si cambian los protones."],["\"Todos los isótopos son radiactivos\".","Muchos son estables. Casi todo el carbono es carbono-12, que no es radiactivo."],["\"Positivo significa que ganó algo\".","Un ion positivo perdió electrones."]],
 enlaces:[["PhET: Isótopos y masa atómica","https://phet.colorado.edu/es/simulations/isotopes-and-atomic-mass","Simulador: agrega neutrones y mira qué isótopo sale."],["INTEF: Modelos atómicos e isótopos","https://descargas.intef.es/recursos_educativos/RED_ES/03_Eso/2/S_2_018_2025_0545/modelos_atmicos_e_istopos.html","Material del Ministerio de Educación de España, con lectura fácil: de Demócrito a hoy."]]},

disoluciones:{
 inicio:"Mucho polvo en poca agua: jugo fuerte. Poco polvo en mucha agua: jugo suave. La concentración pone un número a eso.",
 mas:[["La cuenta, en dos direcciones",[
   "Para hallar la concentración, divides: gramos ÷ litros. Para hallar los gramos, multiplicas: concentración × litros. Piensa en cajas: si en cada litro hay 20 g, en 3 litros hay tres veces 20.",
   "Fíjate en la unidad. Si el volumen está en mililitros, primero pásalo a litros: divide entre 1000. Así, 500 mL son 0,5 L.",
   "Son litros de disolución, es decir, del líquido ya preparado, no solo del agua que echaste."]],
  ["¿Más rápido o más cantidad?",[
   "Son dos preguntas distintas. ¿Qué tan rápido se disuelve? Depende de remover, del tamaño de los granos y de la temperatura. ¿Cuánto cabe? Depende del soluto, del solvente y de la temperatura, pero no de remover.",
   "Una disolución muy concentrada no siempre está saturada. El azúcar es muy soluble: en un litro de agua a 20 °C se disuelven unos 2000 gramos. Un jugo con 200 g/L es dulcísimo y está lejos de saturarse."]],
  ["Qué pasa si agregas agua",[
   "Al agregar agua, los gramos de soluto no cambian, pero hay más litros. Por eso la concentración baja. Si el agua se evapora pasa lo contrario: los mismos gramos quedan en menos litros."]]],
 vida:["El suero que te dan en un hospital tiene una concentración de sal muy exacta: 9 g/L.","El agua del mar tiene unos 35 g de sales por litro. Beberla da más sed.","Un refresco abierto pierde el gas: el gas disuelto se escapa.","Si la sopa quedó salada, agregar agua baja la concentración, pero la sal sigue ahí."],
 resueltos:[
  ["Hay 48 g de sal en 4 litros de disolución. ¿Cuál es la concentración?",["Concentración = gramos ÷ litros.","48 ÷ 4 = 12."],"12 g/L: en cada litro hay 12 gramos."],
  ["Una disolución tiene 35 g/L de azúcar. ¿Cuántos gramos hay en 2 litros?",["En cada litro hay 35 g.","Multiplica: 35 × 2 = 70."],"70 g."],
  ["Disuelves 10 g de sal y preparas 500 mL de disolución. ¿Cuántos g/L son?",["Pasa a litros: 500 ÷ 1000 = 0,5.","Divide: 10 ÷ 0,5 = 20.","Otra forma: si medio litro tiene 10 g, un litro entero tiene el doble."],"20 g/L."],
  ["Un jugo tiene 60 g de azúcar en 1 litro. Agregas agua hasta tener 3 litros. ¿Cuál es la nueva concentración?",["El azúcar no cambia: siguen siendo 60 g.","60 ÷ 3 = 20."],"20 g/L. Bajó, porque hay más líquido."]],
 errores:[["\"60 g en 2 litros son 120 g/L\".","Eso es multiplicar. Los 60 g se reparten entre los 2 litros: 30 g/L."],["\"Si remuevo mucho, cabe más sal\".","Remover solo lo hace más rápido. Si está saturada, la sal queda en el fondo."],["\"Al disolver sal, la masa desaparece\".","100 g de agua y 5 g de sal dan 105 g de disolución."]],
 enlaces:[["PhET: Concentración","https://phet.colorado.edu/es/simulations/concentration","Simulador: agrega polvo, agua o evapora, y mira el color. Mide en moles por litro, otra unidad que verás más adelante."]]},

ecuaciones:{
 inicio:"Es como una receta: si a la izquierda tienes 4 ruedas, a la derecha también tiene que haber 4 ruedas. Con los átomos pasa igual.",
 mas:[["Cómo leerla en voz alta",[
   "2 H₂ + O₂ → 2 H₂O se lee así: \"dos moléculas de hidrógeno más una de oxígeno se transforman en dos moléculas de agua\". El signo + significa \"con\" o \"y\". La flecha no es un signo igual: las sustancias cambian, y lo que se conserva son los átomos."]],
  ["Método para ajustar",[
   "Paso 1: escribe las fórmulas y no las toques más. Paso 2: haz una lista de los elementos y cuenta los átomos de cada lado. Paso 3: elige un elemento que no cuadre y pon un número grande delante de una fórmula. Paso 4: vuelve a contar todo, porque ese número cambia todos los átomos de la fórmula. Paso 5: repite hasta que todo cuadre.",
   "Un truco: deja para el final los elementos que están solos, como O₂ o H₂, porque se arreglan sin mover los demás."]],
  ["Número grande y número pequeño",[
   "En 2 H₂O, el 2 grande dice que hay 2 moléculas. El 2 pequeño dice que cada una tiene 2 hidrógenos. En total, 2 × 2 = 4 hidrógenos. El número grande multiplica toda la fórmula, también al oxígeno: 2 × 1 = 2."]]],
 vida:["Receta: 2 panes + 1 queso → 1 sándwich. Para 3 sándwiches necesitas 6 panes y 3 quesos.","El gas de la cocina con el oxígeno: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Por eso a veces se empaña la ventana.","La fotosíntesis: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.","El óxido de un portón: 4 Fe + 3 O₂ → 2 Fe₂O₃. Es una forma simplificada, porque también participa el agua."],
 resueltos:[
  ["¿Cuántos átomos de oxígeno hay en 4 CO₂?",["Cada CO₂ tiene 2 de oxígeno.","Hay 4 moléculas: 4 × 2 = 8."],"8 átomos de oxígeno. De carbono hay 4 × 1 = 4."],
  ["¿Está ajustada? H₂ + Cl₂ → HCl",["Izquierda: 2 de H y 2 de Cl.","Derecha: 1 de H y 1 de Cl.","No hay los mismos."],"No. Con un 2 delante de HCl sí: H₂ + Cl₂ → 2 HCl."],
  ["Ajusta: N₂ + H₂ → NH₃",["Cuenta: a la izquierda 2 de N y 2 de H; a la derecha 1 de N y 3 de H.","Arregla el N: pon 2 delante de NH₃. Ahora a la derecha hay 2 de N y 2 × 3 = 6 de H.","Arregla el H: para tener 6 a la izquierda, 3 × 2 = 6. Pon 3 delante de H₂."],"N₂ + 3 H₂ → 2 NH₃. Hay 2 de N y 6 de H a cada lado."],
  ["¿Está ajustada? CH₄ + 2 O₂ → CO₂ + 2 H₂O",["Izquierda: 1 de C, 4 de H y 2 × 2 = 4 de O.","Derecha: 1 de C, 2 × 2 = 4 de H, y de O hay 2 en el CO₂ más 2 en las dos moléculas de agua: 2 + 2 = 4."],"Sí: hay 1 de C, 4 de H y 4 de O a cada lado."]],
 errores:[["\"Cambio el número pequeño para que cuadre\".","Eso cambia la sustancia. Solo se tocan los números grandes."],["\"El número grande solo vale para la primera letra\".","Multiplica toda la fórmula: en 2 H₂O hay 4 de H y 2 de O."],["\"Tiene que haber las mismas moléculas a los dos lados\".","Tienen que ser iguales los átomos. En 2 H₂ + O₂ → 2 H₂O hay 3 moléculas a la izquierda y 2 a la derecha."]],
 enlaces:[["PhET: Ajustar ecuaciones químicas","https://phet.colorado.edu/es/simulations/balancing-chemical-equations","Simulador y juego: cambia los números grandes y mira la balanza."],["INTEF: Las ecuaciones químicas","https://descargas.intef.es/recursos_educativos/RED_ES/03_Eso/2/S_2_018_2025_0544/sesin_3_las_ecuaciones_qumicas.html","Material del Ministerio de Educación de España: la reacción del agua, paso a paso."]]},

rapidez:{
 inicio:"Las partículas reaccionan cuando chocan. Todo lo que haga que choquen más, o más fuerte, acelera la reacción.",
 mas:[["Imagina un patio de recreo",[
   "Si pocos niños caminan despacio en un patio grande, casi no chocan. Hay más choques si entran más niños (más concentración) o si corren (más temperatura). Con las partículas pasa lo mismo.",
   "No todos los choques sirven. Si chocan muy suave, rebotan y siguen igual. La energía mínima que hace falta se llama energía de activación. Un catalizador ofrece un camino que pide menos energía, así que más choques sirven."]],
  ["Por qué importa el tamaño de los trozos",[
   "Solo reacciona lo que está en contacto, o sea, la superficie. Imagina un cubo de queso de 2 cm de lado. Tiene 6 caras de 4 cm²: 24 cm² en total. Si lo cortas en 8 cubitos de 1 cm, cada uno tiene 6 cm² y juntos suman 48 cm². Es el mismo queso con el doble de superficie."]],
  ["Rápido no es lo mismo que mucho",[
   "Una pastilla que burbujea en agua tibia termina antes que en agua fría, pero suelta más o menos la misma cantidad de gas. La temperatura cambió la rapidez. La cantidad depende de cuánto reactivo pusiste."]]],
 vida:["La carne se congela para que dure meses: las reacciones casi se detienen.","Picar la papa hace que se cocine antes.","Al masticar, la comida tiene más superficie y la saliva actúa mejor.","Los autos llevan un catalizador en el escape que transforma gases dañinos."],
 resueltos:[
  ["Una pastilla que burbujea tarda 60 segundos en agua fría y 20 en agua tibia. ¿En cuál es más rápida la reacción? ¿Cuántas veces?",["Menos tiempo significa más rapidez: gana el agua tibia.","Compara: 60 ÷ 20 = 3."],"En agua tibia, unas 3 veces más rápido, porque las partículas se mueven más."],
  ["Comparas media pastilla entera y media pastilla molida, en la misma agua. ¿Cuál termina antes y por qué?",["¿Qué cambia? Solo el tamaño de los trozos.","Molida tiene más superficie en contacto con el agua."],"La molida."],
  ["Dejas leche afuera y leche en la refrigeradora. ¿Cuál se echa a perder antes? ¿Qué factor es?",["Cambia la temperatura.","Con más calor, las reacciones y las bacterias van más rápido."],"La de afuera. El factor es la temperatura."],
  ["Una sustancia acelera una reacción. Al final sigue teniendo los mismos 5 g del comienzo. ¿Qué es?",["Aceleró la reacción.","No se gastó: había 5 g y quedan 5 g."],"Un catalizador."]],
 errores:[["\"Un tiempo mayor es una rapidez mayor\".","Es al revés, como en una carrera: gana quien tarda menos."],["\"Un catalizador da más producto\".","Hace que se forme antes, no que se forme más."],["\"El frío detiene todo\".","El frío hace las reacciones más lentas. Por eso la comida de la refrigeradora también se echa a perder, solo que después."]],
 enlaces:[["INTEF: Factores que influyen en una reacción","https://descargas.intef.es/recursos_educativos/RED_ES/03_Eso/2/S_2_018_2025_0544/sesin_8_factores_que_influyen_en_una_reaccin_qumica.html","Material del Ministerio de Educación de España, con ejemplos y lectura fácil. Habla de limpiadores: solo los usa un adulto y nunca se mezclan."]]},

acidos:{
 inicio:"El pH es como un termómetro de la acidez: el 7 está en el medio, hacia abajo es ácido y hacia arriba es básico.",
 mas:[["Cómo comparar dos valores",[
   "Busca el 7 en la línea. De 7 hacia el 0, cada vez más ácido. De 7 hacia el 14, cada vez más básico. Cuanto más lejos del 7, más cuidado hay que tener.",
   "Con decimales es igual: 6,5 está un poco por debajo de 7, así que es apenas ácido. 7,4 es apenas básico: es el pH de tu sangre."]],
  ["Cada paso multiplica por 10",[
   "De pH 5 a pH 4 hay un paso: 10 veces más ácido. De pH 5 a pH 3 hay dos pasos: 10 × 10 = 100 veces más ácido. Por eso un cambio pequeño en el pH de un río puede matar a los peces."]],
  ["Los indicadores",[
   "Un indicador es una sustancia que tiene un color en los ácidos y otro en las bases. El papel tornasol se pone rojo con un ácido y azul con una base. El repollo morado se pone rosado o rojo con un ácido, y azul o verdoso con una base.",
   "También existen aparatos, llamados pH-metros, que muestran el número en una pantalla."]],
  ["Neutralizar",[
   "Un ácido y una base se contrarrestan. Si juntas la cantidad justa, el resultado queda cerca de 7. Si pones de más, gana lo que sobra. Suele soltar calor, y con ácidos y bases fuertes salpica y quema: eso solo se hace en un laboratorio."]]],
 vida:["El refresco de cola es bastante ácido, más o menos pH 2,5. Por eso daña los dientes si se toma mucho.","El jabón es básico y ayuda a sacar la grasa.","Algunas medicinas para la acidez del estómago son bases. Las da un adulto.","Las hortensias suelen dar flores azules en suelos ácidos y rosadas en suelos básicos."],
 resueltos:[
  ["El jugo de tomate tiene un pH de 4,2. ¿Es ácido, neutro o básico?",["Compara con 7: 4,2 es menor.","Menos de 7 es ácido."],"Ácido."],
  ["Tres líquidos tienen pH 4, 9 y 2. ¿Cuál es el más ácido y cuál el más básico?",["Ordénalos de menor a mayor: 2, 4, 9.","El más bajo es el más ácido. El más alto es el más básico."],"El más ácido es el de pH 2 y el más básico, el de pH 9."],
  ["¿Cuántas veces más ácido es un líquido de pH 2 que uno de pH 5?",["Cuenta los pasos: 5 − 2 = 3.","Cada paso multiplica por 10: 10 × 10 × 10 = 1000."],"1000 veces más ácido."],
  ["El jugo de repollo morado cambia a azul verdoso con un líquido. ¿Qué era?",["Rosado o rojo: ácido. Azul o verdoso: base."],"Una base."]],
 errores:[["\"Más pH es más ácido\".","Es al revés: cuanto más bajo el número, más ácido."],["\"Los ácidos son peligrosos y las bases no\".","Las bases fuertes, como la lavandina o la soda cáustica, también queman."],["\"Pruebo con la lengua para saber si es ácido\".","Nunca. Se usa un indicador, con un adulto."]],
 enlaces:[["PhET: Escala de pH, introducción","https://phet.colorado.edu/es/simulations/ph-scale-basics","Simulador: prueba café, saliva o jabón sin riesgo y mira su pH."],["EPA: La escala del pH","https://www3.epa.gov/acidrain/education/site_students_spanish/phscale.html","Página para estudiantes sobre el pH y la lluvia ácida."],["Vikidia: pH","https://es.vikidia.org/wiki/PH","Enciclopedia para niños, con una lista de ejemplos."]]},

casa:{
 inicio:"Un producto puede ser útil y peligroso a la vez. La etiqueta te dice cómo cuidarte, y un adulto es quien lo usa.",
 mas:[["Las cuatro entradas del peligro",[
   "Una sustancia puede hacer daño de cuatro formas: por la boca (tragarla), por la nariz (respirarla), por la piel (tocarla) y por los ojos (una salpicadura). Por eso se guarda alto y cerrado, se ventila y se usan guantes.",
   "También importa la cantidad. Hasta una medicina que ayuda puede hacer mucho daño si se toma de más. Nunca tomes una medicina sin un adulto."]],
  ["Qué necesita un fuego",[
   "Tres cosas a la vez: algo que se queme (combustible), oxígeno y calor. Se llama triángulo del fuego. Si quitas una, el fuego se apaga. Al tapar una olla se corta el oxígeno.",
   "Si el aceite de una sartén se prende, no se le echa agua: el agua hierve de golpe y lanza aceite ardiendo. Un adulto apaga la cocina y tapa la sartén. Tú te alejas y pides ayuda."]],
  ["El gas que no avisa",[
   "Cuando una llama no tiene bastante aire, aparece monóxido de carbono. En la sangre ocupa el lugar del oxígeno. Los avisos del cuerpo son dolor de cabeza, mareo, náuseas y mucho sueño. Si varias personas de la casa se sienten así a la vez, salgan todos al aire libre y pidan ayuda.",
   "Una llama azul y pareja suele indicar buena combustión. Una llama amarilla o un quemador con hollín son señal de que un técnico debe revisarlo. Aunque la llama sea azul, siempre hay que ventilar."]]],
 vida:["La lavandina va sola, con agua fría y ventana abierta, y la usa un adulto.","Las pilas de botón son muy peligrosas si un niño pequeño las traga: hay que ir a urgencias enseguida.","Un calefón o una estufa a gas necesita salida de aire al exterior.","El alcohol y los aerosoles se guardan lejos de la cocina, porque se prenden con facilidad."],
 resueltos:[
  ["Un adulto quiere limpiar el baño mezclando lavandina y vinagre. ¿Qué le dices?",["La lavandina con un ácido reacciona.","El vinagre es un ácido, y la reacción suelta cloro, un gas venenoso."],"Que no los mezcle. Se usa uno solo, con la ventana abierta."],
  ["Una etiqueta muestra un líquido que cae sobre una mano y un metal. ¿Qué significa?",["Mira qué dibuja: algo que daña la piel y el metal.","Eso es corrosivo."],"Quema la piel y los ojos. No lo toques."],
  ["Hace frío y alguien mete un brasero encendido al dormitorio. ¿Cuál es el peligro?",["El carbón necesita oxígeno. En un cuarto cerrado falta aire.","Con poco aire se forma monóxido de carbono, que no se ve ni se huele."],"Intoxicarse mientras duermen. El brasero no se usa dentro de la casa."],
  ["Se prende una vela dentro de un frasco y un adulto le pone la tapa. ¿Por qué se apaga?",["El fuego necesita combustible, oxígeno y calor.","Con la tapa no entra oxígeno nuevo."],"Porque se termina el oxígeno que necesita."]],
 errores:[["\"Si mezclo dos limpiadores, limpia más\".","Puede formarse un gas venenoso. Nunca se mezclan."],["\"Si no huele, no hay peligro\".","El monóxido de carbono no tiene olor."],["\"Si alguien traga algo, hay que hacerlo vomitar\".","No. Puede quemar la garganta otra vez. Avisa a un adulto y busquen atención médica."]],
 enlaces:[["MedlinePlus: Intoxicación por monóxido de carbono","https://www.medlineplus.gov/spanish/carbonmonoxidepoisoning.html","Información de salud para leer con tu familia."],["CDC: Monóxido de carbono","https://cdc.gov/carbon-monoxide/es/about/informacion-basica-sobre-la-intoxicacion-por-monoxido-de-carbono.html","Lista de prevención para revisar la casa con un adulto."],["HealthyChildren: Prevenir envenenamientos","https://www.healthychildren.org/Spanish/safety-prevention/all-around/Paginas/poison-prevention.aspx","👨 Para adultos. Los teléfonos que da son de Estados Unidos."]]}
};

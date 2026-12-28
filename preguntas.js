// Preguntas de opción múltiple, por tema. Cada una: [pregunta, respuesta correcta, [respuestas falsas], explicación].
// La página mezcla las opciones: aquí la correcta va siempre primero, y solo una puede ser válida.
const PREGUNTAS={
quimica:[
 ["¿Qué estudia la química?","De qué están hechas las cosas y cómo cambian",["Cómo se mueven los planetas y las estrellas","Cómo vivían los pueblos hace muchos años"],"La química estudia la materia y sus cambios."],
 ["¿Por qué se dice que la química es una ciencia experimental?","Porque sus ideas se prueban con experimentos",["Porque nunca se equivoca","Porque solo se estudia en libros"],"No basta con tener una idea: hay que comprobarla."],
 ["¿Qué es una hipótesis?","Una respuesta posible que hay que probar",["El resultado final de un experimento","Un aparato del laboratorio"],"Primero propones una respuesta y después la compruebas."],
 ["¿Qué haces primero cuando investigas algo?","Observar y hacerte una pregunta",["Escribir la conclusión","Anotar los resultados"],"La conclusión y los resultados vienen después del experimento."],
 ["Quieres saber si el azúcar se disuelve más rápido en agua tibia que en agua fría. ¿Qué cambias entre los dos vasos?","Solo la temperatura del agua",["La temperatura y la cantidad de azúcar","El tamaño del vaso y la cantidad de agua"],"Si cambias dos cosas a la vez, no sabes cuál hizo la diferencia."],
 ["Tu experimento no salió como pensabas. ¿Qué haces?","Anoto lo que pasó y busco por qué",["Cambio los resultados para que coincidan","Borro todo y digo que salió bien"],"Un resultado inesperado también enseña algo."],
 ["¿Qué rama estudia sobre todo minerales, metales y sales?","La química inorgánica",["La química orgánica","La bioquímica"],"La orgánica estudia los compuestos del carbono, y la bioquímica, los seres vivos."],
 ["¿Qué rama estudia los compuestos del carbono, como el alcohol y los plásticos?","La química orgánica",["La química inorgánica","La química analítica"],"\"Orgánica\" es la rama de los compuestos del carbono."],
 ["¿Qué rama estudia las sustancias de los seres vivos?","La bioquímica",["La química inorgánica","La astronomía"],"\"Bio\" significa vida."],
 ["Quieres saber si el agua de un río tiene plomo y cuánto. ¿Qué rama lo averigua?","La química analítica",["La química orgánica","La bioquímica"],"La analítica dice qué contiene una muestra y en qué cantidad."],
 ["¿Cuál de estas acciones ayuda a cuidar la Madre Tierra?","Limpiar el agua usada antes de devolverla al río",["Echar aceite usado al desagüe","Quemar plásticos en el patio"],"El aceite ensucia el agua, y quemar plástico suelta gases dañinos."]
],
materia:[
 ["¿Cuál de estos es materia?","El aire",["La luz","El sonido"],"El aire tiene masa y ocupa un lugar, aunque no se vea. La luz y el sonido no."],
 ["¿Cuál de estos NO es materia?","Una idea",["Una nube","Un grano de arena"],"Una idea no tiene masa ni ocupa un lugar."],
 ["¿Con qué se mide la masa?","Con una balanza",["Con una regla","Con un termómetro"],"La balanza mide la masa, en gramos o kilogramos."],
 ["¿Qué es el volumen?","El lugar que ocupa un objeto",["La cantidad de materia de un objeto","El calor que tiene un objeto"],"El volumen es el lugar que ocupa. La cantidad de materia es la masa."],
 ["¿En qué unidad mides el volumen de un refresco?","Litros",["Kilogramos","Metros"],"El volumen de los líquidos se mide en litros o mililitros."],
 ["¿Cuál es una propiedad específica, que sirve para reconocer un material?","Su densidad",["Su masa","Su volumen"],"La densidad no depende de la cantidad. La masa y el volumen sí."],
 ["Tienes 1 litro de agua y agregas otro litro. ¿Qué NO cambia?","El color del agua",["La masa del agua","El volumen del agua"],"El color no depende de la cantidad: es una propiedad específica."],
 ["Un cubo de hierro y uno de madera tienen el mismo tamaño. ¿Por qué el de hierro pesa más?","Porque el hierro es más denso",["Porque el hierro tiene más volumen","Porque la madera no es materia"],"En el mismo lugar, el hierro tiene más masa."],
 ["El aceite flota sobre el agua. ¿Qué significa?","Que el aceite es menos denso que el agua",["Que el aceite es más denso que el agua","Que el aceite no tiene masa"],"Lo menos denso queda arriba."],
 ["¿Cuánto es 1 kilogramo?","1000 gramos",["100 gramos","10 gramos"],"\"Kilo\" significa mil."],
 ["Inflas un globo y ocupa más lugar. ¿Qué demuestra?","Que el aire tiene volumen",["Que el aire no es materia","Que el aire es un sólido"],"El aire ocupa un lugar dentro del globo: tiene volumen."]
],
particulas:[
 ["¿Qué es una molécula?","Un grupo de átomos unidos",["Una parte del núcleo","Un átomo muy grande"],"Los átomos se unen y forman moléculas, como la de agua."],
 ["¿Qué es un átomo?","La parte más pequeña de un elemento que todavía es ese elemento",["Un grano de polvo que se ve con una lupa","Un grupo de moléculas unidas"],"Si partes un átomo de oro, sus pedazos ya no son oro."],
 ["¿Cuántos átomos tiene una molécula de agua?","3",["2","1"],"Tiene 2 de hidrógeno y 1 de oxígeno: 2 + 1 = 3."],
 ["¿Qué hay en el núcleo de un átomo?","Protones y neutrones",["Solo electrones","Moléculas"],"Los electrones están alrededor del núcleo."],
 ["¿Qué carga tiene el protón?","Positiva",["Negativa","Ninguna"],"Protón: positiva. Electrón: negativa. Neutrón: sin carga."],
 ["¿Qué carga tiene el electrón?","Negativa",["Positiva","Ninguna"],"El electrón tiene carga negativa y el protón, positiva."],
 ["¿Qué parte del átomo no tiene carga?","El neutrón",["El protón","El electrón"],"Neutrón viene de \"neutro\": sin carga."],
 ["¿Qué dice qué elemento es un átomo?","Su número de protones",["Su número de neutrones","Su color"],"Todo átomo con 8 protones es oxígeno."],
 ["Un átomo normal, sin carga, tiene 6 protones. ¿Cuántos electrones tiene?","6",["12","3"],"Tiene tantos electrones como protones: así las cargas se compensan."],
 ["Al disolver azúcar en agua, ¿qué se separa?","Las moléculas de azúcar",["Los protones del azúcar","Los átomos de cada molécula"],"Cada molécula queda entera: por eso el agua sabe dulce."],
 ["¿Cómo se separan los átomos de una molécula?","Con una reacción química",["Cortándola con un cuchillo fino","Pasándola por un colador"],"Cortar o colar solo separa pedazos mucho más grandes."],
 ["¿Cuál es el más pequeño?","Un electrón",["Una molécula de agua","Un átomo de hierro"],"El electrón es una parte del átomo, y la molécula tiene varios átomos."]
],
estados:[
 ["¿En qué estado las partículas solo vibran en su lugar?","Sólido",["Líquido","Gas"],"En el sólido están juntas y ordenadas: por eso conserva su forma."],
 ["¿En qué estado la materia toma la forma del vaso, pero mantiene su volumen?","Líquido",["Sólido","Gas"],"Las partículas del líquido se deslizan, pero siguen juntas."],
 ["¿En qué estado la materia ocupa todo el lugar que encuentra?","Gas",["Líquido","Sólido"],"Las partículas de un gas están separadas y se mueven libres."],
 ["¿En qué estado está la materia del Sol?","Plasma",["Sólido","Líquido"],"Es un gas con tanta energía que sus átomos pierden electrones."],
 ["Un helado se derrite. ¿Cómo se llama ese cambio?","Fusión",["Condensación","Solidificación"],"De sólido a líquido: fusión."],
 ["Pones agua en el congelador y se hace hielo. ¿Cómo se llama ese cambio?","Solidificación",["Fusión","Vaporización"],"De líquido a sólido: solidificación."],
 ["El espejo del baño se llena de gotitas. ¿Qué pasó con el vapor?","Se condensó",["Se fundió","Se sublimó"],"De gas a líquido: condensación."],
 ["Unas bolitas de naftalina pasan de sólido a gas sin ser líquido. ¿Cómo se llama?","Sublimación",["Fusión","Condensación"],"De sólido a gas directamente: sublimación."],
 ["La ropa mojada se seca al aire. ¿Qué le pasa al agua?","Se evapora",["Hierve","Se condensa"],"La evaporación es lenta y no necesita que el agua hierva."],
 ["¿En qué se diferencia la ebullición de la evaporación?","La ebullición tiene burbujas en todo el líquido",["La ebullición ocurre a cualquier temperatura","La ebullición convierte el gas en líquido"],"La evaporación es lenta y ocurre solo en la superficie."],
 ["¿Por qué en La Paz el agua hierve a menos de 100 °C?","Porque está muy alta y el aire empuja menos",["Porque el agua de allí es otra sustancia","Porque allí el fuego es más frío"],"A mayor altura hay menos presión del aire, y el agua hierve antes."],
 ["Al derretirse el hielo, ¿qué cambia?","Cómo se mueven y se ordenan sus moléculas",["Los átomos que tiene cada molécula","La sustancia: deja de ser agua"],"Es agua antes y después. Solo cambia el estado."]
],
mezclas:[
 ["En el agua con azúcar, ¿cuál es el soluto?","El azúcar",["El agua","El vaso"],"El soluto es lo que se disuelve."],
 ["En el agua con sal, ¿cuál es el solvente?","El agua",["La sal","El aire"],"El solvente es lo que disuelve."],
 ["¿Cómo separas la arena del agua?","Con un filtro",["Con un imán","Agitando más"],"La arena no se disuelve: queda en el papel y el agua pasa."],
 ["¿Cómo recuperas la sal disuelta en agua?","Dejando que el agua se evapore",["Con un colador","Con un imán"],"El agua se va al aire y la sal queda. El colador no detiene la sal disuelta."],
 ["¿Cómo separas clavos de hierro mezclados con arena, rápido y sin mojarlos?","Con un imán",["Por evaporación","Por destilación"],"El imán atrae el hierro y no la arena."],
 ["¿Cómo separas la harina de los grumos más grandes?","Con un tamiz o colador",["Con un imán","Por evaporación"],"El tamizado separa granos de distinto tamaño."],
 ["Dejas quieta agua con barro y el barro baja. ¿Cómo se llama ese método?","Decantación",["Destilación","Tamizado"],"Lo más pesado baja y después separas el agua con cuidado."],
 ["¿Qué es un compuesto?","Una sustancia pura con átomos de elementos distintos unidos",["Una mezcla de varios líquidos","Una sustancia con un solo tipo de átomo"],"El agua es un compuesto: hidrógeno y oxígeno unidos."],
 ["¿Cuál de estas sustancias es un elemento?","El cobre",["El agua","La sal de cocina"],"El cobre solo tiene átomos de cobre. Las otras dos son compuestos."],
 ["¿Qué otro nombre tiene una mezcla homogénea?","Disolución",["Compuesto","Elemento"],"El agua con sal es una disolución."]
],
cambios:[
 ["El grafito y el diamante están hechos de carbono. ¿Qué son?","Alótropos",["Soluciones","Mezclas"],"Son formas distintas de un mismo elemento: sus átomos se unen de otra manera."],
 ["¿Qué ocurre siempre en un cambio químico?","Se forman sustancias nuevas",["El objeto se rompe en pedazos","La materia desaparece"],"Si hay una sustancia nueva, el cambio es químico."],
 ["¿Cómo se llaman las sustancias del comienzo de una reacción?","Reactivos",["Productos","Solutos"],"Los reactivos se transforman en productos."],
 ["¿Cómo se llaman las sustancias que se forman en una reacción?","Productos",["Reactivos","Solventes"],"Los productos están al final."],
 ["En una caja cerrada hay 10 gramos de reactivos y reaccionan todos. ¿Cuánta masa hay al final?","10 gramos",["Menos de 10 gramos","Más de 10 gramos"],"Es la ley de conservación de la masa: los átomos solo se reordenan."],
 ["Un papel se quema y queda poca ceniza. ¿Dónde está el resto de la materia?","En los gases y el humo que se fueron al aire",["Desapareció para siempre","Se convirtió en luz"],"La materia no desaparece: una parte pasó al aire."],
 ["¿Cuál es una pista de un cambio químico?","Aparece un olor distinto",["El objeto cambia de lugar","El objeto se corta en dos"],"Un olor distinto puede venir de una sustancia nueva."],
 ["El agua hierve y salen burbujas. ¿Es un cambio químico?","No, porque el vapor sigue siendo agua",["Sí, porque siempre que hay burbujas es químico","Sí, porque el agua se convierte en aire"],"Las burbujas son una pista, no una prueba. Aquí son de vapor de agua."],
 ["¿Qué es la energía?","La capacidad de producir cambios",["Una sustancia líquida","Un tipo de átomo"],"La energía no es materia, pero la materia la puede guardar o soltar."],
 ["¿De dónde toman energía las plantas para la fotosíntesis?","De la luz",["Del sonido","Del viento"],"Con la luz, el agua y el dióxido de carbono fabrican su alimento."],
 ["Una vela encendida, ¿qué hace con la energía?","La suelta como luz y calor",["La toma de la oscuridad","La convierte en átomos"],"La cera reacciona con el oxígeno del aire y suelta energía."]
],
formulas:[
 ["¿Qué es un elemento?","Una sustancia con un solo tipo de átomo",["Una mezcla de dos sustancias","Cualquier cosa que se pueda tocar"],"El oro solo tiene átomos de oro."],
 ["¿Cuántos elementos se conocen hoy?","118",["26","1000"],"La tabla periódica tiene 118 elementos."],
 ["¿Cómo se escribe bien el símbolo del calcio?","Ca",["CA","ca"],"La primera letra en mayúscula y la segunda en minúscula."],
 ["¿Qué es CO, con las dos letras en mayúscula?","Una molécula con carbono y oxígeno",["El símbolo del cobalto","El símbolo del cobre"],"El cobalto se escribe Co, con la \"o\" minúscula."],
 ["En H₂O, ¿qué indica el 2?","Que hay 2 átomos de hidrógeno",["Que hay 2 átomos de oxígeno","Que hay 2 moléculas de agua"],"El número pequeño cuenta los átomos de su izquierda."],
 ["En CO₂, ¿por qué el carbono no lleva número?","Porque hay 1 solo átomo",["Porque no hay ninguno","Porque es un metal"],"Cuando no hay número, es 1."],
 ["¿Por qué el símbolo del hierro es Fe?","Porque viene de su nombre en latín, ferrum",["Porque lo descubrió alguien llamado Fe","Porque Hi ya es de otro elemento"],"Varios símbolos antiguos vienen del latín."],
 ["El símbolo del sodio en Bolivia es Na. ¿Cuál es en Japón?","Na",["So","Sd"],"Los símbolos son iguales en todos los países."]
],
tabla:[
 ["¿Cómo se ordenan los elementos en la tabla periódica?","Por su número atómico",["Por orden alfabético","Por su color"],"El número atómico es la cantidad de protones."],
 ["¿Cómo se llaman las filas de la tabla?","Períodos",["Grupos","Familias"],"Filas: períodos. Columnas: grupos."],
 ["¿Cómo se llaman las columnas de la tabla?","Grupos",["Períodos","Niveles"],"Hay 18 grupos."],
 ["¿Cuántos períodos tiene la tabla?","7",["18","118"],"Son 7 filas, 18 columnas y 118 elementos."],
 ["¿Cuál es el único metal líquido a 20 °C?","El mercurio",["El hierro","El aluminio"],"Los demás metales son sólidos a esa temperatura."],
 ["¿Qué hacen bien los metales?","Conducir la electricidad",["Flotar en el aire","Reaccionar con nada"],"Por eso los cables llevan cobre por dentro."],
 ["¿Por qué se usa helio en los globos?","Porque es menos denso que el aire y no se quema",["Porque es un metal liviano","Porque es el gas más barato de respirar"],"Es un gas noble: casi no reacciona. No se debe respirar, porque quita el lugar al oxígeno."],
 ["Dos elementos están en el mismo grupo. ¿Qué se espera?","Que se comporten de forma parecida",["Que tengan el mismo símbolo","Que tengan el mismo número atómico"],"Cada elemento tiene su propio símbolo y número."],
 ["¿Qué hizo Mendeléiev con los elementos que faltaban?","Dejó espacios vacíos en su tabla",["Dijo que no existían","Los inventó en su laboratorio"],"Varios se descubrieron después."],
 ["¿Dónde están casi todos los no metales?","Arriba a la derecha",["Abajo a la izquierda","En el centro"],"El hidrógeno es la excepción: está a la izquierda."]
],
bolivia:[
 ["¿Qué elemento hay en mayor masa en tu cuerpo?","Oxígeno",["Hierro","Calcio"],"Unos 65 de cada 100 kilogramos. Mucho está en el agua."],
 ["¿Qué elemento de los huesos obtienes de la leche?","Calcio",["Helio","Cobre"],"Los huesos tienen calcio y fósforo."],
 ["¿Para qué necesita hierro tu cuerpo?","Para que la sangre lleve oxígeno",["Para que los huesos sean metálicos","Para que el pelo brille"],"El hierro está en la hemoglobina de la sangre."],
 ["¿Por qué la sal de mesa lleva yodo?","Porque el cuerpo necesita un poquito",["Porque la hace más salada","Porque le da color blanco"],"La falta de yodo puede enfermar la glándula tiroides, en el cuello."],
 ["¿Qué metal de las baterías hay en el Salar de Uyuni?","Litio",["Estaño","Oro"],"El litio está disuelto en el agua salada del salar."],
 ["¿Qué metal se saca de la mina de Huanuni, en Oruro?","Estaño",["Litio","Aluminio"],"El estaño (Sn) es un mineral famoso de Oruro y Potosí."],
 ["¿Qué metal hizo famoso al Cerro Rico de Potosí?","La plata",["El aluminio","El mercurio"],"Se saca plata de ese cerro desde hace casi 500 años."],
 ["¿Qué mineral hay en el Mutún, en Santa Cruz?","Mineral de hierro",["Mineral de litio","Sal de cocina"],"El hierro sirve para fabricar acero."],
 ["¿Qué metal se saca de Corocoro, en La Paz?","Cobre",["Litio","Estaño"],"El cobre (Cu) se usa en los cables eléctricos."],
 ["¿Qué es un yacimiento?","Un lugar con mucho mineral",["Una máquina para fundir metal","Un tipo de átomo"],"Cuando se explota, allí se abre una mina."],
 ["¿Por qué los minerales son un recurso no renovable?","Porque se acaban y no se reponen en poco tiempo",["Porque nadie los necesita","Porque crecen cada año"],"Tardan muchísimo en formarse."],
 ["¿Qué haces con las pilas usadas?","Las llevas a un punto de recolección",["Las quemas","Las tiras al río"],"Tienen sustancias que ensucian el agua y el suelo. Quemarlas es peligroso."]
]};

// Para clasificar: [cosa, respuesta, explicación].
const PURA="Sustancia pura",HOMO="Mezcla homogénea",HETE="Mezcla heterogénea",FISICO="Cambio físico",QUIMICO="Cambio químico";
const CLASIFICAR={
mezclas:{t:"¿Qué es?",ops:[PURA,HOMO,HETE],l:[
 ["Agua con sal bien disuelta",HOMO,"Se ve igual por todos lados y tiene dos sustancias."],
 ["Ensalada de frutas",HETE,"Distingues cada fruta."],
 ["Oro sin mezclar",PURA,"Solo tiene átomos de oro: es un elemento."],
 ["Agua destilada, sin nada disuelto",PURA,"Solo tiene moléculas de agua: es un compuesto."],
 ["Aire limpio y seco",HOMO,"Tiene nitrógeno, oxígeno y otros gases, y se ve igual por todos lados."],
 ["Sopa de fideos",HETE,"Distingues los fideos y el caldo."],
 ["Arena con piedritas",HETE,"Distingues las piedritas."],
 ["Azúcar sola",PURA,"Todas sus moléculas son iguales: es un compuesto."],
 ["Agua con aceite",HETE,"Ves dos capas: no se disuelven."],
 ["Té colado con azúcar disuelta",HOMO,"No distingues sus partes, pero hay varias sustancias."],
 ["Bronce, que es cobre con estaño",HOMO,"Es una mezcla de metales. Se llama aleación."],
 ["Oxígeno solo, en un tanque",PURA,"Es un elemento: solo tiene átomos de oxígeno."]]},
cambios:{t:"¿Qué tipo de cambio es?",ops:[FISICO,QUIMICO],l:[
 ["Romper un vaso",FISICO,"Los pedazos siguen siendo vidrio."],
 ["Quemar leña",QUIMICO,"Se forman ceniza y gases: ya no es madera."],
 ["Un clavo que se oxida",QUIMICO,"El hierro reacciona con oxígeno y agua, y se forma óxido."],
 ["Derretir mantequilla",FISICO,"Cambia de estado, pero sigue siendo mantequilla."],
 ["Disolver azúcar en agua",FISICO,"Es una mezcla: el azúcar sigue ahí y la puedes recuperar."],
 ["Hornear un pan",QUIMICO,"La masa se transforma en sustancias con otro sabor y color."],
 ["Freír un huevo",QUIMICO,"Con el calor cambia para siempre: no vuelve a ser líquido al enfriarse."],
 ["Arrugar un papel",FISICO,"Sigue siendo papel."],
 ["Leche que se pone agria",QUIMICO,"Unas bacterias forman una sustancia nueva, ácida."],
 ["Un charco que se seca",FISICO,"El agua se evapora, pero sigue siendo agua."],
 ["Una fruta que se pudre",QUIMICO,"Se forman sustancias con otro olor y sabor."],
 ["Digerir la comida",QUIMICO,"El cuerpo la transforma en sustancias más sencillas."],
 ["Estirar una liga",FISICO,"Cambia la forma, pero es la misma liga."]]}
};

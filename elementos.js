// Los 118 elementos en orden: símbolo y nombre. El número atómico es su lugar en la lista.
const LISTA="H Hidrógeno,He Helio,Li Litio,Be Berilio,B Boro,C Carbono,N Nitrógeno,O Oxígeno,F Flúor,Ne Neón,Na Sodio,Mg Magnesio,Al Aluminio,Si Silicio,P Fósforo,S Azufre,Cl Cloro,Ar Argón,K Potasio,Ca Calcio,Sc Escandio,Ti Titanio,V Vanadio,Cr Cromo,Mn Manganeso,Fe Hierro,Co Cobalto,Ni Níquel,Cu Cobre,Zn Zinc,Ga Galio,Ge Germanio,As Arsénico,Se Selenio,Br Bromo,Kr Kriptón,Rb Rubidio,Sr Estroncio,Y Itrio,Zr Circonio,Nb Niobio,Mo Molibdeno,Tc Tecnecio,Ru Rutenio,Rh Rodio,Pd Paladio,Ag Plata,Cd Cadmio,In Indio,Sn Estaño,Sb Antimonio,Te Telurio,I Yodo,Xe Xenón,Cs Cesio,Ba Bario,La Lantano,Ce Cerio,Pr Praseodimio,Nd Neodimio,Pm Prometio,Sm Samario,Eu Europio,Gd Gadolinio,Tb Terbio,Dy Disprosio,Ho Holmio,Er Erbio,Tm Tulio,Yb Iterbio,Lu Lutecio,Hf Hafnio,Ta Tántalo,W Wolframio,Re Renio,Os Osmio,Ir Iridio,Pt Platino,Au Oro,Hg Mercurio,Tl Talio,Pb Plomo,Bi Bismuto,Po Polonio,At Astato,Rn Radón,Fr Francio,Ra Radio,Ac Actinio,Th Torio,Pa Protactinio,U Uranio,Np Neptunio,Pu Plutonio,Am Americio,Cm Curio,Bk Berkelio,Cf Californio,Es Einstenio,Fm Fermio,Md Mendelevio,No Nobelio,Lr Lawrencio,Rf Rutherfordio,Db Dubnio,Sg Seaborgio,Bh Bohrio,Hs Hasio,Mt Meitnerio,Ds Darmstatio,Rg Roentgenio,Cn Copernicio,Nh Nihonio,Fl Flerovio,Mc Moscovio,Lv Livermorio,Ts Teneso,Og Oganesón";
const CLASES={metal:"Metal",no:"No metal",semi:"Metaloide",noble:"Gas noble",raro:"Muy raro: todavía se conoce poco"};
const GRUPOS_DE={no:"H C N O F P S Cl Se Br I",semi:"B Si Ge As Sb Te",noble:"He Ne Ar Kr Xe Rn",raro:"At Mt Ds Rg Cn Nh Fl Mc Lv Ts Og"};
const claseDe=s=>Object.keys(GRUPOS_DE).find(c=>GRUPOS_DE[c].split(" ").includes(s))||"metal";
// Fila (período) y columna (grupo). Los números 57 a 71 y 89 a 103 van en dos filas aparte: 9 y 10.
function lugar(n){
 const fin=[2,10,18,36,54,86,118],i=fin.findIndex(f=>n<=f),ini=(fin[i-1]||0)+1,x=n-ini+1,largo=fin[i]-ini+1;
 if(largo===32&&x>=3&&x<=17)return{fila:i+3+1,col:x,periodo:i+1,grupo:null};
 const grupo=largo===32&&x>17?x-14:largo===18?x:x<=(largo===2?1:2)?x:18-(largo-x);
 return{fila:i+1,col:grupo,periodo:i+1,grupo};
}
const ELEMENTOS=LISTA.split(",").map((t,i)=>{const [s,nombre]=t.split(" ");return Object.assign({n:i+1,s,nombre,clase:claseDe(s)},lugar(i+1))});
const POR_SIMBOLO=new Map(ELEMENTOS.map(e=>[e.s,e]));
// Los que se aprenden en el curso: dónde se encuentran y, si ayuda, por qué el símbolo no se parece al nombre.
const ESTUDIO={
H:"Está en el agua. Es el elemento más abundante del universo.",
He:"Hace flotar los globos, porque pesa menos que el aire.",
Li:"Se usa en las baterías de los celulares. Hay mucho en el Salar de Uyuni.",
B:"Se usa para fabricar vidrio resistente. En Bolivia hay en los salares.",
C:"Está en todos los seres vivos, en el carbón y en la mina del lápiz (grafito).",
N:"Es el gas más abundante del aire: unas 78 partes de cada 100.",
O:"Es la parte del aire que tu cuerpo necesita al respirar. También está en el agua.",
F:"La pasta dental lleva compuestos de flúor, que ayudan a proteger los dientes.",
Ne:"Se usa en los letreros luminosos de color rojo anaranjado.",
Na:"Es parte de la sal de cocina. Su símbolo viene del latín \"natrium\".",
Mg:"Está en las hojas verdes de las plantas.",
Al:"Se usa en latas de refresco, ollas y ventanas.",
Si:"Está en la arena y se usa en los chips de las computadoras.",
P:"Está en los huesos y los dientes. Su símbolo viene de \"phosphorus\".",
S:"Es un sólido amarillo que aparece cerca de volcanes. Su símbolo viene de \"sulfur\".",
Cl:"Con el sodio forma la sal de cocina. Suelto es un gas venenoso.",
K:"Está en el plátano y en la papa. Su símbolo viene del latín \"kalium\".",
Ca:"Está en los huesos, la leche y la cáscara del huevo.",
Mn:"Se usa para fabricar acero más resistente.",
Fe:"Está en los clavos y en tu sangre. Su símbolo viene del latín \"ferrum\".",
Ni:"Se usa en monedas y en acero que no se oxida con facilidad.",
Cu:"Se usa en los cables eléctricos. Su símbolo viene del latín \"cuprum\".",
Zn:"Se usa para cubrir la calamina y protegerla del óxido.",
Ag:"Se usa en joyas. Salió mucha del Cerro Rico de Potosí. Su símbolo viene del latín \"argentum\".",
Sn:"Cubre por dentro las latas de conserva. Es un mineral famoso de Oruro y Potosí. Su símbolo viene del latín \"stannum\".",
Sb:"Se usa en baterías y en materiales que tardan más en quemarse. Su símbolo viene del latín \"stibium\".",
I:"El cuerpo necesita un poquito: por eso la sal de mesa lleva yodo añadido.",
W:"Es muy duro y aguanta mucho calor. También se llama tungsteno. Su símbolo viene del alemán \"Wolfram\".",
Au:"Se usa en joyas y no se oxida. Su símbolo viene del latín \"aurum\".",
Hg:"Es el único metal líquido a 20 °C. Es venenoso. Su símbolo viene de \"hydrargyrum\", plata líquida.",
Pb:"Es muy pesado y venenoso. Se usa en baterías de autos. Su símbolo viene del latín \"plumbum\".",
Bi:"Es un metal pesado que forma cristales de colores. En Bolivia también hay."
};
// Moléculas sencillas para leer fórmulas: nombre y átomos.
const MOLECULAS=[["agua","H2O"],["dióxido de carbono","CO2"],["oxígeno del aire","O2"],["nitrógeno del aire","N2"],["metano (el gas natural)","CH4"],["amoníaco","NH3"],["ozono","O3"],["azúcar de mesa","C12H22O11"],["glucosa","C6H12O6"],["agua oxigenada pura","H2O2"]];

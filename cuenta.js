// Guarda el avance por alumno. La sesión se abre en la página principal y aquí se reutiliza.
// Avance: records {tema: aciertos}, rondas [...] y box {símbolo: [caja, día en que toca, momento de la última respuesta]}.
const Cuenta=(()=>{
 let sb=null,id="local",apodo="",aviso="",cambio=()=>{};
 const DIAS=[1,3,7,14,30],MAXIMO=20;
 // Fecha local, no universal: a las 8 de la noche en Bolivia la universal ya marca "mañana".
 const dia=n=>{const d=new Date();d.setDate(d.getDate()+(n||0));return d.toLocaleDateString("en-CA")};
 try{sb=window.supabase.createClient("https://oizeqtqtycwjdfsuqzom.supabase.co","sb_publishable_xFpOggjuQgqyo9Zgh63Nnw_ZYV11I-s")}catch(e){}
 const clave=()=>"quimica:datos:"+id;
 const completo=d=>Object.assign({records:{},rondas:[],box:{}},d);
 let memoria={}; // Por si el navegador no deja guardar.
 const leer=()=>{try{return completo(JSON.parse(localStorage.getItem(clave()))||memoria)}catch(e){return completo(memoria)}};
 const escribir=d=>{memoria=d;try{localStorage.setItem(clave(),JSON.stringify(d))}catch(e){}};
 // Juntar dos avances: récord más alto, todas las rondas (las 200 últimas) y la respuesta más reciente de cada símbolo.
 function juntar(a,b){
  a=completo(a);b=completo(b);
  const records=Object.assign({},a.records),box=Object.assign({},a.box);
  for(const k in b.records)records[k]=Math.max(records[k]||0,b.records[k]);
  for(const k in b.box)if(!box[k]||b.box[k][2]>box[k][2])box[k]=b.box[k];
  const porFecha=new Map([...a.rondas,...b.rondas].map(r=>[r.f,r]));
  return{records,box,rondas:[...porFecha.values()].sort((x,y)=>x.f.localeCompare(y.f)).slice(-200)};
 }
 // ¿Hay algo en "junto" que la nube todavía no tiene?
 const falta=(nube,junto)=>{nube=completo(nube);return junto.rondas.map(r=>r.f).join()!==nube.rondas.map(r=>r.f).join()||Object.keys(junto.box).some(k=>!nube.box[k]||nube.box[k][2]!==junto.box[k][2])};
 let cola=Promise.resolve();
 const sincronizar=()=>cola=cola.then(async()=>{
  if(id==="local")return;
  try{
   const r=await sb.from("progress").select("data").eq("user_id",id).eq("course","quimica").maybeSingle();
   if(r.error)throw r.error;
   const nube=(r.data&&r.data.data)||{},junto=juntar(nube,leer());
   escribir(junto);
   if(falta(nube,junto)){
    const w=await sb.from("progress").upsert({user_id:id,course:"quimica",data:junto,updated_at:new Date().toISOString()},{onConflict:"user_id,course"});
    if(w.error)throw w.error;
   }
   aviso="";
  }catch(e){aviso=" · sin conexión: se guardará después"}
  cambio();
 });
 window.addEventListener("online",sincronizar);
 return{
  sincronizar,juntar,
  record:k=>leer().records[k],
  vista:k=>!!k&&k in leer().box,
  hayRepaso:()=>Object.keys(leer().box).length>0,
  texto:()=>id==="local"?"Sin cuenta: el avance queda solo en este dispositivo. Para guardarlo, entra en la página principal.":`👤 ${apodo}${aviso}`,
  // Símbolos que toca repasar hoy, primero los más atrasados.
  pendientes(existe){const b=leer().box;return Object.keys(b).filter(k=>existe(k)&&b[k][1]<=dia()).sort((x,y)=>b[x][1].localeCompare(b[y][1])).slice(0,MAXIMO)},
  // Las mismas 5 cajas de Inglés: si aciertas, sube; si fallas, vuelve a la caja 1.
  marcar(k,bien){
   const d=leer(),c=d.box[k];let n=1;
   // Solo sube si ya tocaba: acertar 5 veces seguidas hoy no cuenta.
   if(bien&&c){if(c[1]>dia())return;n=Math.min(c[0]+1,5)}
   d.box[k]=[n,dia(DIAS[n-1]),Date.now()];escribir(d);
  },
  guardar(ronda){escribir(juntar(leer(),{records:ronda.tema==="repaso"?{}:{[ronda.tema]:ronda.bien},rondas:[ronda]}));sincronizar()},
  async iniciar(alCambiar){
   cambio=alCambiar;
   try{const {data}=await sb.auth.getSession();const u=data&&data.session&&data.session.user;
    if(u){id=u.id;memoria={};apodo=(u.user_metadata&&u.user_metadata.nickname)||"Mi cuenta";cambio();await sincronizar()}}catch(e){}
   cambio();
  }
 };
})();

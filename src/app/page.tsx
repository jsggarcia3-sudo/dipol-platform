"use client";
import { useState, useEffect, useCallback, useRef } from "react";

const T = {
  bg:"#0a0e1a",surface:"#111827",card:"#1a2236",border:"#2a3654",
  gold:"#d4af37",goldDim:"rgba(212,175,55,.15)",accent:"#00c9ff",
  green:"#34d399",red:"#f87171",orange:"#fb923c",
  text:"#e2e8f0",muted:"#94a3b8",white:"#fff",lectura:"#002b55",ejemplo:"#1e1e1e",
};

// ═══ API HELPER ═══
async function api(path: string, opts: any = {}) {
  const token = localStorage.getItem("token");
  const res = await fetch(path, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...opts.headers,
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Error");
  return data;
}

// ═══ UI COMPONENTS ═══
function Badge({children,color=T.gold}: any){return<span style={{display:"inline-block",padding:"3px 10px",borderRadius:20,background:color+"22",color,fontSize:11,fontWeight:600}}>{children}</span>}
function Card({children,style}: any){return<div style={{background:T.card,borderRadius:16,border:`1px solid ${T.border}`,padding:24,...style}}>{children}</div>}
function ProgressBar({value,max=100,height=8,color=T.gold}: any){return<div style={{background:T.bg,borderRadius:height,height,width:"100%",overflow:"hidden"}}><div style={{height:"100%",borderRadius:height,width:`${Math.min((value/max)*100,100)}%`,background:`linear-gradient(90deg,${color},${color}cc)`,transition:"width .6s ease"}}/></div>}
function InfoBox({children}: any){return<div style={{background:"#1e3a5f",border:"1px solid #3498db44",borderRadius:10,padding:"12px 16px",marginBottom:15,fontSize:14,lineHeight:1.6}}>{children}</div>}
function LecturaBox({title,children}: any){return<div style={{background:T.lectura,padding:20,borderRadius:10,borderLeft:`5px solid ${T.gold}`,marginBottom:20}}>{title&&<h3 style={{color:T.gold,marginBottom:10,fontSize:17,fontWeight:700}}>{title}</h3>}<div style={{color:T.white,lineHeight:1.7,fontSize:14}}>{children}</div></div>}
function CardDark({title,titleColor,borderColor,borderSide="top",children}: any){const bs=borderSide==="left"?{borderLeft:`4px solid ${borderColor}`}:{borderTop:`4px solid ${borderColor}`};return<div style={{background:T.ejemplo,padding:15,borderRadius:10,marginBottom:15,...bs}}>{title&&<h4 style={{color:titleColor,marginBottom:8,fontSize:15,fontWeight:700}}>{title}</h4>}<div style={{color:"#ecf0f1",fontSize:13,lineHeight:1.6}}>{children}</div></div>}
function EjemploBox({title,titleColor="#4CAF50",borderColor="#4CAF50",children}: any){return<div style={{background:T.ejemplo,padding:15,borderRadius:10,marginBottom:15,borderLeft:`5px solid ${borderColor}`}}>{title&&<h4 style={{color:titleColor,marginBottom:8,fontSize:15,fontWeight:700}}>{title}</h4>}<div style={{color:T.white,fontSize:13,lineHeight:1.6}}>{children}</div></div>}
function ProfileCard({icon,title,desc}: any){return<div style={{background:"#262626",padding:15,borderRadius:10,marginBottom:15,borderRight:`4px solid ${T.gold}`}}><h5 style={{color:T.gold,margin:0,fontSize:14,fontWeight:700}}>{icon} {title}</h5><p style={{color:"#ecf0f1",fontSize:13,marginTop:6,lineHeight:1.5}}>{desc}</p></div>}
function Tabs({tabs,active,onChange}: any){return<div style={{display:"flex",gap:4,overflowX:"auto",paddingBottom:12,marginBottom:20,borderBottom:`1px solid ${T.border}`}}>{tabs.map((t: string,i: number)=><button key={i} onClick={()=>onChange(i)} style={{padding:"8px 18px",borderRadius:"10px 10px 0 0",border:"none",cursor:"pointer",fontFamily:"'Outfit'",fontSize:13,fontWeight:active===i?700:500,whiteSpace:"nowrap",background:active===i?T.goldDim:"transparent",color:active===i?T.gold:T.muted,borderBottom:active===i?`2px solid ${T.gold}`:"2px solid transparent"}}>{t}</button>)}</div>}

// ═══ MODULE CONTENT ═══
function MaterialM1(){return(<div><LecturaBox title="¿Qué es Inteligencia?"><p>Es el <b>conocimiento obtenido</b> mediante el procesamiento de información para reducir la incertidumbre en la toma de decisiones.</p><ul style={{marginTop:10,paddingLeft:20}}><li>Es una actividad <b>multi y transdisciplinaria</b>.</li><li>Su función principal es el <b>asesoramiento</b> técnico.</li><li>Se diferencia del intelecto por enfocarse en <b>habilidades y aptitudes</b> ante situaciones concretas.</li></ul></LecturaBox><h3 style={{color:T.white,fontSize:18,fontWeight:700,marginBottom:12}}>🛡️ Inteligencia Policial</h3><InfoBox>Conjunto de procesos para generar conocimiento relacionado con la <b>seguridad y convivencia ciudadana</b>, contribuyendo al diseño de estrategias institucionales y operaciones de la misión policial.</InfoBox><h3 style={{color:T.white,fontSize:18,fontWeight:700,margin:"20px 0 12px"}}>📊 Niveles de Inteligencia</h3><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:14}}><CardDark title="Estratégica" titleColor="#3498db" borderColor="#3498db"><p>Utilizada por líderes políticos y policiales para formular <b>planes y políticas</b> nacionales a largo plazo.</p></CardDark><CardDark title="Operacional" titleColor="#f1c40f" borderColor="#f1c40f"><p>Planeamiento de operaciones en <b>áreas específicas</b>. Se concentra en localización y análisis de objetivos.</p></CardDark><CardDark title="Táctica" titleColor="#2ecc71" borderColor="#2ecc71"><p>Requerida para la <b>conducción de equipos</b> en el terreno durante operaciones inmediatas.</p></CardDark></div></div>)}

function MaterialM2(){return(<div><LecturaBox title="Definición Estratégica"><p>Proceso sistemático de <b>cinco pasos</b> orientado a la generación de conocimiento útil y veraz para un decisor final.</p></LecturaBox><h3 style={{color:T.white,fontSize:18,fontWeight:700,margin:"20px 0 12px"}}>🔄 Las 5 Fases del Ciclo</h3><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}><div><CardDark title="1. Recolectar" titleColor="#3498db" borderColor="#3498db" borderSide="left"><p>Obtención de la <b>información bruta</b> necesaria. Búsqueda activa en campo y bases de datos.</p></CardDark><CardDark title="2. Tratar" titleColor="#9b59b6" borderColor="#9b59b6" borderSide="left"><p>Procesamiento, registro y organización de los datos. Se traduce o decodifica la información.</p></CardDark><CardDark title="3. Analizar" titleColor="#f1c40f" borderColor="#f1c40f" borderSide="left"><p><b>Fase crítica:</b> Transformación de datos en inteligencia mediante valoración, integración e interpretación.</p></CardDark></div><div><CardDark title="4. Comunicar e Integrar" titleColor="#2ecc71" borderColor="#2ecc71" borderSide="left"><p>Difusión selectiva de los resultados al decisor mediante instrumentos formales.</p></CardDark><CardDark title="5. Evaluar y Retroalimentar" titleColor="#e74c3c" borderColor="#e74c3c" borderSide="left"><p>Revisión constante para asegurar que el producto cumple con los requerimientos originales.</p></CardDark><InfoBox><b>Importante:</b> El ciclo es dinámico. Un fallo en &apos;Tratar&apos; puede invalidar todo el análisis posterior.</InfoBox></div></div></div>)}

function MaterialM3(){const[tab,setTab]=useState(0);return(<div><Tabs tabs={["📌 Fundamentos","🕵️ Operaciones","👥 Fuentes","🎤 Entrevista"]} active={tab} onChange={setTab}/>{tab===0&&<div><LecturaBox title="¿Qué es información?"><p>Es un conjunto de <b>datos integrados y ordenados</b> que sirven para construir un mensaje. Es la materia prima para resolver problemas y tomar decisiones.</p><p style={{color:T.gold,fontWeight:"bold",marginTop:10}}>⚠️ El DATO es la unidad básica que comprende la información.</p></LecturaBox><h3 style={{color:T.white,fontSize:17,fontWeight:700,margin:"16px 0 12px"}}>El Ciclo PHVA en Recolección</h3><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14}}><div><InfoBox><b>🔵 PLANEAR:</b> Establecer objetivos, identificar riesgos y planificar recursos.</InfoBox><InfoBox><b>🟢 HACER:</b> Búsqueda de información, ejecutar actividades y elaborar productos.</InfoBox></div><div><InfoBox><b>🟠 VERIFICAR:</b> Autoevaluación de control y gestión (seguimiento).</InfoBox><InfoBox><b>🔴 ACTUAR:</b> Implementar acciones correctivas o preventivas.</InfoBox></div></div></div>}{tab===1&&<div><h3 style={{color:T.white,fontSize:17,fontWeight:700,marginBottom:12}}>🕵️ Operaciones de Inteligencia Policial</h3><LecturaBox title="Fines Operacionales"><p>Son actividades del servicio policial orientadas a la obtención de información privilegiada. Para toda operación se requiere el <b>Empleo y uso de Medios Técnicos</b>.</p></LecturaBox><h4 style={{color:T.white,fontSize:16,fontWeight:700,margin:"16px 0 12px"}}>🛠️ Clasificación Operativa</h4><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}><EjemploBox title="Básicas" titleColor="#4CAF50" borderColor="#4CAF50"><ul style={{paddingLeft:16}}><li><b>🔍 Reconocimiento:</b> Concretar y ampliar datos previos de inmuebles, seguridad y entorno.</li><li><b>✅ Verificación:</b> Establecer veracidad o desvirtuar la información obtenida.</li><li><b>🔭 Vigilancia:</b> Observación continua y discreta sobre un objetivo fijo.</li><li><b>🚗 Seguimiento:</b> Control sobre personas o elementos en movimiento.</li><li><b>🗣️ Sonsacamiento:</b> Diálogo sutil donde la fuente no debe percatarse de la explotación.</li></ul></EjemploBox><EjemploBox title="Especializadas" titleColor="#ef6c00" borderColor="#ef6c00"><ul style={{paddingLeft:16}}><li><b>👤 Admón. de F.H.:</b> Dirección y control de fuentes humanas.</li><li><b>🎙️ Entrevista:</b> Intercambio de ideas para obtener información relevante.</li><li><b>👥 Infiltración:</b> Ubicar agentes propios dentro de una organización objetivo.</li><li><b>🔑 Penetración:</b> Obtener colaboración permanente de alguien con acceso interno.</li><li><b>🎭 Caracterización y Fachada:</b> El rol asumido y el entorno que lo respalda.</li></ul></EjemploBox></div></div>}{tab===2&&<div><LecturaBox title="Fases del Proceso Operativo"><p>Seguimiento riguroso para garantizar fiabilidad.</p></LecturaBox><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14}}><CardDark title="1. Exploración" titleColor="#3498db" borderColor="#3498db"><p style={{color:"#bdc3c7",fontStyle:"italic",marginBottom:8}}>Búsqueda de fuentes</p><ul style={{paddingLeft:16}}><li><b>Búsqueda:</b> Localización activa de fuentes potenciales.</li><li><b>Forma voluntaria:</b> Presentación espontánea de la fuente.</li><li><b>Evaluación y motivación:</b> Análisis de intereses y motivaciones.</li><li><b>Selección preliminar:</b> Filtrado inicial de candidatos.</li></ul></CardDark><CardDark title="2. Aproximación" titleColor="#f1c40f" borderColor="#f1c40f"><p style={{color:"#bdc3c7",fontStyle:"italic",marginBottom:8}}>Establecimiento de contacto</p><ul style={{paddingLeft:16}}><li><b>La Entrevista:</b> Primer contacto formal con la fuente.</li><li><b>Sonsacamiento:</b> Técnica de obtención sutil de información.</li><li><b>Evaluación:</b> Calificación de acceso y credibilidad de la fuente.</li></ul></CardDark><CardDark title="3. Registro" titleColor="#e74c3c" borderColor="#e74c3c"><p style={{color:"#bdc3c7",fontStyle:"italic",marginBottom:8}}>Ingresar la fuente en:</p><p>Sistema de Administración de Fuentes Humanas (Oficial).</p></CardDark><CardDark title="4. Entrenamiento" titleColor="#2ecc71" borderColor="#2ecc71"><p style={{color:"#bdc3c7",fontStyle:"italic",marginBottom:8}}>Preparar la fuente</p><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}}><span>• Instruir</span><span>• Orientar</span><span>• Dirigir</span><span>• Controlar</span></div></CardDark></div></div>}{tab===3&&<div><LecturaBox title="Tipos de Entrevistador a EVITAR" borderColor="#e74c3c"><p>Mantenga equilibrio y control.</p></LecturaBox><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}><div><ProfileCard icon="🌟" title="El Estrella" desc="Se siente superior, habla más que la fuente, la interrumpe constantemente y usa lenguaje rebuscado."/><ProfileCard icon="🏃" title="El Improvisado" desc="Trabaja desordenado y a la carrera. Confía ciegamente en su capacidad de improvisar sin preparación."/><ProfileCard icon="🌀" title="El Enredado" desc="Le da muchas vueltas a un tema, usa palabras difíciles que confunden la comunicación con la fuente."/></div><div><ProfileCard icon="📉" title="El Estrellado" desc="Se siente menos que la fuente, es tímido, de voz baja, y deja desviar el tema fácilmente."/><ProfileCard icon="🔇" title="El Sordo" desc="Se preocupa demasiado por su cuestionario preparado y olvida lo esencial: escuchar a la fuente."/><ProfileCard icon="🔫" title="El Metralleta" desc="La fuente no tiene tiempo de responder porque ya le está sugiriendo la siguiente pregunta."/></div></div><InfoBox><b>Nota Técnica:</b> El éxito radica en el <b>Rapport</b> y la escucha activa.</InfoBox></div>}</div>)}

function MaterialM4(){const[tab,setTab]=useState(0);return(<div><Tabs tabs={["📌 Fundamentos","🔍 Tipos y EEI","🛠️ Componentes","📊 Código 4x4"]} active={tab} onChange={setTab}/>{tab===0&&<div><LecturaBox title="Definición"><p>Procedimiento <b>sistemático</b> que consiste en someter todos los datos recolectados a un proceso de organización, clasificación y valoración preliminar, enmarcado en la <b>Constitución y la Jurisprudencia nacional</b>.</p></LecturaBox><h3 style={{color:T.white,fontSize:17,fontWeight:700,margin:"16px 0 12px"}}>📊 Esquema de Tratamiento</h3><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14,marginBottom:20}}><InfoBox><b>Flujo de Trabajo:</b><br/>Insumos ➡️ Proceso ➡️ Producto</InfoBox><InfoBox><b>Transformación:</b><br/>Información ➡️ Transformación ➡️ Inteligencia</InfoBox></div><div style={{background:"#003366",border:`2px solid ${T.gold}`,padding:20,borderRadius:10,textAlign:"center"}}><h3 style={{color:T.white,marginBottom:8,fontSize:16}}>Ecuación de Tratamiento</h3><h2 style={{color:T.gold,margin:0,fontSize:22,fontWeight:800}}>Información + Conocimiento = Decisión</h2></div></div>}{tab===1&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}><CardDark title="💡 Tipos de Información" titleColor={T.gold} borderColor={T.gold}><p style={{color:"#ccc",marginBottom:8}}><b>1. Genérica:</b> Información de contexto que ayuda a entender el entorno general.</p><p style={{color:"#ccc"}}><b>2. Específica:</b> Información puntual sobre un blanco o fenómeno, para decisiones tácticas.</p></CardDark><CardDark title="🔑 Elementos Esenciales de Información (EEI)" titleColor={T.gold} borderColor={T.gold}><ul style={{paddingLeft:16,color:"#ccc",fontSize:13}}><li><b>¿QUÉ?:</b> El hecho observado.</li><li><b>¿CUÁNDO?:</b> Temporalidad.</li><li><b>¿DÓNDE?:</b> Ubicación espacial.</li><li><b>¿CÓMO?:</b> Modus operandi.</li><li><b>¿QUIÉN?:</b> Actores y sujetos.</li><li><b>¿POR QUÉ?:</b> Causas y motivaciones.</li><li><b>¿PARA QUÉ?:</b> Objetivo final.</li></ul></CardDark></div>}{tab===2&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14}}><div><CardDark title="📂 ORGANIZACIÓN" titleColor="#3498db" borderColor="#3498db" borderSide="left"><p>Determinar tipo de información, blanco y nivel de prioridad.</p></CardDark><CardDark title="🛡️ CLASIFICACIÓN" titleColor="#9b59b6" borderColor="#9b59b6" borderSide="left"><p>Origen de la fuente, estado del proceso y nivel de seguridad.</p></CardDark></div><div><CardDark title="⚖️ VALORACIÓN" titleColor="#f1c40f" borderColor="#f1c40f" borderSide="left"><p>Evaluar si es oportuna, confiable y creíble.</p></CardDark><CardDark title="📝 REGISTRO" titleColor="#2ecc71" borderColor="#2ecc71" borderSide="left"><p>Ingreso cronológico, detallado y sistemático en bases de datos.</p></CardDark></div></div>}{tab===3&&<div><div style={{overflowX:"auto",marginBottom:20}}><table style={{width:"100%",borderCollapse:"collapse",color:T.white,fontSize:13}}><thead><tr><th colSpan={2} style={{background:T.gold,color:"#000",padding:10,border:"1px solid #444"}}>CONFIABILIDAD</th><th colSpan={2} style={{background:T.gold,color:"#000",padding:10,border:"1px solid #444"}}>CREDIBILIDAD</th><th style={{background:T.gold,color:"#000",padding:10,border:"1px solid #444"}}>%</th></tr></thead><tbody>{[["A","Totalmente confiable","1","Confirmada","100","#2e7d32"],["B","Usualmente confiable","2","De primera mano","75","#fbc02d"],["C","Dudosa","3","Corroborable","50","#ef6c00"],["D","Desconocida","4","No corroborable","25","#c62828"]].map(([c1,d1,c2,d2,p,pc])=><tr key={c1}><td style={{textAlign:"center",fontWeight:"bold",background:"#003366",padding:8,border:"1px solid #444"}}>{c1}</td><td style={{padding:8,border:"1px solid #444",background:T.lectura}}>{d1}</td><td style={{textAlign:"center",fontWeight:"bold",background:"#003366",padding:8,border:"1px solid #444"}}>{c2}</td><td style={{padding:8,border:"1px solid #444",background:T.lectura}}>{d2}</td><td style={{textAlign:"center",fontWeight:"bold",background:pc,padding:8,border:"1px solid #444",color:p==="75"?"#000":"white"}}>{p}</td></tr>)}</tbody></table></div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14,marginTop:16}}><InfoBox><b>Ejemplo A-1 (100%):</b> Agente infiltrado entrega grabación original.</InfoBox><InfoBox><b>Ejemplo D-4 (25%):</b> Llamada anónima con datos imposibles de verificar.</InfoBox></div></div>}</div>)}

function MaterialM5(){const[tab,setTab]=useState(0);return(<div><Tabs tabs={["🔬 Estudio","🧩 Proceso","⏳ LCA","💡 Síntesis"]} active={tab} onChange={setTab}/>{tab===0&&<div><h3 style={{color:T.white,fontSize:17,fontWeight:700,marginBottom:12}}>Estudio Especializado de la Información</h3><p style={{marginBottom:16,lineHeight:1.6}}>El análisis es un proceso cuyo objeto es <b>generar conocimiento</b>, con base en la información disponible.</p><InfoBox><b>Fases del Análisis:</b><br/>1. <b>Interpretación:</b> Dar sentido a los datos aislados.<br/>2. <b>Integración:</b> Unir piezas para ver el cuadro completo.<br/>3. <b>Hipótesis:</b> Plantear suposiciones técnicas fundamentadas.<br/>4. <b>Conclusiones:</b> Resultados finales derivados del razonamiento.</InfoBox></div>}{tab===1&&<div><h3 style={{color:T.white,fontSize:17,fontWeight:700,marginBottom:12}}>🧩 El Proceso Analítico (Descomposición)</h3><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:14}}><div style={{textAlign:"center",background:"#f2dede",padding:20,borderRadius:10,color:"#a94442"}}><h3 style={{margin:"0 0 8px"}}>EL TODO</h3><span style={{fontSize:32}}>🧩</span><br/><small>Objeto de análisis completo.</small></div><div style={{textAlign:"center",background:"#fcf8e3",padding:20,borderRadius:10,color:"#8a6d3b"}}><h3 style={{margin:"0 0 8px"}}>ANALIZAR</h3><span style={{fontSize:32}}>🔍</span><br/><small>Descomponer. Identificar cada elemento individual.</small></div><div style={{textAlign:"center",background:"#d9edf7",padding:20,borderRadius:10,color:"#31708f"}}><h3 style={{margin:"0 0 8px"}}>SINTETIZAR</h3><span style={{fontSize:32}}>💡</span><br/><small>Recomponer para entender el significado final.</small></div></div><p style={{color:T.muted,fontSize:13,marginTop:12,textAlign:"center"}}>Analizar es descomponer el todo; sintetizar es recomponer para entender el significado final.</p></div>}{tab===2&&<div><h3 style={{color:T.white,fontSize:17,fontWeight:700,marginBottom:12}}>⏳ LCA: Línea del Conocimiento Analítico</h3><div style={{display:"flex",justifyContent:"space-around",alignItems:"center",background:"linear-gradient(90deg,#2c5d63,#c0392b,#f39c12)",padding:30,borderRadius:15,color:"white",fontWeight:"bold",flexWrap:"wrap",gap:10}}><div style={{textAlign:"center"}}>PASADO<br/><span style={{fontWeight:"normal",fontSize:"0.8em"}}>Antecedentes</span></div><div style={{fontSize:"2em"}}>➔</div><div style={{textAlign:"center",background:"rgba(255,255,255,.2)",padding:10,borderRadius:10}}>PRESENTE<br/><span style={{fontWeight:"normal",fontSize:"0.8em"}}>Interpretación</span></div><div style={{fontSize:"2em"}}>➔</div><div style={{textAlign:"center"}}>FUTURO<br/><span style={{fontWeight:"normal",fontSize:"0.8em"}}>Prospectiva</span></div></div><InfoBox>La LCA transforma la memoria histórica en proyecciones mediante la interpretación técnica del presente.</InfoBox></div>}{tab===3&&<div><h3 style={{color:T.white,fontSize:17,fontWeight:700,marginBottom:12}}>🎯 Resultados y Cursos de Acción</h3><p style={{lineHeight:1.7,marginBottom:16}}>El análisis genera conocimiento estratégico para:</p><ul style={{lineHeight:2,paddingLeft:20,marginBottom:16}}><li><b>Formular Hipótesis:</b> Suposiciones basadas en datos técnicos y evidencia.</li><li><b>Definir Escenarios:</b> Posibles evoluciones de un fenómeno criminal o social.</li><li><b>Cursos de Acción:</b> Recomendaciones específicas para la toma de decisiones.</li></ul><InfoBox>⚠️ Sin una síntesis clara que oriente la acción, la inteligencia pierde su valor operativo.</InfoBox></div>}</div>)}

function MaterialM6(){const[tab,setTab]=useState(0);return(<div><InfoBox>La inteligencia no sirve si no llega al decisor en el momento oportuno.</InfoBox><Tabs tabs={["🚀 Difusión","📝 Casos","🔐 Seguridad"]} active={tab} onChange={setTab}/>{tab===0&&<div><h3 style={{color:T.white,fontSize:17,fontWeight:700,marginBottom:12}}>Procedimiento Estándar de Difusión</h3>{[["1","Identificar el Receptor","Nombres, cargo y lugar de recepción pactado con el usuario."],["2","Selección del Canal","Definir si será Virtual (correo cifrado), Físico o Entrega Exclusiva."],["3","Mecanismos de Seguridad","Aplicación de clasificación, encriptación, codificación o embalaje."],["4","Difusión del PTI","Entrega formal al destinatario final según el portafolio de receptores."],["5","Registro en Base de Datos","Registro digital o planilla física (si es entrega exclusiva)."]].map(([n,t,d])=><div key={n} style={{background:"#002147",borderLeft:`5px solid ${T.gold}`,padding:15,borderRadius:5,marginBottom:10}}><span style={{color:T.gold,fontWeight:"bold",fontSize:"1.1em"}}>Paso {n}: {t}</span><br/><span style={{color:T.white,fontSize:14}}>{d}</span></div>)}</div>}{tab===1&&<div><h3 style={{color:T.white,fontSize:17,fontWeight:700,marginBottom:12}}>Ejemplos de Aplicación</h3><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}><Card style={{background:"#001a33",border:"1px solid #444"}}><h4 style={{color:T.gold,marginBottom:8}}>Ejemplo A: Canal Virtual</h4><p style={{fontSize:14}}><b>Escenario:</b> Envío de reporte diario.<br/><b>Acción:</b> Email con PDF cifrado PGP.</p></Card><Card style={{background:"#001a33",border:"1px solid #444"}}><h4 style={{color:T.gold,marginBottom:8}}>Ejemplo B: Entrega Exclusiva</h4><p style={{fontSize:14}}><b>Escenario:</b> Orden de captura.<br/><b>Acción:</b> Sobre sellado y firma en planilla.</p></Card></div></div>}{tab===2&&<div><h3 style={{color:T.white,fontSize:17,fontWeight:700,marginBottom:12}}>Medidas de Protección del Producto</h3><div style={{background:T.surface,padding:20,border:`1px dashed ${T.gold}`,borderRadius:10}}><ul style={{lineHeight:2,paddingLeft:20}}><li><b>Clasificación:</b> Marcar como <b>RESERVADO</b> o <b>SECRETO</b>.</li><li><b>Encriptación:</b> Algoritmos para proteger datos digitales.</li><li><b>Embalaje:</b> Sobres de seguridad físicos con cinta de evidencia.</li><li><b>Codificación:</b> Lenguaje convenido o alias para proteger identidades.</li></ul></div></div>}</div>)}

function MaterialM7(){const[tab,setTab]=useState(0);return(<div><div style={{background:"linear-gradient(90deg,#002147,#003366)",padding:25,borderRadius:15,borderRight:`5px solid ${T.gold}`,marginBottom:25}}><h3 style={{color:T.gold,fontSize:17}}>🎯 Objetivo</h3><p style={{color:T.white,fontSize:14,lineHeight:1.7}}>Evaluar el impacto del <b>PNIP</b>, Planes Regionales y productos de inteligencia.</p></div><Tabs tabs={["⚙️ Actividades","📊 Trazabilidad","📝 Casos"]} active={tab} onChange={setTab}/>{tab===0&&<div>{["1. Planificar la evaluación.","2. Trazabilidad en SINAI.","3. Seleccionar productos para rastreo.","4. Trazabilidad de planes.","5. Analizar impacto decisional."].map((a,i)=><div key={i} style={{background:T.surface,padding:12,borderRadius:8,border:"1px solid #444",marginBottom:8,color:T.gold,fontWeight:"bold",fontSize:14}}>{a}</div>)}</div>}{tab===1&&<div><InfoBox>La trazabilidad es rastreo de acciones y decisiones basadas en nuestra inteligencia.</InfoBox><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14}}><LecturaBox title="¿Qué evaluamos?"><ul style={{paddingLeft:16}}><li><b>Pertinencia:</b> ¿Respondió al requerimiento?</li><li><b>Oportunidad:</b> ¿Llegó a tiempo?</li><li><b>Exactitud:</b> ¿Fue veraz?</li></ul></LecturaBox><LecturaBox title="Impacto Decisional"><p>Se mide si el producto generó una acción concreta: una captura, una desarticulación, o un cambio en la política de seguridad regional.</p></LecturaBox></div></div>}{tab===2&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:14}}><EjemploBox title="✅ Evaluación Positiva"><p>5 capturas exitosas. Precisión geográfica destacada.</p></EjemploBox><EjemploBox title="⚠️ Oportunidad de Mejora" titleColor="#F44336" borderColor="#F44336"><p>Informe llegó 15 días tarde. Reajustar tiempos de tratamiento.</p></EjemploBox></div>}</div>)}

const MATERIALES: Record<string,any> = {M1:MaterialM1,M2:MaterialM2,M3:MaterialM3,M4:MaterialM4,M5:MaterialM5,M6:MaterialM6,M7:MaterialM7};
const MODULOS = [
  {code:"M1",title:"Conceptualización de Inteligencia",icon:"📖"},
  {code:"M2",title:"Ciclo de Inteligencia",icon:"🔄"},
  {code:"M3",title:"Recolección de Información",icon:"🕵️"},
  {code:"M4",title:"Tratamiento de la Información",icon:"📊"},
  {code:"M5",title:"Análisis de la Información",icon:"🧠"},
  {code:"M6",title:"Comunicar e Integrar",icon:"📢"},
  {code:"M7",title:"Evaluar y Retroalimentar",icon:"🔄"},
];

// ═══ EXAM VIEW (connected to API) ═══
function ExamenView({moduleCode,onFinish}: {moduleCode:string,onFinish:(score:number)=>void}){
  const[questions,setQuestions]=useState<any[]>([]);
  const[answers,setAnswers]=useState<Record<number,number>>({});
  const[submitted,setSubmitted]=useState(false);
  const[nota,setNota]=useState(0);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState("");
  const[timeLeft,setTimeLeft]=useState(600);
  const[tabSwitches,setTabSwitches]=useState(0);
  const[startTime]=useState(new Date().toISOString());
  const timerRef=useRef<any>();
  const[moduleId,setModuleId]=useState(0);

  useEffect(()=>{
    (async()=>{
      try{
        const data=await api("/api/exams",{method:"POST",body:{moduleCode}});
        setQuestions(data.questions);
        setModuleId(data.moduleId);
        setTimeLeft(data.timeLimit||600);
        setLoading(false);
      }catch(e: any){setError(e.message);setLoading(false)}
    })();
  },[moduleCode]);

  useEffect(()=>{
    if(!loading&&!submitted){
      timerRef.current=setInterval(()=>setTimeLeft(p=>{if(p<=1){clearInterval(timerRef.current);return 0}return p-1}),1000);
      return()=>clearInterval(timerRef.current);
    }
  },[loading,submitted]);

  useEffect(()=>{if(timeLeft===0&&!submitted&&questions.length)doSubmit()},[timeLeft]);

  useEffect(()=>{
    const h=()=>{if(document.hidden)setTabSwitches(p=>p+1)};
    document.addEventListener("visibilitychange",h);
    return()=>document.removeEventListener("visibilitychange",h);
  },[]);

  const doSubmit=async()=>{
    clearInterval(timerRef.current);
    try{
      const answerMap: Record<string,number>={};
      questions.forEach((q,i)=>{if(answers[i]!==undefined)answerMap[String(q.id)]=answers[i]});
      const data=await api("/api/exams",{method:"PUT",body:{
        moduleId,answers:answerMap,timeSpent:600-timeLeft,tabSwitches,startedAt:startTime
      }});
      setNota(data.grade.score);setSubmitted(true);
    }catch(e: any){setError(e.message)}
  };

  if(loading)return<Card style={{textAlign:"center",padding:40}}><p>Cargando preguntas aleatorias...</p></Card>;
  if(error)return<Card style={{textAlign:"center",padding:40}}><p style={{color:T.red}}>{error}</p><button onClick={()=>onFinish(0)} style={{marginTop:16,padding:"8px 20px",background:T.gold,border:"none",borderRadius:8,cursor:"pointer",fontWeight:600}}>Volver</button></Card>;

  const mins=Math.floor(timeLeft/60),secs=timeLeft%60;

  if(submitted)return(
    <div className="fade-up" style={{textAlign:"center",padding:40}}>
      <div style={{fontSize:64,marginBottom:16}}>{nota>=70?"🎉":"📚"}</div>
      <h2 style={{color:nota>=70?T.green:T.orange,fontSize:48,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{nota.toFixed(0)}%</h2>
      <p style={{color:T.muted,fontSize:16,margin:"12px 0 24px"}}>{nota>=70?"¡Excelente, agente!":"Se recomienda repasar."}</p>
      {tabSwitches>0&&<Badge color={T.orange}>⚠️ {tabSwitches} cambios de pestaña detectados</Badge>}
      <div style={{marginTop:20}}><button onClick={()=>onFinish(nota)} style={{padding:"12px 32px",background:T.gold,color:"#000",border:"none",borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:16}}>Continuar</button></div>
    </div>);

  return(<div>
    <div style={{position:"sticky",top:60,zIndex:20,background:T.surface+"ee",backdropFilter:"blur(10px)",padding:"12px 16px",borderRadius:12,marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center",border:`1px solid ${timeLeft<120?T.red+"55":T.border}`}}>
      <div style={{display:"flex",alignItems:"center",gap:12}}><h3 style={{color:T.white,fontSize:16,fontWeight:700}}>📝 Evaluación</h3><Badge>{Object.keys(answers).length}/{questions.length}</Badge></div>
      <div style={{display:"flex",alignItems:"center",gap:8}}>{tabSwitches>0&&<Badge color={T.orange}>⚠️ {tabSwitches}</Badge>}<div style={{fontFamily:"'JetBrains Mono'",fontSize:20,fontWeight:700,color:timeLeft<120?T.red:T.gold,animation:timeLeft<120?"pulse 1s infinite":"none"}}>{String(mins).padStart(2,"0")}:{String(secs).padStart(2,"0")}</div></div>
    </div>
    <ProgressBar value={Object.keys(answers).length} max={questions.length} height={4} color={T.accent}/>
    <div style={{height:16}}/>
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      {questions.map((p: any,qi: number)=>(
        <Card key={qi} style={{borderLeft:answers[qi]!==undefined?`3px solid ${T.gold}`:`3px solid ${T.border}`}}>
          <p style={{fontWeight:600,marginBottom:14,fontSize:15}}><span style={{color:T.gold,fontFamily:"'JetBrains Mono'",marginRight:8}}>{qi+1}.</span>{p.text}</p>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {(p.options as string[]).map((op: string,oi: number)=>(
              <label key={oi} onClick={()=>setAnswers(prev=>({...prev,[qi]:oi}))} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 16px",borderRadius:10,cursor:"pointer",background:answers[qi]===oi?T.goldDim:"rgba(255,255,255,.03)",border:`1px solid ${answers[qi]===oi?T.gold+"55":T.border}`}}>
                <div style={{width:18,height:18,borderRadius:"50%",border:`2px solid ${answers[qi]===oi?T.gold:T.muted}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{answers[qi]===oi&&<div style={{width:8,height:8,borderRadius:"50%",background:T.gold}}/>}</div>
                <span style={{fontSize:14}}>{op}</span></label>))}
          </div></Card>))}
    </div>
    <div style={{marginTop:28,display:"flex",justifyContent:"center"}}><button onClick={doSubmit} disabled={Object.keys(answers).length<questions.length} style={{padding:"14px 48px",fontSize:16,background:Object.keys(answers).length<questions.length?"#333":`linear-gradient(135deg,${T.gold},#c9952a)`,color:Object.keys(answers).length<questions.length?"#666":"#000",border:"none",borderRadius:10,cursor:Object.keys(answers).length<questions.length?"not-allowed":"pointer",fontWeight:700}}>FINALIZAR EXAMEN</button></div></div>);
}

// ═══ LOGIN SCREEN ═══
function LoginScreen({onLogin}: {onLogin:(user:any)=>void}){
  const[nombre,setNombre]=useState("");const[usuario,setUsuario]=useState("");const[clave,setClave]=useState("");
  const[error,setError]=useState("");const[loading,setLoading]=useState(false);
  const submit=async()=>{
    setError("");setLoading(true);
    try{
      const data=await api("/api/auth",{method:"POST",body:{username:usuario,password:clave}});
      localStorage.setItem("token",data.accessToken);
      onLogin({...data.user,fullName:nombre||data.user.fullName});
    }catch(e: any){setError(e.message)}finally{setLoading(false)}
  };
  const inp: React.CSSProperties={width:"100%",padding:"14px 16px",borderRadius:12,border:`1px solid ${T.border}`,background:"rgba(255,255,255,.05)",color:T.white,fontFamily:"'Outfit'",fontSize:15,outline:"none"};
  return(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:`radial-gradient(ellipse at 30% 20%,rgba(212,175,55,.08) 0%,transparent 50%),radial-gradient(ellipse at 70% 80%,rgba(0,201,255,.06) 0%,transparent 50%),${T.bg}`,padding:20}}>
      <div className="fade-up" style={{width:"100%",maxWidth:420,background:"rgba(26,34,54,.85)",backdropFilter:"blur(30px)",borderRadius:24,border:`1px solid ${T.border}`,padding:"48px 36px",boxShadow:"0 20px 60px rgba(0,0,0,.5)"}}>
        <div style={{textAlign:"center",marginBottom:36}}><div style={{fontSize:48,marginBottom:8}}>🛡️</div><h1 style={{color:T.gold,fontSize:22,fontWeight:800,letterSpacing:2}}>SISTEMA DIPOL</h1><p style={{color:T.muted,fontSize:13,marginTop:4}}>Plataforma Estratégica v3.0</p></div>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          <div><label style={{color:T.muted,fontSize:12,fontWeight:600,display:"block",marginBottom:6}}>NOMBRE</label><input style={inp} value={nombre} onChange={e=>setNombre(e.target.value)} placeholder="Tu nombre completo"/></div>
          <div><label style={{color:T.muted,fontSize:12,fontWeight:600,display:"block",marginBottom:6}}>USUARIO</label><input style={inp} value={usuario} onChange={e=>setUsuario(e.target.value)} placeholder="jsantos o demo.agente"/></div>
          <div><label style={{color:T.muted,fontSize:12,fontWeight:600,display:"block",marginBottom:6}}>CONTRASEÑA</label><input style={inp} type="password" value={clave} onChange={e=>setClave(e.target.value)} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&submit()}/></div>
          {error&&<div style={{background:T.red+"15",border:`1px solid ${T.red}33`,borderRadius:10,padding:"10px 14px",color:T.red,fontSize:13}}>{error}</div>}
          <button onClick={submit} disabled={loading} style={{width:"100%",padding:14,borderRadius:12,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${T.gold},#c9952a)`,color:"#000",fontFamily:"'Outfit'",fontWeight:700,fontSize:15,marginTop:8,opacity:loading?.6:1}}>{loading?"VERIFICANDO...":"INGRESAR"}</button>
        </div>
        <p style={{textAlign:"center",color:T.muted,fontSize:11,marginTop:24,opacity:.6}}>Preguntas Aleatorias · Timer · Anti-Trampa</p>
      </div></div>);
}

// ═══ MAIN APP ═══
export default function Home(){
  const[user,setUser]=useState<any>(null);
  const[section,setSection]=useState("inicio");
  const[selMod,setSelMod]=useState(0);
  const[view,setView]=useState("material");
  const[grades,setGrades]=useState<any>(null);
  const[sidebarOpen,setSidebarOpen]=useState(false);

  const loadGrades=useCallback(async()=>{
    try{const d=await api("/api/grades");setGrades(d)}catch{}
  },[]);

  useEffect(()=>{if(user)loadGrades()},[user]);

  const handleLogin=(u: any)=>{setUser(u);setSection("inicio")};
  const handleLogout=()=>{localStorage.removeItem("token");setUser(null)};

  if(!user)return<LoginScreen onLogin={handleLogin}/>;

  const isAdmin=user.role==="ADMIN";
  const myGrades=grades?.grades||[];
  const gradeMap: Record<string,any>={};myGrades.forEach((g: any)=>gradeMap[g.code]=g);

  const navItems=[{id:"inicio",icon:"🏠",label:"Inicio"},{id:"modulos",icon:"📚",label:"Módulos"},{id:"progreso",icon:"📊",label:"Progreso"},...(isAdmin?[{id:"dashboard",icon:"📈",label:"Dashboard"},{id:"usuarios",icon:"👥",label:"Usuarios"}]:[])];

  const changeMod=(i: number)=>{setSelMod(i);setView("material")};

  return(
    <div style={{display:"flex",minHeight:"100vh",background:T.bg}}>
      {sidebarOpen&&<div onClick={()=>setSidebarOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:40}}/>}
      <aside style={{width:240,background:T.surface,borderRight:`1px solid ${T.border}`,display:"flex",flexDirection:"column",padding:"24px 16px",position:"fixed",top:0,bottom:0,left:sidebarOpen?0:-260,zIndex:50,transition:"left .3s ease"}}>
        <div style={{textAlign:"center",marginBottom:32}}><div style={{fontSize:32}}>🛡️</div><h2 style={{color:T.gold,fontSize:15,fontWeight:800,letterSpacing:2,margin:"8px 0 4px"}}>DIPOL v3.0</h2><p style={{color:T.muted,fontSize:11}}>{isAdmin?"ADMINISTRADOR":"AGENTE"}</p><p style={{color:T.text,fontSize:13,fontWeight:600,marginTop:2}}>{user.fullName}</p></div>
        <nav style={{flex:1,display:"flex",flexDirection:"column",gap:4}}>{navItems.map(n=><button key={n.id} onClick={()=>{setSection(n.id);setSidebarOpen(false)}} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",borderRadius:10,border:"none",cursor:"pointer",fontFamily:"'Outfit'",fontSize:14,fontWeight:section===n.id?700:500,background:section===n.id?T.goldDim:"transparent",color:section===n.id?T.gold:T.muted}}><span style={{fontSize:18}}>{n.icon}</span>{n.label}</button>)}</nav>
        <button onClick={handleLogout} style={{width:"100%",padding:"10px",borderRadius:10,border:`1px solid ${T.red}33`,background:T.red+"22",color:T.red,cursor:"pointer",fontFamily:"'Outfit'",fontWeight:600}}>Cerrar Sesión</button>
      </aside>
      <main style={{flex:1}}>
        <header style={{position:"sticky",top:0,zIndex:30,display:"flex",alignItems:"center",padding:"12px 20px",background:T.surface+"ee",backdropFilter:"blur(12px)",borderBottom:`1px solid ${T.border}`}}>
          <button onClick={()=>setSidebarOpen(!sidebarOpen)} style={{background:"none",border:"none",color:T.muted,cursor:"pointer",fontSize:22,marginRight:12}}>☰</button>
          <span style={{color:T.gold,fontWeight:700,fontSize:15}}>DIPOL</span><span style={{color:T.muted,fontSize:13,marginLeft:8}}>· {navItems.find(n=>n.id===section)?.label}</span>
          <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:10}}><span style={{color:T.muted,fontSize:12}}>{user.fullName}</span><div style={{width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",background:T.goldDim,color:T.gold,fontWeight:700}}>{user.fullName[0]}</div></div>
        </header>
        <div style={{padding:"28px 24px",maxWidth:1100,margin:"0 auto"}}>

          {/* INICIO */}
          {section==="inicio"&&<div>
            <h1 style={{color:T.white,fontSize:28,fontWeight:800,marginBottom:4}}>🛡️ Sistema Estratégico de Capacitación</h1>
            <p style={{color:T.muted,fontSize:15,marginBottom:20}}>DIPOL — Bienvenido, {user.fullName}</p>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:16}}>
              {MODULOS.map(m=>{const g=gradeMap[m.code];return(
                <Card key={m.code} style={{position:"relative",overflow:"hidden",cursor:"pointer"}} onClick={()=>{setSection("modulos");setSelMod(MODULOS.indexOf(m))}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:g?(g.passed?T.green:T.red):T.border}}/>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}><span style={{fontSize:36}}>{m.icon}</span>{g?<Badge color={g.passed?T.green:T.red}>{g.score}%</Badge>:<Badge color={T.muted}>Pendiente</Badge>}</div>
                  <h3 style={{color:T.white,fontSize:16,fontWeight:700,marginBottom:4}}>{m.code}</h3><p style={{color:T.muted,fontSize:13}}>{m.title}</p>
                </Card>)})}
            </div></div>}

          {/* MODULOS */}
          {section==="modulos"&&<div>
            <div style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:16,marginBottom:24}}>{MODULOS.map((m,i)=>{const a=i===selMod;const d=!!gradeMap[m.code];return<button key={m.code} onClick={()=>changeMod(i)} style={{padding:"8px 16px",borderRadius:10,border:"none",cursor:"pointer",fontFamily:"'Outfit'",fontSize:13,fontWeight:a?700:500,whiteSpace:"nowrap",background:a?T.goldDim:"transparent",color:a?T.gold:T.muted,borderBottom:a?`2px solid ${T.gold}`:"2px solid transparent"}}>{m.icon} {m.code} {d&&"✓"}</button>})}</div>
            {(()=>{const mod=MODULOS[selMod];const g=gradeMap[mod.code];const Mat=MATERIALES[mod.code];return<div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:10}}>
                <div><h2 style={{color:T.white,fontSize:22,fontWeight:800}}>{mod.icon} {mod.title}</h2><p style={{color:T.muted,fontSize:13,marginTop:2}}>{mod.code}</p></div>
                {view==="material"&&(g?<Badge color={g.passed?T.green:T.red}>Completado · {g.score}%</Badge>:<button onClick={()=>setView("examen")} style={{padding:"10px 22px",borderRadius:10,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${T.gold},#c9952a)`,color:"#000",fontFamily:"'Outfit'",fontWeight:600}}>🚀 Iniciar Examen</button>)}
                {view==="examen"&&<button onClick={()=>setView("material")} style={{background:"none",border:"none",color:T.muted,cursor:"pointer",fontFamily:"'Outfit'"}}>← Volver</button>}
              </div>
              {view==="material"?<Mat/>:<ExamenView moduleCode={mod.code} onFinish={(score)=>{setView("material");loadGrades()}}/>}
            </div>})()}</div>}

          {/* PROGRESO */}
          {section==="progreso"&&<div>
            <Card style={{borderLeft:`5px solid ${T.gold}`,marginBottom:28}}><h2 style={{color:T.white,fontSize:22,fontWeight:800}}>📊 Mi Expediente</h2><p style={{color:T.gold,fontWeight:600,marginTop:4}}>{user.fullName}</p></Card>
            {grades?.summary&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:14,marginBottom:28}}>
              <Card style={{textAlign:"center",borderTop:`3px solid ${grades.summary.avg>=70?T.green:T.orange}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Promedio</p><p style={{color:T.gold,fontSize:32,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{grades.summary.avg}%</p></Card>
              <Card style={{textAlign:"center",borderTop:`3px solid ${T.gold}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Completados</p><p style={{color:T.gold,fontSize:32,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{grades.summary.completed}</p></Card>
              <Card style={{textAlign:"center",borderTop:`3px solid ${T.green}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Aprobados</p><p style={{color:T.green,fontSize:32,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{grades.summary.passed}</p></Card>
              <Card style={{textAlign:"center",borderTop:`3px solid ${T.accent}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Pendientes</p><p style={{color:T.accent,fontSize:32,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{grades.summary.pending}</p></Card>
            </div>}
            <Card><h3 style={{color:T.white,fontSize:15,fontWeight:700,marginBottom:16}}>Detalle</h3>
              {MODULOS.map(m=>{const g=gradeMap[m.code];return<div key={m.code} style={{display:"flex",alignItems:"center",gap:14,padding:"10px 16px",borderRadius:10,background:g?"rgba(255,255,255,.03)":"transparent",border:`1px solid ${T.border}`,marginBottom:8}}>
                <span style={{fontSize:20}}>{m.icon}</span><div style={{flex:1}}><div style={{fontWeight:600,fontSize:13}}>{m.code}: {m.title}</div>{g&&<div style={{marginTop:4}}><ProgressBar value={g.score} color={g.passed?T.green:T.red} height={5}/></div>}</div>
                <span style={{fontFamily:"'JetBrains Mono'",fontWeight:700,fontSize:14,color:!g?T.muted:g.passed?T.green:T.red}}>{g?`${g.score}%`:"—"}</span>
                {g?.timeSpent&&<span style={{color:T.muted,fontSize:11}}>{g.timeSpent}s</span>}
              </div>})}</Card></div>}

          {/* DASHBOARD ADMIN */}
          {section==="dashboard"&&<div>
            {!isAdmin?<Card><p style={{color:T.red}}>Acceso denegado.</p></Card>:
            <AdminDashboard/>}
          </div>}

          {section==="usuarios"&&<div>
            {!isAdmin?<Card><p style={{color:T.red}}>Acceso denegado.</p></Card>:
            <AdminUsuarios/>}
          </div>}
        </div></main></div>);
}

function AdminDashboard(){
  const[data,setData]=useState<any>(null);
  const[loading,setLoading]=useState(true);

  useEffect(()=>{(async()=>{
    try{const d=await api("/api/grades");setData(d)}catch{}finally{setLoading(false)}
  })()},[]);

  if(loading)return<Card style={{textAlign:"center",padding:40}}><p>Cargando analytics...</p></Card>;
  if(!data)return<Card style={{textAlign:"center",padding:40}}><p style={{color:T.red}}>Error cargando datos.</p></Card>;

  const s=data.summary;
  return(<div>
    <Card style={{borderBottom:`3px solid ${T.gold}`,marginBottom:28}}><h2 style={{color:T.white,fontSize:22,fontWeight:800}}>🛡️ Centro de Inteligencia Analítica</h2><p style={{color:T.gold,fontWeight:600,marginTop:4}}>Panel de Control — DIPOL v3.0</p></Card>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:12,marginBottom:28}}>
      <Card style={{textAlign:"center",borderTop:`3px solid ${T.gold}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Evaluaciones</p><p style={{color:T.gold,fontSize:32,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{s.totalEvals}</p></Card>
      <Card style={{textAlign:"center",borderTop:`3px solid ${T.gold}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Promedio</p><p style={{color:T.gold,fontSize:32,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{s.avgScore}%</p></Card>
      <Card style={{textAlign:"center",borderTop:`3px solid ${s.passRate>=70?T.green:T.red}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Tasa Éxito</p><p style={{color:s.passRate>=70?T.green:T.red,fontSize:32,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{s.passRate}%</p></Card>
      <Card style={{textAlign:"center",borderTop:`3px solid ${T.accent}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Agentes</p><p style={{color:T.accent,fontSize:32,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{s.uniqueAgents}</p></Card>
      <Card style={{textAlign:"center",borderTop:`3px solid ${s.suspiciousCount?T.orange:T.green}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Alertas</p><p style={{color:s.suspiciousCount?T.orange:T.green,fontSize:32,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{s.suspiciousCount}</p></Card>
    </div>

    <Card style={{marginBottom:20}}><h3 style={{color:T.white,fontSize:15,fontWeight:700,marginBottom:16}}>📊 Rendimiento por Módulo</h3>
      {data.moduleStats?.map((m: any)=><div key={m.code} style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
        <span style={{width:40,color:T.muted,fontSize:13,fontWeight:600}}>{m.code}</span>
        <div style={{flex:1}}><ProgressBar value={m.avg} color={m.avg>=70?T.green:m.avg>=50?T.orange:T.red} height={10}/></div>
        <span style={{width:50,textAlign:"right",fontFamily:"'JetBrains Mono'",fontSize:14,fontWeight:700,color:m.avg>=70?T.green:T.orange}}>{m.avg}%</span>
        <span style={{width:30,textAlign:"right",color:T.muted,fontSize:11}}>{m.count}</span>
      </div>)}</Card>

    <Card style={{marginBottom:20}}><h3 style={{color:T.white,fontSize:15,fontWeight:700,marginBottom:16}}>🔍 Detalle por Agente</h3>
      <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
        <thead><tr style={{borderBottom:`1px solid ${T.border}`}}><th style={{textAlign:"left",padding:"10px 12px",color:T.gold}}>Agente</th>{MODULOS.map(m=><th key={m.code} style={{textAlign:"center",padding:"10px 6px",color:T.muted}}>{m.code}</th>)}<th style={{textAlign:"center",padding:"10px 12px",color:T.gold}}>Prom</th></tr></thead>
        <tbody>{data.agents?.map((a: any)=>{const vals=Object.values(a.grades) as number[];const prom=vals.length?Math.round(vals.reduce((x: number,y: number)=>x+y,0)/vals.length):0;return(
          <tr key={a.name} style={{borderBottom:`1px solid ${T.border}22`}}><td style={{padding:"10px 12px",fontWeight:500}}>{a.name}</td>
            {MODULOS.map(m=>{const n=a.grades[m.code];return<td key={m.code} style={{textAlign:"center",padding:"10px 6px",color:n===undefined?T.muted:n>=70?T.green:T.red,fontFamily:"'JetBrains Mono'",fontWeight:600}}>{n!==undefined?Math.round(n):"—"}</td>})}
            <td style={{textAlign:"center",padding:"10px 12px",color:T.gold,fontWeight:700,fontFamily:"'JetBrains Mono'"}}>{prom}%</td></tr>)})}</tbody></table></div></Card>

    <div style={{display:"flex",justifyContent:"center",marginTop:20}}><a href="/api/reports?format=xlsx" style={{padding:"12px 32px",background:T.gold,color:"#000",borderRadius:10,textDecoration:"none",fontWeight:700,fontSize:15}}>📥 Descargar Reporte Excel</a></div>

    {data.lowPerformers?.length>0&&<Card style={{borderLeft:`4px solid ${T.orange}`,marginTop:20}}><h3 style={{color:T.orange,fontSize:15,fontWeight:700,marginBottom:12}}>⚠️ Necesidad de refuerzo</h3>
      {data.lowPerformers.map((r: any,i: number)=><div key={i} style={{display:"flex",gap:12,padding:"6px 0",borderBottom:`1px solid ${T.border}22`,fontSize:13}}>
        <span style={{color:T.text}}>{r.name}</span><span style={{color:T.muted}}>{r.module}</span><span style={{color:T.red,fontWeight:700,fontFamily:"'JetBrains Mono'"}}>{r.score}%</span>
      </div>)}</Card>}

    {data.suspicious?.length>0&&<Card style={{borderLeft:`4px solid ${T.red}`,marginTop:20}}><h3 style={{color:T.red,fontSize:15,fontWeight:700,marginBottom:12}}>🚨 Alertas Anti-Trampa</h3>
      {data.suspicious.map((r: any,i: number)=><div key={i} style={{display:"flex",gap:12,padding:"6px 0",borderBottom:`1px solid ${T.border}22`,fontSize:13}}>
        <span style={{color:T.text}}>{r.name}</span><span style={{color:T.muted}}>{r.module}</span><Badge color={T.orange}>{r.tabSwitches} tabs</Badge><span style={{color:T.red,fontFamily:"'JetBrains Mono'"}}>{r.score}%</span>
      </div>)}</Card>}
  </div>);
}

function AdminUsuarios(){
  const[users,setUsers]=useState<any[]>([]);
  const[loading,setLoading]=useState(true);
  const[showCreate,setShowCreate]=useState(false);
  const[editingId,setEditingId]=useState<string|null>(null);
  const[msg,setMsg]=useState({text:"",type:""});
  const[search,setSearch]=useState("");

  // Create form
  const[newName,setNewName]=useState("");
  const[newUser,setNewUser]=useState("");
  const[newPass,setNewPass]=useState("");
  const[newEmail,setNewEmail]=useState("");
  const[newRole,setNewRole]=useState("AGENT");
  const[newUnit,setNewUnit]=useState("");
  const[newRank,setNewRank]=useState("");

  // Edit form
  const[editRole,setEditRole]=useState("");
  const[editPass,setEditPass]=useState("");

  const loadUsers=async()=>{
    try{const d=await api("/api/admin/users");setUsers(d);setLoading(false)}
    catch(e: any){setMsg({text:e.message,type:"error"});setLoading(false)}
  };

  useEffect(()=>{loadUsers()},[]);

  const handleCreate=async()=>{
    if(!newName||!newUser||!newPass){setMsg({text:"Nombre, usuario y contraseña son obligatorios.",type:"error"});return}
    try{
      await api("/api/admin/users",{method:"POST",body:{
        fullName:newName,username:newUser.toLowerCase().replace(/\s+/g,"."),password:newPass,
        email:newEmail||undefined,role:newRole,unit:newUnit||undefined,rank:newRank||undefined
      }});
      setMsg({text:`Usuario "${newUser}" creado exitosamente.`,type:"success"});
      setShowCreate(false);setNewName("");setNewUser("");setNewPass("");setNewEmail("");setNewUnit("");setNewRank("");setNewRole("AGENT");
      loadUsers();
    }catch(e: any){setMsg({text:e.message,type:"error"})}
  };

  const handleToggleActive=async(userId: string,currentActive: boolean)=>{
    try{
      await api("/api/admin/users",{method:"PUT",body:{userId,isActive:!currentActive}});
      setMsg({text:`Usuario ${!currentActive?"activado":"desactivado"}.`,type:"success"});
      loadUsers();
    }catch(e: any){setMsg({text:e.message,type:"error"})}
  };

  const handleEditSave=async(userId: string)=>{
    try{
      const body: any={userId};
      if(editRole)body.role=editRole;
      if(editPass)body.newPassword=editPass;
      await api("/api/admin/users",{method:"PUT",body});
      setMsg({text:"Usuario actualizado.",type:"success"});
      setEditingId(null);setEditRole("");setEditPass("");
      loadUsers();
    }catch(e: any){setMsg({text:e.message,type:"error"})}
  };

  const filtered=search?users.filter((u: any)=>u.fullName.toLowerCase().includes(search.toLowerCase())||u.username.toLowerCase().includes(search.toLowerCase())):users;

  const inp: React.CSSProperties={width:"100%",padding:"10px 14px",borderRadius:10,border:`1px solid ${T.border}`,background:"rgba(255,255,255,.05)",color:T.white,fontFamily:"'Outfit'",fontSize:14,outline:"none"};
  const selectStyle: React.CSSProperties={...inp,appearance:"auto" as any,background:T.card};

  if(loading)return<Card style={{textAlign:"center",padding:40}}><p>Cargando usuarios...</p></Card>;

  return(<div>
    <Card style={{borderBottom:`3px solid ${T.gold}`,marginBottom:28}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
        <div><h2 style={{color:T.white,fontSize:22,fontWeight:800,margin:0}}>👥 Gestión de Usuarios</h2>
          <p style={{color:T.gold,fontWeight:600,marginTop:4}}>{users.length} usuarios registrados</p></div>
        <button onClick={()=>setShowCreate(!showCreate)} style={{padding:"10px 22px",borderRadius:10,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${T.gold},#c9952a)`,color:"#000",fontFamily:"'Outfit'",fontWeight:600}}>
          {showCreate?"✕ Cancelar":"+ Crear Usuario"}</button>
      </div>
    </Card>

    {msg.text&&<div style={{background:msg.type==="success"?T.green+"22":T.red+"22",border:`1px solid ${msg.type==="success"?T.green:T.red}44`,borderRadius:10,padding:"12px 16px",marginBottom:16,color:msg.type==="success"?T.green:T.red,fontSize:14,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <span>{msg.text}</span><button onClick={()=>setMsg({text:"",type:""})} style={{background:"none",border:"none",color:"inherit",cursor:"pointer",fontSize:18}}>✕</button>
    </div>}

    {/* CREATE FORM */}
    {showCreate&&<Card style={{borderLeft:`4px solid ${T.green}`,marginBottom:20}}>
      <h3 style={{color:T.green,fontSize:16,fontWeight:700,marginBottom:16}}>Crear Nuevo Usuario</h3>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:12}}>
        <div><label style={{color:T.muted,fontSize:11,fontWeight:600,display:"block",marginBottom:4}}>NOMBRE COMPLETO *</label>
          <input style={inp} value={newName} onChange={e=>setNewName(e.target.value)} placeholder="Juan Pérez"/></div>
        <div><label style={{color:T.muted,fontSize:11,fontWeight:600,display:"block",marginBottom:4}}>USUARIO *</label>
          <input style={inp} value={newUser} onChange={e=>setNewUser(e.target.value)} placeholder="juan.perez"/></div>
        <div><label style={{color:T.muted,fontSize:11,fontWeight:600,display:"block",marginBottom:4}}>CONTRASEÑA *</label>
          <input style={inp} type="password" value={newPass} onChange={e=>setNewPass(e.target.value)} placeholder="Mínimo 8 caracteres"/></div>
        <div><label style={{color:T.muted,fontSize:11,fontWeight:600,display:"block",marginBottom:4}}>EMAIL (opcional)</label>
          <input style={inp} value={newEmail} onChange={e=>setNewEmail(e.target.value)} placeholder="correo@ejemplo.com"/></div>
        <div><label style={{color:T.muted,fontSize:11,fontWeight:600,display:"block",marginBottom:4}}>ROL</label>
          <select style={selectStyle} value={newRole} onChange={e=>setNewRole(e.target.value)}>
            <option value="AGENT">Agente</option><option value="INSTRUCTOR">Instructor</option><option value="ADMIN">Administrador</option>
          </select></div>
        <div><label style={{color:T.muted,fontSize:11,fontWeight:600,display:"block",marginBottom:4}}>UNIDAD POLICIAL</label>
          <input style={inp} value={newUnit} onChange={e=>setNewUnit(e.target.value)} placeholder="Ej: Unidad Norte"/></div>
        <div><label style={{color:T.muted,fontSize:11,fontWeight:600,display:"block",marginBottom:4}}>GRADO</label>
          <input style={inp} value={newRank} onChange={e=>setNewRank(e.target.value)} placeholder="Ej: Subinspector"/></div>
      </div>
      <div style={{marginTop:16,display:"flex",gap:12}}>
        <button onClick={handleCreate} style={{padding:"10px 28px",borderRadius:10,border:"none",cursor:"pointer",background:T.green,color:"#000",fontFamily:"'Outfit'",fontWeight:700}}>Crear Usuario</button>
        <button onClick={()=>setShowCreate(false)} style={{padding:"10px 28px",borderRadius:10,border:`1px solid ${T.border}`,background:"transparent",color:T.muted,cursor:"pointer",fontFamily:"'Outfit'"}}>Cancelar</button>
      </div>
    </Card>}

    {/* SEARCH */}
    <div style={{marginBottom:16}}>
      <input style={{...inp,maxWidth:400}} value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Buscar por nombre o usuario..."/>
    </div>

    {/* USERS TABLE */}
    <Card>
      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
          <thead><tr style={{borderBottom:`2px solid ${T.border}`}}>
            <th style={{textAlign:"left",padding:"12px",color:T.gold,fontWeight:700}}>Nombre</th>
            <th style={{textAlign:"left",padding:"12px",color:T.muted}}>Usuario</th>
            <th style={{textAlign:"center",padding:"12px",color:T.muted}}>Rol</th>
            <th style={{textAlign:"left",padding:"12px",color:T.muted}}>Unidad</th>
            <th style={{textAlign:"center",padding:"12px",color:T.muted}}>Evaluaciones</th>
            <th style={{textAlign:"center",padding:"12px",color:T.muted}}>Estado</th>
            <th style={{textAlign:"center",padding:"12px",color:T.muted}}>Último Login</th>
            <th style={{textAlign:"center",padding:"12px",color:T.gold}}>Acciones</th>
          </tr></thead>
          <tbody>
            {filtered.map((u: any)=>{
              const isEditing=editingId===u.id;
              const roleColors: Record<string,string>={ADMIN:T.red,INSTRUCTOR:T.orange,AGENT:T.accent};
              return(<>
                <tr key={u.id} style={{borderBottom:`1px solid ${T.border}22`}}>
                  <td style={{padding:"12px",fontWeight:600}}>{u.fullName}</td>
                  <td style={{padding:"12px",color:T.muted,fontFamily:"'JetBrains Mono'",fontSize:12}}>{u.username}</td>
                  <td style={{textAlign:"center",padding:"12px"}}><Badge color={roleColors[u.role]||T.muted}>{u.role}</Badge></td>
                  <td style={{padding:"12px",color:T.muted,fontSize:12}}>{u.unit||"—"}</td>
                  <td style={{textAlign:"center",padding:"12px",fontFamily:"'JetBrains Mono'",fontWeight:600}}>{u._count?.grades||0}</td>
                  <td style={{textAlign:"center",padding:"12px"}}>
                    <span style={{display:"inline-block",width:10,height:10,borderRadius:"50%",background:u.isActive?T.green:T.red,marginRight:6}}/>
                    <span style={{color:u.isActive?T.green:T.red,fontSize:12}}>{u.isActive?"Activo":"Inactivo"}</span>
                  </td>
                  <td style={{textAlign:"center",padding:"12px",color:T.muted,fontSize:11}}>{u.lastLogin?new Date(u.lastLogin).toLocaleDateString("es"):"Nunca"}</td>
                  <td style={{textAlign:"center",padding:"12px"}}>
                    <div style={{display:"flex",gap:6,justifyContent:"center"}}>
                      <button onClick={()=>{if(isEditing){setEditingId(null)}else{setEditingId(u.id);setEditRole(u.role);setEditPass("")}}} style={{padding:"4px 12px",borderRadius:6,border:`1px solid ${T.border}`,background:"transparent",color:isEditing?T.orange:T.accent,cursor:"pointer",fontFamily:"'Outfit'",fontSize:11,fontWeight:600}}>
                        {isEditing?"Cancelar":"Editar"}</button>
                      <button onClick={()=>handleToggleActive(u.id,u.isActive)} style={{padding:"4px 12px",borderRadius:6,border:`1px solid ${u.isActive?T.red:T.green}33`,background:u.isActive?T.red+"15":T.green+"15",color:u.isActive?T.red:T.green,cursor:"pointer",fontFamily:"'Outfit'",fontSize:11,fontWeight:600}}>
                        {u.isActive?"Desactivar":"Activar"}</button>
                    </div>
                  </td>
                </tr>
                {isEditing&&<tr key={u.id+"edit"}><td colSpan={8} style={{padding:"16px",background:T.surface}}>
                  <div style={{display:"flex",gap:16,alignItems:"flex-end",flexWrap:"wrap"}}>
                    <div><label style={{color:T.muted,fontSize:11,fontWeight:600,display:"block",marginBottom:4}}>CAMBIAR ROL</label>
                      <select style={{...selectStyle,width:160}} value={editRole} onChange={e=>setEditRole(e.target.value)}>
                        <option value="AGENT">Agente</option><option value="INSTRUCTOR">Instructor</option><option value="ADMIN">Administrador</option>
                      </select></div>
                    <div><label style={{color:T.muted,fontSize:11,fontWeight:600,display:"block",marginBottom:4}}>NUEVA CONTRASEÑA</label>
                      <input style={{...inp,width:200}} type="password" value={editPass} onChange={e=>setEditPass(e.target.value)} placeholder="Dejar vacío para no cambiar"/></div>
                    <button onClick={()=>handleEditSave(u.id)} style={{padding:"10px 24px",borderRadius:8,border:"none",cursor:"pointer",background:T.gold,color:"#000",fontFamily:"'Outfit'",fontWeight:700,fontSize:13}}>Guardar Cambios</button>
                  </div>
                </td></tr>}
              </>)})}
          </tbody>
        </table>
      </div>
    </Card>

    {/* STATS */}
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:14,marginTop:20}}>
      <Card style={{textAlign:"center",borderTop:`3px solid ${T.accent}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Agentes</p><p style={{color:T.accent,fontSize:28,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{users.filter((u: any)=>u.role==="AGENT").length}</p></Card>
      <Card style={{textAlign:"center",borderTop:`3px solid ${T.orange}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Instructores</p><p style={{color:T.orange,fontSize:28,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{users.filter((u: any)=>u.role==="INSTRUCTOR").length}</p></Card>
      <Card style={{textAlign:"center",borderTop:`3px solid ${T.red}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Admins</p><p style={{color:T.red,fontSize:28,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{users.filter((u: any)=>u.role==="ADMIN").length}</p></Card>
      <Card style={{textAlign:"center",borderTop:`3px solid ${T.green}`}}><p style={{color:T.muted,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>Activos</p><p style={{color:T.green,fontSize:28,fontWeight:900,fontFamily:"'JetBrains Mono'"}}>{users.filter((u: any)=>u.isActive).length}</p></Card>
    </div>
  </div>);
}

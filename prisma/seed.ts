import { PrismaClient, Role, Difficulty } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ═══ CREATE ADMIN USER ═══
  const adminHash = await bcrypt.hash("Inteligencia2026", 12);
  const admin = await prisma.user.upsert({
    where: { username: "jsantos" },
    update: {},
    create: {
      fullName: "Admin Santos",
      username: "jsantos",
      email: "admin@dipol.gob.hn",
      passwordHash: adminHash,
      role: Role.ADMIN,
      unit: "Dirección General",
      rank: "Director",
    },
  });
  console.log(`  ✅ Admin: ${admin.username}`);

  // ═══ CREATE DEMO STUDENT ═══
  const studentHash = await bcrypt.hash("ESTUDIANTE2026", 12);
  const student = await prisma.user.upsert({
    where: { username: "demo.agente" },
    update: {},
    create: {
      fullName: "Agente Demo",
      username: "demo.agente",
      passwordHash: studentHash,
      role: Role.AGENT,
      unit: "Unidad de Inteligencia",
      rank: "Agente",
    },
  });
  console.log(`  ✅ Student: ${student.username}`);

  // ═══ CREATE MODULES ═══
  const modulesData = [
    { code: "M1", title: "Conceptualización de Inteligencia", sortOrder: 1 },
    { code: "M2", title: "Ciclo de Inteligencia", sortOrder: 2 },
    { code: "M3", title: "Recolección de Información", sortOrder: 3 },
    { code: "M4", title: "Tratamiento de la Información", sortOrder: 4 },
    { code: "M5", title: "Análisis de la Información", sortOrder: 5 },
    { code: "M6", title: "Comunicar e Integrar", sortOrder: 6 },
    { code: "M7", title: "Evaluar y Retroalimentar", sortOrder: 7 },
  ];

  for (const mod of modulesData) {
    await prisma.module.upsert({
      where: { code: mod.code },
      update: { title: mod.title, sortOrder: mod.sortOrder },
      create: { ...mod, timeLimit: 600, minScore: 70 },
    });
  }
  console.log(`  ✅ ${modulesData.length} modules created`);

  // ═══ CREATE QUESTION POOLS ═══
  const questionPools: Record<string, { text: string; options: string[]; correctIdx: number; difficulty?: Difficulty }[]> = {
    M1: [
      { text: "¿Cuál es la función principal de la inteligencia?", options: ["Asesoramiento para la toma de decisiones", "Realizar capturas físicas", "Publicar noticias"], correctIdx: 0 },
      { text: "La inteligencia se diferencia del intelecto porque hace hincapié en:", options: ["La memoria", "Habilidades y aptitudes para manejar situaciones concretas", "La velocidad de lectura"], correctIdx: 1 },
      { text: "¿Sobre qué áreas genera conocimiento la Inteligencia Policial?", options: ["Solo temas financieros", "Seguridad y convivencia ciudadana", "Trámites administrativos"], correctIdx: 1 },
      { text: "Nivel de inteligencia que ayuda a formular planes y políticas nacionales:", options: ["Táctica", "Estratégica", "Operacional"], correctIdx: 1 },
      { text: "La inteligencia táctica es requerida para:", options: ["Leyes nacionales", "Conducción de operaciones a nivel de equipos", "Planificar el presupuesto anual"], correctIdx: 1 },
      { text: "¿Qué tipo de actividad es la inteligencia?", options: ["Mono-disciplinaria", "Multi y transdisciplinaria", "Exclusivamente tecnológica"], correctIdx: 1 },
      { text: "La inteligencia policial contribuye al diseño de:", options: ["Estrategias institucionales", "Campañas publicitarias", "Eventos deportivos"], correctIdx: 0 },
      { text: "¿Cuál NO es un nivel de inteligencia?", options: ["Estratégica", "Operacional", "Administrativa"], correctIdx: 2 },
      { text: "La inteligencia operacional se concentra en:", options: ["Localización y análisis de objetivos", "Leyes internacionales", "Capacitación de civiles"], correctIdx: 0 },
      { text: "¿Qué reduce la inteligencia en la toma de decisiones?", options: ["El presupuesto", "La incertidumbre", "La comunicación"], correctIdx: 1 },
      { text: "La inteligencia estratégica es utilizada por:", options: ["Líderes políticos y policiales", "Solo el personal operativo", "Medios de comunicación"], correctIdx: 0 },
      { text: "El asesoramiento técnico es función principal de:", options: ["La inteligencia", "El departamento de RRHH", "La oficina de prensa"], correctIdx: 0 },
    ],
    M2: [
      { text: "¿Cuál es el objetivo final del Ciclo de Inteligencia?", options: ["Solo recolectar datos", "Generar conocimiento útil para un decisor", "Realizar capturas"], correctIdx: 1 },
      { text: "Fase donde la información bruta se transforma en inteligencia:", options: ["Recolectar", "Analizar", "Comunicar"], correctIdx: 1 },
      { text: "¿En qué consiste la fase de 'Tratar'?", options: ["Difundir el informe", "Procesamiento y organización de los datos", "Retroalimentar al jefe"], correctIdx: 1 },
      { text: "¿Cuál es el último paso del ciclo?", options: ["Comunicar e Integrar", "Evaluar y Retroalimentar", "Tratar"], correctIdx: 1 },
      { text: "¿A quién se le difunde el resultado del ciclo?", options: ["Al público general", "Al destinatario final (Decisor)", "A todas las unidades"], correctIdx: 1 },
      { text: "¿Cuántos pasos tiene el Ciclo de Inteligencia?", options: ["Tres", "Cinco", "Siete"], correctIdx: 1 },
      { text: "Un fallo en 'Tratar' puede:", options: ["Mejorar el análisis", "Invalidar todo el análisis posterior", "No tiene consecuencias"], correctIdx: 1 },
      { text: "La primera fase del ciclo es:", options: ["Analizar", "Recolectar", "Evaluar"], correctIdx: 1 },
      { text: "El ciclo de inteligencia se considera:", options: ["Estático", "Dinámico", "Lineal sin retorno"], correctIdx: 1 },
      { text: "La fase de Comunicar implica:", options: ["Difusión selectiva de resultados", "Publicar en redes", "Archivar los datos"], correctIdx: 0 },
      { text: "¿Qué se busca en la fase de Evaluar?", options: ["Cumplimiento de requerimientos originales", "Aumentar el presupuesto", "Reclutar más personal"], correctIdx: 0 },
    ],
    M3: [
      { text: "¿Qué es el Sonsacamiento?", options: ["Entrevista formal", "Diálogo donde la fuente no percibe la explotación", "Vigilancia fija"], correctIdx: 1 },
      { text: "En PHVA, ¿qué implica la etapa HACER?", options: ["Planificar recursos", "Búsqueda de información y ejecución", "Acciones preventivas"], correctIdx: 1 },
      { text: "Diferencia entre Infiltración y Penetración:", options: ["No hay diferencia", "Infiltración mete al agente; Penetración usa a alguien de adentro", "Infiltración es solo técnica"], correctIdx: 1 },
      { text: "¿Cuál es la unidad básica que comprende la información?", options: ["El mensaje", "El dato", "El informe"], correctIdx: 1 },
      { text: "¿Qué busca el Reconocimiento?", options: ["Solo vigilar", "Concretar datos de inmuebles, seguridad y entorno", "Sonsacar a la fuente"], correctIdx: 1 },
      { text: "La 'V' en PHVA significa:", options: ["Valorar", "Verificar", "Vigilar"], correctIdx: 1 },
      { text: "La fase de Exploración en fuentes humanas incluye:", options: ["Entrenamiento directo", "Búsqueda y localización activa", "Registro en SINAI"], correctIdx: 1 },
      { text: "El Rapport es clave en:", options: ["La vigilancia", "La entrevista de inteligencia", "El seguimiento vehicular"], correctIdx: 1 },
      { text: "'El Metralleta' es un entrevistador que:", options: ["Escucha demasiado", "No da tiempo a responder", "Es muy tímido"], correctIdx: 1 },
      { text: "El Seguimiento consiste en:", options: ["Control sobre personas en movimiento", "Análisis de documentos", "Entrevistas formales"], correctIdx: 0 },
      { text: "La Verificación busca:", options: ["Establecer veracidad o desvirtuar", "Infiltrar organizaciones", "Entrenar fuentes"], correctIdx: 0 },
    ],
    M4: [
      { text: "¿Qué implica la etapa de 'Organización'?", options: ["Captura de objetivos", "Determinar tipo de información, blanco y prioridad", "Publicar en redes"], correctIdx: 1 },
      { text: "Según la matriz 4x4, el código 'C-3' representa:", options: ["100%", "75%", "50%"], correctIdx: 2 },
      { text: "El Tratamiento se enmarca en:", options: ["Revistas de prensa", "La Constitución y la Jurisprudencia nacional", "Manuales de software"], correctIdx: 1 },
      { text: "¿Qué EEI responde al 'Por qué'?", options: ["Temporalidad", "Causas y motivaciones", "Ubicación"], correctIdx: 1 },
      { text: "¿Cuál es el producto final tras el Tratamiento?", options: ["Datos crudos", "Inteligencia", "Insumos"], correctIdx: 1 },
      { text: "El código A-1 en la matriz 4x4 indica:", options: ["25%", "50%", "100%"], correctIdx: 2 },
      { text: "La ecuación de tratamiento es:", options: ["Dato + Análisis = Reporte", "Información + Conocimiento = Decisión", "Fuente + Tiempo = Inteligencia"], correctIdx: 1 },
      { text: "La información 'Genérica' ayuda a:", options: ["Entender el entorno general", "Tomar decisiones tácticas", "Realizar capturas"], correctIdx: 0 },
      { text: "El Registro debe ser:", options: ["Cronológico, detallado y sistemático", "Rápido y sin formato", "Solo digital"], correctIdx: 0 },
      { text: "Una fuente 'D' en la matriz significa:", options: ["Totalmente confiable", "Desconocida/Sin historial", "Usualmente confiable"], correctIdx: 1 },
      { text: "El EEI '¿CÓMO?' se refiere a:", options: ["Ubicación", "Modus operandi", "Actores"], correctIdx: 1 },
    ],
    M5: [
      { text: "¿Cuál es el objeto principal del análisis?", options: ["Recopilar datos", "Generar conocimiento", "Archivar antecedentes", "Interceptar comunicaciones"], correctIdx: 1 },
      { text: "Las 4 fases del Estudio Especializado son:", options: ["Recolección, Difusión, Archivo, Control", "Interpretación, Integración, Hipótesis, Conclusiones", "Planear, Hacer, Verificar, Actuar"], correctIdx: 1 },
      { text: "'ANALIZAR' es:", options: ["Recomponer las partes", "Descomponer el todo e identificar elementos", "Ignorar ideas secundarias"], correctIdx: 1 },
      { text: "En la LCA, ¿qué transforma la memoria en proyecciones?", options: ["La recolección de fuentes", "La interpretación técnica del presente", "El almacenamiento masivo", "La suerte"], correctIdx: 1 },
      { text: "Sin síntesis clara, la inteligencia:", options: ["Gana valor", "Se vuelve confidencial", "Pierde su valor operativo", "Es más fácil"], correctIdx: 2 },
      { text: "SINTETIZAR es:", options: ["Descomponer", "Recomponer para entender el significado final", "Archivar"], correctIdx: 1 },
      { text: "Los Cursos de Acción son:", options: ["Recomendaciones para decisiones", "Planes de estudio", "Rutas de escape"], correctIdx: 0 },
      { text: "La Integración busca:", options: ["Unir piezas para ver el cuadro completo", "Separar datos", "Eliminar información"], correctIdx: 0 },
      { text: "La LCA analiza:", options: ["Solo el pasado", "Pasado, Presente y Futuro", "Solo el futuro"], correctIdx: 1 },
      { text: "Las Hipótesis son:", options: ["Hechos comprobados", "Suposiciones técnicas fundamentadas", "Órdenes directas"], correctIdx: 1 },
    ],
    M6: [
      { text: "Premisa fundamental de la comunicación en inteligencia:", options: ["Almacenar info indefinidamente", "Que llegue al decisor en el momento oportuno", "Publicar en redes"], correctIdx: 1 },
      { text: "Primer paso antes de la difusión:", options: ["Seleccionar el canal", "Identificar al receptor", "Registrar en DB"], correctIdx: 1 },
      { text: "¿Qué garantiza que el producto no fue manipulado?", options: ["Encriptación de disco", "Embalaje en sobres de seguridad", "Correos personales"], correctIdx: 1 },
      { text: "Seguridad correcta en Canal Virtual:", options: ["Excel abierto", "PDF cifrado PGP", "Captura por WhatsApp"], correctIdx: 1 },
      { text: "Tras 'Entrega Exclusiva' es obligatorio:", options: ["Destruir el original", "Firma en planilla de difusión", "Notificar a medios"], correctIdx: 1 },
      { text: "El PTI se entrega según:", options: ["Preferencia personal", "El portafolio de receptores", "Disponibilidad de internet"], correctIdx: 1 },
      { text: "La Codificación implica:", options: ["Usar lenguaje convenido o alias", "Escribir en otro idioma", "Usar colores"], correctIdx: 0 },
      { text: "Clasificar como SECRETO es parte de:", options: ["Clasificación", "Embalaje", "Registro"], correctIdx: 0 },
      { text: "El registro de difusión puede ser:", options: ["Solo digital", "Solo físico", "Digital o planilla física"], correctIdx: 2 },
      { text: "El Canal Físico implica:", options: ["Email cifrado", "Entrega directa con sobre sellado", "Video conferencia"], correctIdx: 1 },
    ],
    M7: [
      { text: "Objetivo principal de la Evaluación:", options: ["Almacenar reportes", "Identificar oportunidades de mejoramiento", "Sancionar personal"], correctIdx: 1 },
      { text: "¿En qué sistema se realiza la trazabilidad?", options: ["Excel Local", "Sistema SINAI", "WhatsApp Institucional"], correctIdx: 1 },
      { text: "Criterio de si llegó a tiempo:", options: ["Exactitud", "Pertinencia", "Oportunidad"], correctIdx: 2 },
      { text: "El Impacto Decisional se mide por:", options: ["Número de páginas", "Si generó una acción concreta", "Uso de colores"], correctIdx: 1 },
      { text: "Tras trazabilidad en SINAI:", options: ["Finalizar el ciclo", "Seleccionar productos para rastreo detallado", "Borrar datos"], correctIdx: 1 },
      { text: "La Pertinencia evalúa si:", options: ["Llegó a tiempo", "Respondió al requerimiento", "Fue veraz"], correctIdx: 1 },
      { text: "La Exactitud se refiere a:", options: ["Si fue veraz y precisa", "Si llegó rápido", "Si fue extensa"], correctIdx: 0 },
      { text: "El PNIP significa:", options: ["Plan Nacional de Inteligencia Policial", "Protocolo Nuevo de Info", "Plan de Necesidades"], correctIdx: 0 },
      { text: "Una evaluación positiva puede incluir:", options: ["Capturas exitosas", "Informes tardíos", "Pérdida de fuentes"], correctIdx: 0 },
      { text: "La trazabilidad es:", options: ["Solo archivar", "Rastreo de acciones y decisiones", "Borrar registros viejos"], correctIdx: 1 },
    ],
  };

  for (const [moduleCode, questions] of Object.entries(questionPools)) {
    const mod = await prisma.module.findUnique({ where: { code: moduleCode } });
    if (!mod) continue;

    // Delete existing questions for this module and re-create
    await prisma.question.deleteMany({ where: { moduleId: mod.id } });

    for (const q of questions) {
      await prisma.question.create({
        data: {
          moduleId: mod.id,
          text: q.text,
          options: q.options,
          correctIdx: q.correctIdx,
          difficulty: q.difficulty || Difficulty.MEDIUM,
        },
      });
    }
    console.log(`  ✅ ${moduleCode}: ${questions.length} questions`);
  }

  // ═══ MIGRATE EXISTING DATA (from old calificaciones table) ═══
  try {
    const oldData: any[] = await prisma.$queryRawUnsafe(
      `SELECT funcionario, modulo, nota, fecha FROM calificaciones`
    );
    if (oldData.length > 0) {
      console.log(`  📦 Migrating ${oldData.length} records from calificaciones...`);
      for (const row of oldData) {
        // Create user if not exists
        const username = row.funcionario.toLowerCase().replace(/\s+/g, ".");
        let user = await prisma.user.findUnique({ where: { username } });
        if (!user) {
          user = await prisma.user.create({
            data: {
              fullName: row.funcionario,
              username,
              passwordHash: await bcrypt.hash("ESTUDIANTE2026", 12),
              role: Role.AGENT,
            },
          });
        }
        const mod = await prisma.module.findUnique({ where: { code: row.modulo } });
        if (mod) {
          await prisma.grade.upsert({
            where: { userId_moduleId_attempt: { userId: user.id, moduleId: mod.id, attempt: 1 } },
            update: { score: row.nota },
            create: {
              userId: user.id,
              moduleId: mod.id,
              score: row.nota,
              attempt: 1,
              completedAt: row.fecha,
            },
          });
        }
      }
      console.log(`  ✅ Migration complete`);
    }
  } catch {
    console.log("  ℹ️  No calificaciones table found (skip migration)");
  }

  console.log("✅ Seed complete!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });

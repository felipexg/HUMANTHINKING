
export const translations = {
  es: {
    nav: {
      dashboard: "Tablero de Liderazgo",
      okr: "Resumen OKR",
      cfr: "Centro CFR",
      skills: "Matriz de Skills",
      specs: "Especificaciones",
      design: "Guía UI/UX",
      guide: "Guía de Adopción",
      system: "Sistema",
      founder: "Vista Fundador",
      language: "Idioma"
    },
    dashboard: {
      title: "Tablero de Liderazgo",
      subtitle: "Monitoreo de Rendimiento Humano Sostenible y Ética",
      backToHome: "Volver al Resumen",
      modules: {
        operational: "Impacto Operacional y Valor",
        cultural: "Salud Cultural y Propósito",
        ethics: "Ética y Gobernanza",
        operationalDesc: "Análisis de eficiencia de staffing y satisfacción del cliente.",
        culturalDesc: "Correlaciones de bienestar y adopción del sistema.",
        ethicsDesc: "Monitoreo de riesgos, eNPS y cumplimiento."
      },
      cards: {
        culturalHealth: "Salud Cultural (eNPS)",
        adoption: "Adopción del Sistema",
        performance: "Rendimiento OKR",
        operational: "Reducción Staffing",
        sustainable: "Bienestar Integral"
      },
      metrics: {
        wellbeing: "Índice de Bienestar",
        collab: "Colaboración",
        purpose: "Alineación de Propósito",
        adoption: "Adopción del Sistema",
        perMonth: "CFRs/mes",
        networkDensity: "Densidad de Red Fuerte",
        visionAlign: "Alta alineación con Visión",
        target: "Objetivo",
        achieved: "Logrado",
        segment: "Segmento / Departamento"
      },
      charts: {
        wellbeingComp: "Composición de Bienestar",
        healthy: "Saludable",
        zone: "Zona",
        adoptionTrend: "Tendencia de Adopción CFR (4 Semanas)",
        wellbeingInfo: "Esta métrica agrega datos anónimos de encuestas de pulso sobre riesgo de burnout, seguridad psicológica y balance vida-trabajo.",
        adoptionInfo: "El crecimiento semanal constante en conversaciones 1:1 indica un cambio de microgestión hacia coaching.",
        staffingImpact: "Impacto Operacional: Skills vs Staffing",
        staffingDesc: "Correlación: A mayor documentación de Skills, menor tiempo de asignación.",
        csatImpact: "Satisfacción Cliente vs Cumplimiento OKR",
        csatDesc: "Relación directa entre equipos que logran resultados y la felicidad del cliente.",
        cultureHealth: "Salud Cultural: Adopción vs Sentido",
        cultureDesc: "Más conversaciones (CFRs) aumentan el sentido de propósito.",
        riskMitigation: "Mitigación de Riesgo: eNPS del Sistema",
        riskDesc: "Evolución de la aceptación del sistema por los empleados."
      },
      axis: {
        staffingTime: "Días de Staffing",
        skillsProg: "Progreso Skills %",
        okrComp: "Cumplimiento OKR %",
        csat: "CSAT Score",
        cfrs: "CFRs / Persona",
        index: "Índice (1-10)"
      },
      ethics: {
        title: "Gobernanza de Datos y Ética",
        text: "Los datos mostrados están sujetos a la Política de Gobernanza de People Analytics. Las puntuaciones individuales de bienestar son anónimas. No se deben derivar acciones punitivas directamente de estas métricas.",
        compliance: "Cumplimiento Políticas",
        incidents: "Incidencias Privacidad"
      }
    },
    okr: {
      title: "Resumen OKR",
      subtitle: "Gestión de Alineación y Resultados (No Punitivo)",
      newObj: "Nuevo Objetivo",
      progress: "Progreso",
      owner: "Dueño",
      krs: "Resultados Clave y Métricas",
      addKr: "Añadir Resultado Clave",
      linkedSkill: "Vinculado a Skill",
      aiEnhance: "Mejorar con IA",
      enhancing: "Mejorando...",
      aiContext: "Ayúdame a refinar estos OKRs para que sean más aspiracionales pero realistas. Sugiere cómo desplegar el objetivo de la Compañía a mi equipo."
    },
    cfr: {
      title: "Centro CFR",
      subtitle: "Feedback Continuo, Reconocimiento y Conversaciones de Coaching",
      tabs: {
        feed: "Actividad",
        new: "Nueva Sesión y Guiones"
      },
      form: {
        title: "Registrar Nuevo CFR",
        type: "Tipo",
        participants: "Participantes",
        searchPlaceholder: "Buscar miembros del equipo...",
        notes: "Notas / Feedback",
        notesPlaceholder: "Captura los puntos clave de la conversación...",
        save: "Guardar Registro"
      },
      scripts: {
        title: "Guiones para Managers",
        desc: "Usa estas plantillas para guiar conversaciones efectivas y centradas en lo humano.",
        select: "Selecciona una plantilla...",
        coachContext: "Necesito dar feedback constructivo a un alto desempeño que ha fallado en plazos recientemente. Ayúdame a guionar la apertura."
      }
    },
    skills: {
      title: "Centro de Habilidades",
      subtitle: "Taxonomía de Desarrollo y Evidencias",
      viewMatrix: "Ver Matriz de Taxonomía",
      level: "Nivel",
      evidence: "Evidencias Verificadas",
      addEvidence: "Añadir Evidencia",
      resources: "Recursos",
      logic: {
        title: "Cómo los Skills se vinculan al Impacto (Lógica)",
        okr: "OKR Logrado",
        okrDesc: "El empleado completa un Resultado Clave desafiante.",
        log: "Evidencia Registrada",
        logDesc: "El Manager etiqueta el KR completado como evidencia para un Skill.",
        prog: "Progresión de Skill",
        progDesc: "El Nivel de Skill aumenta basado en la evidencia acumulada."
      },
      aiContext: "Sugiere recursos de aprendizaje para 'Pensamiento Estratégico' para un ingeniero de nivel medio."
    },
    specs: {
      title: "Especificaciones del Sistema",
      subtitle: "Humanthinking Growth App (HGA) - Plano Técnico y Funcional",
      reqs: "1. Requisitos (Funcionales y No Funcionales)",
      func: "Requisitos Funcionales",
      nonFunc: "Requisitos No Funcionales",
      dataModel: "2. Lógica del Modelo de Datos",
      wireframes: "3. Conceptualización de Wireframes",
      l10n: "4. Localización e Idioma",
      l10nDesc: "Especificación del módulo de gestión de idiomas.",
      l10nPoints: [
        "Idioma predeterminado: Español (es-ES).",
        "Opción de cambio a Inglés (en-US) persistente.",
        "Carga dinámica de textos mediante LanguageContext."
      ]
    },
    guide: {
      title: "Guía Rápida de Adopción",
      subtitle: "Recurso Esencial para Gerentes de Cliente",
      role: {
        title: "1. Tu Nuevo Rol: De Supervisor a Coach",
        text: "La Humanthinking Growth App (HGA) no es una herramienta de control, sino tu aliada para reducir la microgestión. Al usarla, liberas tiempo operativo para dedicarlo a lo que realmente importa: desarrollar a tu equipo.",
        bullet1: "Transparencia vs. Control: Deja que el sistema rastree el progreso.",
        bullet2: "Desarrollo vs. Culpa: Usa los datos para ayudar, no para castigar.",
        bullet3: "Impacto: Tu liderazgo ahora se mide por el crecimiento de tu gente, no solo por tareas completadas."
      },
      steps: {
        title: "2. Los 3 Pasos Esenciales en la APP",
        step1: "Alinear OKR (Planeación Ligera)",
        step1Desc: "Usa el 'Resumen OKR' para definir objetivos trimestrales. Asegúrate de que sean resultados (outcome) y no solo tareas. Esto da autonomía a tu equipo.",
        step2: "Facilitar CFRs (El Acto de Coaching)",
        step2Desc: "Programa 15-30 mins con cada colaborador al mes. Usa el módulo 'Centro CFR' para documentar puntos clave. Si no está registrado, el sistema asume que no hubo coaching.",
        step3: "Desarrollo de Skills (Evidencias)",
        step3Desc: "Cuando un colaborador logre algo, ve al 'Skills Hub' y regístralo como 'Evidencia'. Así vinculas su éxito diario con su crecimiento profesional a largo plazo."
      },
      metrics: {
        title: "Tu Impacto en las Métricas Humanas",
        text: "Tus acciones en la app mueven directamente las agujas del Rendimiento Sostenible:",
        metric1: "Más CFRs registrados → Aumenta el Índice de Propósito.",
        metric2: "Más Evidencias de Skills → Aumenta la Seguridad Psicológica y reduce la ansiedad por estancamiento."
      }
    },
    design: {
      title: "Guía de Estilo UI/UX",
      subtitle: "Sistema de Identidad: 'Humanidad en Pastel'",
      palette: "1. Paleta de Colores Oficial",
      usage: "Uso",
      hex: "HEX",
      mockups: "2. Component Applications (Mockups)"
    },
    common: {
      aiCoach: "Coach IA",
      loading: "Cargando..."
    }
  },
  en: {
    nav: {
      dashboard: "Leadership Board",
      okr: "OKR One-Pager",
      cfr: "CFR Hub",
      skills: "Skills Matrix",
      specs: "Specifications",
      design: "UI/UX Guide",
      guide: "Adoption Guide",
      system: "System",
      founder: "Founder View",
      language: "Language"
    },
    dashboard: {
      title: "Leadership Dashboard",
      subtitle: "Monitoring Sustainable Human Performance & Ethics",
      backToHome: "Back to Summary",
      modules: {
        operational: "Operational Impact & Value",
        cultural: "Cultural Health & Purpose",
        ethics: "Ethics & Governance",
        operationalDesc: "Staffing efficiency analysis and customer satisfaction.",
        culturalDesc: "Wellbeing correlations and system adoption.",
        ethicsDesc: "Risk monitoring, eNPS timeline, and compliance."
      },
      cards: {
        culturalHealth: "Cultural Health (eNPS)",
        adoption: "System Adoption",
        performance: "OKR Performance",
        operational: "Staffing Reduction",
        sustainable: "Holistic Wellbeing"
      },
      metrics: {
        wellbeing: "Wellbeing Index",
        collab: "Collaboration",
        purpose: "Purpose Alignment",
        adoption: "System Adoption",
        perMonth: "CFRs/mo",
        networkDensity: "Strong Network Density",
        visionAlign: "High alignment with Vision",
        target: "Target",
        achieved: "Achieved",
        segment: "Segment / Department"
      },
      charts: {
        wellbeingComp: "Wellbeing Composition",
        healthy: "Healthy",
        zone: "Zone",
        adoptionTrend: "CFR Adoption Trend (Last 4 Weeks)",
        wellbeingInfo: "This metric aggregates anonymous pulse survey data regarding burnout risk, psychological safety, and work-life balance.",
        adoptionInfo: "Consistent weekly growth in 1:1 conversations indicates a shift away from micro-management towards coaching.",
        staffingImpact: "Operational Impact: Skills vs Staffing",
        staffingDesc: "Correlation: Higher documented skills lead to reduced staffing time.",
        csatImpact: "Customer Satisfaction vs OKR Completion",
        csatDesc: "Direct link between teams achieving results and customer happiness.",
        cultureHealth: "Cultural Health: Adoption vs Meaning",
        cultureDesc: "More conversations (CFRs) increase the sense of purpose.",
        riskMitigation: "Risk Mitigation: System eNPS",
        riskDesc: "Evolution of system acceptance by employees over time."
      },
      axis: {
        staffingTime: "Staffing Days",
        skillsProg: "Skills Progress %",
        okrComp: "OKR Completion %",
        csat: "CSAT Score",
        cfrs: "CFRs / Person",
        index: "Index (1-10)"
      },
      ethics: {
        title: "Data Governance & Ethics",
        text: "Data displayed here is subject to the People Analytics Governance Policy. Individual wellbeing scores are anonymized. No punitive actions should be derived directly from these metrics.",
        compliance: "Policy Compliance",
        incidents: "Privacy Incidents"
      }
    },
    okr: {
      title: "OKR One-Pager",
      subtitle: "Alignment & Results Management (Non-Punitive)",
      newObj: "New Objective",
      progress: "Progress",
      owner: "Owner",
      krs: "Key Results & Metrics",
      addKr: "Add Key Result",
      linkedSkill: "Linked to Skill",
      aiEnhance: "AI Enhance",
      enhancing: "Enhancing...",
      aiContext: "Help me refine these OKRs to be more aspirational but realistic. Suggest how to cascade the Company objective to my team."
    },
    cfr: {
      title: "CFR Hub",
      subtitle: "Continuous Feedback, Recognition, and Coaching Conversations",
      tabs: {
        feed: "Activity Feed",
        new: "New Session & Scripts"
      },
      form: {
        title: "Record New CFR",
        type: "Type",
        participants: "Participants",
        searchPlaceholder: "Search team members...",
        notes: "Notes / Feedback",
        notesPlaceholder: "Capture the key points of the conversation...",
        save: "Save Record"
      },
      scripts: {
        title: "Manager Scripts",
        desc: "Use these templates to guide effective, human-centric conversations.",
        select: "Select a Template...",
        coachContext: "I need to give constructive feedback to a high performer who has been missing deadlines recently. Help me script the opening."
      }
    },
    skills: {
      title: "Skills Hub",
      subtitle: "Development Taxonomy & Evidence",
      viewMatrix: "View Taxonomy Matrix",
      level: "Level",
      evidence: "Verified Evidences",
      addEvidence: "Add Evidence",
      resources: "Resources",
      logic: {
        title: "How Skills link to Impact (Logic)",
        okr: "OKR Achieved",
        okrDesc: "Employee completes a challenging Key Result.",
        log: "Evidence Logged",
        logDesc: "Manager tags the KR completion as evidence for a specific Skill.",
        prog: "Skill Progression",
        progDesc: "Skill Level increases based on accumulated evidence."
      },
      aiContext: "Suggest learning resources for 'Strategic Thinking' for a mid-level engineer."
    },
    specs: {
      title: "System Specifications",
      subtitle: "Humanthinking Growth App (HGA) - Technical & Functional Blueprint",
      reqs: "1. Requirements (Functional & Non-Functional)",
      func: "Functional Requirements",
      nonFunc: "Non-Functional Requirements",
      dataModel: "2. Data Model Logic",
      wireframes: "3. Wireframe Conceptualization",
      l10n: "4. Localization & Language",
      l10nDesc: "Language management module specification.",
      l10nPoints: [
        "Default language: Spanish (es-ES).",
        "Persistent option to switch to English (en-US).",
        "Dynamic text loading via LanguageContext."
      ]
    },
    guide: {
      title: "Quick Adoption Guide",
      subtitle: "Essential Resource for Client Managers",
      role: {
        title: "1. Your New Role: From Supervisor to Coach",
        text: "The Humanthinking Growth App (HGA) is not a control tool, but your ally to reduce micromanagement. By using it, you free up operational time to focus on what truly matters: developing your team.",
        bullet1: "Transparency vs. Control: Let the system track progress.",
        bullet2: "Development vs. Blame: Use data to help, not to punish.",
        bullet3: "Impact: Your leadership is now measured by your people's growth, not just tasks completed."
      },
      steps: {
        title: "2. The 3 Essential Steps in the APP",
        step1: "Align OKR (Light Planning)",
        step1Desc: "Use the 'OKR One-Pager' to define quarterly objectives. Ensure they are outcome-based, not just tasks. This gives your team autonomy.",
        step2: "Facilitate CFRs (The Act of Coaching)",
        step2Desc: "Schedule 15-30 mins with each member monthly. Use the 'CFR Hub' to document key points. If not logged, the system assumes no coaching happened.",
        step3: "Skill Development (Evidence)",
        step3Desc: "When a member achieves something, go to 'Skills Hub' and log it as 'Evidence'. This links their daily success to long-term career growth."
      },
      metrics: {
        title: "Your Impact on Human Metrics",
        text: "Your actions in the app directly move the Sustainable Performance needles:",
        metric1: "More CFRs logged → Increases Purpose Index.",
        metric2: "More Skill Evidence → Increases Psychological Safety and reduces stagnation anxiety."
      }
    },
    design: {
      title: "UI/UX Style Guide",
      subtitle: "Identity System: 'Humanity in Pastel'",
      palette: "1. Official Color Palette",
      usage: "Usage",
      hex: "HEX",
      mockups: "2. Component Applications (Mockups)"
    },
    common: {
      aiCoach: "AI Coach",
      loading: "Loading..."
    }
  }
};

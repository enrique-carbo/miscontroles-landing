export type Language = 'es' | 'en';

export interface AudienceTranslation {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface FeatureTranslation {
  index: string;
  title: string;
  summary: string;
  meta: string;
  span?: 'wide' | 'normal';
}

export interface VariableTranslation {
  name: string;
  detail: string;
}

export interface Translations {
  docTitle: string;
  docDescription: string;
  controls: {
    themeGroupLabel: string;
    light: string;
    dark: string;
    langGroupLabel: string;
    copy: string;
    copied: string;
    appearance: string;
    language: string;
  };
  nav: {
    label: string;
    skipToContent: string;
    audience: string;
    features: string;
    privacy: string;
    faq: string;
    download: string;
    ctaShort: string;
    ctaFull: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow1: string;
    eyebrow2: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    footnoteStart: string;
    footnoteLink: string;
    imageAlt: string;
    imageFallback: string;
    facts: { label: string; value: string }[];
  };
  problem: {
    index: string;
    title: string;
    description: string;
    point1Title: string;
    point1Body: string;
    point2Title: string;
    point2Body: string;
    audiences: AudienceTranslation[];
  };
  features: {
    index: string;
    title: string;
    description: string;
    items: FeatureTranslation[];
    walkthroughTitle: string;
    walkthroughSubtitle: string;
    walkthroughTabAria: string;
    tabs: {
      hoy: string;
      vitales: string;
      informe: string;
    };
    hoy: {
      title: string;
      body: string;
      hint: string;
      confirm: string;
      taken: string;
      skip: string;
      undo: string;
      skippedLabel: string;
      doses: { id: string; time: string; drug: string; dose: string; author: string }[];
    };
    vitales: {
      title: string;
      body: string;
      items: VariableTranslation[];
    };
    informe: {
      title: string;
      body: string;
      pdfTab: string;
      mdTab: string;
      formatAria: string;
      note: string;
      pdfTag: string;
      pdfTitle: string;
      adherenceLabel: string;
      adherenceMeta: string;
      bpLabel: string;
      bpMeta: string;
      chartTitle: string;
      chartAria: string;
      markdownSample: string;
    };
  };
  privacy: {
    index: string;
    title: string;
    description: string;
    imageAlt: string;
    imageFallback: string;
    points: { title: string; detail: string }[];
    technicalToggle: string;
    technicalRows: { element: string; implementation: string }[];
  };
  faq: {
    index: string;
    title: string;
    description: string;
    stepPrefix: string;
    steps: { number: string; title: string; description: string }[];
    faqTitle: string;
    faqDescription: string;
    guideTitle: string;
    guideDescription: string;
    guideLink: string;
    supportTitle: string;
    supportDescription: string;
    supportLink: string;
    items: { question: string; answer: string }[];
  };
  downloads: {
    index: string;
    title: string;
    description: string;
    allReleases: string;
    downloadBtn: string;
    checksumsToggle: string;
    highlightsTitle: string;
    publishedPrefix: string;
    releaseNotice: string;
    highlights: string[];
    devToggle: string;
    devCompileTitle: string;
    devVerifyTitle: string;
    assets: {
      platform: string;
      requirements: string;
    }[];
  };
  footer: {
    description: string;
    colSections: string;
    colLinks: string;
    linkGuide: string;
    linkDonate: string;
    linkDownload: string;
    linkIssues: string;
    linkRepo: string;
    licenseLabel: string;
    warranty: string;
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  es: {
    docTitle: 'MisControles — Historia clínica personal local-first',
    docDescription:
      'Historia clínica personal y gestor de medicación crónica para pacientes y cuidadores. Local-first, cifrado en reposo con SQLCipher y exportable en PDF y Markdown para tu médico.',
    controls: {
      themeGroupLabel: 'Seleccionar tema visual',
      light: 'Claro',
      dark: 'Oscuro',
      langGroupLabel: 'Seleccionar idioma',
      copy: 'Copiar',
      copied: 'Copiado',
      appearance: 'Apariencia',
      language: 'Idioma',
    },
    nav: {
      label: 'Navegación principal',
      skipToContent: 'Saltar al contenido',
      audience: 'Para quién es',
      features: 'Funciones',
      privacy: 'Privacidad',
      faq: 'Preguntas',
      download: 'Descargar',
      ctaShort: 'Descargar',
      ctaFull: 'Descargar {version}',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    hero: {
      eyebrow1: 'Pacientes, cuidadores y profesionales de la salud',
      eyebrow2: 'Android, Windows y Linux',
      headline: 'Controles clínicos y de medicación en un solo lugar',
      subheadline:
        'MisControles te ayuda a llevar el seguimiento clínico diario de forma simple, privada y sin depender de internet. Pensada para quienes gestionan su propia salud, para los familiares que se relevan cuidando en casa y para los profesionales que la indican como apoyo domiciliario.',
      primaryCta: 'Descargar gratis',
      secondaryCta: 'Ver cómo funciona',
      footnoteStart:
        'Tus datos quedan guardados y protegidos solo en tu dispositivo. Cuando llega el turno médico, exportás un informe claro para compartir o imprimir.',
      footnoteLink: 'Proyecto abierto en GitHub',
      imageAlt:
        'Tablet sobre una mesa iluminada con la agenda diaria de medicación y controles de MisControles junto a un pastillero y gafas de lectura',
      imageFallback: 'MisControles — Seguimiento clínico personal y cuidado familiar',
      facts: [
        { label: 'Sin cuenta ni nube', value: 'Funciona sin internet' },
        { label: 'Cuidado en equipo', value: 'Relevo familiar claro' },
        { label: 'Para la consulta', value: 'Informe PDF y texto' },
        { label: 'Costo y licencia', value: 'Gratis y código abierto' },
      ],
    },
    problem: {
      index: '01. Por qué existe',
      title: 'Basta de cuadernos perdidos y mensajes sueltos en el grupo familiar',
      description:
        'Cuando hay medicación diaria y controles frecuentes, los datos terminan repartidos entre hojas anotadas a mano, notas del teléfono y chats. Al llegar a la consulta, reconstruir el mes lleva tiempo y genera dudas.',
      point1Title: 'Sin depender de la memoria',
      point1Body:
        'Sabés en segundos si la pastilla de la mañana ya se tomó, si se omitió por algún motivo o cuánto marcó la presión ayer.',
      point2Title: 'Pensada para llevar a la consulta',
      point2Body:
        'Tu médico recibe un resumen claro de medicación, cumplimiento, valores y notas. No hace falta que instale nada ni que cree una cuenta.',
      audiences: [
        {
          title: 'Seguimiento clínico personal',
          subtitle: 'Para quien cuida su propia salud día a día',
          description:
            'Si tomás medicación crónica o necesitás controlar valores como presión arterial, glucemia o peso, tenés todo ordenado en tu teléfono sin papeles sueltos ni aplicaciones que piden suscripción.',
          highlights: [
            'Confirmá cada toma en segundos desde la pantalla de inicio',
            'Llevá un registro diario de tus controles y cómo te sentís',
            'Prepará un informe claro antes de ir al consultorio',
          ],
        },
        {
          title: 'Cuidadores familiares',
          subtitle: 'Para hijos, pareja o cuidadores que se relevan en casa',
          description:
            'Cuando varias personas acompañan el cuidado de un ser querido, lo más difícil es no pisarse ni depender de mensajes dispersos. Con MisControles queda claro qué dosis se dio, cuándo y quién la registró.',
          highlights: [
            'Cada cuidador ingresa con su propio PIN en el dispositivo compartido',
            'Permisos simples: administrar, registrar controles o solo consultar',
            'Notas diarias para avisar síntomas, dudas o indicaciones para el próximo turno',
          ],
        },
        {
          title: 'Profesionales de la salud',
          subtitle: 'Para indicar como apoyo domiciliario entre consultas',
          description:
            'Médicos de cabecera, geriatras, especialistas y personal de enfermería pueden sugerirla a sus pacientes para que lleguen al consultorio con el tratamiento y los controles ordenados, sin depender de mensajes sueltos.',
          highlights: [
            'No requiere crear cuentas ni instalar sistemas en el consultorio',
            'Recibís un informe claro en PDF o texto con cumplimiento, valores y evolución',
            'Los datos quedan bajo control del paciente, fuera de plataformas comerciales',
          ],
        },
      ],
    },
    features: {
      index: '02. Funciones del día a día',
      title: 'Simple de usar todos los días, completa cuando vas al médico',
      description:
        'Cada función está pensada para ahorrar tiempo, evitar confusiones entre familiares y llegar a la consulta con información clara.',
      items: [
        {
          index: '01',
          title: 'Confirmar una toma lleva dos toques',
          summary:
            'Pensada para los momentos apurados del día. Elegí si la medicación se tomó o si se omitió con un motivo, y consultá de un vistazo el calendario de cumplimiento del mes y quién realizó cada registro.',
          meta: 'Horarios diarios, semanales o cada ciertos días · Respeta cambios de dosis sin alterar el pasado',
          span: 'wide',
        },
        {
          index: '02',
          title: 'Todos tus controles juntos',
          summary:
            'Registrá presión, glucemia, oxígeno, temperatura, peso, dolor y ánimo. Consultá el historial ordenado por mes y variable sin perderte entre anotaciones.',
          meta: 'Incluye cálculo automático de IMC y cintura-altura',
        },
        {
          index: '03',
          title: 'Notas para recordar en la consulta',
          summary:
            'Anotá observaciones, síntomas o preguntas para el médico con fecha y nombre de quien las escribió. Al momento de la visita, las notas se suman solas al informe.',
          meta: 'Los familiares en modo lectura pueden consultar sin editar',
        },
        {
          index: '04',
          title: 'Informe listo para entregar al médico',
          summary:
            'Elegí el período y qué información querés incluir. La app arma un documento claro en PDF —con gráficos simples de evolución— o en texto liviano (Markdown) para compartir por WhatsApp, correo o imprimir.',
          meta: 'En español o inglés · Pensado para leerse en 30 segundos',
          span: 'wide',
        },
        {
          index: '05',
          title: 'Relevo ordenado entre cuidadores',
          summary:
            'En una tablet familiar compartida, cada integrante tiene su propio acceso (Admin, Editor o Lector). Si alguien deja de cuidar, su acceso se revoca sin borrar el historial anterior.',
          meta: 'Autoría visible en cada toma, medición y nota',
        },
        {
          index: '06',
          title: 'Ánimo rápido y uso cómodo',
          summary:
            'Un recordatorio suave en el inicio permite registrar el ánimo una vez por día. Además cuenta con tema claro u oscuro, botones amplios y uso en español o inglés.',
          meta: 'Funciona en teléfonos Android y computadoras Linux o Windows',
        },
      ],
      walkthroughTitle: 'Mirá cómo se usa en un día normal',
      walkthroughSubtitle:
        'Ejemplo interactivo para que pruebes el registro de tomas, controles e informe.',
      walkthroughTabAria: 'Ejemplos de uso de MisControles',
      tabs: {
        hoy: 'Tomas del día',
        vitales: 'Controles',
        informe: 'Informe médico',
      },
      hoy: {
        title: 'Marcá cada toma en segundos',
        body: 'Quien acompaña en casa no siempre tiene tiempo para pantallas complicadas. Por eso confirmar una dosis u omitirla con motivo se resuelve desde el inicio y queda visible para el resto de la familia.',
        hint: 'Tocá «Confirmar» u «Omitir» en la lista de ejemplo para probarlo.',
        confirm: 'Confirmar',
        taken: 'Tomada',
        skip: 'Omitir',
        undo: 'Deshacer',
        skippedLabel: 'Omitida',
        doses: [
          { id: 'd1', time: '08:00', drug: 'Enalapril', dose: '10 mg · 1 comprimido', author: 'Registró Ana' },
          { id: 'd2', time: '12:00', drug: 'Metformina', dose: '850 mg · con almuerzo', author: 'Turno de Luis' },
          { id: 'd3', time: '20:00', drug: 'Atorvastatina', dose: '20 mg · 1 comprimido', author: 'Pendiente' },
        ],
      },
      vitales: {
        title: 'Todos los valores que suele pedir tu médico',
        body: 'Cargá los que necesites hoy y consultá cómo evolucionan mes a mes, junto con un registro rápido de dolor y ánimo diario.',
        items: [
          { name: 'Presión arterial', detail: 'Sistólica y diastólica' },
          { name: 'Frecuencia cardíaca', detail: 'Latidos por minuto' },
          { name: 'Frecuencia respiratoria', detail: 'Respiraciones por minuto' },
          { name: 'Temperatura', detail: 'En grados Celsius' },
          { name: 'Saturación de oxígeno', detail: 'Nivel SpO₂ (%)' },
          { name: 'Glucemia', detail: 'Seguimiento por mes' },
          { name: 'Peso y talla', detail: 'Calcula el IMC solo' },
          { name: 'Cintura', detail: 'Índice cintura-altura' },
          { name: 'Dolor (1–10)', detail: 'Escala simple de molestia' },
          { name: 'Ánimo diario (1–5)', detail: 'Un toque cada día' },
        ],
      },
      informe: {
        title: 'Un resumen claro antes de cada turno',
        body: 'Elegí el rango de fechas y qué secciones incluir: medicación, cumplimiento, valores, gráficos y notas. Podés enviarlo en PDF para imprimir o en texto liviano.',
        pdfTab: 'Vista PDF',
        mdTab: 'Vista texto (Markdown)',
        formatAria: 'Formato del informe',
        note: 'También podés elegir si querés generar el informe en español o en inglés, sin cambiar el idioma en que usás la aplicación.',
        pdfTag: 'Vista de ejemplo · Informe en PDF',
        pdfTitle: 'Resumen de medicación y controles del mes',
        adherenceLabel: 'Cumplimiento del mes',
        adherenceMeta: 'Registrado por Ana y Luis',
        bpLabel: 'Presión arterial promedio',
        bpMeta: 'Mínimo, máximo y último valor',
        chartTitle: 'Evolución de presión arterial (sistólica y diastólica)',
        chartAria: 'Ejemplo de gráfico de evolución de presión arterial',
        markdownSample: `# Resumen clínico (ejemplo)

- Periodo: Últimos 30 días
- Idioma: Español

## Medicación y cumplimiento
| Medicamento | Horario | Cumplimiento | Registrado por |
| --- | --- | ---: | --- |
| Enalapril 10 mg | Todos los días · 08:00 | 97% | Ana |
| Metformina 850 mg | Todos los días · 12:00 | 93% | Luis |

## Controles registrados
| Control | Mín | Promedio | Máx | Último |
| --- | ---: | ---: | ---: | ---: |
| Presión sistólica (mmHg) | 118 | 124 | 132 | 122 |
| Glucemia (mg/dL) | 92 | 104 | 118 | 101 |`,
      },
    },
    privacy: {
      index: '03. Privacidad y resguardo',
      title: 'La información de salud es tuya, y queda en tu casa',
      description:
        'No hay cuentas obligatorias, anuncios ni servidores leyendo tu historial. MisControles guarda todo cifrado en el propio dispositivo y te da el control total sobre cuándo y con quién compartir un resumen.',
      imageAlt:
        'Representación minimalista de un dispositivo privado y seguro para resguardar información de salud',
      imageFallback: 'MisControles — Datos cifrados en tu dispositivo',
      points: [
        {
          title: 'Tus datos viven en tu dispositivo',
          detail:
            'No hace falta crear una cuenta ni subir información médica a servidores externos. Todo queda guardado y cifrado en el teléfono o tablet que elijas.',
        },
        {
          title: 'Protegido con PIN y huella opcional',
          detail:
            'Cada miembro tiene su propio PIN. En dispositivos personales podés activar el desbloqueo rápido con huella o rostro; en tablets compartidas se sigue pidiendo quién sos.',
        },
        {
          title: 'Respaldo cuando lo necesites',
          detail:
            'Podés guardar una copia cifrada (.zip) donde prefieras y recuperar el acceso con una frase de 12 palabras si cambiás de equipo u olvidás tu PIN.',
        },
        {
          title: 'Transparencia al compartir informes',
          detail:
            'Para que tu médico pueda leer o imprimir el PDF, ese archivo se exporta sin contraseña. MisControles te avisa antes de enviarlo y no incluye datos ocultos de tu teléfono.',
        },
      ],
      technicalToggle: '¿Querés conocer cómo se protegen técnicamente tus datos?',
      technicalRows: [
        { element: 'Cifrado de la base local', implementation: 'SQLCipher (clave aleatoria de 32 bytes)' },
        { element: 'Protección de claves y PIN', implementation: 'AES-256-GCM + Argon2id (64 MiB · 3 iteraciones)' },
        { element: 'Recuperación de emergencia', implementation: 'Frase BIP-39 de 12 palabras' },
        { element: 'Protección contra intentos', implementation: 'Bloqueo progresivo tras 5 PIN incorrectos (30 s a 15 min)' },
        { element: 'Desbloqueo biométrico', implementation: 'Android Keystore (huella/rostro opcional según política)' },
        { element: 'Código abierto auditable', implementation: 'Licencia GNU AGPL-3.0-or-later en GitHub' },
      ],
    },
    faq: {
      index: '04. Empezar y dudas frecuentes',
      title: 'Cómo arrancás en unos minutos',
      description: 'No hace falta configurar servidores ni leer manuales complicados.',
      stepPrefix: 'Paso',
      steps: [
        {
          number: '1',
          title: 'Instalá y creá tu espacio privado',
          description:
            'Elegí un PIN fácil de recordar para vos y guardá en papel tus 12 palabras de recuperación en un lugar seguro.',
        },
        {
          number: '2',
          title: 'Cargá la medicación y sumá a quienes ayudan',
          description:
            'Agregá los horarios habituales del tratamiento. Si comparten el cuidado en familia, creá accesos para cada cuidador.',
        },
        {
          number: '3',
          title: 'Registrá cada día y exportá antes de la consulta',
          description:
            'Confirmá tomas, anotá controles y notas breves. Cuando llegue el turno médico, generá el informe en PDF y compartilo.',
        },
      ],
      faqTitle: 'Preguntas frecuentes',
      faqDescription:
        'Respuestas claras para quienes están por empezar a usar MisControles en casa o con un familiar.',
      guideTitle: 'Guía de usuario completa',
      guideDescription:
        'Instalación, creación del vault, roles de cuidadores, registro diario, informes y respaldo explicados paso a paso.',
      guideLink: 'Leer la guía de usuario',
      supportTitle: 'Apoyá MisControles con un cafecito',
      supportDescription:
        'MisControles es gratuito y de código abierto bajo licencia AGPL-3.0. Si te resulta útil para cuidar tu salud o la de tu familia, podés colaborar con el desarrollo invitándome un cafecito.',
      supportLink: 'Invitame un cafecito',
      items: [
        {
          question: '¿Necesito internet o crear una cuenta para usar MisControles?',
          answer:
            'No. MisControles funciona completamente sin conexión desde el primer minuto. No pide correo electrónico, usuario en la nube ni suscripciones.',
        },
        {
          question: '¿Sirve si varios familiares cuidamos a la misma persona?',
          answer:
            'Sí. Podés usar una tablet dedicada en casa y crear un acceso con PIN para cada cuidador. Así se ve claramente quién confirmó cada toma o anotó una observación.',
        },
        {
          question: '¿El médico tiene que instalarse la aplicación?',
          answer:
            'Para nada. El médico no necesita cuenta ni app: recibirá un informe limpio en PDF o texto con medicación, cumplimiento, controles, gráficos y notas del período que elijas.',
        },
        {
          question: '¿Puede un profesional de la salud indicarla como apoyo domiciliario?',
          answer:
            'Sí. Médicos, geriatras o enfermeros pueden sugerirla para que el paciente y su familia registren tomas y controles en casa y traigan un resumen claro a la consulta. No reemplaza la historia clínica del consultorio ni realiza recomendaciones médicas.',
        },
        {
          question: '¿Qué pasa si cambio de teléfono o se rompe el dispositivo?',
          answer:
            'Al crear copias de respaldo cifradas periódicamente (archivo .zip) y guardar tus 12 palabras de recuperación, podés restaurar todo tu historial en otro dispositivo.',
        },
        {
          question: '¿Puedo guardar fotos de estudios o recetas?',
          answer:
            'No por diseño. MisControles se concentra exclusivamente en medicación, signos vitales y notas clínicas para mantenerse liviana, privada y fácil de respaldar.',
        },
        {
          question: '¿Reemplaza el criterio o la indicación de un médico?',
          answer:
            'No. MisControles es una herramienta de registro y organización personal. No es un dispositivo médico ni brinda diagnósticos ni ajustes de dosis.',
        },
      ],
    },
    downloads: {
      index: '05. Descargas',
      title: 'Probá MisControles {version}',
      description:
        'Instaladores gratuitos para teléfonos y tablets Android, y computadoras Windows o Linux.',
      allReleases: 'Ver todas las descargas',
      downloadBtn: 'Descargar',
      checksumsToggle: 'Ver huellas SHA-256',
      highlightsTitle: 'Qué trae esta versión ({version})',
      publishedPrefix: 'Publicada el',
      releaseNotice:
        '{version} es la primera versión estable. No la uses como única copia de tus datos clínicos: hacé backups cifrados (.zip) periódicos y guardá tu frase de recuperación en un lugar seguro. La sincronización automática y el modo institución aún no están disponibles.',
      highlights: [
        'Vault local cifrado con PIN por miembro (Argon2id), frase de recuperación BIP-39 y biometría opcional',
        'Roles Admin, Editor y Lector con autoría por miembro, relevo de cuidadores y backups .zip compatibles',
        'Medicación crónica con pautas flexibles, estados de dosis e historial de adherencia día por día',
        'Mediciones configurables: signos vitales, antropometría con IMC e ICA, glucemia, dolor y ánimo',
        'Informes PDF y Markdown con gráficos de tendencia en español o inglés, e interfaz ES/EN con tema claro u oscuro',
      ],
      devToggle: '¿Sos desarrollador y querés compilarla desde el código fuente?',
      devCompileTitle: 'Compilar y ejecutar',
      devVerifyTitle: 'Verificar integridad (Linux / macOS)',
      assets: [
        {
          platform: 'Android (teléfonos y tablets)',
          requirements: 'Android 9 o superior. Activá la instalación desde fuentes desconocidas.',
        },
        {
          platform: 'Windows (.exe)',
          requirements: 'Instalador simple para Windows 10 y 11.',
        },
        {
          platform: 'Linux (.deb)',
          requirements: 'Para Ubuntu, Debian y derivados (x64).',
        },
        {
          platform: 'Linux (.AppImage)',
          requirements: 'Ejecutable directo para Linux x64 sin instalación.',
        },
        {
          platform: 'Windows (.msi)',
          requirements: 'Paquete instalador alternativo para Windows 10 y 11.',
        },
        {
          platform: 'Verificación de archivo',
          requirements: 'Huellas SHA-256 para comprobar la descarga.',
        },
      ],
    },
    footer: {
      description:
        'Hecha para acompañar el seguimiento clínico personal y el cuidado familiar con claridad, privacidad y sin depender de la nube.',
      colSections: 'En esta página',
      colLinks: 'Enlaces del proyecto',
      linkGuide: 'Guía de usuario',
      linkDonate: 'Invitame un cafecito',
      linkDownload: 'Descargar última versión',
      linkIssues: 'Enviar comentarios o reportar un problema',
      linkRepo: 'Código fuente en GitHub',
      licenseLabel: 'Licencia',
      warranty: 'Software gratuito sin garantía.',
      disclaimer: 'MisControles no es un dispositivo médico ni brinda indicaciones clínicas.',
    },
  },
  en: {
    docTitle: 'MisControles — Local-first personal health record',
    docDescription:
      'Personal health record and chronic medication manager for patients and caregivers. Local-first, encrypted at rest with SQLCipher, and exportable to PDF and Markdown for your doctor.',
    controls: {
      themeGroupLabel: 'Select color theme',
      light: 'Light',
      dark: 'Dark',
      langGroupLabel: 'Select language',
      copy: 'Copy',
      copied: 'Copied',
      appearance: 'Appearance',
      language: 'Language',
    },
    nav: {
      label: 'Primary navigation',
      skipToContent: 'Skip to content',
      audience: 'Who it is for',
      features: 'Features',
      privacy: 'Privacy',
      faq: 'FAQ',
      download: 'Download',
      ctaShort: 'Download',
      ctaFull: 'Download {version}',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow1: 'Patients, caregivers, and healthcare professionals',
      eyebrow2: 'Android, Windows, and Linux',
      headline: 'Clinical tracking and medication in one place',
      subheadline:
        'MisControles helps you keep daily clinical tracking simple, private, and completely offline. Built for people managing their own health, family caregivers sharing duties at home, and clinicians recommending it for home support.',
      primaryCta: 'Download for free',
      secondaryCta: 'See how it works',
      footnoteStart:
        'Your data stays stored and encrypted exclusively on your device. Before each appointment, export a clear report to share or print.',
      footnoteLink: 'Open-source on GitHub',
      imageAlt:
        'Tablet on a sunlit wooden table displaying the daily medication schedule and health tracking rows beside a pill organizer and reading glasses',
      imageFallback: 'MisControles — Personal health tracking and family care',
      facts: [
        { label: 'No account or cloud', value: 'Works completely offline' },
        { label: 'Shared caregiving', value: 'Clear family handoffs' },
        { label: 'Ready for visits', value: 'PDF and text reports' },
        { label: 'Cost and license', value: 'Free and open source' },
      ],
    },
    problem: {
      index: '01. Why it exists',
      title: 'No more lost notebooks or scattered messages in the family chat',
      description:
        'When daily medication and frequent measurements pile up, notes end up split across paper sheets, phone memos, and chat threads. Reconstructing the last month at the doctor’s office wastes time and creates uncertainty.',
      point1Title: 'Never rely on memory alone',
      point1Body:
        'Know in seconds whether the morning dose was taken, skipped for a reason, or what yesterday’s blood pressure reading was.',
      point2Title: 'Designed for the appointment',
      point2Body:
        'Your clinician receives a crisp summary of medications, adherence, vitals, and notes. They never need to install anything or create an account.',
      audiences: [
        {
          title: 'Personal health tracking',
          subtitle: 'For anyone managing their own care day to day',
          description:
            'If you take ongoing medication or track readings like blood pressure, blood glucose, or weight, everything stays organized on your phone with no loose papers or subscription fees.',
          highlights: [
            'Confirm each dose in seconds from the home screen',
            'Keep a daily log of your readings and how you feel',
            'Prepare a clear summary before every clinic visit',
          ],
        },
        {
          title: 'Family caregivers',
          subtitle: 'For relatives and caregivers taking turns at home',
          description:
            'When several people help care for a loved one, the hardest part is avoiding overlap or missed updates. MisControles clearly shows which dose was given, when, and by whom.',
          highlights: [
            'Each caregiver signs in with their own PIN on the shared device',
            'Simple roles: manage, log daily care, or view only',
            'Daily notes for symptoms, questions, or reminders for the next shift',
          ],
        },
        {
          title: 'Healthcare professionals',
          subtitle: 'To recommend as home-support tracking between visits',
          description:
            'Primary care doctors, geriatricians, specialists, and nurses can suggest it so patients arrive with organized treatment logs and home readings instead of scattered messages.',
          highlights: [
            'Requires no accounts, portals, or software inside the clinic',
            'Receive a readable PDF or text report with adherence, vitals, and trends',
            'Data remains under the patient’s control, away from commercial clouds',
          ],
        },
      ],
    },
    features: {
      index: '02. Everyday features',
      title: 'Effortless every day, thorough when it is time to see the doctor',
      description:
        'Every feature is designed to save time, avoid confusion among family members, and make every appointment easier.',
      items: [
        {
          index: '01',
          title: 'Confirm a dose in two taps',
          summary:
            'Built for busy moments at home. Mark a medication as taken or skipped with a reason, and check the monthly adherence calendar and who logged each entry at a glance.',
          meta: 'Daily, weekly, or every-N-days schedules · Dose changes never rewrite past history',
          span: 'wide',
        },
        {
          index: '02',
          title: 'All your vital signs together',
          summary:
            'Log blood pressure, glucose, oxygen, temperature, weight, pain, and mood. Browse history grouped by month and measurement without digging through notes.',
          meta: 'Automatic BMI and waist-to-height calculations included',
        },
        {
          index: '03',
          title: 'Notes ready for the next visit',
          summary:
            'Write down symptoms, observations, or questions with date and author. When you export the report before a visit, those notes are included automatically.',
          meta: 'Read-only family members can review without editing',
        },
        {
          index: '04',
          title: 'Reports ready to hand to your doctor',
          summary:
            'Pick the date range and sections to include. The app creates a clean PDF — with simple trend charts — or lightweight Markdown text to share via messaging, email, or print.',
          meta: 'Export in Spanish or English · Designed to be scanned in 30 seconds',
          span: 'wide',
        },
        {
          index: '05',
          title: 'Organized handoffs for caregivers',
          summary:
            'On a shared home tablet, every person uses their own access (Admin, Editor, or Viewer). If someone stops helping, revoke their access without losing past history.',
          meta: 'Visible authorship on every dose, reading, and note',
        },
        {
          index: '06',
          title: 'Quick daily mood and comfortable design',
          summary:
            'A gentle reminder on the home screen captures mood once a day. Includes light and dark themes, generous touch targets, and full Spanish/English support.',
          meta: 'Available for Android phones/tablets, Windows, and Linux',
        },
      ],
      walkthroughTitle: 'See how it fits an ordinary day',
      walkthroughSubtitle:
        'Try this interactive preview of dose logging, vital signs, and doctor reports.',
      walkthroughTabAria: 'MisControles workflow examples',
      tabs: {
        hoy: 'Today’s doses',
        vitales: 'Vital signs',
        informe: 'Doctor report',
      },
      hoy: {
        title: 'Log each dose in seconds',
        body: 'People caring at home rarely have time for cluttered menus. Confirming or skipping a dose with a reason happens right on the home screen and stays visible to the rest of the family.',
        hint: 'Click “Confirm” or “Skip” on the sample list to try it out.',
        confirm: 'Confirm',
        taken: 'Taken',
        skip: 'Skip',
        undo: 'Undo',
        skippedLabel: 'Skipped',
        doses: [
          { id: 'd1', time: '08:00', drug: 'Enalapril', dose: '10 mg · 1 tablet', author: 'Logged by Ana' },
          { id: 'd2', time: '12:00', drug: 'Metformin', dose: '850 mg · with lunch', author: 'Luis’s shift' },
          { id: 'd3', time: '20:00', drug: 'Atorvastatin', dose: '20 mg · 1 tablet', author: 'Pending' },
        ],
      },
      vitales: {
        title: 'Every reading your doctor usually asks for',
        body: 'Record only the measurements you need and review monthly trends alongside simple daily pain and mood entries.',
        items: [
          { name: 'Blood pressure', detail: 'Systolic and diastolic' },
          { name: 'Heart rate', detail: 'Beats per minute' },
          { name: 'Respiratory rate', detail: 'Breaths per minute' },
          { name: 'Temperature', detail: 'Degrees Celsius' },
          { name: 'Oxygen saturation', detail: 'SpO₂ level (%)' },
          { name: 'Blood glucose', detail: 'Monthly tracking' },
          { name: 'Weight & height', detail: 'Automatic BMI' },
          { name: 'Waist circumference', detail: 'Waist-to-height ratio' },
          { name: 'Pain (1–10)', detail: 'Simple discomfort scale' },
          { name: 'Daily mood (1–5)', detail: 'One quick tap per day' },
        ],
      },
      informe: {
        title: 'A clear summary before every appointment',
        body: 'Choose the date range and which sections to include: medication, adherence, readings, charts, and notes. Export as a printable PDF or clean plain text.',
        pdfTab: 'PDF preview',
        mdTab: 'Text (Markdown)',
        formatAria: 'Report format',
        note: 'You can even generate the report in Spanish or English independently from the language you use in the app.',
        pdfTag: 'Sample preview · PDF report',
        pdfTitle: 'Monthly medication and readings summary',
        adherenceLabel: 'Monthly adherence',
        adherenceMeta: 'Logged by Ana and Luis',
        bpLabel: 'Average blood pressure',
        bpMeta: 'Min, max, and latest reading',
        chartTitle: 'Blood pressure trend (systolic and diastolic)',
        chartAria: 'Sample blood pressure trend chart',
        markdownSample: `# Clinical summary (sample)

- Period: Last 30 days
- Language: English

## Medication and adherence
| Medication | Schedule | Adherence | Logged by |
| --- | --- | ---: | --- |
| Enalapril 10 mg | Daily · 08:00 | 97% | Ana |
| Metformin 850 mg | Daily · 12:00 | 93% | Luis |

## Recorded readings
| Reading | Min | Avg | Max | Latest |
| --- | ---: | ---: | ---: | ---: |
| Systolic BP (mmHg) | 118 | 124 | 132 | 122 |
| Blood glucose (mg/dL) | 92 | 104 | 118 | 101 |`,
      },
    },
    privacy: {
      index: '03. Privacy and protection',
      title: 'Your health information is yours, and it stays home',
      description:
        'No mandatory accounts, no ads, and no servers reading your history. MisControles keeps everything encrypted on your own device and gives you full control over when and with whom to share a summary.',
      imageAlt:
        'Minimalist representation of a private, secure device for storing personal health records',
      imageFallback: 'MisControles — Data encrypted on your device',
      points: [
        {
          title: 'Your data stays on your device',
          detail:
            'No need to register an account or upload medical records to external servers. Everything stays stored and encrypted on the phone or tablet you choose.',
        },
        {
          title: 'Protected by PIN and optional biometrics',
          detail:
            'Each member has their own PIN. On personal phones you can enable fingerprint or face unlock; on shared tablets it still asks who is logging.',
        },
        {
          title: 'Backups whenever you need them',
          detail:
            'Save an encrypted backup file (.zip) wherever you prefer and restore access using a 12-word recovery phrase if you change devices or forget your PIN.',
        },
        {
          title: 'Transparency when sharing reports',
          detail:
            'So your doctor can open or print the PDF, exported reports are unencrypted. MisControles warns you beforehand and strips hidden device metadata.',
        },
      ],
      technicalToggle: 'Want to see how your data is protected technically?',
      technicalRows: [
        { element: 'Local database encryption', implementation: 'SQLCipher (random 32-byte key)' },
        { element: 'Key and PIN protection', implementation: 'AES-256-GCM + Argon2id (64 MiB · 3 iterations)' },
        { element: 'Emergency recovery', implementation: '12-word BIP-39 recovery phrase' },
        { element: 'Brute-force protection', implementation: 'Exponential backoff after 5 wrong PINs (30 s to 15 min)' },
        { element: 'Biometric unlock', implementation: 'Android Keystore (optional fingerprint/face policy)' },
        { element: 'Auditable open source', implementation: 'GNU AGPL-3.0-or-later license on GitHub' },
      ],
    },
    faq: {
      index: '04. Getting started & FAQ',
      title: 'Up and running in minutes',
      description: 'No servers to configure and no complicated manuals to read.',
      stepPrefix: 'Step',
      steps: [
        {
          number: '1',
          title: 'Install and create your private space',
          description:
            'Pick a memorable PIN and write down your 12 recovery words on paper in a safe place.',
        },
        {
          number: '2',
          title: 'Add medications and invite helpers',
          description:
            'Enter the regular schedule. If family members share caregiving duties, create a separate access for each one.',
        },
        {
          number: '3',
          title: 'Log daily and export before the visit',
          description:
            'Confirm doses, record readings, and add short notes. When the appointment arrives, generate the PDF report and share it.',
        },
      ],
      faqTitle: 'Frequently asked questions',
      faqDescription:
        'Straightforward answers for anyone starting with MisControles at home or with family.',
      guideTitle: 'Complete user guide',
      guideDescription:
        'Installation, vault setup, caregiver roles, daily logging, reports, and backups explained step by step.',
      guideLink: 'Read the user guide',
      supportTitle: 'Support MisControles with a coffee',
      supportDescription:
        'MisControles is free and open source under the AGPL-3.0 license. If it helps you or your family manage care, you can support development by buying me a coffee.',
      supportLink: 'Buy me a coffee',
      items: [
        {
          question: 'Do I need internet access or an account to use MisControles?',
          answer:
            'No. MisControles works fully offline from day one. It asks for no email, cloud account, or subscription.',
        },
        {
          question: 'Does it work if several family members care for the same person?',
          answer:
            'Yes. You can keep a dedicated tablet at home and set up a PIN for each caregiver so everyone clearly sees who confirmed each dose or added a note.',
        },
        {
          question: 'Does the doctor need to install the app?',
          answer:
            'Not at all. Your doctor needs no account or app—just a clean PDF or text report containing medications, adherence, readings, charts, and notes for the period you pick.',
        },
        {
          question: 'Can a healthcare professional recommend it for home support?',
          answer:
            'Yes. Doctors, geriatricians, or nurses can suggest it so patients and families log doses and readings at home and bring a clear summary to the visit. It does not replace clinical records or provide medical advice.',
        },
        {
          question: 'What happens if I switch phones or break my device?',
          answer:
            'If you save periodic encrypted backups (.zip) and keep your 12-word recovery phrase safe, you can restore your entire history onto another device.',
        },
        {
          question: 'Can I store photos of lab results or prescriptions?',
          answer:
            'Not by design. MisControles focuses strictly on medications, vital signs, and clinical notes to stay lightweight, private, and easy to back up.',
        },
        {
          question: 'Does it replace a doctor’s judgment or instructions?',
          answer:
            'No. MisControles is a personal tracking and organization tool. It is not a medical device and does not provide diagnoses or dose adjustments.',
        },
      ],
    },
    downloads: {
      index: '05. Downloads',
      title: 'Try MisControles {version}',
      description:
        'Free installers for Android phones and tablets, plus Windows and Linux desktops.',
      allReleases: 'View all downloads',
      downloadBtn: 'Download',
      checksumsToggle: 'View SHA-256 hashes',
      highlightsTitle: 'What’s in this release ({version})',
      publishedPrefix: 'Published on',
      releaseNotice:
        '{version} is the first stable release. Do not rely on it as your only copy of clinical data: keep regular encrypted backups (.zip) and store your recovery phrase in a safe place. Automatic sync and institution mode are not available yet.',
      highlights: [
        'Encrypted local vault with per-member PIN (Argon2id), BIP-39 recovery phrase, and optional biometrics',
        'Admin, Editor, and Viewer roles with per-member authorship, caregiver handoffs, and compatible .zip backups',
        'Chronic medication with flexible schedules, dose states, and day-by-day adherence history',
        'Configurable measurements: vital signs, anthropometry with BMI and WHtR, glucose, pain, and mood',
        'PDF and Markdown reports with trend charts in Spanish or English, plus ES/EN UI with light or dark theme',
      ],
      devToggle: 'Are you a developer looking to build from source?',
      devCompileTitle: 'Build and run',
      devVerifyTitle: 'Verify file integrity (Linux / macOS)',
      assets: [
        {
          platform: 'Android (phones & tablets)',
          requirements: 'Android 9 or later. Allow installation from unknown sources.',
        },
        {
          platform: 'Windows (.exe)',
          requirements: 'Simple installer for Windows 10 and 11.',
        },
        {
          platform: 'Linux (.deb)',
          requirements: 'For Ubuntu, Debian, and derivatives (x64).',
        },
        {
          platform: 'Linux (.AppImage)',
          requirements: 'Portable Linux x64 executable with no install required.',
        },
        {
          platform: 'Windows (.msi)',
          requirements: 'Alternative installer package for Windows 10 and 11.',
        },
        {
          platform: 'Checksum file',
          requirements: 'SHA-256 hashes to verify your download.',
        },
      ],
    },
    footer: {
      description:
        'Built to support personal health tracking and family caregiving with clarity, privacy, and zero cloud lock-in.',
      colSections: 'On this page',
      colLinks: 'Project links',
      linkGuide: 'User guide',
      linkDonate: 'Buy me a coffee',
      linkDownload: 'Download latest release',
      linkIssues: 'Send feedback or report an issue',
      linkRepo: 'Source code on GitHub',
      licenseLabel: 'License',
      warranty: 'Free software provided without warranty.',
      disclaimer: 'MisControles is not a medical device and does not offer clinical advice.',
    },
  },
};

export const TEMPLATES = {
  default: {
    name: 'Minimalista Limpio',
    icon: '✨',
    background: '#ffffff',
    accentColor: '#667eea',
    showBorders: false,
    itemsCSS: `
      background: rgba(255, 255, 255, 0.98);
      border: none;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      color: #333;
    `,
    presets: [
      { label: 'Título + Subtítulo', content: 'Hola, soy [Nombre]\nDiseñador web creativo.' },
      { label: 'Presentación', content: 'Trabajo con proyectos modernos y limpio código.' },
      { label: 'Llamada a la acción', content: 'Contáctame para tu próximo proyecto.' }
    ],
    sampleElements: [
      { type: 'navbar', content: '<strong>Inicio</strong> | <strong>Portafolio</strong> | <strong>Acerca de</strong> | <strong>Contacto</strong>', x: 0, y: 0, style: { width: '100%', height: '60px' } },
      { type: 'text', content: 'Hola, soy Alex', x: 40, y: 80, style: { fontSize: '48px', fontWeight: 'bold' } },
      { type: 'text', content: 'Desarrollador de portafolios con estilo moderno y experiencia en diseño limpio. Especializado en crear sitios web funcionales y visualmente atractivos que destacan tu trabajo profesional.', x: 40, y: 150 },
      { type: 'text', content: '✨ Diseño limpio • 💻 Responsive • 🚀 Rápido', x: 40, y: 300 }
    ]
  },

  webcore: {
    name: 'Webcore',
    icon: '💚',
    background: 'linear-gradient(180deg, #e8f7ea 0%, #f8f9f2 100%)',
    accentColor: '#1f6a3d',
    showBorders: true,
    itemsCSS: `
      background: #f5f9f5;
      border: 2px solid #1f6a3d;
      box-shadow: inset 0 0 0 1px rgba(31, 106, 61, 0.15), 4px 4px 0 rgba(0, 0, 0, 0.08);
      border-radius: 6px;
      color: #1f3d27;
      font-family: 'Verdana', sans-serif;
    `,
    presets: [
      { label: 'Intro Webcore', content: 'Soy un creador web con estética retro moderna.' },
      { label: 'Habilidades', content: 'HTML, CSS, JavaScript, animaciones glowy.' },
      { label: 'Contacto', content: '¿Quieres una página con onda? Hablemos.' }
    ],
    sampleElements: [
      { type: 'navbar', content: '🌿 <strong>Inicio</strong> | <strong>Proyectos</strong> | <strong>About</strong> | <strong>Get in touch</strong>', x: 0, y: 0, style: { width: '100%', height: '60px' } },
      { type: 'text', content: 'Bienvenido a mi Portafolio Webcore', x: 40, y: 80, style: { fontSize: '42px', fontWeight: 'bold' } },
      { type: 'text', content: 'Soy un creador web con estética retro moderna. Especialista en diseño web con toques glowy, animaciones suaves y experiencias visuales que sorprenden. Me encanta combinar la nostalgia del pasado con la innovación del presente.', x: 40, y: 150 },
      { type: 'text', content: '🎨 HTML/CSS | ✨ JavaScript | 💚 Web Design', x: 40, y: 320 }
    ]
  },

  roblox: {
    name: 'Roblox Style',
    icon: '🎮',
    background: '#1a1a1a',
    accentColor: '#ff6b6b',
    showBorders: true,
    itemsCSS: `
      background: linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%);
      border: 3px solid #000;
      box-shadow: 0 4px 0px #000, 0 6px 12px rgba(0, 0, 0, 0.3);
      border-radius: 4px;
      color: #fff;
      font-weight: bold;
    `,
    presets: [
      { label: 'Bienvenida Roblox', content: 'Bienvenido a mi mundo Roblox.' },
      { label: 'Acerca de mí', content: 'Juego, creo y comparto aventuras.' },
      { label: 'Únete', content: '¡Agrega, sigue y conversemos!' }
    ],
    sampleElements: [
      { type: 'navbar', content: '🎮 <strong>INICIO</strong> | <strong>MIS JUEGOS</strong> | <strong>COMUNIDAD</strong> | <strong>CONTACTO</strong>', x: 0, y: 0, style: { width: '100%', height: '60px' } },
      { type: 'text', content: '¡BIENVENIDO A MI MUNDO ROBLOX!', x: 40, y: 80, style: { fontSize: '44px', fontWeight: 'bold' } },
      { type: 'text', content: 'Creador de experiencias increíbles en Roblox. Disfruto diseñando juegos, modelando personajes y compartiendo aventuras con jugadores del mundo entero. Mi pasión es crear mundos inmersivos donde todos puedan divertirse y aprender juntos.', x: 40, y: 160 },
      { type: 'text', content: '🎯 Juegos | 👥 Comunidad | ⭐ Valoraciones', x: 40, y: 320 }
    ]
  },

  dark: {
    name: 'Dark Elegante',
    icon: '🌙',
    background: '#0f0f0f',
    accentColor: '#00d4ff',
    showBorders: false,
    itemsCSS: `
      background: rgba(30, 30, 30, 0.95);
      border: 1px solid #00d4ff;
      box-shadow: 0 0 20px rgba(0, 212, 255, 0.2);
      border-radius: 6px;
      color: #00d4ff;
    `,
    presets: [
      { label: 'Título oscuro', content: 'Desarrollador nocturno con estilo.' },
      { label: 'Especialidad', content: 'Interfaces limpias y modernas para la noche.' },
      { label: 'Conecta', content: 'Estoy disponible para colaboraciones.' }
    ],
    sampleElements: [
      { type: 'navbar', content: '<strong>HOME</strong> | <strong>PORTFOLIO</strong> | <strong>SKILLS</strong> | <strong>CONTACT</strong>', x: 0, y: 0, style: { width: '100%', height: '60px', background: 'rgba(15, 15, 15, 0.9)' } },
      { type: 'text', content: 'Portfolio Dark Elegante', x: 40, y: 80, style: { fontSize: '48px', fontWeight: 'bold' } },
      { type: 'text', content: 'Desarrollador nocturno especializado en interfaces limpias y modernas. Creo experiencias digitales cautivadoras con atención al detalle y enfoque en la usabilidad. Mi trabajo refleja la elegancia de la simplicidad y la fuerza del buen diseño.', x: 40, y: 160 },
      { type: 'text', content: '💻 UI/UX | 🌙 Dark Mode Expert | ⚡ Performance', x: 40, y: 320 }
    ]
  },

  glass: {
    name: 'Glassmorphism',
    icon: '🔮',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    accentColor: '#ffffff',
    showBorders: false,
    itemsCSS: `
      background: rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.3);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
      border-radius: 16px;
      color: #ffffff;
    `,
    presets: [
      { label: 'Introducción glass', content: 'Diseño delicado y moderno con efecto vidrio.' },
      { label: 'Descripción', content: 'Experiencias web pulidas y suaves al tacto.' },
      { label: 'Contacto', content: 'Hablemos sobre tu próximo sitio elegante.' }
    ],
    sampleElements: [
      { type: 'navbar', content: '<strong>Inicio</strong> | <strong>Trabajos</strong> | <strong>Acerca</strong> | <strong>Contacto</strong>', x: 0, y: 0, style: { width: '100%', height: '60px', background: 'rgba(255, 255, 255, 0.08)' } },
      { type: 'text', content: 'Glassmorphism Portfolio', x: 40, y: 80, style: { fontSize: '48px', fontWeight: 'bold' } },
      { type: 'text', content: 'Diseño delicado y moderno con efecto vidrio. Especializado en crear experiencias web pulidas y suaves al tacto. Cada proyecto respira elegancia mediante la combinación de blur, transparencia y micro-interacciones que sorprenden y cautivan.', x: 40, y: 160 },
      { type: 'text', content: '✨ Backdrop Blur | 🔮 Glassmorphism | 🎯 UX Smooth', x: 40, y: 320 }
    ]
  },

  cyberpunk: {
    name: 'Cyberpunk',
    icon: '⚡',
    background: '#0d0221',
    accentColor: '#ff006e',
    showBorders: true,
    itemsCSS: `
      background: rgba(255, 0, 110, 0.1);
      border: 2px solid #ff006e;
      box-shadow: 0 0 10px #ff006e, inset 0 0 10px rgba(255, 0, 110, 0.1);
      border-radius: 2px;
      color: #ff006e;
    `,
    presets: [
      { label: 'Intro cyber', content: 'Soy desarrollador y amante de lo futurista.' },
      { label: 'Skills', content: 'UI neón, animaciones rápidas y branding digital.' },
      { label: 'Call to action', content: 'Únete al futuro con mi trabajo.' }
    ],
    sampleElements: [
      { type: 'navbar', content: '⚡ <strong>SISTEMA</strong> / <strong>PROYECTOS</strong> / <strong>CONEXIÓN</strong> / <strong>ENLACE</strong>', x: 0, y: 0, style: { width: '100%', height: '60px', background: 'rgba(13, 2, 33, 0.95)' } },
      { type: 'text', content: 'CYBERPUNK PORTFOLIO', x: 40, y: 80, style: { fontSize: '44px', fontWeight: 'bold', textTransform: 'uppercase' } },
      { type: 'text', content: 'Soy desarrollador y amante de lo futurista. Mi especialidad: UI neón, animaciones rápidas, branding digital e interfaces que desafían los límites. Cada proyecto es una inmersión en el futuro, donde la tecnología y el arte convergen en experiencias extraordinarias.', x: 40, y: 160 },
      { type: 'text', content: '⚡ NEÓN UI | 🔮 TECH ART | 💫 DIGITAL EDGE', x: 40, y: 320 }
    ]
  },

  retro: {
    name: 'Retro 80s',
    icon: '📼',
    background: '#ffb366',
    accentColor: '#ff1493',
    showBorders: true,
    itemsCSS: `
      background: #ffff99;
      border: 4px solid #ff1493;
      box-shadow: 3px 3px 0px #ff1493, 6px 6px 0px rgba(0, 0, 0, 0.2);
      border-radius: 0px;
      color: #ff1493;
      font-family: 'Courier New', monospace;
    `,
    presets: [
      { label: 'Retro intro', content: 'Portafolio estilo 80s con mucha onda.' },
      { label: 'Bio', content: 'Amante del pixel art y del diseño retro.' },
      { label: 'Contacto', content: 'Hablemos de proyectos vintage.' }
    ],
    sampleElements: [
      { type: 'navbar', content: '► HOME ◄ | ► WORK ◄ | ► ABOUT ◄ | ► GET IN TOUCH ◄', x: 0, y: 0, style: { width: '100%', height: '60px', background: '#ff1493' } },
      { type: 'text', content: 'RETRO 80S PORTFOLIO', x: 40, y: 80, style: { fontSize: '44px', fontWeight: 'bold', textTransform: 'uppercase' } },
      { type: 'text', content: 'Portafolio con mucha onda estilo años 80. Amante del pixel art, el diseño retro y las vibraciones vintage. Mi trabajo combina nostalgia pura con creatividad moderna. Colores neón, tipografía atrevida y sensaciones clásicas que nunca pasan de moda.', x: 40, y: 160 },
      { type: 'text', content: '🎨 PIXEL ART | 📼 VINTAGE VIBES | ✨ BOLD COLORS', x: 40, y: 320 }
    ]
  },

  brutalism: {
    name: 'Brutalism',
    icon: '🏗️',
    background: '#d3d3d3',
    accentColor: '#000000',
    showBorders: true,
    itemsCSS: `
      background: #ffffff;
      border: 8px solid #000000;
      box-shadow: none;
      border-radius: 0px;
      color: #000000;
      font-weight: bold;
    `,
    presets: [
      { label: 'Brutal intro', content: 'Diseño brutalista directo y sin filtros.' },
      { label: 'Idea', content: 'Proyectos que hablan con fuerza y contraste.' },
      { label: 'Contacto', content: '¿Quieres algo fuerte? Escríbeme.' }
    ],
    sampleElements: [
      { type: 'navbar', content: '<strong>INICIO</strong> | <strong>TRABAJO</strong> | <strong>INFO</strong> | <strong>CONTACTO</strong>', x: 0, y: 0, style: { width: '100%', height: '60px', background: '#000000', color: '#ffffff' } },
      { type: 'text', content: 'BRUTALISM PORTFOLIO', x: 40, y: 80, style: { fontSize: '44px', fontWeight: 'bold' } },
      { type: 'text', content: 'Diseño brutalista directo y sin filtros. Proyectos que hablan con fuerza y contraste. Mi enfoque: sencillez radical, tipografía audaz y geometría rígida. Cada elemento tiene un propósito, nada es superfluo. En la búsqueda de la honestidad visual y el impacto memorable.', x: 40, y: 160 },
      { type: 'text', content: '⬛ BOLD • STARK • HONEST • POWERFUL', x: 40, y: 320 }
    ]
  },

  pastel: {
    name: 'Pastel Dreams',
    icon: '🌸',
    background: '#fce4ec',
    accentColor: '#e91e63',
    showBorders: false,
    itemsCSS: `
      background: rgba(255, 255, 255, 0.9);
      border: 2px solid #e91e63;
      box-shadow: 0 4px 12px rgba(233, 30, 99, 0.15);
      border-radius: 16px;
      color: #e91e63;
    `,
    presets: [
      { label: 'Bienvenida suave', content: 'Diseño con tonos pastel y armonía visual.' },
      { label: 'Sobre mí', content: 'Creo webs delicadas y muy bonitas.' },
      { label: 'Contactar', content: 'Trabajemos juntos en algo con estilo.' }
    ],
    sampleElements: [
      { type: 'navbar', content: '🌸 <strong>Inicio</strong> | <strong>Proyectos</strong> | <strong>Sobre mí</strong> | <strong>Conversemos</strong>', x: 0, y: 0, style: { width: '100%', height: '60px', background: '#f0e6f0' } },
      { type: 'text', content: 'Pastel Dreams Portfolio', x: 40, y: 80, style: { fontSize: '42px', fontWeight: 'bold' } },
      { type: 'text', content: 'Diseño con tonos pastel y armonía visual. Creo webs delicadas y muy bonitas con colores suaves que transmiten calma. Mi filosofía: la belleza está en los detalles. Trabajo con elementos suaves, tipografía elegante y composiciones que envuelven en calidez.', x: 40, y: 160 },
      { type: 'text', content: '✨ Delicado • 🌸 Armónico • 💕 Cautivador', x: 40, y: 320 }
    ]
  },

  pro: {
    name: 'Profesional',
    icon: '💼',
    background: '#f5f5f5',
    accentColor: '#1a1a1a',
    showBorders: false,
    itemsCSS: `
      background: #ffffff;
      border: 1px solid #cccccc;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
      border-radius: 4px;
      color: #1a1a1a;
    `,
    presets: [
      { label: 'Título corporativo', content: 'Soy diseñador web profesional.' },
      { label: 'Servicios', content: 'Desarrollo landing pages y portfolios ejecutivos.' },
      { label: 'Contacto', content: 'Estoy listo para el siguiente proyecto.' }
    ],
    sampleElements: [
      { type: 'navbar', content: '<strong>Home</strong> | <strong>Services</strong> | <strong>Portfolio</strong> | <strong>Contact</strong>', x: 0, y: 0, style: { width: '100%', height: '60px', background: '#ffffff', borderBottom: '1px solid #cccccc' } },
      { type: 'text', content: 'Portafolio Profesional', x: 40, y: 80, style: { fontSize: '42px', fontWeight: 'bold' } },
      { type: 'text', content: 'Soy diseñador web profesional especializado en desarrollo landing pages y portfolios ejecutivos. Mi experiencia combina estrategia, diseño y tecnología para crear soluciones que generan alto impacto visual. Estoy listo para convertir tu próximo proyecto en realidad.', x: 40, y: 160 },
      { type: 'text', content: '✓ Profesional • ✓ Estratégico • ✓ Impactante', x: 40, y: 320 }
    ]
  }
};

export function getTemplate(templateId) {
  return TEMPLATES[templateId] || TEMPLATES.default;
}

export function listTemplates() {
  return Object.entries(TEMPLATES).map(([id, template]) => ({
    id,
    ...template
  }));
}

export function getTemplatePresets(templateId) {
  return getTemplate(templateId).presets || [];
}

export function getTemplateSampleElements(templateId) {
  return getTemplate(templateId).sampleElements || [];
}

export function applyTemplateCSS(element, template) {
  if (!template.itemsCSS) return;
  
  const cssLines = template.itemsCSS
    .split(';')
    .filter(line => line.trim())
    .map(line => line.trim());
  
  cssLines.forEach(line => {
    if (!line) return;
    const [prop, value] = line.split(':').map(s => s.trim());
    if (prop && value) {
      const camelProp = prop.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
      element.style[camelProp] = value;
    }
  });
}

export function serializeTemplate(currentState) {
  return {
    template: currentState.templateId || 'default',
    background: currentState.background,
    accentColor: currentState.accentColor,
    showBorders: currentState.showBorders
  };
}

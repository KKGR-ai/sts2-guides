import type en from './en';

const es: typeof en = {
  nav: { home: 'Inicio', beginnersGuide: 'Guía Principiante', characters: 'Personajes', cards: 'Tier List Cartas', relics: 'Guía Reliquias', bosses: 'Jefes' },
  home: {
    heroTitle: 'Slay the Spire 2', heroSubtitle: 'Guías', heroDesc: 'Builds expertos, tier lists de cartas, rankings de reliquias y estrategias contra jefes. Domina la Aguja con la guía wiki más completa de STS2.',
    startHere: 'Empieza: Guía para Principiantes', characterBuilds: 'Builds de Personajes',
    stats: { characters: '5 Personajes', cards: '50+ Cartas Analizadas', relics: '30+ Reliquias Evaluadas', bosses: '7 Guías de Jefes', updated: 'Actualizado a Early Access 2026' },
    characterGuidesTitle: 'Guías de Personajes', essentialGuidesTitle: 'Guías Esenciales', whatsNewTitle: 'Novedades de Slay the Spire 2',
    beginnerCard: { title: 'Guía para Principiantes', desc: '¿Nuevo en STS2? Aprende los fundamentos: rutas, evaluación de cartas y cómo sobrevivir tu primera run completa.', tag: 'Nuevo Jugador' },
    cardsCard: { title: 'Tier List de Cartas', desc: 'Cada carta ranqueada de S a C. Entiende qué cartas elegir y cuáles evitar para cada personaje.', tag: 'Tier List' },
    relicsCard: { title: 'Guía de Reliquias', desc: 'Tier list completa de reliquias. Aprende cuáles definen runs y cuáles evitar.', tag: 'Tier List' },
    bossesCard: { title: 'Estrategias contra Jefes', desc: 'Estrategias detalladas para cada jefe. Patrones de ataque, HP y cómo contrarrestarlos.', tag: 'Estrategia' },
    comparisonCard: { title: 'Comparación de Personajes', desc: 'Compara los 5 personajes. Encuentra el estilo de juego y dificultad que más te convenga.', tag: 'Resumen' },
    multiplayer: { title: 'Multijugador Online', desc: 'STS2 introduce cooperativo online para 4 jugadores. Construye mazos complementarios con amigos.' },
    newChars: { title: 'Necrovincuradora y Regente', desc: 'La Necrovincuradora cosecha Almas y comanda esbirros. La Regente usa posturas y Decretos Reales.' },
    newMechanics: { title: 'Ira, Capa y Overclock', desc: 'Mecánicas nuevas: Ira (Ironclad) recompensa tanquear, Capa (Silent) da evasión, Overclock (Defect) potencia orbes.' },
    newCards: { title: 'Nuevas Cartas y Reliquias', desc: 'Más de 100 cartas nuevas y 50+ reliquias añadidas. El meta evoluciona constantemente.' },
  },
  characters: {
    title: 'Guías de Personajes', subtitle: 'STS2 presenta 5 personajes jugables con estilos únicos, cartas exclusivas y reliquias iniciales.',
    whichTitle: '¿Qué Personaje Elegir?', beginner: 'Principiantes', beginnerDesc: 'Empieza con Ironclad. Su pasiva de curación perdona errores.',
    intermediate: 'Intermedios', intermediateDesc: 'Prueba a Silent para estrategias de veneno y puñales. Defect ofrece juego pasivo con orbes.',
    advanced: 'Avanzados', advancedDesc: 'La Necrovincuradora tiene el techo de habilidad más alto. Gestionar Almas entre salas requiere conocimiento profundo.',
    startingRelic: 'Reliquia Inicial', startingDeck: 'Mazo Inicial', topArchetypes: 'Arquetipos Principales', keyCards: 'Cartas Clave',
    continueReading: 'Sigue Leyendo', fullCardTierList: 'Tier List Completa →', relicGuide: 'Guía de Reliquias →', bossStrategies: 'Estrategias contra Jefes →', difficulty: 'Dificultad',
  },
  cards: { title: 'Tier List de Cartas', subtitle: 'Cada carta de STS2 ranqueada por nivel de poder. Cartas S definen runs y casi siempre deberías tomarlas.', tableHeaders: { card: 'Carta', character: 'Personaje', type: 'Tipo', cost: 'Coste', tier: 'Nivel', effect: 'Efecto', notes: 'Notas' } },
  relics: { title: 'Guía de Reliquias', subtitle: 'Las reliquias definen tu run. Algunas pueden ganar la partida por sí solas. Así se comparan todas en STS2.', tableHeaders: { relic: 'Reliquia', rarity: 'Rareza', character: 'Personaje', tier: 'Nivel', effect: 'Efecto', notes: 'Notas' } },
  bosses: {
    title: 'Estrategias contra Jefes', subtitle: 'Todos los jefes de STS2 analizados: patrones de ataque, HP y estrategias paso a paso para vencerlos.',
    attacks: 'Ataques', strategy: 'Estrategia', proTips: 'Consejos Pro', generalTitle: 'Consejos Generales',
    generalTips: ['Guarda pociones para los jefes.', 'Estudia el mapa pronto.', 'Los jefes del Acto 1 ponen a prueba tu daño.', 'Los jefes del Acto 2 ponen a prueba tu bloqueo.', 'Los jefes del Acto 3 ponen a prueba tu escalado.'],
  },
  beginner: { title: 'Guía para Principiantes', subtitle: '¡Bienvenido a la Aguja! Esta guía cubre selección de personaje, evaluación de cartas, rutas y nuevas mecánicas.', jumpTo: 'Ir a Sección', whereNext: '¿A Dónde Ir Ahora?', whereNextDesc: 'Ya tienes lo básico. Elige un personaje y aprende sus builds específicas.', exploreBuilds: 'Explorar Builds', studyCards: 'Estudiar Tier List', learnBosses: 'Aprender Estrategias de Jefes' },
  footer: { description: 'Guía no oficial de STS2 hecha por jugadores. Builds, tier lists y estrategias.', quickLinks: 'Enlaces Rápidos', disclaimer: 'Aviso Legal', disclaimerText: 'STS2 Guides es un sitio de fans sin afiliación con Mega Crit o Humble Games.', copyright: 'Todos los derechos reservados.', privacy: 'Privacidad', terms: 'Términos', contact: 'Contacto' },
  common: { ad: 'Publicidad', adSub: 'Google AdSense', notFound: 'Página No Encontrada', notFoundDesc: 'Esta página aún no existe.', backHome: 'Volver al Inicio', difficulty: 'Dificultad', breadcrumb: { characters: 'Personajes' }, strengths: 'Fortalezas', weaknesses: 'Debilidades', proTips: 'Consejos Pro', bestBuilds: 'Mejores Builds y Arquetipos', typeLabels: { Attack: 'Ataque', Skill: 'Habilidad', Power: 'Poder' }, tierLabels: { S: 'S — Imprescindible', A: 'A — Fuerte', B: 'B — Situacional', C: 'C — Evitar' } },
};

export default es;

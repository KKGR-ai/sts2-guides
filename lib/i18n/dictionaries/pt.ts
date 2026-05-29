import type en from './en';

const pt: typeof en = {
  nav: { home: 'Início', beginnersGuide: 'Guia Iniciante', characters: 'Personagens', cards: 'Tier List Cartas', relics: 'Guia Relíquias', bosses: 'Chefes' },
  home: {
    heroTitle: 'Slay the Spire 2', heroSubtitle: 'Guias', heroDesc: 'Builds especializados, tier lists de cartas, rankings de relíquias e estratégias contra chefes. Domine o Pináculo com o guia wiki mais completo de STS2.',
    startHere: 'Comece Aqui: Guia Iniciante', characterBuilds: 'Builds de Personagens',
    stats: { characters: '5 Personagens', cards: '50+ Cartas Analisadas', relics: '30+ Relíquias Avaliadas', bosses: '7 Guias de Chefes', updated: 'Atualizado para Acesso Antecipado 2026' },
    characterGuidesTitle: 'Guias de Personagens', essentialGuidesTitle: 'Guias Essenciais', whatsNewTitle: 'Novidades no Slay the Spire 2',
    beginnerCard: { title: 'Guia para Iniciantes', desc: 'Novo no STS2? Aprenda os fundamentos: roteamento, avaliação de cartas e como sobreviver à sua primeira run.', tag: 'Novo Jogador' },
    cardsCard: { title: 'Tier List de Cartas', desc: 'Cada carta classificada de S a C. Entenda quais pegar e quais pular para cada personagem.', tag: 'Tier List' },
    relicsCard: { title: 'Guia de Relíquias', desc: 'Tier list completa de relíquias. Saiba quais definem runs e quais evitar.', tag: 'Tier List' },
    bossesCard: { title: 'Estratégias contra Chefes', desc: 'Estratégias detalhadas para cada chefe. Padrões de ataque, HP e como vencê-los.', tag: 'Estratégia' },
    comparisonCard: { title: 'Comparação de Personagens', desc: 'Compare os 5 personagens lado a lado. Encontre o estilo que combina com você.', tag: 'Visão Geral' },
    multiplayer: { title: 'Multijogador Online', desc: 'STS2 traz cooperativo online para 4 jogadores. Monte decks complementares com amigos.' },
    newChars: { title: 'Necromante e Regente', desc: 'A Necromante coleta Almas e comanda lacaios. A Regente usa posturas e Decretos Reais.' },
    newMechanics: { title: 'Fúria, Capa e Overclock', desc: 'Novas mecânicas: Fúria (Ironclad) recompensa tankar, Capa (Silent) dá evasão, Overclock (Defect) turbina orbes.' },
    newCards: { title: 'Novas Cartas e Relíquias', desc: 'Mais de 100 cartas novas e 50+ relíquias adicionadas. O meta está fresco e evoluindo.' },
  },
  characters: {
    title: 'Guias de Personagens', subtitle: 'STS2 apresenta 5 personagens jogáveis com estilos únicos, cartas exclusivas e relíquias iniciais.',
    whichTitle: 'Qual Personagem Escolher?', beginner: 'Iniciantes', beginnerDesc: 'Comece com Ironclad. Sua cura passiva perdoa erros.',
    intermediate: 'Intermediários', intermediateDesc: 'Experimente Silent para estratégias de veneno e adagas. Defect oferece jogo passivo com orbes.',
    advanced: 'Avançados', advancedDesc: 'A Necromante tem o maior nível de habilidade. Gerenciar Almas entre salas requer conhecimento profundo.',
    startingRelic: 'Relíquia Inicial', startingDeck: 'Deck Inicial', topArchetypes: 'Principais Arquétipos', keyCards: 'Cartas-Chave',
    continueReading: 'Continue Lendo', fullCardTierList: 'Tier List Completa →', relicGuide: 'Guia de Relíquias →', bossStrategies: 'Estratégias contra Chefes →', difficulty: 'Dificuldade',
  },
  cards: { title: 'Tier List de Cartas', subtitle: 'Cada carta do STS2 classificada por poder. Cartas S definem runs e quase sempre devem ser pegas.', tableHeaders: { card: 'Carta', character: 'Personagem', type: 'Tipo', cost: 'Custo', tier: 'Nível', effect: 'Efeito', notes: 'Notas' } },
  relics: { title: 'Guia de Relíquias', subtitle: 'Relíquias são itens passivos que definem sua run. Algumas podem vencer o jogo sozinhas.', tableHeaders: { relic: 'Relíquia', rarity: 'Raridade', character: 'Personagem', tier: 'Nível', effect: 'Efeito', notes: 'Notas' } },
  bosses: {
    title: 'Estratégias contra Chefes', subtitle: 'Todos os chefes do STS2 detalhados: padrões de ataque, HP e estratégias para derrotá-los.',
    attacks: 'Ataques', strategy: 'Estratégia', proTips: 'Dicas Profissionais', generalTitle: 'Dicas Gerais',
    generalTips: ['Guarde poções para chefes.', 'Estude o mapa cedo.', 'Chefes do Ato 1 testam seu dano.', 'Chefes do Ato 2 testam seu bloqueio.', 'Chefes do Ato 3 testam seu escalonamento.'],
  },
  beginner: { title: 'Guia para Iniciantes', subtitle: 'Bem-vindo ao Pináculo! Este guia cobre seleção de personagem, avaliação de cartas, rotas e novas mecânicas.', jumpTo: 'Ir para Seção', whereNext: 'Para Onde Ir Agora?', whereNextDesc: 'Você já tem o básico. Agora escolha um personagem e aprenda builds específicas.', exploreBuilds: 'Explorar Builds', studyCards: 'Estudar Tier List', learnBosses: 'Aprender Chefes' },
  footer: { description: 'Guia não oficial de STS2 feito por jogadores. Builds, tier lists e estratégias.', quickLinks: 'Links Rápidos', disclaimer: 'Aviso Legal', disclaimerText: 'STS2 Guides é um site de fãs sem afiliação com Mega Crit ou Humble Games.', copyright: 'Todos os direitos reservados.', privacy: 'Privacidade', terms: 'Termos', contact: 'Contato' },
  common: { ad: 'Publicidade', adSub: 'Google AdSense', notFound: 'Página Não Encontrada', notFoundDesc: 'Esta página ainda não existe.', backHome: 'Voltar ao Início', difficulty: 'Dificuldade', breadcrumb: { characters: 'Personagens' }, strengths: 'Forças', weaknesses: 'Fraquezas', proTips: 'Dicas Profissionais', bestBuilds: 'Melhores Builds e Arquétipos', typeLabels: { Attack: 'Ataque', Skill: 'Habilidade', Power: 'Poder' }, tierLabels: { S: 'S — Essencial', A: 'A — Forte', B: 'B — Situacional', C: 'C — Pular' } },
};

export default pt;

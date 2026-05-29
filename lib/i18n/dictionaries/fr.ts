import type en from './en';

const fr: typeof en = {
  nav: { home: 'Accueil', beginnersGuide: 'Guide Débutant', characters: 'Personnages', cards: 'Tier List Cartes', relics: 'Guide Reliques', bosses: 'Boss' },
  home: {
    heroTitle: 'Slay the Spire 2', heroSubtitle: 'Guides', heroDesc: 'Builds experts, tier lists de cartes, classements de reliques et stratégies de boss. Dominez la Flèche avec le guide wiki STS2 le plus complet.',
    startHere: 'Commencer : Guide du Débutant', characterBuilds: 'Builds de Personnages',
    stats: { characters: '5 Personnages', cards: '50+ Cartes Analysées', relics: '30+ Reliques Évaluées', bosses: '7 Guides de Boss', updated: 'Mis à jour pour l\'Accès Anticipé 2026' },
    characterGuidesTitle: 'Guides de Personnages', essentialGuidesTitle: 'Guides Essentiels', whatsNewTitle: 'Nouveautés de Slay the Spire 2',
    beginnerCard: { title: 'Guide du Débutant', desc: 'Nouveau sur STS2 ? Apprenez les fondamentaux : itinéraires, évaluation des cartes et comment survivre à votre premier run.', tag: 'Nouveau Joueur' },
    cardsCard: { title: 'Tier List des Cartes', desc: 'Chaque carte classée de S à C. Comprenez quelles cartes prendre et lesquelles ignorer pour chaque personnage.', tag: 'Tier List' },
    relicsCard: { title: 'Guide des Reliques', desc: 'Tier list complète des reliques. Apprenez lesquelles définissent les runs et lesquelles éviter.', tag: 'Tier List' },
    bossesCard: { title: 'Stratégies de Boss', desc: 'Stratégies détaillées pour chaque boss. Patterns d\'attaque, seuils de PV et comment les contrer.', tag: 'Stratégie' },
    comparisonCard: { title: 'Comparaison des Personnages', desc: 'Comparez les 5 personnages côte à côte. Trouvez le style de jeu qui vous correspond.', tag: 'Aperçu' },
    multiplayer: { title: 'Multijoueur en Ligne', desc: 'STS2 introduit le coop en ligne jusqu\'à 4 joueurs. Construisez des decks complémentaires avec vos amis.' },
    newChars: { title: 'Nécrokarcériste & Régente', desc: 'La Nécrokarcériste récolte des Âmes et commande des morts-vivants. La Régente utilise postures et Décrets Royaux.' },
    newMechanics: { title: 'Rage, Cape & Overclock', desc: 'Nouvelles mécaniques : Rage (Ironclad) récompense l\'encaissement, Cape (Silent) donne de l\'esquive, Overclock (Defect) booste les orbes.' },
    newCards: { title: 'Nouvelles Cartes & Reliques', desc: 'Plus de 100 nouvelles cartes et 50+ reliques ajoutées. La méta est en constante évolution.' },
  },
  characters: {
    title: 'Guides de Personnages', subtitle: 'STS2 propose 5 personnages jouables avec des styles uniques, des pools de cartes exclusifs et des reliques de départ.',
    whichTitle: 'Quel Personnage Choisir ?', beginner: 'Débutants', beginnerDesc: 'Commencez par Ironclad. Sa guérison passive pardonne les erreurs.',
    intermediate: 'Intermédiaires', intermediateDesc: 'Essayez Silent pour les stratégies poison et dagues. Defect offre un jeu passif avec les orbes.',
    advanced: 'Avancés', advancedDesc: 'La Nécrokarcériste a le plus haut plafond de compétence. La gestion des Âmes entre les salles exige une connaissance approfondie.',
    startingRelic: 'Relique de Départ', startingDeck: 'Deck de Départ', topArchetypes: 'Meilleurs Archétypes', keyCards: 'Cartes Clés',
    continueReading: 'Continuer la Lecture', fullCardTierList: 'Tier List Complète →', relicGuide: 'Guide des Reliques →', bossStrategies: 'Stratégies de Boss →', difficulty: 'Difficulté',
  },
  cards: { title: 'Tier List des Cartes', subtitle: 'Chaque carte de STS2 classée par niveau de puissance. Les cartes S définissent les runs et doivent presque toujours être prises.', tableHeaders: { card: 'Carte', character: 'Personnage', type: 'Type', cost: 'Coût', tier: 'Niveau', effect: 'Effet', notes: 'Notes' } },
  relics: { title: 'Guide des Reliques', subtitle: 'Les reliques sont des objets passifs qui définissent votre run. Certaines peuvent gagner la partie à elles seules.', tableHeaders: { relic: 'Relique', rarity: 'Rareté', character: 'Personnage', tier: 'Niveau', effect: 'Effet', notes: 'Notes' } },
  bosses: {
    title: 'Stratégies de Boss', subtitle: 'Tous les boss de STS2 analysés : patterns d\'attaque, PV et stratégies détaillées pour les vaincre.',
    attacks: 'Attaques', strategy: 'Stratégie', proTips: 'Conseils de Pro', generalTitle: 'Conseils Généraux',
    generalTips: ['Gardez les potions pour les boss.', 'Étudiez la carte tôt.', 'Les boss de l\'Acte 1 testent vos dégâts.', 'Les boss de l\'Acte 2 testent votre blocage.', 'Les boss de l\'Acte 3 testent votre scaling.'],
  },
  beginner: { title: 'Guide du Débutant', subtitle: 'Bienvenue dans la Flèche ! Ce guide couvre la sélection de personnage, l\'évaluation des cartes, les itinéraires et les nouvelles mécaniques.', jumpTo: 'Aller à la Section', whereNext: 'Où Aller Ensuite ?', whereNextDesc: 'Vous avez les bases. Choisissez un personnage et apprenez ses builds spécifiques.', exploreBuilds: 'Explorer les Builds', studyCards: 'Étudier la Tier List', learnBosses: 'Apprendre les Boss' },
  footer: { description: 'Guide non officiel de STS2 créé par des joueurs. Builds, tier lists et stratégies.', quickLinks: 'Liens Rapides', disclaimer: 'Avertissement', disclaimerText: 'STS2 Guides est un site de fans sans affiliation avec Mega Crit ou Humble Games.', copyright: 'Tous droits réservés.', privacy: 'Confidentialité', terms: 'Conditions', contact: 'Contact' },
  common: { ad: 'Publicité', adSub: 'Google AdSense', notFound: 'Page Introuvable', notFoundDesc: 'Cette page n\'existe pas encore.', backHome: 'Retour à l\'Accueil', difficulty: 'Difficulté', breadcrumb: { characters: 'Personnages' }, strengths: 'Forces', weaknesses: 'Faiblesses', proTips: 'Conseils de Pro', bestBuilds: 'Meilleurs Builds & Archétypes', typeLabels: { Attack: 'Attaque', Skill: 'Compétence', Power: 'Pouvoir' }, tierLabels: { S: 'S — Indispensable', A: 'A — Fort', B: 'B — Situationnel', C: 'C — À Éviter' } },
};

export default fr;

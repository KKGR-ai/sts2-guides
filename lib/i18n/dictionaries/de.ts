import type en from './en';

const de: typeof en = {
  nav: { home: 'Start', beginnersGuide: 'Anfänger Guide', characters: 'Charaktere', cards: 'Karten Tier-Liste', relics: 'Relikte Guide', bosses: 'Bosse' },
  home: {
    heroTitle: 'Slay the Spire 2', heroSubtitle: 'Guides', heroDesc: 'Experten-Builds, Karten Tier-Listen, Relikt-Rankings und Boss-Strategien. Meistere den Turm mit dem umfassendsten STS2 Guide-Wiki.',
    startHere: 'Start: Anfänger Guide', characterBuilds: 'Charakter-Builds',
    stats: { characters: '5 Charaktere', cards: '50+ Karten Analysiert', relics: '30+ Relikte Bewertet', bosses: '7 Boss Guides', updated: 'Aktualisiert für Early Access 2026' },
    characterGuidesTitle: 'Charakter-Guides', essentialGuidesTitle: 'Wichtige Guides', whatsNewTitle: 'Neu in Slay the Spire 2',
    beginnerCard: { title: 'Anfänger Guide', desc: 'Neu in STS2? Lerne die Grundlagen: Routenplanung, Kartenbewertung und wie du deinen ersten Run überlebst.', tag: 'Neuer Spieler' },
    cardsCard: { title: 'Karten Tier-Liste', desc: 'Alle Karten von S bis C bewertet. Welche Karten du nehmen und welche du überspringen solltest.', tag: 'Tier-Liste' },
    relicsCard: { title: 'Relikte Guide', desc: 'Vollständige Relikt Tier-Liste. Welche Relikte Runs definieren und welche du meiden solltest.', tag: 'Tier-Liste' },
    bossesCard: { title: 'Boss-Strategien', desc: 'Detaillierte Strategien für jeden Boss. Angriffsmuster, HP-Schwellen und Konter-Strategien.', tag: 'Strategie' },
    comparisonCard: { title: 'Charakter-Vergleich', desc: 'Vergleiche alle 5 Charaktere. Finde den Spielstil und die Schwierigkeit, die zu dir passt.', tag: 'Übersicht' },
    multiplayer: { title: 'Online-Mehrspieler', desc: 'STS2 bringt 4-Spieler Online-Koop. Baut ergänzende Decks mit Freunden und bekämpft verstärkte Gegner.' },
    newChars: { title: 'Nekrobinderin & Regent', desc: 'Die Nekrobinderin sammelt Seelen und befehligt Untote. Die Regentin nutzt Haltungen und Königliche Dekrete.' },
    newMechanics: { title: 'Zorn, Tarnung & Overclock', desc: 'Neue Mechaniken: Zorn (Ironclad) belohnt Einstecken, Tarnung (Silent) gewährt Ausweichen, Overclock (Defect) verstärkt Kugeln.' },
    newCards: { title: 'Neue Karten & Relikte', desc: 'Über 100 neue Karten und 50+ neue Relikte. Die Meta entwickelt sich ständig weiter.' },
  },
  characters: {
    title: 'Charakter-Guides', subtitle: 'STS2 bietet 5 spielbare Charaktere mit einzigartigen Stilen, Kartenpools und Startrelikten.',
    whichTitle: 'Welchen Charakter Wählen?', beginner: 'Anfänger', beginnerDesc: 'Starte mit Ironclad. Seine Heilung verzeiht Fehler.',
    intermediate: 'Fortgeschrittene', intermediateDesc: 'Probiere Silent für Gift- und Dolch-Strategien. Defect bietet passives Spiel mit Kugeln.',
    advanced: 'Experten', advancedDesc: 'Die Nekrobinderin hat die höchste Lernkurve. Seelen-Management über Räume hinweg erfordert tiefes Spielverständnis.',
    startingRelic: 'Startrelikt', startingDeck: 'Startdeck', topArchetypes: 'Top-Archetypen', keyCards: 'Schlüsselkarten',
    continueReading: 'Weiterlesen', fullCardTierList: 'Vollständige Karten Tier-Liste →', relicGuide: 'Relikte Guide →', bossStrategies: 'Boss-Strategien →', difficulty: 'Schwierigkeit',
  },
  cards: { title: 'Karten Tier-Liste', subtitle: 'Alle STS2-Karten nach Stärke bewertet. S-Tier Karten definieren Runs und sollten fast immer genommen werden.', tableHeaders: { card: 'Karte', character: 'Charakter', type: 'Typ', cost: 'Kosten', tier: 'Stufe', effect: 'Effekt', notes: 'Notizen' } },
  relics: { title: 'Relikte Guide', subtitle: 'Relikte sind passive Gegenstände, die deinen Run definieren. Manche können das Spiel im Alleingang gewinnen.', tableHeaders: { relic: 'Relikt', rarity: 'Seltenheit', character: 'Charakter', tier: 'Stufe', effect: 'Effekt', notes: 'Notizen' } },
  bosses: {
    title: 'Boss-Strategien', subtitle: 'Alle STS2-Bosse im Detail: Angriffsmuster, HP und Schritt-für-Schritt-Strategien.',
    attacks: 'Angriffe', strategy: 'Strategie', proTips: 'Profi-Tipps', generalTitle: 'Allgemeine Tipps',
    generalTips: ['Hebe Tränke für Bosse auf.', 'Studiere die Karte frühzeitig.', 'Akt-1-Bosse testen deinen Schaden.', 'Akt-2-Bosse testen deine Verteidigung.', 'Akt-3-Bosse testen deine Skalierung.'],
  },
  beginner: { title: 'Anfänger Guide', subtitle: 'Willkommen im Turm! Dieser Guide behandelt Charakterauswahl, Kartenbewertung, Routen und neue Mechaniken.', jumpTo: 'Zum Abschnitt', whereNext: 'Wohin Jetzt?', whereNextDesc: 'Die Grundlagen sitzen. Wähle einen Charakter und lerne seine spezifischen Builds.', exploreBuilds: 'Builds Erkunden', studyCards: 'Tier-Liste Studieren', learnBosses: 'Bosse Lernen' },
  footer: { description: 'Inoffizieller, von Spielern erstellter STS2-Guide. Builds, Tier-Listen und Strategien.', quickLinks: 'Schnelllinks', disclaimer: 'Haftungsausschluss', disclaimerText: 'STS2 Guides ist eine Fanseite ohne Verbindung zu Mega Crit oder Humble Games.', copyright: 'Alle Rechte vorbehalten.', privacy: 'Datenschutz', terms: 'AGB', contact: 'Kontakt' },
  common: { ad: 'Werbung', adSub: 'Google AdSense', notFound: 'Seite Nicht Gefunden', notFoundDesc: 'Diese Seite existiert noch nicht.', backHome: 'Zurück zur Startseite', difficulty: 'Schwierigkeit', breadcrumb: { characters: 'Charaktere' }, strengths: 'Stärken', weaknesses: 'Schwächen', proTips: 'Profi-Tipps', bestBuilds: 'Beste Builds & Archetypen', typeLabels: { Attack: 'Angriff', Skill: 'Fähigkeit', Power: 'Kraft' }, tierLabels: { S: 'S — Pflicht', A: 'A — Stark', B: 'B — Situativ', C: 'C — Überspringen' } },
};

export default de;

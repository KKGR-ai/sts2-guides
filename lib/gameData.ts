// Slay the Spire 2 game guide data

export type Character = {
  slug: string;
  name: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  strengths: string[];
  weaknesses: string[];
  startingRelic: string;
  startingDeck: string[];
  tips: string[];
  archetypes: { name: string; description: string }[];
};

export type Card = {
  name: string;
  character: string;
  type: 'Attack' | 'Skill' | 'Power';
  cost: number;
  tier: 'S' | 'A' | 'B' | 'C';
  description: string;
  notes: string;
};

export type Relic = {
  name: string;
  rarity: 'Starter' | 'Common' | 'Uncommon' | 'Rare' | 'Boss';
  tier: 'S' | 'A' | 'B' | 'C';
  character?: string;
  description: string;
  notes: string;
};

export type Boss = {
  slug: string;
  name: string;
  act: number;
  hp: string;
  attacks: string[];
  strategy: string;
  tips: string[];
};

export const characters: Character[] = [
  {
    slug: 'ironclad',
    name: 'Ironclad',
    title: 'The Unyielding Warrior',
    description: 'A front-line juggernaut who excels at high-damage attacks and self-sustain. Ironclad sacrifices HP to deal massive blows, then heals back through his unique mechanics. His new STS2 kit adds the Rage mechanic that powers up when taking damage.',
    difficulty: 'Easy',
    strengths: [
      'Extremely high burst damage potential',
      'Strong self-healing through Reaper and Burning Blood',
      'Rage mechanic rewards aggressive play',
      'Flexible scaling with both Strength and Rage builds',
    ],
    weaknesses: [
      'Block generation weaker than other characters',
      'Reliant on HP management in early game',
      'Some builds require specific rare cards to function',
      'Can struggle against multi-hit attacks',
    ],
    startingRelic: 'Burning Blood 2.0',
    startingDeck: ['Strike x5', 'Defend x4', 'Bash'],
    tips: [
      'Prioritize upgrading Bash early — the extra Vulnerable duration snowballs fights.',
      'Don\'t be afraid to lose HP in hallway fights if it saves you a turn.',
      'Rage cards get stronger the more you lean in; commit fully or skip them entirely.',
      'Cards that cost HP instead of energy are almost always worth taking.',
    ],
    archetypes: [
      { name: 'Strength Scaling', description: 'Stack Strength via Inflame, Spot Weakness, and new Rage-fueled cards. Finish with Heavy Blade or Sword Boomerang.' },
      { name: 'Rage Tank', description: 'Use the new Rage mechanic — take damage intentionally, then unleash devastating counters. Pairs with self-healing.' },
      { name: 'Exhaust Engine', description: 'Corruption + Dark Embrace + Feel No Pain. Cycle through your deck at ludicrous speed while generating block.' },
      { name: 'HP Sacrifice', description: 'Leverage Hemokinesis, Offering, and Bloodletting to convert HP into overwhelming tempo.' },
    ],
  },
  {
    slug: 'silent',
    name: 'Silent',
    title: 'The Shadow Huntress',
    description: 'A precision assassin who thrives on deck manipulation, poison stacking, and massive card draw. Silent\'s new STS2 kit introduces the Cloak mechanic — becoming untargetable for a turn after playing enough Shivs.',
    difficulty: 'Medium',
    strengths: [
      'Best card draw and deck cycling in the game',
      'Poison provides consistent, scaling damage',
      'New Cloak mechanic offers unique defensive options',
      'Shiv builds shred through artifact charges and block',
    ],
    weaknesses: [
      'Very low base HP — punished hard for mistakes',
      'Setup turns required before dealing real damage',
      'Struggles against enemies with Artifact charges',
      'Relic-dependent for some archetypes',
    ],
    startingRelic: 'Ring of the Serpent',
    startingDeck: ['Strike x4', 'Defend x4', 'Survivor', 'Neutralize'],
    tips: [
      'Upgrade Neutralize ASAP — the second Weak turn is massive in early fights.',
      'Don\'t force Poison every run; sometimes Shivs are the better answer.',
      'The new Cloak mechanic activates after 4 Shivs played — plan your turns around it.',
      'Calculated Gamble is the best card in her kit. Take it. Every. Time.',
    ],
    archetypes: [
      { name: 'Poison Catalyst', description: 'Stack poison with Deadly Poison and Noxious Fumes. Finish with Catalyst+ for triple-digit poison stacks.' },
      { name: 'Shiv Machine', description: 'Generate endless Shivs with Infinite Blades and Blade Dance. Activate Cloak for free defensive turns. Scale with Accuracy and Wrist Blade.' },
      { name: 'Cloak Evasion', description: 'Build around the new Cloak mechanic. Shivs make you untargetable, letting you dodge lethal attacks while setting up poison.' },
      { name: 'Discard Synergy', description: 'Reflex, Tactician, and Acrobatics turn your discard pile into an engine. New relic synergy in STS2.' },
    ],
  },
  {
    slug: 'defect',
    name: 'Defect',
    title: 'The Autonomous Machine',
    description: 'A self-programming automaton that channels elemental Orbs for passive damage and block. STS2 upgrades the Defect with Overclock — a stacking buff that boosts Orb effectiveness each time an Orb is evoked.',
    difficulty: 'Medium',
    strengths: [
      'Orbs provide passive scaling that costs nothing each turn',
      'Frost Orbs give the best block engine in the game',
      'New Overclock mechanic makes evoke-heavy decks terrifying',
      'Incredible AoE damage via Lightning and Dark Orbs',
    ],
    weaknesses: [
      'Setup-heavy — needs 2-3 turns to get going',
      'Vulnerable to enemies that strip buffs',
      'Orb slot management can be unintuitive for new players',
      'Weak early game before Focus scaling kicks in',
    ],
    startingRelic: 'Cracked Core 2.0',
    startingDeck: ['Strike x4', 'Defend x4', 'Zap', 'Dualcast'],
    tips: [
      'Focus is your most important stat. Every point is worth roughly 3 Strength or Dexterity.',
      'Don\'t fill all your orb slots — leave room to evoke and trigger Overclock.',
      'Glacier is the best block card in the game. Priority pick.',
      'The new Overclock resets each combat, so don\'t save it — use it aggressively.',
    ],
    archetypes: [
      { name: 'Lightning Storm', description: 'Channel as many Lightning Orbs as possible. Use Electrodynamics for AoE. Let passive damage win fights.' },
      { name: 'Frost Wall', description: 'Stack Frost Orbs + Focus for hundreds of passive block. Use Blizzard as a finisher.' },
      { name: 'Overclock Evoke', description: 'Build around rapid evoke cycling. New STS2 cards and relics supercharge this playstyle.' },
      { name: 'Power Surge', description: 'Use Creative AI to generate endless Powers. Scale with Storm, Heatsinks, and the new Amplifier card.' },
    ],
  },
  {
    slug: 'necrobinder',
    name: 'Necrobinder',
    title: 'The Soul Collector',
    description: 'A brand-new character for STS2. Necrobinder harvests Souls from defeated enemies and uses them to summon undead minions. Souls persist between rooms, creating a unique macro-layer of resource management across an entire Act.',
    difficulty: 'Hard',
    strengths: [
      'Soul economy scales across an entire Act',
      'Minions act as damage sponges for incoming attacks',
      'Can stockpile resources for difficult boss fights',
      'Unique "Sacrifice" mechanic converts minions into burst damage',
    ],
    weaknesses: [
      'Weak in early hallway fights before Souls accumulate',
      'Losing a minion at the wrong time can spiral a fight',
      'Complex resource management across rooms',
      'Some bosses clear minions efficiently',
    ],
    startingRelic: 'Soul Lantern',
    startingDeck: ['Strike x4', 'Defend x4', 'Soul Harvest', 'Bone Shield'],
    tips: [
      'Save Souls before Elite rooms — minions make or break those fights.',
      'Don\'t overcommit minions against Act bosses; they all have AoE.',
      'Soul Harvest is a priority upgrade — the extra Soul generation is essential.',
      'Bone Wall is better than it looks; block + minion in one card is premium value.',
    ],
    archetypes: [
      { name: 'Minion Horde', description: 'Flood the board with cheap minions. Use Necrotic Aura to buff them. Overwhelm enemies with action economy.' },
      { name: 'Sacrifice Burst', description: 'Summon minions, then sacrifice them for massive one-shot damage. Dark Ritual + Soul Explosion is a boss-killer.' },
      { name: 'Soul Bank', description: 'Hoover up every Soul possible. Use Lich Form to convert Souls directly into strength. Play the long game.' },
      { name: 'Bone Armor', description: 'Minions generate Block passively. Build around Skeletal Guard and Bone Wall for a hybrid defense engine.' },
    ],
  },
  {
    slug: 'regent',
    name: 'Regent',
    title: 'The Royal Strategist',
    description: 'The second new STS2 character. Regent commands allies and manipulates the flow of battle through stances and tactical Commands. Her unique mechanic — Royal Decree — lets her declare one card type (Attack/Skill/Power) and gain bonuses whenever that type is played by anyone in co-op.',
    difficulty: 'Medium',
    strengths: [
      'Royal Decree provides flexible, adaptive bonuses',
      'Strongest co-op synergies in the game',
      'Stance system rewards predictive play',
      'Excellent card selection and tutoring',
    ],
    weaknesses: [
      'Some stances have downsides if mis-timed',
      'Royal Decree locks you into choices — bad in random-heavy fights',
      'Deck needs balance; too many of one card type limits Decree value',
      'Command cards can be dead draws without setup',
    ],
    startingRelic: 'Royal Signet',
    startingDeck: ['Strike x4', 'Defend x4', 'Command: Advance', 'Royal Decree'],
    tips: [
      'Declare Royal Decree based on your deck, not on the current turn — think ahead.',
      'Stance-dancing between Attack Stance and Defense Stance is the core skill.',
      'In co-op, coordinate Decree with your partner\'s deck. A shared Decree on Skills is game-winning.',
      'Command: Rally is her best card — it makes minions and allied characters hit twice.',
    ],
    archetypes: [
      { name: 'Decree Specialist', description: 'Maximize Royal Decree uptime with card draw and deck thinning. Each Decree trigger grants stacking buffs.' },
      { name: 'Stance Dancer', description: 'Switch stances every turn for cascading bonuses. Command cards have bonus effects when switching stances.' },
      { name: 'Co-op Commander', description: 'Full support build for multiplayer. Buffs, shared block, and enemy debuffs that benefit the whole team.' },
      { name: 'Tactical Tutor', description: 'Use card selection and deck manipulation to find the perfect answer every turn. High skill ceiling, incredibly rewarding.' },
    ],
  },
];

export const cards: Card[] = [
  // Ironclad Cards
  { name: 'Rampage', character: 'Ironclad', type: 'Attack', cost: 1, tier: 'S', description: 'Deal 8 damage. Increase this card\'s damage by 4 for the rest of combat.', notes: 'Scales infinitely. Priority upgrade. Wins boss fights by itself in thin decks.' },
  { name: 'Corruption', character: 'Ironclad', type: 'Power', cost: 3, tier: 'S', description: 'All Skills cost 0. Whenever you play a Skill, Exhaust it.', notes: 'Single-handedly enables the most broken archetype in the game. Pair with Dead Branch.' },
  { name: 'Offering', character: 'Ironclad', type: 'Skill', cost: 0, tier: 'S', description: 'Lose 6 HP. Gain 2 Energy. Draw 3 cards. Exhaust.', notes: 'Free energy and draw at the cost of HP. Ironclad heals anyway. Always pick.' },
  { name: 'Fiend Fire', character: 'Ironclad', type: 'Attack', cost: 2, tier: 'S', description: 'Exhaust your hand. Deal 7 damage for each card Exhausted.', notes: 'Clears your hand, deals massive damage. Combos with Dark Embrace for full hand refill.' },
  { name: 'Heavy Blade', character: 'Ironclad', type: 'Attack', cost: 2, tier: 'A', description: 'Deal 14 damage. Strength affects this card 3 times.', notes: 'The best Strength payoff. With 5 Strength this deals 29. With 10 Strength, 44.' },
  { name: 'Inflame', character: 'Ironclad', type: 'Power', cost: 1, tier: 'A', description: 'Gain 2(3) Strength.', notes: 'Efficient, cheap Strength source. Upgrade for 3 Strength is a huge tempo boost.' },
  { name: 'Anger Rework', character: 'Ironclad', type: 'Attack', cost: 1, tier: 'A', description: 'Deal 8 damage. If you took damage this turn, deal 14 instead. Rage: +3 damage.', notes: 'New STS2 Rage synergy. Punishes enemies for hitting you. Strong in tank builds.' },
  { name: 'Perfected Strike', character: 'Ironclad', type: 'Attack', cost: 2, tier: 'C', description: 'Deal 6 damage for ALL your cards containing "Strike."', notes: 'Decent in Act 1, falls off badly. Only pickable if you have at least 5 Strike cards.' },

  // Silent Cards
  { name: 'Catalyst', character: 'Silent', type: 'Skill', cost: 1, tier: 'S', description: 'Double (Triple) the target\'s Poison. Exhaust.', notes: 'The poison finisher. Catalyst+ triples poison. 20 → 60 → 180. Kills anything.' },
  { name: 'Wraith Form', character: 'Silent', type: 'Power', cost: 3, tier: 'S', description: 'Gain 2(3) Intangible. Lose 1 Dexterity each turn.', notes: 'Intangible = 3 turns near-invulnerability. Set up poison, then pop this. Fight ends before the downside matters.' },
  { name: 'Calculated Gamble', character: 'Silent', type: 'Skill', cost: 0, tier: 'S', description: 'Discard your hand. Draw that many cards. Exhaust.', notes: 'Best card in her kit. Fixes any bad hand. Triggers all discard synergies. Zero cost.' },
  { name: 'Noxious Fumes', character: 'Silent', type: 'Power', cost: 1, tier: 'A', description: 'At the start of your turn, apply 2(3) Poison to ALL enemies.', notes: 'Free scaling damage that also strips Artifact. One power wins long fights.' },
  { name: 'Cloak and Dagger', character: 'Silent', type: 'Skill', cost: 1, tier: 'A', description: 'Gain 6 Block. Add 1(2) Shiv(s) to your hand.', notes: 'Block + Shiv generation in one card. The new Cloak mechanic makes this an A-tier pick.' },
  { name: 'Blade Dance+', character: 'Silent', type: 'Skill', cost: 1, tier: 'A', description: 'Add 3(4) Shivs to your hand.', notes: 'Four Shivs in one card = instant Cloak activation. Insane with Accuracy or Wrist Blade.' },
  { name: 'Setup', character: 'Silent', type: 'Skill', cost: 0, tier: 'C', description: 'Choose a card in your hand. It costs 0 until played.', notes: 'Too slow for most decks. Only pick with Well-Laid Plans to guarantee value.' },

  // Defect Cards
  { name: 'Echo Form', character: 'Defect', type: 'Power', cost: 3, tier: 'S', description: 'The first card you play each turn is played twice. Ethereal.', notes: 'Doubles your best card every turn. Echo Form → Creative AI, now you get 2 powers per turn.' },
  { name: 'Glacier', character: 'Defect', type: 'Skill', cost: 2, tier: 'S', description: 'Gain 7(10) Block. Channel 2 Frost Orbs.', notes: 'Block + 2 Frost Orbs = incredible. Keeps you alive while your engine spins up.' },
  { name: 'Defragment', character: 'Defect', type: 'Power', cost: 1, tier: 'S', description: 'Gain 1(2) Focus.', notes: 'The single best scaling card for Defect. Every Focus point makes ALL orbs better. Stack and win.' },
  { name: 'Biased Cognition', character: 'Defect', type: 'Power', cost: 1, tier: 'A', description: 'Gain 4(5) Focus. Lose 1 Focus each turn.', notes: 'Massive immediate Focus. Pair with artifact or Core Surge to block the downside.' },
  { name: 'Electrodynamics', character: 'Defect', type: 'Power', cost: 2, tier: 'A', description: 'Lightning Orbs now hit ALL enemies. Channel 2(3) Lightning.', notes: 'Solves AoE fights. Mandatory if you see it before Act 2.' },
  { name: 'Overclock Surge', character: 'Defect', type: 'Skill', cost: 1, tier: 'A', description: 'Evoke your rightmost Orb. Gain 1(2) Overclock. Draw 2 cards.', notes: 'New STS2 card. Triggers Overclock scaling while cycling. Excellent in evoke decks.' },
  { name: 'Amplifier', character: 'Defect', type: 'Power', cost: 2, tier: 'A', description: 'Whenever you play a Power, channel 1(2) Lightning Orbs.', notes: 'New STS2 card. Storm on steroids. Every power now generates offense while you scale.' },
  { name: 'Streamline', character: 'Defect', type: 'Attack', cost: 2, tier: 'C', description: 'Deal 15(20) damage. Reduce cost by 1 this combat.', notes: 'Too slow. 2 energy for 15 damage is below rate and the cost reduction takes too long.' },

  // Necrobinder Cards
  { name: 'Soul Harvest', character: 'Necrobinder', type: 'Skill', cost: 1, tier: 'S', description: 'Deal 8 damage. If Fatal, gain 3(5) Souls. Exhaust.', notes: 'The engine card. Priority upgrade. More Souls = more everything. Exhaust synergies too.' },
  { name: 'Lich Form', character: 'Necrobinder', type: 'Power', cost: 3, tier: 'S', description: 'Convert all Souls into Strength at 2:1 ratio. All minions gain this Strength. Ethereal.', notes: 'Your boss-killer. Enter a boss with 30 Souls → Lich Form → 15 Strength on everything. Game over.' },
  { name: 'Bone Wall', character: 'Necrobinder', type: 'Skill', cost: 2, tier: 'A', description: 'Gain 8(12) Block. Summon 1 Skeleton (5 HP, deals 3 damage/turn).', notes: 'Block + body in one card. Skeleton absorbs hits next turn. Great value at any stage.' },
  { name: 'Soul Explosion', character: 'Necrobinder', type: 'Attack', cost: 2, tier: 'A', description: 'Sacrifice a minion. Deal damage = its remaining HP x2(x3).', notes: 'The sacrifice finisher. 20 HP minion → 60 damage with upgrade. OTK potential with big minions.' },
  { name: 'Necrotic Aura', character: 'Necrobinder', type: 'Power', cost: 2, tier: 'A', description: 'All minions gain +3(+5) HP and deal +2 damage. Lasts until combat ends.', notes: 'Mass minion buff. In a horde build this is easily +15 damage per turn for 2 energy.' },
  { name: 'Grave Calling', character: 'Necrobinder', type: 'Skill', cost: 1, tier: 'B', description: 'Summon a random minion from your Soul Pool. Costs 1 Soul.', notes: 'Good value but randomness hurts reliability. Better in Soul Bank builds where you have surplus.' },

  // Regent Cards
  { name: 'Royal Decree', character: 'Regent', type: 'Skill', cost: 0, tier: 'S', description: 'Declare a card type (Attack/Skill/Power). Whenever that type is played, gain 3(5) Block. Lasts 3 turns.', notes: 'Zero cost, massive potential. Declare Skills in a defensive deck, Attacks in aggressive. Flexible.' },
  { name: 'Command: Rally', character: 'Regent', type: 'Skill', cost: 2, tier: 'S', description: 'All allies (and co-op partners) attack twice this turn. Draw 1(2) card(s).', notes: 'Double-damage turn for the entire team. In co-op this is the single best card in the game.' },
  { name: 'Tactical Advance', character: 'Regent', type: 'Skill', cost: 1, tier: 'A', description: 'Draw 3 cards. If in Attack Stance, they cost 1 less. If in Defense Stance, gain 8 Block.', notes: 'Stance-flexible card draw. Always useful regardless of your position. Upgrade for 0 cost.' },
  { name: 'Stance: Assault', character: 'Regent', type: 'Power', cost: 1, tier: 'A', description: 'Enter Attack Stance: +3 Strength. Take 25% more damage. Exit stance to draw 2 cards.', notes: 'High-risk, high-reward. Pair with Decree on Attacks for block to offset the vulnerability.' },
  { name: 'Stance: Bastion', character: 'Regent', type: 'Power', cost: 1, tier: 'A', description: 'Enter Defense Stance: +3 Dexterity. Deal 25% less damage. Exit stance to gain 12 Block.', notes: 'The tank stance. Makes hallway fights trivial. Use the exit bonus before boss threshold attacks.' },
  { name: 'Throne Room', character: 'Regent', type: 'Skill', cost: 2, tier: 'B', description: 'Choose a card in your hand. Add a copy of it to your hand that costs 0 this turn.', notes: 'Situational but powerful. Doubling a key power or finisher wins games. Dead early when deck is thin.' },
];

export const relics: Relic[] = [
  // Starter Relics
  { name: 'Burning Blood 2.0', rarity: 'Starter', tier: 'A', character: 'Ironclad', description: 'At the end of combat, heal 10% of max HP. Start each combat with 1 Rage.', notes: 'Upgraded starter for STS2. The Rage token enables new synergies from turn 1.' },
  { name: 'Ring of the Serpent', rarity: 'Starter', tier: 'A', character: 'Silent', description: 'At the start of each combat, draw 2 additional cards.', notes: 'Replaces Ring of the Snake. +2 draw per combat is significantly better than +2 turn 1.' },
  { name: 'Cracked Core 2.0', rarity: 'Starter', tier: 'B', character: 'Defect', description: 'Start each combat with 1 Lightning Orb channeled. Your first evoke each combat triggers Overclock twice.', notes: 'The double Overclock trigger enables faster setup, which is exactly what Defect needs.' },
  { name: 'Soul Lantern', rarity: 'Starter', tier: 'S', character: 'Necrobinder', description: 'Start each combat with 3 Souls. Soul generation increased by 50%.', notes: 'This relic IS Necrobinder\'s kit. The 50% bonus affects ALL Soul sources. Absolutely essential.' },
  { name: 'Royal Signet', rarity: 'Starter', tier: 'A', character: 'Regent', description: 'Start each combat with Royal Decree active (random type). First Decree each combat costs 0.', notes: 'Free Decree on turn 1 plus a second free one. Kickstarts your engine before the fight begins.' },

  // Boss Relics
  { name: 'Snecko Eye', rarity: 'Boss', tier: 'S', description: 'Draw 2 additional cards each turn. Start each combat Confused.', notes: 'The best relic in the game if your deck costs 2+. +2 draw per turn is broken. Confusion averages to 1.5 cost.' },
  { name: 'Runic Pyramid', rarity: 'Boss', tier: 'S', description: 'You no longer discard your hand at the end of your turn.', notes: 'Keep your entire hand forever. Perfect setup turns every time. Pairs disgustingly well with calculated discard.' },
  { name: 'Velvet Choker', rarity: 'Boss', tier: 'B', description: 'Gain 1 Energy at the start of each turn. You cannot play more than 6 cards per turn.', notes: 'Great in Ironclad/Defect heavy decks. Terrible in Silent Shiv or Necrobinder minion spam.' },
  { name: 'Empty Cage', rarity: 'Boss', tier: 'C', description: 'Upon pick up, remove 2 cards from your deck.', notes: 'Decent thinning but other boss relics offer way more power. Only if your deck is badly bloated.' },

  // Common Relics
  { name: 'Soul Vessel', rarity: 'Common', tier: 'S', description: 'Whenever you defeat a non-minion enemy, gain 1 additional Soul. (Necrobinder only)', notes: 'Common relic but S-tier on Necrobinder. More Souls = more everything. Run-defining if found early.' },
  { name: 'Data Disk', rarity: 'Common', tier: 'A', description: 'Start each combat with 1 Focus.', notes: 'Free Focus. Always good. Makes Frost Orbs immediately useful. Happy to see this on any Defect run.' },
  { name: 'Vajra', rarity: 'Common', tier: 'A', description: 'Start each combat with 1 Strength.', notes: 'Simple, effective, always useful. Makes multi-hit attacks significantly better.' },
  { name: 'Anchor', rarity: 'Common', tier: 'B', description: 'Start each combat with 10 Block.', notes: 'Excellent for blocking early chip damage. Falls off later but saves 10+ HP in early Acts.' },

  // Uncommon Relics
  { name: 'Shuriken', rarity: 'Uncommon', tier: 'S', description: 'Every time you play 3 Attacks in a single turn, gain 1 Strength.', notes: 'In a Shiv deck this triggers every turn. Free Strength scaling is never bad.' },
  { name: 'Kunai', rarity: 'Uncommon', tier: 'S', description: 'Every time you play 3 Attacks in a single turn, gain 1 Dexterity.', notes: 'Shuriken\'s twin. Shivs give you free Dexterity. Silent\'s dream relic.' },
  { name: 'Dead Branch', rarity: 'Uncommon', tier: 'S', description: 'Whenever you Exhaust a card, add a random card to your hand.', notes: 'With Corruption this is an instant win. Generates infinite value from exhausting skills.' },
  { name: 'Cloak Pin', rarity: 'Uncommon', tier: 'A', description: 'Cloak now activates after 3 Shivs (down from 4). (Silent only)', notes: 'New STS2 relic. Makes Cloak builds much more consistent. 3 Shivs per Cloak cycle is a massive upgrade.' },
  { name: 'Overclock Capacitor', rarity: 'Uncommon', tier: 'A', description: 'Overclock stacks persist between combats (reset on boss floors). (Defect only)', notes: 'New STS2 relic. Transforms hallway fights by carrying momentum. Plan your route around this.' },

  // Rare Relics
  { name: 'Ice Cream', rarity: 'Rare', tier: 'S', description: 'Energy is conserved between turns.', notes: 'Save energy on setup turns, unleash 9+ energy combo turns. Makes every deck better.' },
  { name: 'Incense Burner', rarity: 'Rare', tier: 'S', description: 'Every 6 turns, gain 1 Intangible.', notes: 'If you can stall, you become immortal. Time your Intangible turns for boss big attacks.' },
  { name: 'Gambling Chip', rarity: 'Rare', tier: 'S', description: 'At the start of each combat, discard any number of cards and draw that many.', notes: 'Free mulligan every fight. Fixes bad draws. Makes any deck dramatically more consistent.' },
  { name: 'Soul Crucible', rarity: 'Rare', tier: 'S', description: 'Souls can now be spent as Energy (1 Soul = 1 Energy). (Necrobinder only)', notes: 'Converts your Soul bank into a mana battery. Enter boss with 40 Souls = 40 free energy across the fight.' },
  { name: 'Regal Crown', rarity: 'Rare', tier: 'A', description: 'Royal Decree now affects 2 types simultaneously. (Regent only)', notes: 'Declare Attack + Skill and get value from nearly every card. Makes Decree Specialist builds unbeatable.' },
  { name: 'Old Coin', rarity: 'Rare', tier: 'C', description: 'Gain 300 Gold.', notes: 'Nice gold but doesn\'t help you win fights directly. Only if you have a shop immediately after.' },
];

export const bosses: Boss[] = [
  {
    slug: 'guardian',
    name: 'The Guardian',
    act: 1,
    hp: '250-270',
    attacks: [
      'Charging Up → Fierce Bash (32 damage, 2 hits)',
      'Vent Steam (12 AoE, applies Vulnerable)',
      'Defensive Mode (gains 15 Block, thorns)',
      'Roll Attack (18 damage)',
    ],
    strategy: 'Guardian alternates between offensive and defensive phases. During Defensive Mode, do NOT attack with multi-hit cards — the thorns will kill you. Instead, use the defensive phase to set up powers and stack debuffs. When it charges for Fierce Bash, block hard or use any available weaken.',
    tips: [
      'Count turns: Guardian attacks on turns 2, 4, 6. Block accordingly.',
      'Never use Shivs or multi-hit attacks during Defensive Mode. Each hit reflects damage.',
      'Poison is excellent here — it ticks during Defensive Mode without triggering thorns.',
      'The new STS2 version has slightly higher HP but lower thorn damage. Still respect the shell.',
    ],
  },
  {
    slug: 'hexaghost',
    name: 'Hexaghost',
    act: 1,
    hp: '270-290',
    attacks: [
      'Sear (damage scales with your current HP — higher HP = more damage)',
      'Inferno (6x6 Inferno attacks, total 36 AoE)',
      'Divider (6x2 attacks)',
      'Combust (buffs self with Strength)',
    ],
    strategy: 'Hexaghost\'s Sear damage is based on your CURRENT HP. Counterintuitively, you should NOT full-heal before this fight. Enter with 50-60% HP to minimize Sear damage. The fight is a burn race — you need to deal 270 damage before the Inferno cycles overwhelm your block. Bring at least one AoE solution for the turn 9 Inferno.',
    tips: [
      'Do NOT rest before Hexaghost. Lower HP = lower Sear damage. This is the #1 newbie mistake.',
      'The inferno at turn 9 will hit for ~36 if you haven\'t killed it. Have a plan.',
      'Strength down or Weaken effects on the Inferno turn cut damage significantly.',
      'Lightning Orbs (Defect) or poison (Silent) are effective — consistent damage that doesn\'t care about block.',
    ],
  },
  {
    slug: 'slime-boss',
    name: 'Slime Boss',
    act: 1,
    hp: '150 (splits into 2 medium slimes)',
    attacks: [
      'Goop Spray (deals damage, adds Slimed cards to your deck)',
      'Slam (18 damage)',
      'Split (at 50% HP, splits into 2x 75 HP medium slimes)',
    ],
    strategy: 'The key to Slime Boss is the split. You want to burst through the 50% HP threshold with as much overkill as possible — any damage past 75 HP is wasted. Ideally, wait until you can do 80+ damage in one turn, then trigger the split. The medium slimes should be as low HP as possible. AoE cards are excellent for cleaning up after the split.',
    tips: [
      'Time your burst: don\'t just chip through 50% — save for a big turn so the split slimes are weak.',
      'Slimed cards in your deck are really bad. Remove them at shops or exhaust them in combat.',
      'If both medium slimes are attacking on the same turn, block is usually better than attacking.',
      'New STS2: Slime Boss now adds Slimed+ cards that cost 2 energy. Even more punishing — kill it fast.',
    ],
  },
  {
    slug: 'automaton',
    name: 'The Automaton',
    act: 2,
    hp: '320-350',
    attacks: [
      'Hyper Beam (massive 45 damage, loses Strength after)',
      'Orb Shield (gains block, nullifies Orb damage for 1 turn)',
      'Boost (gains 2 Strength, 2 Artifact)',
      'Laser Barrage (7x4 attacks)',
    ],
    strategy: 'Automaton is a DPS race with a twist — it gains Artifact charges that must be stripped before you can apply debuffs. Save your weak debuff cards until after the Artifact is gone. Hyper Beam telegraphs one turn in advance — when you see "CHARGING", stack block or use Intangible. After Hyper Beam, it loses all Strength and you have 2 safe turns.',
    tips: [
      'Strip Artifact with cheap attacks before applying Vulnerable or Weak.',
      'When CHARGING appears, that\'s your top priority — block 45+ or become Intangible.',
      'Orb Shield nullifies Defect orbs for a turn. Time your evokes around this.',
      'The new Overclock mechanic gives Defect an edge here — save Overclocked evokes for after Orb Shield drops.',
    ],
  },
  {
    slug: 'collector',
    name: 'The Collector',
    act: 2,
    hp: '280-310',
    attacks: [
      'Mega Debuff (applies Vulnerable + Weak + Frail)',
      'Summon (adds 2x Torch Head minions)',
      'Fire Spin (15 AoE damage)',
      'Dark Flame (25 damage, applies burn)',
    ],
    strategy: 'Collector is the most dangerous Act 2 boss for the unprepared. The Mega Debuff on turn 1 can snowball the fight immediately. You NEED an artifact charge, an Orange Pellets, or a way to clear debuffs. The Torch Head minions must die quickly — they buff the Collector when alive. AoE is premium here.',
    tips: [
      'Artifact charge blocks all 3 debuffs from Mega Debuff. Game-changing value.',
      'Kill Torch Heads ASAP. Every turn they\'re alive, Collector gets stronger.',
      'This boss is why Orange Pellets (shop relic) is a priority buy in Act 2.',
      'New STS2 minion decks (Necrobinder) match up well — your minions tank the Torch Heads.',
    ],
  },
  {
    slug: 'awakened-one',
    name: 'The Awakened One',
    act: 3,
    hp: '400 (phase 1: 200, phase 2: 200)',
    attacks: [
      'Dark Echo (damage = your Powers played × 6)',
      'Sludge (18 damage, adds Void card)',
      'Soul Strike (30 damage, heals Awakened One for 20)',
      'Rebirth (transforms after Phase 1 death, clears all debuffs)',
    ],
    strategy: 'Awakened One punishes Power-heavy decks — each Power you play gives it Strength. But don\'t be too scared; the Strength gain is manageable if you kill it fast. Phase 1 has ritual cultists that buff it; kill them first. After Phase 1 death, it fully heals, clears debuffs, and gains new attacks. Consider holding some powers for Phase 2.',
    tips: [
      'Play essential powers only. Each power = +2 Strength for the boss. Don\'t play filler powers.',
      'Kill the cultists before focusing the boss. They\'re the real threat in Phase 1.',
      'Phase 2 is actually easier if you saved your big attacks and didn\'t over-feed it powers.',
      'Defect has the hardest time here. Necrobinder can just swarm minions and mostly ignore powers.',
    ],
  },
  {
    slug: 'time-eater',
    name: 'Time Eater',
    act: 3,
    hp: '480-520',
    attacks: [
      'Time Warp (forces turn end after 12 cards played)',
      'Ripple (12 damage, applies -1 draw debuff)',
      'Head Slam (28 damage, shuffles 2 Slimed into deck)',
      'Haste (clears all debuffs, gains 2 Strength)',
    ],
    strategy: 'Time Eater is the 12-card counter boss. Shiv decks and infinite combos suffer. You need to play ONLY your best 12 cards each turn — quality over quantity. The turn-end is your friend if you plan around it. When it uses Haste, the debuff clear removes poison! Re-apply immediately. Its attack pattern is predictable, so you can plan block turns.',
    tips: [
      'Play exactly 12 cards each turn to control when the turn ends. Don\'t waste cards after the counter.',
      'Heavy-hitting decks (Ironclad Strength) excel here. Combo decks (Silent Shiv) suffer.',
      'Poison is good BUT reapply after Haste clears it. Have a backup Catalyst ready.',
      'New STS2: Time Eater\'s HP is higher, but the fight gives you 1 extra play per turn (13 card limit).',
    ],
  },
];

export const beginnerGuideSections = [
  {
    title: 'Getting Started: Your First Run',
    content: `Slay the Spire 2 is a roguelike deck-building game where you climb a multi-floor Spire, fighting enemies and collecting cards and relics. Each run is different — you start with a basic deck, and every fight rewards you with new cards to add to your deck.

Your first goal is to survive Act 1. Don't worry about making the perfect deck yet — just focus on adding cards that deal damage. In the early game, you need front-loaded damage to kill enemies before they kill you.

The most important early decision is your path through the map. In Act 1, prioritize:
1. 2-3 hallway fights (easy monsters) for card rewards
2. At least 1 campfire to upgrade a key card
3. An Elite fight if you have a strong deck — Elites drop relics
4. A shop to remove basic Strikes from your deck`,
  },
  {
    title: 'Choosing Your Character',
    content: `STS2 features 5 characters, each with a completely different playstyle:

IRONCLAD is the best character for beginners. He heals after every fight and his strategy is straightforward: hit things hard. Start here.

SILENT requires more setup but offers devastating poison and shiv combos. She's fragile but rewarding.

DEFECT channels elemental Orbs for passive effects. He's powerful but takes practice to manage orb slots.

NECROBINDER (new!) collects Souls from kills and summons minions. High skill ceiling — learn her after mastering the basics.

REGENT (new!) uses stances and Royal Decrees to adapt to any situation. Great in co-op, solid in solo.

Start with Ironclad. Beat Act 3 with him before moving to other characters.`,
  },
  {
    title: 'Card Evaluation: What Makes a Card Good?',
    content: `You will see hundreds of cards across a run. Knowing which ones to pick is your most important skill.

DAMAGE CARDS: In Act 1, prioritize cards that deal 8+ damage for 1 energy, or 14+ for 2 energy. You need to kill elites before they outscale you.

BLOCK CARDS: Don't overvalue block early. One or two premium block cards (like Shrug It Off or Glacier) are enough for Act 1. In Acts 2 and 3, block becomes critical.

SCALING CARDS: These make you stronger as the fight goes on (Strength, Focus, Poison). Every deck needs some scaling for boss fights. Inflame, Defragment, Noxious Fumes — these win long fights.

CARD DRAW: Cards that draw more cards (like Acrobatics, Coolheaded) make your deck consistent. A deck with 30 cards and 10 draw cards will perform more reliably than a 15-card deck with no draw.

SKIP BUTTON: The most underused button in the game. You don't have to take a card. A lean deck with good cards is better than a bloated deck with mediocre ones.`,
  },
  {
    title: 'Path Planning: How to Route Through an Act',
    content: `The map is a decision tree. Good routing wins runs before fights even start.

ACT 1 ROUTING:
- Start with 2-3 hallway fights for card rewards. Your starter deck can't handle Elites yet.
- Hit a campfire before your first Elite. Upgrade your best attack card.
- After 3-4 cards and an upgrade, you're ready for an Elite.
- Visit a shop before the boss if possible — remove a Strike, buy a potion or relic.
- Avoid ? rooms early unless you're desperate — they might be fights without rewards.

ACT 2 ROUTING:
- Act 2 hallway fights are HARD. Prioritize ? rooms and campfires.
- Only fight Elites if your deck already has AoE or strong scaling.
- The Act 2 boss tests your deck's block engine — if you can't block 25+ reliably, you need more defense.

ACT 3 ROUTING:
- You know your deck by now. Fight Elites if you're strong; they drop the best relics.
- Save gold for the Act 3 shop — it has the best relics and card removal.
- If your deck can beat the Act 2 boss, it can probably handle Act 3 with minor upgrades.`,
  },
  {
    title: 'New to STS2: Rage, Cloak, Overclock, Souls, and Decrees',
    content: `STS2 introduces new mechanics for every character. Here's a quick overview:

RAGE (Ironclad): A stacking buff that increases damage each time you take HP damage. Rage decays at the end of your turn. Cards with the "Rage" tag gain bonus effects when you have Rage stacks. Build around it by taking damage intentionally, then unleashing huge Rage-fueled attacks.

CLOAK (Silent): After playing 4 Shivs in a single turn, gain Cloak — enemies can't target you for 1 turn. Build around Shiv generation to proc Cloak as often as possible. The Cloak Pin relic reduces the requirement to 3 Shivs.

OVERCLOCK (Defect): Each time you Evoke an Orb, gain 1 Overclock. Overclock increases the effectiveness of all Orbs by 10% per stack. Resets each combat (unless you have Overclock Capacitor). Evoke-heavy decks are now much stronger.

SOULS (Necrobinder): A persistent resource that carries between rooms. Harvest Souls from fatal blows, spend them to summon minions or power abilities. Souls reset per Act, so use them before the boss.

ROYAL DECREE (Regent): Declare a card type and gain bonuses when that type is played. Can only have one Decree active at a time (two with Regal Crown). The key skill is knowing what to declare based on your upcoming turns.`,
  },
  {
    title: 'Co-op Mode: Playing with Friends',
    content: `STS2's biggest new feature is 4-player online co-op. Here's what changes:

- Enemies have 2.5x HP in 2-player, scaling up for 3-4 players.
- Each player has their own deck, relics, and resources.
- Turns are simultaneous — everyone plays their cards at the same time.
- Some cards and relics have special co-op effects (look for "all allies" text).
- Regent's Command: Rally makes ALL allies attack twice — incredibly powerful in multiplayer.
- Necrobinder's minions can protect allies by intercepting attacks.
- Communication is key: plan who handles AoE, who handles single-target, and who generates block.

Strategy tip: Build complementary decks. One player focuses on AoE and debuffs, another on single-target damage, a third on block/utility. A coordinated team beats any encounter.`,
  },
];

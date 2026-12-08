import type { StaticQuestionSeed } from './staticTypes.js';

export interface CurrentEventsMeta {
  updatedAt: string; // YYYY-MM-DD
  weekOf: string;
  headlineSummary: string;
}

/**
 * Weekly Current Events Trivia Edition.
 * Automatically refreshed every Tuesday via the Weekly Current Events Trivia automation
 * and pushed to a review branch (`trivia/current-events-YYYY-MM-DD`).
 */
export const CURRENT_EVENTS_META: CurrentEventsMeta = {
  updatedAt: '2026-12-08',
  weekOf: 'Week of Dec 1–8, 2026',
  headlineSummary:
    'AfD wins Saxony-Anhalt premiership, Roman Telescope’s first images, Europa Clipper’s Earth flyby, Verstappen wins in Abu Dhabi, Pantone’s Aqua Splash & more.',
};

export const CURRENT_EVENTS_QUESTIONS: StaticQuestionSeed[] = [
  {
    id: 'cur-2026-12-08-01',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'GERMAN POLITICS · DEC 2026',
    prompt:
      'On December 8, 2026, Ulrich Siegmund became the first far-right politician since World War II elected to lead a German state government after winning the premiership of which state?',
    answer: 'Saxony-Anhalt',
    aliases: ['Sachsen-Anhalt'],
    distractors: ['Bavaria', 'Thuringia', 'Brandenburg'],
    explanation:
      'AfD politician Ulrich Siegmund won 44 votes in the second round of voting in Magdeburg, breaking Germany’s long-standing mainstream political "firewall" against the far-right party.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-02',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'WORLD DIPLOMACY · DEC 2026',
    prompt:
      'On December 7, 2026, Ukrainian President Volodymyr Zelenskyy addressed the Fifth Parliamentary Summit of the International Crimea Platform and spoke at Chatham House in which European capital?',
    answer: 'London',
    distractors: ['Paris', 'Berlin', 'Brussels'],
    explanation:
      'Hosted by the UK Parliament in London, the summit drew nearly 80 parliamentary delegations as UK Prime Minister Andy Burnham pledged additional Storm Shadow cruise missiles for Ukraine.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-03',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'EUROPEAN POLITICS · DEC 2026',
    prompt:
      'On December 8, 2026, the center-right European People’s Party (EPP) Political Assembly voted unanimously to suspend the ruling party of which Balkan nation for 12 months?',
    answer: 'Serbia',
    aliases: ['Republic of Serbia'],
    distractors: ['Hungary', 'Croatia', 'Albania'],
    explanation:
      'The EPP suspended Serbia’s ruling Serbian Progressive Party (SNS) as an associate member over concerns regarding democratic backsliding, protest crackdowns, and ties with Russia.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-04',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'SPACE TELESCOPES · DEC 2026',
    prompt:
      'At the AGU annual meeting on December 7, 2026, NASA unveiled the first operational images—including a 10-gigapixel Milky Way mosaic—from which newly commissioned space telescope?',
    answer: 'Nancy Grace Roman Space Telescope',
    aliases: ['Roman Space Telescope', 'Nancy Grace Roman', 'Roman'],
    distractors: [
      'James Webb Space Telescope',
      'Vera C. Rubin Observatory',
      'Euclid Space Telescope',
    ],
    explanation:
      'Launched on August 30, 2026 to Lagrange Point 2, the Nancy Grace Roman Space Telescope also demonstrated a coronagraph capable of blocking over 99.9999% of a star’s light to help image exoplanets.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-05',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'PLANETARY SCIENCE · DEC 2026',
    prompt:
      'Passing within roughly 2,006 miles of Earth on December 3, 2026, NASA’s Europa Clipper used our planet’s gravity to slingshot toward which giant planet’s icy ocean moon?',
    answer: 'Jupiter',
    distractors: ['Saturn', 'Uranus', 'Neptune'],
    explanation:
      'Europa Clipper’s high-speed Earth gravity assist put NASA’s largest deep-space probe on course to reach the Jovian system in April 2030 to study Europa’s subsurface ocean.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-06',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'ASTRONOMY · DEC 2026',
    prompt:
      'Released by the European Space Agency on December 2, 2026, Data Release 4 from which star-mapping observatory cataloged 2.8 billion celestial objects and uncovered 23 new dormant black holes?',
    answer: 'Gaia',
    aliases: ['Gaia space telescope', 'ESA Gaia'],
    distractors: ['Hubble', 'Chandra', 'Planck'],
    explanation:
      'Spanning 400 terabytes and 1.5 trillion observations, Gaia DR4 delivered the mission’s first principal data trove on Milky Way structure, binary stars, and thousands of candidate exoplanets.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-07',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'SOLAR PHYSICS · DEC 2026',
    prompt:
      'Announced by Uppsala University researchers on December 8, 2026, advanced non-equilibrium atmospheric modeling revealed that the Sun contains 55% more of which precious metal than previously thought?',
    answer: 'Silver',
    distractors: ['Gold', 'Platinum', 'Palladium'],
    explanation:
      'The revised solar spectroscopy model resolved a decades-old discrepancy, bringing estimates of the Sun’s silver abundance in line with levels measured in primitive meteorites.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-08',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'FORMULA 1 · DEC 2026',
    prompt:
      'At the season-ending Abu Dhabi Grand Prix on December 6, 2026, which Red Bull Racing driver overtook Oscar Piastri on the penultimate lap to claim victory?',
    answer: 'Max Verstappen',
    aliases: ['Verstappen'],
    distractors: ['Andrea Kimi Antonelli', 'George Russell', 'Lando Norris'],
    explanation:
      'Using a late-race soft-tire charge, Max Verstappen passed both newly crowned champion Andrea Kimi Antonelli (3rd) and McLaren’s Oscar Piastri (2nd) to win at Yas Marina.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-09',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'COLLEGE FOOTBALL · DEC 2026',
    prompt:
      'In the final 12-team College Football Playoff rankings released on December 6, 2026, which 13–0 Big 12 champion earned the No. 2 overall seed as the nation’s lone undefeated FBS team?',
    answer: 'Utah',
    aliases: ['Utah Utes'],
    distractors: ['Georgia', 'Notre Dame', 'Wake Forest'],
    explanation:
      'Georgia (12–1) claimed the No. 1 seed, undefeated Utah (13–0) took No. 2, Notre Dame (11–1) landed at No. 3, and ACC champion Wake Forest (12–1) jumped to No. 4 for the final bye.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-10',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'NBA CUP · DEC 2026',
    prompt:
      'Which two Western Conference teams advanced from the December 4–5, 2026 NBA Cup quarterfinals to join Boston and Atlanta in the semifinals?',
    answer: 'San Antonio Spurs and Memphis Grizzlies',
    distractors: [
      'Dallas Mavericks and Portland Trail Blazers',
      'Denver Nuggets and Oklahoma City Thunder',
      'Los Angeles Lakers and Golden State Warriors',
    ],
    explanation:
      'In the single-elimination NBA Cup quarterfinals, San Antonio defeated Dallas and Memphis beat Portland in the West, while Boston topped Detroit and Atlanta eliminated Philadelphia.',
    typeable: false,
  },
  {
    id: 'cur-2026-12-08-11',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'AI STANDARDS · DEC 2026',
    prompt:
      'On December 7, 2026, OpenAI, Microsoft, Nvidia, and which productivity workspace company launched the "Interoperable Context" working group to make AI agent workflows portable across platforms?',
    answer: 'Notion',
    distractors: ['Slack', 'Atlassian', 'Figma'],
    explanation:
      'Building on open standards like the Model Context Protocol (MCP) and Agent Skills, the Interoperable Context initiative aims to prevent enterprise vendor lock-in for AI instructions and knowledge.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-12',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'TECH ACQUISITIONS · DEC 2026',
    prompt:
      'Expanding its push into physical AI and robotics simulation on December 7, 2026, chipmaker AMD announced the acquisition of which Warsaw-based simulation company?',
    answer: 'Robotec.ai',
    aliases: ['Robotec'],
    distractors: ['Covariant', 'Figure AI', 'Skydio'],
    explanation:
      'AMD’s acquisition of Robotec.ai combines physics-based digital twins and hardware-in-the-loop simulation with AMD Ryzen AI and Kria platforms to test autonomous systems before deployment.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-13',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'DESIGN & CULTURE · DEC 2026',
    prompt:
      'Announced on December 1, 2026, the Pantone Color Institute broke from recent soft neutrals by naming which luminous blue-green hue as its 2027 Color of the Year?',
    answer: 'Aqua Splash',
    aliases: ['PANTONE 14-4812', 'PANTONE 14-4812 Aqua Splash'],
    distractors: ['Cloud Dancer', 'Mocha Mousse', 'Electric Coral'],
    explanation:
      'Following 2025’s Mocha Mousse and 2026’s Cloud Dancer, PANTONE 14-4812 Aqua Splash was chosen to evoke refreshing water, fluidity, and ecological mindfulness.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-14',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'MUSIC · DEC 2026',
    prompt:
      'When Spotify Wrapped 2026 launched on December 2, which artist made history as Spotify’s Global Top Artist for a record fifth time while Djo’s "End of Beginning" took the top global song?',
    answer: 'Bad Bunny',
    distractors: ['Taylor Swift', 'The Weeknd', 'Sabrina Carpenter'],
    explanation:
      'Surpassing 19.5 billion streams in 2026, Bad Bunny claimed his fifth Global Top Artist crown and also topped the global album chart with "DeBÍ TiRAR MáS FOToS."',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-15',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'AWARDS SEASON · DEC 2026',
    prompt:
      'When the 84th Golden Globe nominations were announced on December 7, 2026, which Christopher Nolan historical epic led all films with nine nominations?',
    answer: 'The Odyssey',
    aliases: ['Odyssey'],
    distractors: ['Project Hail Mary', 'La Bola Negra', 'The Invite'],
    explanation:
      'The Odyssey led the Golden Globe film field ahead of La Bola Negra and The Invite (seven nominations each), while returning host Nikki Glaser earned a stand-up nomination and Sylvester Stallone was named Cecil B. DeMille Award honoree.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-16',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'FILM CRITICS · DEC 2026',
    prompt:
      'Announced on December 1, 2026, Nathan Fielder’s "You Can See Everything" made history at the 92nd New York Film Critics Circle Awards by becoming the first non-fiction film to win which top category?',
    answer: 'Best Film',
    aliases: ['Best Picture'],
    distractors: ['Best Documentary', 'Best First Film', 'Best Screenplay'],
    explanation:
      'You Can See Everything won Best Film at the NYFCC Awards—marking the first time a documentary claimed the group’s top prize—and helped earn Nathan Fielder TIME’s 2026 Entertainer of the Year.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-17',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'NATIONAL BOARD OF REVIEW · DEC 2026',
    prompt:
      'Named Best Film and Best Director (Phil Lord and Christopher Miller) by the National Board of Review on December 2, 2026, which sci-fi film adapted from Andy Weir’s novel also won Best Adapted Screenplay?',
    answer: 'Project Hail Mary',
    distractors: ['The Odyssey', 'Blade Runner 2099', 'Wild Horse Nine'],
    explanation:
      'Written for the screen by Drew Goddard from Andy Weir’s bestselling novel, Project Hail Mary swept major National Board of Review honors ahead of the Golden Globes.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-18',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'CONSUMER AI · DEC 2026',
    prompt:
      'Expanding its personal AI assistant Muse to the European Union and Apple CarPlay on December 7, 2026, Meta also introduced what $299 pocketable hardware companion?',
    answer: 'Muse Charm',
    aliases: ['Charm'],
    distractors: ['Ray-Ban Display', 'Meta Pin', 'Horizon Orb'],
    explanation:
      'Powered by Meta’s Muse Spark model, the Muse AI agent rolled out across the EU alongside CarPlay voice integration and the $299 Muse Charm wearable hardware device.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-19',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'PLANETARY SCIENCE · DEC 2026',
    prompt:
      'Published in Science Advances on December 8, 2026, researchers showed that freezing and fragmentation inside cryovolcanic plumes on which moon of Saturn naturally concentrates organic molecules into ice grains?',
    answer: 'Enceladus',
    distractors: ['Titan', 'Mimas', 'Iapetus'],
    explanation:
      'As ocean droplets shoot through Enceladus’s "tiger stripe" icy fractures, freezing concentrates salts and organics into distinct grains, improving odds for future life-detection missions.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-08-20',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'WORLD DIPLOMACY · DEC 2026',
    prompt:
      'On December 8, 2026, Chinese President Xi Jinping hosted which European Union country’s prime minister, Donald Tusk, in Beijing to mark 10 years of their comprehensive strategic partnership?',
    answer: 'Poland',
    aliases: ['Republic of Poland'],
    distractors: ['Germany', 'France', 'Finland'],
    explanation:
      'Meeting at the Great Hall of the People, Xi Jinping and Polish Prime Minister Donald Tusk discussed bilateral trade, green transitions, and broader China–Europe relations.',
    typeable: true,
  },
];

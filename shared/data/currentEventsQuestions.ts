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
  updatedAt: '2026-12-22',
  weekOf: 'Week of Dec 15–22, 2026',
  headlineSummary:
    'Congress overrides Epstein veto, EU names next ECB chief, ESA & Starship milestones, "Dunesday" box office record, PSG & CFP upsets & more.',
};

export const CURRENT_EVENTS_QUESTIONS: StaticQuestionSeed[] = [
  {
    id: 'cur-2026-12-22-01',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'US POLITICS · DEC 2026',
    prompt:
      'On December 17, 2026, Congress overwhelmingly voted (415–5 in the House, 98–1 in the Senate) to override President Donald Trump’s veto of legislation mandating the release of federal files concerning whom?',
    answer: 'Jeffrey Epstein',
    aliases: ['Epstein'],
    distractors: ['John F. Kennedy', 'Edward Snowden', 'Julian Assange'],
    explanation:
      'The bipartisan override enacted H.R. 185, the Epstein Files Transparency Act II, into law without the president’s signature.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-02',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'EUROPEAN ECONOMY · DEC 2026',
    prompt:
      'At the December 16, 2026 EU summit in Brussels, former Bank of Spain governor Pablo Hernández de Cos was appointed to succeed Christine Lagarde as president of which institution?',
    answer: 'European Central Bank',
    aliases: ['ECB'],
    distractors: ['European Parliament', 'International Monetary Fund', 'World Trade Organization'],
    explanation:
      'Hernández de Cos will become the first Spaniard to lead the European Central Bank when his eight-year term begins in February 2027.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-03',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'GLOBAL DIPLOMACY · DEC 2026',
    prompt:
      'Which G20 member nation was the sole holdout that refused to endorse the Doral Declaration at the conclusion of the 2026 G20 Miami Summit on December 15?',
    answer: 'Brazil',
    distractors: ['France', 'India', 'Germany'],
    explanation:
      'Hosted at Trump National Doral Miami, the summit produced the non-binding Doral Declaration on growth, energy security, and AI, which Brazil declined to back.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-04',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'WORLD DIPLOMACY · DEC 2026',
    prompt:
      'Which newly sworn-in Israeli prime minister made his first overseas trip on December 22, 2026, meeting President Donald Trump at Mar-a-Lago in Florida?',
    answer: 'Gadi Eisenkot',
    aliases: ['Eisenkot'],
    distractors: ['Benny Gantz', 'Yair Lapid', 'Naftali Bennett'],
    explanation:
      'Taking office earlier in December after Benjamin Netanyahu’s ouster, Eisenkot traveled to Florida to discuss Iran, Gaza, and U.S.–Israel relations.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-05',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'TECH POLICY · DEC 2026',
    prompt:
      'Passed 331–0 by the U.S. House on December 21, 2026, the Export Controls Modernization Act mandates which anti-smuggling safeguard on exported advanced AI chips?',
    answer: 'Location verification',
    distractors: ['Open-source weights', 'Solar-powered cooling', 'Biometric user locks'],
    explanation:
      'Incorporating the Chip Security Act, the bill requires location-tracking mechanisms on high-end U.S. AI processors to deter diversion to restricted markets.',
    typeable: false,
  },
  {
    id: 'cur-2026-12-22-06',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'ARTIFICIAL INTELLIGENCE · DEC 2026',
    prompt:
      'Which AI interpretability and safety startup — embedded with labs like OpenAI to inspect neural network internals — announced a $200 million Series C round at a $2.1 billion valuation on December 15, 2026?',
    answer: 'Goodfire',
    distractors: ['Scale AI', 'Perplexity', 'Hugging Face'],
    explanation:
      'Led by NEA, Goodfire’s $200 million round highlighted growing investment in mechanistic interpretability tools that monitor internal model behavior.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-07',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'CONSUMER TECH · DEC 2026',
    prompt:
      'In mid-December 2026, Google rolled out a dedicated "Agent" tab in the consumer Gemini app across the U.S., Canada, Australia, and South Korea to handle what kind of capability?',
    answer: 'Background multi-step tasks',
    distractors: ['Cryptocurrency mining', 'Satellite phone calling', '3D hologram printing'],
    explanation:
      'Running inside hardware-isolated virtual machines, the Gemini Agent tab executes asynchronous multi-step web errands, email triage, and scheduling.',
    typeable: false,
  },
  {
    id: 'cur-2026-12-22-08',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'SPACE POLICY · DEC 2026',
    prompt:
      'In which European capital did all 23 member states of the European Space Agency unanimously vote on December 15, 2026, to jump-start Europe’s own autonomous human spaceflight program?',
    answer: 'Rome',
    distractors: ['Paris', 'Berlin', 'Madrid'],
    explanation:
      'At ESA’s Intermediate Ministerial Meeting (IMM26) in Rome, member nations approved initial funding to study European crew capsules and independent launch systems.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-09',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'SPACEFLIGHT · DEC 2026',
    prompt:
      'On December 21, 2026, the SpaceX Crew-13 Dragon capsule "Grace" relocated to a different International Space Station docking port to clear the forward port for which upcoming spacecraft?',
    answer: 'Boeing Starliner-1',
    aliases: ['Starliner-1', 'Starliner', 'Boeing Starliner'],
    distractors: ['Orion Artemis III', 'Blue Origin New Glenn', 'Sierra Space Dream Chaser'],
    explanation:
      'Four Crew-13 astronauts rode Dragon Grace from Harmony’s forward port to its space-facing zenith port ahead of Starliner-1’s planned January 2027 arrival.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-10',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'ASTRONOMY · DEC 2026',
    prompt:
      'Arriving right after the December 21, 2026 winter solstice as the closest full moon to Earth in eight years, what is the traditional name of December’s full supermoon?',
    answer: 'Cold Moon',
    aliases: ['Full Cold Moon', 'Cold Supermoon'],
    distractors: ['Snow Moon', 'Wolf Moon', 'Hunter’s Moon'],
    explanation:
      'Peaking roughly 221,667 miles from Earth on December 23, 2026, the Cold Moon became the nearest and brightest full moon since January 2018.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-11',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'WORLD FOOTBALL · DEC 2026',
    prompt:
      'Which French football club defeated South Africa’s Mamelodi Sundowns 2–0 in Qatar on December 16, 2026, to capture its second consecutive FIFA Intercontinental Cup title?',
    answer: 'Paris Saint-Germain',
    aliases: ['PSG'],
    distractors: ['Real Madrid', 'Olympique Marseille', 'AS Monaco'],
    explanation:
      'Goals from Ferran Torres and Quentin Ndjantou lifted Luis Enrique’s Paris Saint-Germain to victory at Ahmad bin Ali Stadium in Al Rayyan.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-12',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'COLLEGE FOOTBALL · DEC 2026',
    prompt:
      'In the opening game of the College Football Playoff First Round on December 18, 2026, No. 8 BYU earned its first-ever CFP victory by eliminating which defending national champion 31–21?',
    answer: 'Indiana',
    aliases: ['Indiana Hoosiers', 'Hoosiers'],
    distractors: ['Ohio State', 'Georgia', 'Alabama'],
    explanation:
      'Playing in Provo, Utah, BYU knocked off reigning champion Indiana to advance in the 2026–27 College Football Playoff bracket.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-13',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'NFL · DEC 2026',
    prompt:
      'On December 20, 2026, the Pittsburgh Steelers played to a 13–13 overtime draw — the very first tie in the history of their storied rivalry — against which AFC North opponent?',
    answer: 'Baltimore Ravens',
    aliases: ['Ravens', 'Baltimore'],
    distractors: ['Cleveland Browns', 'Cincinnati Bengals', 'Kansas City Chiefs'],
    explanation:
      'The low-scoring deadlock at Acrisure Stadium moved Baltimore to 4–9–1 and officially eliminated the Ravens from 2026 playoff contention.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-14',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'BOX OFFICE · DEC 2026',
    prompt:
      'Dubbed "Dunesday" alongside "Dune: Part Three," which Marvel blockbuster shattered the all-time North American opening weekend box office record with $365 million on December 18–20, 2026?',
    answer: 'Avengers: Doomsday',
    distractors: ['Spider-Man: Brand New Day', 'Captain America: Secret Empire', 'X-Men: Extinction'],
    explanation:
      'Featuring Robert Downey Jr. as Doctor Doom, "Avengers: Doomsday" topped "Spider-Man: Brand New Day" ($360M) while lifting combined weekend grosses past $462 million.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-15',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'MUSIC CHARTS · DEC 2026',
    prompt:
      'On the December 19, 2026 Billboard Hot 100, holiday songs filled the entire Top 14 earlier in the season than ever before — which Wham! classic ranked at No. 2 behind Mariah Carey?',
    answer: 'Last Christmas',
    distractors: ['Jingle Bell Rock', 'Rockin’ Around the Christmas Tree', 'Wonderful Christmastime'],
    explanation:
      'Led by Mariah Carey’s "All I Want for Christmas Is You" at No. 1 and Wham!’s "Last Christmas" at No. 2, festive tracks swept spots 1–14 on the mid-December chart.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-16',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'US COURTS & ENERGY · DEC 2026',
    prompt:
      'On December 18, 2026, U.S. District Judge Rita Lin ruled that the Energy Department violated the Equal Protection Clause and ordered it to reinstate a $1.2 billion clean hydrogen grant in which state?',
    answer: 'California',
    distractors: ['Texas', 'New York', 'Illinois'],
    explanation:
      'Judge Lin ordered the DOE to restore $1.2 billion for California’s ARCHES hydrogen hub plus 11 University of California clean-energy grants.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-17',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'EUROPEAN INTEGRATION · DEC 2026',
    prompt:
      'At a December 18, 2026 accession conference in Brussels, which nation officially opened its final two negotiating clusters to unlock all six European Union membership tracks?',
    answer: 'Ukraine',
    distractors: ['Moldova', 'Georgia', 'Serbia'],
    explanation:
      'With unanimous backing from all 27 EU member states, Ukraine opened Clusters 4 and 5, covering all 33 accession chapters.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-18',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'SPACEFLIGHT · DEC 2026',
    prompt:
      'Launched from Starbase, Texas on December 21, 2026, SpaceX’s Starship Flight 16 deployed 24 Starlink V3 satellites and achieved a "Mechazilla" tower catch of which rocket stage?',
    answer: 'Super Heavy booster',
    aliases: ['Super Heavy', 'Booster 23'],
    distractors: ['Falcon 9 first stage', 'Falcon Heavy center core', 'Dragon trunk module'],
    explanation:
      'Mechazilla’s chopstick arms caught the Version 3 Super Heavy booster roughly 6.5 minutes after liftoff — SpaceX’s first successful booster catch since March 2025.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-19',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'COLLEGE FOOTBALL · DEC 2026',
    prompt:
      'Which college football team survived a December 19, 2026 College Football Playoff First Round thriller by defeating Texas Tech 35–33 in double overtime?',
    answer: 'Miami',
    aliases: ['Miami Hurricanes', 'Hurricanes', 'Miami (FL)'],
    distractors: ['Texas', 'Tennessee', 'Boise State'],
    explanation:
      'At Hard Rock Stadium, No. 7 Miami forced overtime with a late field goal before sealing the 35–33 double-overtime win over No. 10 Texas Tech on a two-point conversion.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-22-20',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'TELEVISION · DEC 2026',
    prompt:
      'On December 19, 2026, which streaming service led the Television Critics Association’s "20 Best Shows of the Year" list with five honored series, including "Slow Horses" and "Shrinking"?',
    answer: 'Apple TV',
    aliases: ['Apple TV+'],
    distractors: ['Netflix', 'HBO Max', 'Hulu'],
    explanation:
      'Apple TV topped all networks and platforms in the TCA’s year-end poll of over 230 critics, also earning nods for "Widow’s Bay," "Margo’s Got Money Troubles," and "Maximum Pleasure Guaranteed."',
    typeable: true,
  },
];

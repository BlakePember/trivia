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
  updatedAt: '2026-12-17',
  weekOf: 'Week of Dec 10–17, 2026',
  headlineSummary:
    'Congress overrides Trump’s Epstein files veto, Israel swears in PM Gadi Eisenkot, TIME names Dario Amodei Person of the Year, asteroid Bennu yields triphosphate, Celtics win NBA Cup & more.',
};

export const CURRENT_EVENTS_QUESTIONS: StaticQuestionSeed[] = [
  {
    id: 'cur-2026-12-17-01',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'U.S. POLITICS · DEC 2026',
    prompt:
      'On December 17, 2026, the U.S. House (415–5) and Senate (98–1) enacted the Epstein Files Transparency Act II into law by accomplishing what rare constitutional feat?',
    answer: 'Overriding a presidential veto',
    distractors: [
      'Invoking the 25th Amendment',
      'Ratifying a constitutional amendment',
      'Passing a balanced budget resolution',
    ],
    explanation:
      'Both chambers cleared the two-thirds threshold just hours after President Donald Trump’s veto, marking the first veto override of his second term.',
    typeable: false,
  },
  {
    id: 'cur-2026-12-17-02',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'WORLD POLITICS · DEC 2026',
    prompt:
      'Sworn in on December 10, 2026, after winning a 58–50 Knesset confidence vote, which retired general and Yashar party leader succeeded Benjamin Netanyahu as Prime Minister of Israel?',
    answer: 'Gadi Eisenkot',
    aliases: ['Eisenkot'],
    distractors: ['Benny Gantz', 'Yair Lapid', 'Naftali Bennett'],
    explanation:
      'Former IDF Chief of Staff Gadi Eisenkot became Israel’s 15th prime minister at the head of a minority coalition, ending Netanyahu’s latest term in office.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-03',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'UK POLITICS · DEC 2026',
    prompt:
      'In a December 17, 2026 House of Commons address, British Prime Minister Andy Burnham pledged to abolish which centuries-old unelected chamber and replace it with an elected Senate?',
    answer: 'House of Lords',
    aliases: ['The House of Lords'],
    distractors: ['House of Commons', 'Privy Council', 'Scottish Parliament'],
    explanation:
      'As part of his 10-year "Hope for Britain" plan, Burnham proposed replacing the 700-year-old House of Lords with an elected Senate of the Nations and Regions before 2030.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-04',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'TECH & AI · DEC 2026',
    prompt:
      'On December 10, 2026, TIME magazine named which Anthropic co-founder and CEO its 2026 Person of the Year?',
    answer: 'Dario Amodei',
    aliases: ['Amodei'],
    distractors: ['Sam Altman', 'Demis Hassabis', 'Jensen Huang'],
    explanation:
      'After honoring the "Architects of AI" collectively in 2025, TIME selected Dario Amodei individually for leading Anthropic and shaping global debate over AI risks and capabilities.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-05',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'TECH POLICY · DEC 2026',
    prompt:
      'At a contentious December 17, 2026 Senate Banking Committee hearing, U.S. Commerce Secretary Howard Lutnick faced bipartisan scrutiny over restricted AI chips from which company reaching China?',
    answer: 'Nvidia',
    distractors: ['AMD', 'Intel', 'Qualcomm'],
    explanation:
      'Lawmakers grilled Lutnick over export-control enforcement after reports that billions of dollars in restricted Nvidia Blackwell chips were diverted to China through overseas intermediaries.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-06',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'SPACE SCIENCE · DEC 2026',
    prompt:
      'Published in Nature Astronomy on December 11, 2026, analyses of asteroid Bennu samples detected triphosphate—the three-phosphate chain essential to which cellular energy molecule?',
    answer: 'ATP',
    aliases: ['Adenosine triphosphate'],
    distractors: ['Hemoglobin', 'Insulin', 'Collagen'],
    explanation:
      'NASA’s OSIRIS-REx samples from Bennu revealed extraterrestrial triphosphate alongside previously found adenine and ribose, completing the abiotic building-block kit for adenosine triphosphate (ATP).',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-07',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'SPACE EXPLORATION · DEC 2026',
    prompt:
      'In a December 16, 2026 Nature study, NASA’s OSIRIS-APEX spacecraft benchmarked exoplanet water detection by spotting sunlight glinting off Earth’s oceans while en route to which asteroid?',
    answer: 'Apophis',
    aliases: ['99942 Apophis', 'Asteroid Apophis'],
    distractors: ['Bennu', 'Psyche', 'Ryugu'],
    explanation:
      'Rebranded from OSIRIS-REx to OSIRIS-APEX, the probe observed Earth’s "ocean glint" during a gravity-assist flyby on its journey to rendezvous with near-Earth asteroid Apophis.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-08',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'ASTRONOMY · DEC 2026',
    prompt:
      'Peaking overnight on December 13–14, 2026 under dark skies, the annual Geminid meteor shower is unusual because its debris comes not from a comet, but from which rocky asteroid?',
    answer: '3200 Phaethon',
    aliases: ['Phaethon'],
    distractors: ['4 Vesta', '433 Eros', '16 Psyche'],
    explanation:
      'Unlike most major meteor showers spawned by icy comets, the Geminids originate from rocky asteroid 3200 Phaethon, whose dusty trail produced crisp displays beside a waxing crescent moon.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-09',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'COLLEGE FOOTBALL · DEC 2026',
    prompt:
      'On December 12, 2026, which Ohio State wide receiver won the 92nd Heisman Trophy after appearing on a record 96.35% of ballots?',
    answer: 'Jeremiah Smith',
    distractors: ['Devon Dampier', 'Gio Lopez', 'Darian Mensah'],
    explanation:
      'Jeremiah Smith led the FBS with 1,572 receiving yards and 20 touchdowns, becoming the sixth full-time wide receiver to win the Heisman and tying Ohio State with USC for eight winners.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-10',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'BASKETBALL · DEC 2026',
    prompt:
      'On December 11, 2026, the Boston Celtics defeated the San Antonio Spurs 94–84 to capture the NBA Cup in a final moved from Las Vegas to which historic arena in Indianapolis?',
    answer: 'Hinkle Fieldhouse',
    aliases: ['Hinkle'],
    distractors: ['Allen Fieldhouse', 'Cameron Indoor Stadium', 'Assembly Hall'],
    explanation:
      'Butler University’s historic Hinkle Fieldhouse hosted the fourth NBA Cup championship game, where MVP Jayson Tatum’s 14 points, 18 rebounds, and 7 assists lifted Boston past San Antonio.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-11',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'CHESS · DEC 2026',
    prompt:
      'With a Game 13 draw on December 10, 2026 in Geneva, 21-year-old grandmaster Javokhir Sindarov defeated Gukesh Dommaraju 7.5–5.5 to become the first classical World Chess Champion from which country?',
    answer: 'Uzbekistan',
    distractors: ['Kazakhstan', 'Azerbaijan', 'Armenia'],
    explanation:
      'Sindarov became the 19th undisputed World Chess Champion and the second-youngest in history—trailing only Gukesh himself—in the youngest title match ever played.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-12',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'WORLD FOOTBALL · DEC 2026',
    prompt:
      'At its December 16, 2026 meeting in Doha, Qatar, the FIFA Council rejected a 64-team proposal and locked in how many teams for the centenary 2030 Men’s FIFA World Cup?',
    answer: '48 teams',
    aliases: ['48'],
    distractors: ['32 teams', '40 teams', '56 teams'],
    explanation:
      'FIFA kept the 48-team format introduced in 2026 while confirming automatic qualification for all six 2030 host nations: Morocco, Portugal, Spain, Argentina, Paraguay, and Uruguay.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-13',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'GAMING · DEC 2026',
    prompt:
      'At The Game Awards 2026 in Los Angeles on December 10, 2026, which blockbuster Rockstar Games title swept eight trophies including Game of the Year?',
    answer: 'Grand Theft Auto VI',
    aliases: ['GTA VI', 'GTA 6', 'Grand Theft Auto 6'],
    distractors: ['The Witcher IV', 'Death Stranding 2', 'Metroid Prime 4'],
    explanation:
      'Grand Theft Auto VI dominated the ceremony with eight wins from nine nominations, including Game of the Year, Best Game Direction, Best Narrative, and Best Performance for Manni L. Perez.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-14',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'MOVIES · DEC 2026',
    prompt:
      'Movie fans dubbed mid-December 2026’s double-feature theatrical clash "Dunesday" as Dune: Part Three opened alongside which Marvel blockbuster?',
    answer: 'Avengers: Doomsday',
    aliases: ['Doomsday'],
    distractors: [
      'Spider-Man: Brand New Day',
      'Fantastic Four: First Steps',
      'X-Men: Apocalypse',
    ],
    explanation:
      'Both Dune: Part Three and Avengers: Doomsday hit theaters in a simultaneous December 18, 2026 release (with December 17 previews), fueling "Barbenheimer"-style marathon screenings.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-15',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'OSCARS · DEC 2026',
    prompt:
      'When the Academy unveiled the 99th Oscars shortlists across 12 categories on December 15, 2026, which Christopher Nolan epic led all films with seven shortlist appearances?',
    answer: 'The Odyssey',
    aliases: ['Odyssey'],
    distractors: ['Dune: Part Three', 'Project Hail Mary', 'The Drama'],
    explanation:
      'The Odyssey topped the initial Oscar shortlists with seven mentions—including Cinematography, Visual Effects, Sound, and Original Score—ahead of Dune: Part Three’s five.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-16',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'easy',
    promptLabel: 'CLUB FOOTBALL · DEC 2026',
    prompt:
      'On December 16, 2026 in Qatar, which European football club defeated South Africa’s Mamelodi Sundowns 2–0 to win the 2026 FIFA Intercontinental Cup?',
    answer: 'Paris Saint-Germain',
    aliases: ['PSG'],
    distractors: ['Real Madrid', 'Liverpool', 'Bayern Munich'],
    explanation:
      'Goals from Ferran Torres and Quentin Ndjantou at Ahmad bin Ali Stadium in Al Rayyan lifted Paris Saint-Germain to the 2026 FIFA Intercontinental Cup trophy.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-17',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'BANKING & AI · DEC 2026',
    prompt:
      'Citing liability and fraud risks from autonomous tools "going astray," which London-headquartered global bank moved in mid-December 2026 to block third-party AI agents from accessing customer accounts?',
    answer: 'HSBC',
    distractors: ['Barclays', 'Standard Chartered', 'Lloyds Bank'],
    explanation:
      'HSBC barred external AI assistants from initiating payments, transfers, or account changes, warning that automated agents must meet strict identity and liability safeguards first.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-18',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'hard',
    promptLabel: 'BADMINTON · DEC 2026',
    prompt:
      'Hosted from December 9 to 13, 2026, which Chinese city staged the BWF World Tour Finals where Anders Antonsen and Wang Zhiyi captured the singles titles?',
    answer: 'Hangzhou',
    distractors: ['Shanghai', 'Shenzhen', 'Guangzhou'],
    explanation:
      'At the Hangzhou Olympic Sports Centre Gymnasium, Denmark’s Anders Antonsen won men’s singles and China’s Wang Zhiyi took women’s singles to close the 2026 BWF season.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-19',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'SPACE TELESCOPES · DEC 2026',
    prompt:
      'On December 16, 2026, NASA unveiled a Hubble Space Telescope image of an "ocean of stars" in the Milky Way’s galactic bulge to lay groundwork for which newly commissioned space telescope?',
    answer: 'Nancy Grace Roman Space Telescope',
    aliases: ['Roman Space Telescope', 'Roman', 'Nancy Grace Roman'],
    distractors: ['Vera C. Rubin Observatory', 'Euclid Space Telescope', 'SPHEREx'],
    explanation:
      'Hubble’s high-resolution survey of the crowded Milky Way bulge helps astronomers interpret wide-field data from the Nancy Grace Roman Space Telescope, which reached L2 in December 2026.',
    typeable: true,
  },
  {
    id: 'cur-2026-12-17-20',
    category: 'current-events',
    quizId: 'cur-weekly',
    difficulty: 'medium',
    promptLabel: 'GLOBAL CULTURE · DEC 2026',
    prompt:
      'On December 10, 2026, Nobel Prize ceremonies in Stockholm and Oslo marked which milestone anniversary of the very first Nobel Prizes awarded in 1901?',
    answer: '125th anniversary',
    aliases: ['125th', '125 years', '125'],
    distractors: ['100th anniversary', '120th anniversary', '150th anniversary'],
    explanation:
      'First presented on December 10, 1901, the Nobel Prizes celebrated their 125th anniversary in 2026 across Stockholm and Oslo.',
    typeable: true,
  },
];

// All site copy lives here. "[TO CONFIRM]" is highlighted on the page until removed.

/** Form URL or "mailto:..." address. While empty, the page says registration is not open. */
// PLACEHOLDER: replace before launch, then remove the "[TO CONFIRM]" note in `register` below.
export const registerUrl = 'https://example.com/shine-register'

export const register = {
  title: 'For parents and guardians',
  body: 'SHINE is for ages 14 to 17, so we ask a parent or guardian to register. Leave your details and we will contact you about the next steps.',
  student: 'Are you a student? Show this page to your parent or guardian.',
  button: 'Register as a parent or guardian',
  note: 'Placeholder link. [TO CONFIRM]',
}

// Photos are placeholders from Unsplash, stored in public/images. Swap a file or change its name here.

/** Pages, clockwise from the top of the wheel. `lines` is the name, split to fit the wheel's centre. */
export const destinations = [
  { id: 'about', lines: ['What is', 'SHINE?'], image: 'glass', lead: 'A first step into working life, while you are still at school.' },
  { id: 'gain', lines: ["What you'll", 'gain'], image: 'laptop', lead: 'Four things to take with you when the internship ends.' },
  { id: 'case', lines: ['A case', 'to crack'], image: 'meeting', lead: 'Business schools teach with real dilemmas. Try a short one yourself.' },
  { id: 'work', lines: ['Where you', 'could work'], image: 'solar', lead: 'Explore the sectors and the companies that host students.' },
  { id: 'fit', lines: ['Is it', 'for me?'], image: 'students', lead: 'Answers for students, and for the parents reading over their shoulder.' },
  { id: 'register', lines: ['Register your', 'interest'], image: 'paper', lead: 'It starts with a parent or guardian.' },
]

export const hero = {
  title: 'Learn by doing the work.',
  intro: 'An internship programme for ages 14 to 17, and for the families, schools and companies behind them.',
  image: 'dubai',
}

export const about = [
  {
    label: 'The programme',
    image: 'talk',
    title: 'An internship for ages 14 to 17',
    body: 'SHINE is a competitive youth internship programme. It gives you hands-on experience in the workplace and the skills to enter the workforce.',
  },
  {
    label: 'The month',
    image: 'desk',
    title: 'One month inside a real company',
    body: 'A one-month summer internship in the UAE for more than 30 students, hosted by 10 companies. [TO CONFIRM]',
  },
  {
    label: 'The sectors',
    image: 'produce',
    title: 'Three sectors that matter here',
    body: 'Placements are in sustainability, food security, and tech and innovation. [TO CONFIRM]',
  },
  {
    label: 'Who runs it',
    image: 'dubai2',
    title: 'Backed by an alumni network',
    body: 'SHINE is a programme of the HBS Club of the GCC, a non-profit formed by Harvard Business School alumni in the region.',
  },
]

export const gain = {
  cards: [
    { front: 'Skills for work', image: 'paper', back: 'Develop the key skills you need to enter the workforce and start a path into the private sector.' },
    { front: 'Hands-on experience', image: 'team', back: 'Learn in a real workplace, not only in a classroom.' },
    { front: 'A network', image: 'students', back: 'Meet people who already work in the field you are interested in.' },
    { front: 'A clearer direction', image: 'road', back: 'Get a deeper understanding of the opportunities available to you.' },
  ],
}

export const caseStudy = {
  setting: 'A fictional case',
  title: 'The number that looks wrong',
  story:
    'It is your second week at a food distribution company. Your manager presents to a client in one hour. Checking the slides, you notice that a key delivery figure does not match the spreadsheet. You think it is a mistake, but you are not certain.',
  question: 'What do you do?',
  choices: [
    {
      label: 'Tell your manager now',
      result: 'Your manager stops to check. The figure is wrong, and there is just enough time to fix it. They ask how sure you were, and you admit you had not checked the source.',
      discuss: 'How certain should you be before you interrupt someone under pressure?',
    },
    {
      label: 'Check with a teammate first',
      result: 'Your teammate explains that the spreadsheet was updated this morning. You now know the slide is out of date, but 25 minutes have gone and your manager is already on a call.',
      discuss: 'When is it worth trading time for certainty?',
    },
    {
      label: 'Correct the slide yourself',
      result: 'The new figure is right, but nobody told your manager. In the meeting they quote the old number from memory while the slide shows another.',
      discuss: 'If you fix the problem but nobody knows, is it fixed?',
    },
  ],
}

export const sectors = ['Sustainability', 'Food Security', 'Tech & Innovation'] as const

export const placements: { sector: (typeof sectors)[number]; image: string; company: string; role: string }[] = [
  { sector: 'Sustainability', image: 'solar', company: 'Host company [TO CONFIRM]', role: 'What students work on here goes in this space.' },
  { sector: 'Food Security', image: 'produce', company: 'Host company [TO CONFIRM]', role: 'What students work on here goes in this space.' },
  { sector: 'Tech & Innovation', image: 'circuit', company: 'Host company [TO CONFIRM]', role: 'What students work on here goes in this space.' },
]

export const faqs = [
  { q: 'Who can take part?', a: 'Young people aged 14 to 17. Places are competitive. School year, nationality or residency rules: [TO CONFIRM]' },
  { q: 'What do parents need to know?', a: 'Parental consent, supervision, working hours and safeguarding contact. [TO CONFIRM]' },
  { q: 'When does it run?', a: 'Summer, for one month. Exact dates: [TO CONFIRM]' },
  { q: 'Does it cost anything, or is it paid?', a: 'Fees, stipend, travel and housing. [TO CONFIRM]' },
  { q: 'Do I get a certificate?', a: 'Any certificate or recognition. [TO CONFIRM]' },
  { q: 'Do I need experience?', a: 'What host companies expect on day one. [TO CONFIRM]' },
]

export const stories = [
  { name: 'Student name [TO CONFIRM]', image: 'office', summary: 'Placement and year', body: 'The full story goes here, in the student’s own words and published with their permission and a parent’s.' },
  { name: 'Student name [TO CONFIRM]', image: 'plant', summary: 'Placement and year', body: 'The full story goes here, in the student’s own words and published with their permission and a parent’s.' },
]

/** PLACEHOLDER: where schools, companies and partners get in touch. */
export const contactUrl = 'https://example.com/shine-contact'

/** One page per audience, at /for/<id>. */
export const audiences = [
  {
    id: 'students', label: 'Students', image: 'students',
    title: 'Find out what work is really like',
    lead: 'Real tasks, real colleagues, and a head start on deciding what comes next.',
    points: [
      { title: 'Try a field you are curious about', body: 'See the opportunities open to you before you choose a path.' },
      { title: 'Build skills by using them', body: 'Get hands-on experience in a workplace and learn what employers look for.' },
      { title: 'Meet people who can help', body: 'Start a network in the field you want to work in.' },
    ],
    action: 'Check if it is for you', to: '/fit',
  },
  {
    id: 'parents', label: 'Parents', image: 'family',
    title: 'Your child’s first step into work',
    lead: 'What your child would do, and what you need to know before they start.',
    points: [
      { title: 'What they gain', body: 'Workplace skills, hands-on experience and a clearer idea of where they want to go.' },
      { title: 'How they are looked after', body: 'Supervision, working hours, consent and a named contact. [TO CONFIRM]' },
      { title: 'What it involves', body: 'Dates, location, travel and any costs. [TO CONFIRM]' },
    ],
    action: 'Register your interest', to: '/register',
  },
  {
    id: 'schools', label: 'Schools', image: 'classroom',
    title: 'Connect the classroom to the workplace',
    lead: 'For schools, counsellors and educators who want more for their students aged 14 to 17.',
    points: [
      { title: 'Careers learning they can feel', body: 'Students see how what they study is used, inside a working company.' },
      { title: 'How your school can take part', body: 'Nominating students, timing and the school’s role. [TO CONFIRM]' },
      { title: 'What students bring back', body: 'New skills, new contacts and experience to share with their class.' },
    ],
    action: 'Talk to us about your school', to: contactUrl,
  },
  {
    id: 'companies', label: 'Companies', image: 'office',
    title: 'Meet the next generation early',
    lead: 'Host a student and show them what your industry has to offer.',
    points: [
      { title: 'Shape future talent', body: 'Introduce motivated young people to your field while they are still choosing one.' },
      { title: 'What hosting involves', body: 'Number of students, supervision and permits. [TO CONFIRM]' },
      { title: 'Which sectors', body: 'Sustainability, food security, and tech and innovation. [TO CONFIRM]' },
    ],
    action: 'Ask about hosting', to: contactUrl,
  },
  {
    id: 'partners', label: 'Partners', image: 'handshake',
    title: 'Help more young people get started',
    lead: 'For sponsors, foundations and public bodies investing in youth and skills.',
    points: [
      { title: 'A clear purpose', body: 'SHINE equips young people with the skills they need to enter the workforce.' },
      { title: 'Where support goes', body: 'Student places, training and programme costs. [TO CONFIRM]' },
      { title: 'How we report back', body: 'Numbers, outcomes and student feedback. [TO CONFIRM]' },
    ],
    action: 'Start a conversation', to: contactUrl,
  },
]

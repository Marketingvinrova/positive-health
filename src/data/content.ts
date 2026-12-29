import { Ambulance, BedDouble, BedSingle, Cpu, HeartHandshake, Hospital, Microscope, Pill, Scan, ShieldPlus, Siren, Syringe, type LucideIcon } from 'lucide-react'

export const highlights: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldPlus, title: 'Advanced Medical Care', text: 'Treatment guided by current clinical evidence' },
  { icon: Hospital, title: 'Multispeciality Departments', text: 'Ten specialities that share one record' },
  { icon: Cpu, title: 'Modern Technology', text: 'Imaging, theatres and lab on one site' },
  { icon: Siren, title: '24/7 Emergency', text: 'Doctors on site at every hour' },
  { icon: HeartHandshake, title: 'Patient-Centric Approach', text: 'Decisions made with you, not for you' },
]

/** `to` is where the visitor goes next, so each service leads somewhere useful. */
export const services = [
  {
    title: 'Outpatient consultations',
    text: 'See a specialist, have your tests and collect your medicines in one visit.',
    photo: '1758691462878-6edc3d3da1be',
    alt: 'A doctor and patient talking across a desk',
    cta: 'Book a consultation',
    to: '/appointment',
  },
  {
    title: 'Preventive health checks',
    text: 'A head-to-toe review with a doctor who explains what your results mean.',
    photo: '1758691462413-b07dee2933fe',
    alt: 'A doctor taking an older patient’s blood pressure',
    cta: 'See General Medicine',
    to: '/departments/general-medicine',
  },
  {
    title: 'Surgery and recovery',
    text: 'Planned operations with rehabilitation arranged before you are admitted.',
    photo: '1551601651-2a8555f1a136',
    alt: 'Two surgeons in blue gowns operating under theatre lights',
    cta: 'Meet our surgeons',
    to: '/doctors',
  },
  {
    title: 'Scans and laboratory tests',
    text: 'CT, MRI, ultrasound and blood tests, reported to your doctor directly.',
    photo: '1666214276389-393fb7dbc75c',
    alt: 'A clinician preparing a patient for a scan',
    cta: 'Explore our facilities',
    to: '/facilities',
  },
  {
    title: 'Physiotherapy and rehabilitation',
    text: 'One-to-one sessions that help you return to work, sport and daily life.',
    photo: '1706353399656-210cca727a33',
    alt: 'A physiotherapist helping a patient stretch an arm',
    cta: 'See Orthopaedics',
    to: '/departments/orthopaedics',
  },
  {
    title: 'Emergency and trauma',
    text: 'An emergency team, theatres and imaging that are ready day and night.',
    photo: '1579154491915-611e891d3a5b',
    alt: 'An emergency team working in an operating theatre',
    cta: 'See Emergency Care',
    to: '/departments/emergency-care',
  },
]

export interface Facility {
  title: string
  icon: LucideIcon
  photo: string
  alt: string
  short: string
  text: string
  points: string[]
}

export const facilities: Facility[] = [
  {
    title: 'Advanced ICU',
    icon: BedDouble,
    photo: '1778151270902-cb0ca572f2ee',
    alt: 'An intensive care bed with monitoring equipment',
    short: 'Close monitoring, bed by bed',
    text: 'Every intensive care bed has its own monitor, ventilation support and a nurse close by. Families receive an update from the medical team each day.',
    points: ['Continuous monitoring at each bed', 'Specialist cover day and night', 'A daily update for families'],
  },
  {
    title: 'Operation Theatre',
    icon: Syringe,
    photo: '1770836037330-9184ab261ed0',
    alt: 'A surgeon at work under bright theatre lights',
    short: 'Clean-air theatres for planned and urgent surgery',
    text: 'Our theatres have filtered clean air and dedicated anaesthetic rooms, with one always kept free for emergencies.',
    points: ['Filtered clean-air ventilation', 'Safety checklist before every operation', 'Recovery area next door'],
  },
  {
    title: 'Emergency Department',
    icon: Siren,
    photo: '1517120026326-d87759a7b63b',
    alt: 'Hospital staff moving equipment along a bright corridor',
    short: 'Open every hour of the year',
    text: 'Patients are assessed on arrival and the most urgent are seen first. Resuscitation bays, X-ray and CT are only steps away.',
    points: ['Assessment on arrival', 'Resuscitation bays', 'Imaging close at hand'],
  },
  {
    title: 'Diagnostic Laboratory',
    icon: Microscope,
    photo: '1562789233-495f52b583dd',
    alt: 'A laboratory scientist using a microscope',
    short: 'Results sent straight to your doctor',
    text: 'Samples are barcoded at the bedside or in clinic, tested on site and reported to the doctor who asked for them.',
    points: ['Barcoded samples', 'Blood, urine and tissue testing', 'Urgent samples given priority'],
  },
  {
    title: 'Radiology & Imaging',
    icon: Scan,
    photo: '1758206523747-69af03fb56e4',
    alt: 'A radiographer helping a patient into a CT scanner',
    short: 'CT, MRI, ultrasound and digital X-ray',
    text: 'A radiographer stays in contact throughout your scan. If enclosed spaces worry you, tell us when you book and we will plan around it.',
    points: ['CT, MRI, ultrasound and X-ray', 'Low-dose settings where suitable', 'Support for anxious patients'],
  },
  {
    title: 'Pharmacy',
    icon: Pill,
    photo: '1580281657527-47f249e8f4df',
    alt: 'A pharmacist choosing medicine from a shelf',
    short: 'Medicines explained before you leave',
    text: 'Pharmacists check every prescription against your allergies and other medicines, then explain how and when to take them.',
    points: ['Allergy and interaction checks', 'Clear written instructions', 'Open every day'],
  },
  {
    title: 'Patient Rooms',
    icon: BedSingle,
    photo: '1710698936989-500f359c6482',
    alt: 'A calm private hospital room with an armchair and bed',
    short: 'Calm private rooms with space for family',
    text: 'Rooms are quiet and softly lit, with an adjustable bed, a nurse call button and a comfortable chair for someone to stay with you.',
    points: ['Adjustable beds', 'Seating for a companion', 'Meals planned with a dietitian'],
  },
  {
    title: 'Ambulance Services',
    icon: Ambulance,
    photo: '1705264895993-c544cf74a0c7',
    alt: 'An ambulance driving through the city at night',
    short: 'Care that starts before you arrive',
    text: 'Our ambulances carry oxygen, a defibrillator and trained staff. The crew speaks to the emergency team on the way in, so they are ready for you.',
    points: ['Oxygen and defibrillator on board', 'Trained crew', 'Hospital alerted in advance'],
  },
]

export interface Article {
  slug: string
  title: string
  category: string
  date: string
  minutes: number
  photo: string
  alt: string
  short: string
  body: { heading?: string; text: string; list?: string[] }[]
}

/** General health information. Have a clinician review every article before launch. */
export const articles: Article[] = [
  {
    slug: 'know-your-heart-numbers',
    title: 'Four heart numbers worth knowing by heart',
    category: 'Heart health',
    date: '2026-12-14',
    minutes: 4,
    photo: '1530026405186-ed1f139313f8',
    alt: 'An anatomical model of the human heart',
    short: 'Blood pressure, cholesterol, blood sugar and waist size say a lot about your heart. Here is what each one means.',
    body: [
      { text: 'Heart disease often develops quietly. You can feel perfectly well while blood pressure or cholesterol climbs for years. That is why a few simple measurements are so useful: they show a problem while there is still plenty of time to act.' },
      { heading: 'Blood pressure', text: 'The top number is the pressure as your heart beats, and the bottom number is the pressure as it rests. For most adults, a reading around 120/80 mmHg is healthy. A single high reading is not a diagnosis, so your doctor will usually repeat it on another day or ask you to measure at home.' },
      { heading: 'Cholesterol', text: 'A lipid profile measures several types of cholesterol. LDL is the one that builds up in artery walls, so lower is generally better. The right target depends on your overall risk, which is why two people with the same result may get different advice.' },
      { heading: 'Blood sugar', text: 'Raised blood sugar damages blood vessels over time. An HbA1c test shows your average level over roughly the past three months, so it is not thrown off by what you ate yesterday.' },
      { heading: 'Waist size', text: 'Fat stored around the middle is more closely linked to heart disease than fat stored elsewhere. A useful rule of thumb is to keep your waist to less than half your height.' },
      { heading: 'What to do next', text: 'If you are not sure when these were last checked, ask for them at your next visit.', list: ['Adults should have blood pressure checked regularly, even when well', 'Start earlier if a parent or sibling had heart disease young', 'Write your results down so you can see the direction of travel'] },
    ],
  },
  {
    slug: 'walk-after-meals',
    title: 'The ten-minute walk that helps your blood sugar',
    category: 'Everyday wellness',
    date: '2026-12-02',
    minutes: 3,
    photo: '1476480862126-209bfaa8edc8',
    alt: 'A person in running shoes climbing stone steps',
    short: 'You do not need a gym or an hour to spare. A short stroll after eating is one of the easiest habits to keep.',
    body: [
      { text: 'After a meal, blood sugar rises as food is digested. Working muscles use some of that sugar for energy, so a gentle walk at that moment softens the peak. It is a small effect each time, but it adds up when it becomes routine.' },
      { heading: 'How to begin', text: 'Pick the meal that is easiest, often dinner, and walk for ten minutes afterwards at a pace where you can still talk. Do that for two weeks before adding anything else.' },
      { heading: 'Make it stick', text: 'Habits last when they are attached to something you already do.', list: ['Leave your shoes beside the door', 'Walk with someone, or call a friend', 'Use a corridor or stairs when the weather is poor'] },
      { heading: 'When to check first', text: 'If you use insulin or tablets that can lower blood sugar, have chest pain on exertion or have foot ulcers, speak with your doctor before changing your activity.' },
    ],
  },
  {
    slug: 'balanced-plate',
    title: 'What a balanced plate really looks like',
    category: 'Nutrition',
    date: '2026-11-20',
    minutes: 4,
    photo: '1512621776951-a57141f2eefd',
    alt: 'A bowl filled with vegetables, chickpeas and avocado',
    short: 'Forget counting every calorie. One simple picture works for almost any cuisine.',
    body: [
      { text: 'Most healthy-eating advice can be boiled down to one picture. Fill half your plate with vegetables and fruit, a quarter with whole grains and a quarter with protein. It works with rice and lentils as well as it does with pasta and fish.' },
      { heading: 'Half: vegetables and fruit', text: 'Aim for more vegetables than fruit, and for a mix of colours across the week. Frozen vegetables count, and they are often just as nutritious as fresh.' },
      { heading: 'A quarter: whole grains', text: 'Brown rice, millets, oats and wholewheat keep you full for longer than refined grains because they still contain their fibre.' },
      { heading: 'A quarter: protein', text: 'Beans, lentils, fish, eggs, poultry, tofu and paneer are all good choices. Try to keep processed meats for rare occasions.' },
      { heading: 'Small changes first', text: 'Changing one meal is easier than changing your whole diet.', list: ['Add one extra vegetable to dinner', 'Swap sugary drinks for water', 'Taste food before reaching for the salt'] },
    ],
  },
  {
    slug: 'headache-when-to-worry',
    title: 'When is a headache more than a headache?',
    category: 'Brain health',
    date: '2026-11-08',
    minutes: 3,
    photo: '1559757148-5c350d0d3c56',
    alt: 'A detailed model of the human brain',
    short: 'Most headaches pass. A few signs mean you should be seen without delay.',
    body: [
      { text: 'Nearly everyone has headaches, and the great majority are harmless. Tension, poor sleep, dehydration and missed meals are common causes. It still helps to know the pattern that should not be ignored.' },
      { heading: 'Get emergency help for', text: 'Call your local emergency number or go to the nearest emergency department if a headache:', list: ['Is sudden and the worst you have ever had', 'Comes with weakness, a drooping face or trouble speaking', 'Follows a blow to the head', 'Comes with fever, a stiff neck and confusion'] },
      { heading: 'Book an appointment if', text: 'Your headaches are becoming more frequent, wake you from sleep, or need painkillers on more than two or three days a week. Taking painkillers too often can itself cause headaches.' },
      { heading: 'Keep a short diary', text: 'Note the time, what you were doing, what you had eaten and how long the pain lasted. Two or three weeks of notes can shorten the path to an answer.' },
    ],
  },
  {
    slug: 'five-minutes-of-calm',
    title: 'Five quiet minutes: a simple way to settle stress',
    category: 'Mental wellbeing',
    date: '2026-10-27',
    minutes: 3,
    photo: '1506126613408-eca07ce68773',
    alt: 'A person sitting in meditation at sunrise',
    short: 'Slow breathing is free, takes no equipment and can be done almost anywhere.',
    body: [
      { text: 'Stress speeds up your breathing and heart rate. Slowing your breath on purpose sends the opposite signal, and many people notice a difference within minutes.' },
      { heading: 'Try this', text: 'Sit comfortably with both feet on the floor.', list: ['Breathe in gently through your nose for a count of four', 'Breathe out slowly for a count of six', 'Repeat for five minutes, and let the count go if it feels forced'] },
      { heading: 'Choose your moment', text: 'It works best when practised on ordinary days, so it is familiar when you need it. Many people use the first five minutes of a lunch break.' },
      { heading: 'When to ask for help', text: 'If worry or low mood has lasted more than two weeks, or is affecting sleep, work or relationships, please talk to a doctor. If you feel unsafe or have thoughts of harming yourself, contact emergency services straight away.' },
    ],
  },
  {
    slug: 'help-your-child-feel-ready',
    title: 'Helping your child feel ready for a doctor’s visit',
    category: 'Children',
    date: '2026-10-15',
    minutes: 3,
    photo: '1758691462322-be12d399df01',
    alt: 'A boy playing doctor with a teddy bear and stethoscope',
    short: 'A little pretend play at home can turn a worrying day into an ordinary one.',
    body: [
      { text: 'Children worry most about what they cannot picture. A few minutes of preparation gives them a story to follow, and that makes the visit easier for everyone.' },
      { heading: 'The day before', text: 'Explain what will happen in simple, honest words. Let your child listen to a teddy bear’s heartbeat, or be the doctor for a while.' },
      { heading: 'Be honest about discomfort', text: 'Avoid promising that nothing will hurt. If a vaccination is planned, try: it will feel like a quick pinch, and I will hold your hand.' },
      { heading: 'On the day', text: 'Pack a small bag before you leave.', list: ['The vaccination record and any medicines', 'A favourite toy or book', 'A snack and water, unless you were asked to fast'] },
    ],
  },
]

export const findArticle = (slug?: string) => articles.find((a) => a.slug === slug)
export const formatDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

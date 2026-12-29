/**
 * SAMPLE PEOPLE. None of this is real: the doctors and patients are invented and
 * the photos are stock photography. Replace all of it before launch, and publish
 * patient stories only with written consent.
 */
export interface Doctor {
  slug: string
  name: string
  department: string
  role: string
  qualifications: string
  years: number
  photo: string
  languages: string[]
  days: string[]
  focus: string[]
  bio: string
}

export const doctors: Doctor[] = [
  {
    slug: 'rohan-kapoor',
    name: 'Dr. Rohan Kapoor',
    department: 'general-medicine',
    role: 'Consultant Physician',
    qualifications: 'MBBS, MD (Internal Medicine)',
    years: 12,
    photo: '1758691463384-771db2f192b3',
    languages: ['English', 'Hindi'],
    days: ['Mon', 'Tue', 'Thu', 'Fri'],
    focus: ['Diabetes', 'Blood pressure', 'Preventive health'],
    bio: 'Dr. Kapoor helps people manage long-term conditions without letting them take over daily life. Visits begin with what matters most to you, then move to tests and treatment.',
  },
  {
    slug: 'meera-krishnan',
    name: 'Dr. Meera Krishnan',
    department: 'neurology',
    role: 'Consultant Neurologist',
    qualifications: 'MBBS, MD, DM (Neurology)',
    years: 14,
    photo: '1758691462651-611d730c5272',
    languages: ['English', 'Tamil', 'Hindi'],
    days: ['Mon', 'Wed', 'Fri'],
    focus: ['Migraine', 'Epilepsy', 'Stroke follow-up'],
    bio: 'Dr. Krishnan has a special interest in headache and epilepsy, and is known for careful explanations that make complex conditions easier to live with.',
  },
  {
    slug: 'samuel-okafor',
    name: 'Dr. Samuel Okafor',
    department: 'orthopaedics',
    role: 'Senior Orthopaedic Surgeon',
    qualifications: 'MBBS, MS (Orthopaedics), Fellowship in Joint Replacement',
    years: 18,
    photo: '1769072610024-5b8a50f05c73',
    languages: ['English'],
    days: ['Tue', 'Wed', 'Sat'],
    focus: ['Knee and hip replacement', 'Fractures', 'Sports injuries'],
    bio: 'Dr. Okafor operates on worn and injured joints, and works side by side with physiotherapists so recovery planning starts before surgery does.',
  },
  {
    slug: 'grace-mathew',
    name: 'Dr. Grace Mathew',
    department: 'paediatrics',
    role: 'Consultant Paediatrician',
    qualifications: 'MBBS, MD (Paediatrics)',
    years: 9,
    photo: '1678695972687-033fa0bdbac9',
    languages: ['English', 'Malayalam'],
    days: ['Mon', 'Tue', 'Thu', 'Sat'],
    focus: ['Newborn care', 'Asthma', 'Child nutrition'],
    bio: 'Dr. Mathew sees children from birth to eighteen and believes a relaxed child makes for a better examination. Questions from parents are always welcome.',
  },
  {
    slug: 'thomas-varghese',
    name: 'Dr. Thomas Varghese',
    department: 'cardiology',
    role: 'Head of Cardiology',
    qualifications: 'MBBS, MD, DM (Cardiology)',
    years: 28,
    photo: '1758691461516-7e716e0ca135',
    languages: ['English', 'Malayalam', 'Hindi'],
    days: ['Mon', 'Wed', 'Thu'],
    focus: ['Heart failure', 'Blood pressure', 'Rhythm problems'],
    bio: 'Dr. Varghese leads the heart team. The focus of the clinic is prevention first, and treatment that people can keep up with for years.',
  },
  {
    slug: 'elena-rodrigues',
    name: 'Dr. Elena Rodrigues',
    department: 'gynaecology',
    role: 'Consultant Gynaecologist',
    qualifications: 'MBBS, MS (Obstetrics and Gynaecology)',
    years: 16,
    photo: '1559839734-2b71ea197ec2',
    languages: ['English', 'Portuguese'],
    days: ['Tue', 'Thu', 'Fri'],
    focus: ['Pregnancy care', 'Fibroids', 'Menopause'],
    bio: 'Dr. Rodrigues cares for patients through pregnancy and well beyond it, with time set aside in every visit for questions that are hard to ask.',
  },
  {
    slug: 'joseph-adeyemi',
    name: 'Dr. Joseph Adeyemi',
    department: 'oncology',
    role: 'Senior Consultant Oncologist',
    qualifications: 'MBBS, MD, DM (Medical Oncology)',
    years: 25,
    photo: '1666887360369-1901f341fdad',
    languages: ['English', 'French'],
    days: ['Mon', 'Tue', 'Wed'],
    focus: ['Breast cancer', 'Bowel cancer', 'Supportive care'],
    bio: 'Dr. Adeyemi plans treatment with a wider team of surgeons and radiation specialists, and makes sure families know what each step is for.',
  },
  {
    slug: 'naomi-fernandes',
    name: 'Dr. Naomi Fernandes',
    department: 'dermatology',
    role: 'Consultant Dermatologist',
    qualifications: 'MBBS, MD (Dermatology)',
    years: 8,
    photo: '1643297654416-05795d62e39c',
    languages: ['English', 'Hindi'],
    days: ['Wed', 'Fri', 'Sat'],
    focus: ['Eczema', 'Acne', 'Mole checks'],
    bio: 'Dr. Fernandes treats everyday skin conditions and checks moles that have changed, with simple routines that fit into real life.',
  },
  {
    slug: 'karthik-raman',
    name: 'Dr. Karthik Raman',
    department: 'ent',
    role: 'ENT Surgeon',
    qualifications: 'MBBS, MS (ENT)',
    years: 11,
    photo: '1730597842283-943c7986ee2c',
    languages: ['English', 'Tamil'],
    days: ['Mon', 'Thu', 'Sat'],
    focus: ['Sinus problems', 'Hearing loss', 'Tonsils'],
    bio: 'Dr. Raman treats adults and children with ear, nose and throat problems, and settles many of them in a single visit.',
  },
  {
    slug: 'daniel-thomas',
    name: 'Dr. Daniel Thomas',
    department: 'emergency-care',
    role: 'Emergency Physician',
    qualifications: 'MBBS, MD (Emergency Medicine)',
    years: 10,
    photo: '1622253692010-333f2da6031d',
    languages: ['English', 'Hindi'],
    days: ['On a rota, day and night'],
    focus: ['Trauma', 'Cardiac emergencies', 'Acute care'],
    bio: 'Dr. Thomas is part of the round-the-clock emergency team, where calm, quick decisions matter most.',
  },
]

export const findDoctor = (slug?: string) => doctors.find((d) => d.slug === slug)
export const doctorsIn = (department: string) => doctors.filter((d) => d.department === department)

export const stories = [
  {
    name: 'Anita S.',
    detail: 'Knee replacement',
    photo: '1713078582993-fdd86b1a2c1f',
    rating: 5,
    quote: 'I had stopped walking to the market. Three months after my operation I go every morning, and the physiotherapist still asks how my garden is doing.',
  },
  {
    name: 'Rajesh M.',
    detail: 'Heart care',
    photo: '1779281128550-8cc634361a17',
    rating: 5,
    quote: 'What I remember is how clearly everything was explained. They drew my heart on a sheet of paper, and I left knowing exactly what to do next.',
  },
  {
    name: 'Kavya R.',
    detail: 'Migraine clinic',
    photo: '1781674432861-741d7b20709b',
    rating: 4,
    quote: 'After years of guessing, someone finally sat down and went through my whole history. I have a plan now, and far fewer lost weekends.',
  },
  {
    name: 'Vikram P.',
    detail: 'Emergency care',
    photo: '1774437678715-fb40846dc252',
    rating: 5,
    quote: 'We came in at two in the morning, very frightened. A doctor was with us within minutes, and a nurse stayed with my wife the entire time.',
  },
]

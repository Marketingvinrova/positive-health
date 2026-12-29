import { Baby, Bone, Brain, Ear, Flower2, HeartPulse, Ribbon, ScanFace, Siren, Stethoscope, type LucideIcon } from 'lucide-react'

export interface Department {
  slug: string
  name: string
  icon: LucideIcon
  photo: string
  alt: string
  short: string
  intro: string
  treats: string[]
  tests: string[]
  visit: string
}

export const departments: Department[] = [
  {
    slug: 'cardiology',
    name: 'Cardiology',
    icon: HeartPulse,
    photo: '1758691462268-fbe66c4f3e28',
    alt: 'A doctor placing a stethoscope on a patient’s chest',
    short: 'From a first ECG to long-term heart care, with one team that knows your history.',
    intro: 'Our heart team looks after people with chest discomfort, high blood pressure, rhythm problems and established heart disease. Most first visits include an ECG and a clear plan before you leave.',
    treats: ['Chest pain and breathlessness', 'High blood pressure', 'Irregular heartbeat', 'Heart failure', 'High cholesterol', 'Recovery after a heart attack'],
    tests: ['ECG and Holter monitoring', 'Echocardiogram', 'Treadmill stress test', 'Lipid profile'],
    visit: 'Bring any previous ECGs and a list of your medicines. Wear a loose top so an ECG is quick to do.',
  },
  {
    slug: 'neurology',
    name: 'Neurology',
    icon: Brain,
    photo: '1631563019676-dade0dbdb8fc',
    alt: 'A set of brain scan images on a dark screen',
    short: 'Answers for headaches, seizures, numbness and memory changes.',
    intro: 'Neurology covers the brain, spinal cord and nerves. We take time over the history, because how a symptom began often tells us more than any scan.',
    treats: ['Migraine and persistent headache', 'Epilepsy and seizures', 'Stroke follow-up', 'Parkinson’s disease', 'Numbness and nerve pain', 'Memory concerns'],
    tests: ['MRI and CT brain', 'EEG', 'Nerve conduction study', 'Memory assessment'],
    visit: 'Note when your symptoms happen and how long they last. If someone has seen an episode, bring them with you.',
  },
  {
    slug: 'orthopaedics',
    name: 'Orthopaedics',
    icon: Bone,
    photo: '1649751361457-01d3a696c7e6',
    alt: 'A clinician examining a patient’s bent knee',
    short: 'Joint, bone and spine care that aims to get you moving again.',
    intro: 'We treat injuries, worn joints and back pain. Physiotherapy comes first whenever it can do the job, and surgery is discussed only when it offers a clear benefit.',
    treats: ['Knee and hip arthritis', 'Fractures', 'Back and neck pain', 'Sports injuries', 'Shoulder pain', 'Osteoporosis'],
    tests: ['Digital X-ray', 'MRI of joints and spine', 'Bone density scan', 'Gait assessment'],
    visit: 'Wear clothing that lets us see the joint easily, and bring any earlier X-rays or reports.',
  },
  {
    slug: 'paediatrics',
    name: 'Paediatrics',
    icon: Baby,
    photo: '1758691463331-2ac00e6f676f',
    alt: 'A doctor talking with a young boy and his parent',
    short: 'Gentle, unhurried care for newborns, children and teenagers.',
    intro: 'Children are not small adults. Our paediatric team works at a child’s pace, explains things in words they understand and keeps parents involved throughout.',
    treats: ['Fever and infections', 'Asthma and allergies', 'Growth and nutrition', 'Newborn care', 'Development checks', 'Vaccination'],
    tests: ['Growth charting', 'Hearing and vision screening', 'Allergy testing', 'Lung function for older children'],
    visit: 'Bring the vaccination record and a favourite toy. A familiar object really does help.',
  },
  {
    slug: 'gynaecology',
    name: 'Gynaecology',
    icon: Flower2,
    photo: '1637425813139-febaa9ad552e',
    alt: 'A person holding up an ultrasound picture',
    short: 'Private, respectful care through every stage of life and pregnancy.',
    intro: 'From first questions about periods to pregnancy and menopause, appointments are private and unrushed. You can ask for a chaperone at any visit.',
    treats: ['Period problems', 'Pregnancy care', 'PCOS and fibroids', 'Fertility advice', 'Menopause', 'Cervical screening'],
    tests: ['Pelvic and pregnancy ultrasound', 'Cervical screening', 'Hormone profile', 'Colposcopy'],
    visit: 'Note the first day of your last period. If you are pregnant, bring your scan reports and antenatal notes.',
  },
  {
    slug: 'dermatology',
    name: 'Dermatology',
    icon: ScanFace,
    photo: '1676312754401-d97fe43c2c4b',
    alt: 'A mole on the skin seen through a magnifying glass',
    short: 'Skin, hair and nail concerns examined closely and treated early.',
    intro: 'Skin problems affect comfort and confidence. We treat common conditions such as eczema and acne, and check moles that have changed.',
    treats: ['Acne', 'Eczema and psoriasis', 'Changing moles', 'Hair loss', 'Fungal infections', 'Skin allergies'],
    tests: ['Dermoscopy', 'Patch testing', 'Skin biopsy', 'Scalp examination'],
    visit: 'Come without make-up or nail polish if those areas need checking, and bring the creams you already use.',
  },
  {
    slug: 'general-medicine',
    name: 'General Medicine',
    icon: Stethoscope,
    photo: '1758691462123-8a17ae95d203',
    alt: 'A doctor checking a patient’s blood pressure',
    short: 'The right first stop when you are unwell and unsure who to see.',
    intro: 'Our physicians look at the whole picture. They manage long-term conditions, investigate symptoms that do not fit a neat box and refer you on when a specialist is needed.',
    treats: ['Diabetes', 'Thyroid conditions', 'Fever and infections', 'Tiredness and weight change', 'High blood pressure', 'Preventive health checks'],
    tests: ['Full blood count', 'Blood sugar and HbA1c', 'Thyroid, liver and kidney tests', 'Chest X-ray'],
    visit: 'Some blood tests need you to fast. Our team will tell you when you book, so please do not skip meals unless asked.',
  },
  {
    slug: 'oncology',
    name: 'Oncology',
    icon: Ribbon,
    photo: '1666214280352-db292c05fd80',
    alt: 'A radiotherapy machine in a bright treatment room',
    short: 'Cancer care planned together, with support for the whole family.',
    intro: 'Each person’s care is planned by surgeons, physicians and radiation specialists together. A named coordinator stays with you from the first appointment.',
    treats: ['Breast cancer', 'Head and neck cancer', 'Bowel cancer', 'Lung cancer', 'Blood cancers', 'Symptom and pain relief'],
    tests: ['CT and MRI staging', 'Image-guided biopsy', 'Mammography', 'Tumour marker tests'],
    visit: 'Bring all reports and scans, even older ones. Bring someone with you too, because there is a lot to take in.',
  },
  {
    slug: 'ent',
    name: 'ENT',
    icon: Ear,
    photo: '1741174844812-c59239e677be',
    alt: 'An ear examination with an otoscope',
    short: 'Ear, nose and throat care for hearing, sinus, voice and sleep.',
    intro: 'We see adults and children with hearing changes, blocked sinuses, sore throats and dizziness. Many conditions can be examined and treated in one visit.',
    treats: ['Hearing loss', 'Sinusitis', 'Tonsillitis', 'Vertigo', 'Snoring and sleep apnoea', 'Voice changes'],
    tests: ['Hearing test', 'Nasal endoscopy', 'Balance assessment', 'Sleep study'],
    visit: 'Please do not use cotton buds before your visit. They can push wax further in and hide the problem.',
  },
  {
    slug: 'emergency-care',
    name: 'Emergency Care',
    icon: Siren,
    photo: '1647446732151-5b0cdc252b4d',
    alt: 'An ambulance moving at speed with its lights on',
    short: 'Doctors, theatres and imaging ready at any hour of the day or night.',
    intro: 'The emergency team is on site around the clock. The most urgent patients are always seen first, whatever time they arrive.',
    treats: ['Chest pain', 'Signs of stroke', 'Serious injury', 'Breathing difficulty', 'Severe allergic reaction', 'High fever in children'],
    tests: ['Rapid blood tests', 'Portable X-ray and ultrasound', 'CT at any hour', 'Continuous monitoring'],
    visit: 'Do not book online for an emergency. Call your local emergency number or come straight in.',
  },
]

export const findDepartment = (slug?: string) => departments.find((d) => d.slug === slug)

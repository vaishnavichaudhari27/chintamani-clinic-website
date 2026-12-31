export const CLINIC_INFO = {
  name: 'Chintamani Clinic',
  tagline: 'Healing for a Better Tomorrow',
  doctorName: 'Dr. Sumeet Irkal',
  professionalTitles: [
    'Homoeopathic Consultant',
    'Health & Wellness Professional',
    'Health Educator',
  ],
  qualification: 'BHMS',
  experience: 'Extensive Experience',
  address: {
    line1: 'Shop No. 09, Destination Center, First Floor,',
    line2: 'Opposite PMS Office, Magarpatta, Pune – 411013.',
    full: 'Shop No. 09, Destination Center, First Floor, Opposite PMS Office, Magarpatta, Pune – 411013.',
  },
  phone: '09156332466',
  phoneHref: 'tel:+919156332466',
  whatsappHref: 'https://wa.me/919156332466',
  timings: [
    { day: 'Monday – Friday', hours: '9:00 AM – 8:00 PM' },
    { day: 'Saturday', hours: '10:00 AM – 10:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ],
  map: {
    queryUrl:
      'https://www.google.com/maps/search/?api=1&query=Destination+Center+Magarpatta+Pune+411013',
    embedUrl:
      'https://maps.google.com/maps?q=Destination+Center+Magarpatta+City+Pune+411013&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  /* Update these URLs with the clinic's exact official profile links */
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
  introText:
    'Chintamani Clinic is a healthcare centre established to provide personalized homoeopathic consultation and holistic wellness guidance for individuals and families. The clinic focuses on individual attention, health awareness, responsible healthcare decisions and overall well-being.',
};

export const SERVICES = [
  {
    id: 'homoeopathic-consultation',
    icon: 'Stethoscope',
    title: 'Homoeopathic Consultation',
    shortDescription:
      'Individualized homoeopathic consultations focusing on detailed case understanding, personal health history and holistic well-being.',
    description:
      'Personalized homoeopathic consultations conducted with careful attention to each individual’s health background, constitution, lifestyle factors and daily well-being. The focus remains on thoughtful listening, health awareness and responsible guidance.',
  },
  {
    id: 'womens-health',
    icon: 'HeartHandshake',
    title: "Women's Health",
    shortDescription:
      'Supportive consultation and wellness awareness addressing women’s health needs across different stages of life.',
    description:
      'Dedicated health consultation and educational guidance for women across varying life stages, encouraging balanced routines, informed health awareness and individualized attention to personal well-being.',
  },
  {
    id: 'pregnancy-maternal-wellness',
    icon: 'Heart',
    title: 'Pregnancy & Maternal Wellness',
    shortDescription:
      'Holistic wellness guidance and health education supporting expectant and new mothers.',
    description:
      'Calm, supportive guidance centered on maternal well-being, nutrition awareness and healthy lifestyle practices during pregnancy and the postpartum period, complementing responsible routine care.',
  },
  {
    id: 'lactation-breastfeeding-support',
    icon: 'Baby',
    title: 'Lactation & Breastfeeding Support',
    shortDescription:
      'Informative support and practical awareness for mothers navigating breastfeeding and early infant nourishment.',
    description:
      'Educational guidance and supportive consultation to help mothers build confidence with breastfeeding practices, maternal comfort and early infant feeding awareness.',
  },
  {
    id: 'child-healthcare',
    icon: 'Smile',
    title: 'Child Healthcare',
    shortDescription:
      'Attentive, family-oriented consultation and wellness guidance for growing children.',
    description:
      'Individualized consultation tailored to the unique needs of infants, children and adolescents, emphasizing gentle care, healthy growth habits and informed parental health awareness.',
  },
  {
    id: 'nutrition-lifestyle-guidance',
    icon: 'Apple',
    title: 'Nutrition & Lifestyle Guidance',
    shortDescription:
      'Practical nutrition education and sustainable lifestyle awareness for everyday balance.',
    description:
      'Structured dietary and lifestyle guidance grounded in balanced daily routines, mindful eating habits, sleep hygiene and practical health education suited to individual schedules.',
  },
  {
    id: 'bach-flower-remedies',
    icon: 'Flower2',
    title: 'Bach Flower Remedies',
    shortDescription:
      'Gentle floral essence guidance supporting emotional balance and mindful self-care.',
    description:
      'Thoughtful consultation exploring Bach Flower Remedies as part of a broader focus on emotional awareness, calm daily living and holistic personal well-being.',
  },
  {
    id: 'geriatric-healthcare',
    icon: 'Users',
    title: 'Geriatric Healthcare',
    shortDescription:
      'Respectful, individualized health consultation and wellness support for senior adults.',
    description:
      'Attentive healthcare consultations designed for older adults, emphasizing dignity, daily comfort, routine wellness awareness and supportive guidance for families.',
  },
];

export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/resources', label: 'Resources' },
  { path: '/faq', label: 'FAQ' },
  { path: '/contact', label: 'Contact & Timings' },
];

export const FAQ_CATEGORIES = [
  'All',
  'Consultation',
  'General Guidance',
  'Clinic Information',
];

export const FAQS = [
  {
    id: 'prepare-first-visit',
    category: 'Consultation',
    question: 'What should I bring to my first homoeopathic consultation?',
    answer:
      'It is helpful to bring any relevant previous medical reports, recent lab investigations, a list of current medications, and brief notes about your daily routine, sleep patterns, and general health history. This supports a more thorough and well-informed consultation.',
  },
  {
    id: 'consultation-focus',
    category: 'Consultation',
    question: 'What happens during a personalized homoeopathic consultation?',
    answer:
      'A consultation typically involves attentive listening and discussion of your health background, lifestyle factors, nutrition habits, and overall well-being. The focus is on understanding each individual as a whole and providing thoughtful, responsible guidance.',
  },
  {
    id: 'bring-family',
    category: 'Consultation',
    question: 'Does the clinic offer consultations for children and senior adults?',
    answer:
      'Yes. Chintamani Clinic provides individualized consultations across age groups, including Child Healthcare, Women’s Health, Pregnancy & Maternal Wellness, and Geriatric Healthcare, with attention tailored to each stage of life.',
  },
  {
    id: 'existing-medications',
    category: 'General Guidance',
    question: 'Can I continue my existing routine medications alongside a consultation?',
    answer:
      'You should never stop or alter any prescribed medication on your own. Always share a complete list of ongoing medications during your consultation and continue to coordinate with your primary healthcare provider regarding any changes.',
  },
  {
    id: 'self-medication',
    category: 'General Guidance',
    question: 'Is self-medication with homoeopathic remedies recommended?',
    answer:
      'Self-medication is generally discouraged. Because individualized assessment considers each person’s unique health history and context, it is always advisable to consult a qualified practitioner rather than selecting remedies on your own.',
  },
  {
    id: 'storing-remedies',
    category: 'General Guidance',
    question: 'How should homoeopathic globules or vials generally be stored?',
    answer:
      'Homoeopathic preparations are best kept tightly closed in a cool, dry place away from direct sunlight, heat, moisture, and strong odours such as perfumes, camphor, or strong essential oils.',
  },
  {
    id: 'clinic-timings',
    category: 'Clinic Information',
    question: 'What are the clinic working hours?',
    answer:
      'Chintamani Clinic is open Monday to Friday from 9:00 AM to 8:00 PM, and on Saturday from 10:00 AM to 7:00 PM. The clinic remains closed on Sundays.',
  },
  {
    id: 'clinic-location',
    category: 'Clinic Information',
    question: 'Where is Chintamani Clinic located?',
    answer:
      'The clinic is located at Shop No. 09, Destination Center, First Floor, Opposite PMS Office, Magarpatta, Pune – 411013. You can view the interactive map on the Contact & Timings page.',
  },
  {
    id: 'emergency-care',
    category: 'Clinic Information',
    question: 'Does the clinic handle acute medical emergencies?',
    answer:
      'No. Chintamani Clinic focuses on outpatient homoeopathic consultation and holistic wellness guidance. In the event of a medical emergency, please seek immediate care at the nearest hospital emergency department.',
  },
];

export const CONSULTATION_CHECKLIST = [
  {
    id: 'reports',
    label: 'Previous medical reports & recent lab test results',
  },
  {
    id: 'meds',
    label: 'A list of any current medications or supplements',
  },
  {
    id: 'routine',
    label: 'Notes about daily routine, sleep schedule & food habits',
  },
  {
    id: 'questions',
    label: 'Any general health or lifestyle questions you wish to discuss',
  },
  {
    id: 'history',
    label: 'Relevant family health background, if applicable',
  },
];

export const WELLNESS_GUIDES = [
  {
    id: 'nutrition',
    icon: 'Apple',
    title: 'Balanced Daily Nutrition',
    points: [
      'Include seasonal fruits, vegetables, whole grains, and adequate hydration in regular meals.',
      'Maintain consistent meal timings to support steady daily energy and digestion.',
      'Be mindful of portion balance and limit overly processed foods where practical.',
    ],
  },
  {
    id: 'sleep',
    icon: 'Moon',
    title: 'Restful Sleep Habits',
    points: [
      'Aim for a regular sleep and wake schedule, even across weekends.',
      'Reduce bright screen exposure shortly before bedtime to encourage calmer rest.',
      'Keep the sleeping environment quiet, cool, and comfortably lit.',
    ],
  },
  {
    id: 'seasonal',
    icon: 'Sun',
    title: 'Seasonal Wellness Awareness',
    points: [
      'Adjust hydration, clothing, and daily outdoor activity thoughtfully with changing weather.',
      'Prioritise clean drinking water, freshly prepared meals, and basic hand hygiene.',
      'Listen to your body’s need for rest during seasonal transitions.',
    ],
  },
  {
    id: 'mindful',
    icon: 'Leaf',
    title: 'Mindful Everyday Routines',
    points: [
      'Incorporate gentle movement such as walking or stretching into your weekly routine.',
      'Take short breaks during busy workdays to breathe, hydrate, and reset posture.',
      'Seek reliable health education rather than relying on unverified online advice.',
    ],
  },
];

export const STORAGE_TIPS = [
  'Keep vials tightly closed immediately after use.',
  'Store in a cool, dry place away from direct sunlight and excess heat.',
  'Keep away from strong odours (perfumes, camphor, coffee, or aromatic oils).',
  'Always store well out of the reach of young children.',
];

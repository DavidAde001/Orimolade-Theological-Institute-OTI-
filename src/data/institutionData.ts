import {
  AcademicProgramme,
  HistoricalMilestone,
  FAQItem
} from '../types';
import { MEDIA } from '../assets/media';

export const INSTITUTION_INFO = {
  name: 'Orimolade Theological Institute',
  shortName: 'OTI',
  affiliation: 'Affiliated to Ahmadu Bello University, Zaria',
  motto: 'Philippians 4:13',
  heritageScripture: '“Hitherto hath the LORD helped us” (1 Samuel 7:12)',
  visionScripture: 'School of the Prophets (2 Kings 2:3)',
  foundedYear: '1987',
  foundedBy: 'Forefathers of Ilorin District',
  addressLine1: 'P.O. Box 39, Etche Educational Resource Center,',
  addressLine2: 'Sango-Niger Basin Road, Beside Mount Sinai,',
  addressCityState: 'Ilorin, Kwara State, Nigeria.',
  fullAddress:
    'P.O. Box 39, Etche Educational Resource Center, Sango-Niger Basin Road, Beside Mount Sinai, Ilorin, Kwara State, Nigeria.',
  registrarOfficeTitle: 'The Registrar, Orimolade Theological Institute',
  registrarAddress:
    'Etchie Educational Resource Center, Sango-Niger River Basin Road, Beside Mount Sinai Hill, Ilorin, Kwara State.',
  email: 'orimoladetheology@gmail.com',
  phoneNumbers: ['08033857443', '08035785432', '08037611655'],
  admissionNotice: 'Admission is now available in the institute.',
  admissionRequirementPrimary:
    'Minimum of five credits in O’Level papers or equivalents.',
  admissionRequirementEnglishNote:
    'Candidates without English Language can resit for it while on the course.',
};

export const ACADEMIC_PROGRAMMES: AcademicProgramme[] = [
  {
    id: 'refresher-course',
    serial: 1,
    title: 'Refresher Course',
    code: 'OTI-REF-01',
    degreeType: 'Refresher Course',
    awardingBody: 'Orimolade Theological Institute',
    duration: 'Three months',
    deliveryFormat: 'Modular / Intensive',
    shortDescription:
      'A focused three-month refresher programme equipping ministers and church workers in sound doctrine, prayer, and practical ministry.',
    overview:
      'Designed for active ministers, church workers, and gospel labourers seeking renewed scriptural grounding, spiritual discipline, and effective ministry skills within an intensive three-month timeframe.',
    objectives: [
      'Strengthen biblical fidelity and practical application of Scripture in ministry',
      'Cultivate godly character, prayerful devotion, and spiritual discipline',
      'Refresh essential preaching, teaching, and pastoral care skills'
    ],
    focusAreas: [
      'Biblical Foundations & Doctrine',
      'Spiritual Formation & Prayer',
      'Homiletics & Practical Ministry',
      'Church Administration & Evangelism'
    ],
    entryRequirements: [
      'Minimum of five credits in O’Level papers or equivalents.',
      'Candidates without English Language can resit for it while on the course.',
      'Admission is now available in the institute.'
    ],
    admissionStatus: 'Admission Available'
  },
  {
    id: 'leadership-refresher',
    serial: 2,
    title: 'Leadership Refresher Course',
    code: 'OTI-LRC-02',
    degreeType: 'Refresher Course',
    awardingBody: 'Orimolade Theological Institute',
    duration: 'Not specified',
    deliveryFormat: 'Modular / Intensive',
    shortDescription:
      'Leadership Refresher Course from Orimolade Theological Institute focused on godly character, stewardship, and relevant church leadership.',
    overview:
      'Offered directly by Orimolade Theological Institute for church leaders, elders, and ministry overseers seeking principled guidance in sound doctrine, ethical governance, and faithful pastoral leadership.',
    objectives: [
      'Equip church leaders for relevant, scripture-honoring ministry',
      'Deepen godly character, integrity, and servant leadership',
      'Address contemporary pastoral and congregational stewardship duties'
    ],
    focusAreas: [
      'Christian Leadership & Stewardship',
      'Sound Doctrine & Pastoral Ethics',
      'Church Governance & Mentorship',
      'Ministry Relevance & Discipleship'
    ],
    entryRequirements: [
      'Minimum of five credits in O’Level papers or equivalents.',
      'Candidates without English Language can resit for it while on the course.',
      'Admission is now available in the institute.'
    ],
    admissionStatus: 'Admission Available'
  },
  {
    id: 'part-time-refresher',
    serial: 3,
    title: 'Part-Time Refresher Course',
    code: 'OTI-PTR-03',
    degreeType: 'Refresher Course',
    awardingBody: 'Orimolade Theological Institute',
    duration: 'Six months',
    deliveryFormat: 'Part-Time',
    shortDescription:
      'A flexible six-month Part-Time Refresher Course from Orimolade Theological Institute structured for working ministers and candidates.',
    overview:
      'Structured over six months for ministers and church workers balancing ongoing congregational or secular responsibilities while pursuing disciplined biblical study, prayer, and ministry development.',
    objectives: [
      'Provide accessible theological training without interrupting active ministry',
      'Build steady habits in biblical exegesis, prayer, and godly living',
      'Strengthen practical preaching and pastoral service over six months'
    ],
    focusAreas: [
      'Old & New Testament Survey',
      'Practical Christian Doctrine',
      'Ministry Skills & Pastoral Care',
      'Holiness & Spiritual Discipline'
    ],
    entryRequirements: [
      'Minimum of five credits in O’Level papers or equivalents.',
      'Candidates without English Language can resit for it while on the course.',
      'Admission is now available in the institute.'
    ],
    admissionStatus: 'Admission Available'
  },
  {
    id: 'diploma-cre-abu',
    serial: 4,
    title: 'Diploma in Christian Religious Education',
    code: 'ABU-DCRE-04',
    degreeType: 'Diploma',
    awardingBody: 'Ahmadu Bello University, Zaria',
    duration: 'Two years',
    deliveryFormat: 'Full-Time',
    shortDescription:
      'Two-year Diploma in Christian Religious Education awarded in affiliation with Ahmadu Bello University, Zaria.',
    overview:
      'Offered through the institute’s official affiliation to Ahmadu Bello University, Zaria, this two-year diploma prepares teachers, religious educators, and ministry candidates in Christian Religious Studies, pedagogy, and sound biblical knowledge.',
    objectives: [
      'Deliver accredited academic instruction in Christian Religious Education under ABU Zaria affiliation',
      'Prepare qualified religious educators for schools, churches, and communities',
      'Integrate biblical scholarship with disciplined pedagogical training'
    ],
    focusAreas: [
      'Old & New Testament Studies',
      'Christian Religious Education Methodology',
      'Church History & Ethics',
      'Biblical Interpretation & Teaching Practice'
    ],
    entryRequirements: [
      'Minimum of five credits in O’Level papers or equivalents.',
      'Candidates without English Language can resit for it while on the course.',
      'Admission is now available in the institute.'
    ],
    admissionStatus: 'Admission Available'
  },
  {
    id: 'diploma-theology',
    serial: 5,
    title: 'Diploma in Theology',
    code: 'OTI-DIP-05',
    degreeType: 'Diploma',
    awardingBody: 'Orimolade Theological Institute',
    duration: 'Two years',
    deliveryFormat: 'Full-Time',
    shortDescription:
      'Two-year Diploma in Theology from Orimolade Theological Institute building strong foundations in Scripture, doctrine, and pastoral service.',
    overview:
      'A comprehensive two-year theological diploma awarded by Orimolade Theological Institute, grounding candidates in biblical fidelity, systematic doctrine, prayer, and practical ministry leadership.',
    objectives: [
      'Establish thorough familiarity with the Old and New Testaments',
      'Ground candidates in sound Christian doctrine and godly character',
      'Cultivate practical ministerial competence for church and mission service'
    ],
    focusAreas: [
      'Biblical Introduction & Hermeneutics',
      'Systematic Theology & Apologetics',
      'Pastoral Ministry & Homiletics',
      'Church History & Evangelism'
    ],
    entryRequirements: [
      'Minimum of five credits in O’Level papers or equivalents.',
      'Candidates without English Language can resit for it while on the course.',
      'Admission is now available in the institute.'
    ],
    admissionStatus: 'Admission Available'
  },
  {
    id: 'bachelor-theology',
    serial: 6,
    title: 'Bachelor in Theology',
    code: 'OTI-BTH-06',
    degreeType: 'Bachelor Degree',
    awardingBody: 'Orimolade Theological Institute',
    duration: 'Four years',
    deliveryFormat: 'Full-Time',
    shortDescription:
      'Four-year Bachelor in Theology from Orimolade Theological Institute offering comprehensive theological scholarship, mentoring, and ministerial formation.',
    overview:
      'The flagship four-year degree programme from Orimolade Theological Institute, preparing pastors, teachers, and Christian leaders through deep engagement with Scripture, historical and systematic theology, holiness, and supervised ministry.',
    objectives: [
      'Master comprehensive biblical exegesis, doctrine, and historical theology',
      'Cultivate deep spiritual maturity, prayerfulness, and godly character',
      'Equip graduates for lifelong teaching, pastoral ministry, and Christian service'
    ],
    focusAreas: [
      'Advanced Biblical Studies & Exegesis',
      'Systematic & Historical Theology',
      'Homiletics, Pastoral Care & Ethics',
      'Ministry Practicum & Research Project'
    ],
    entryRequirements: [
      'Minimum of five credits in O’Level papers or equivalents.',
      'Candidates without English Language can resit for it while on the course.',
      'Admission is now available in the institute.'
    ],
    admissionStatus: 'Admission Available'
  }
];

export const HISTORICAL_MILESTONES: HistoricalMilestone[] = [
  {
    year: 'Founding Burden',
    eraTitle: 'Founded by the Forefathers of Ilorin District',
    headline: 'A Burden for Sound Doctrine & Godly Character',
    narrative:
      'This theological school was founded by the forefathers of Ilorin District out of a clear burden for sound doctrine, godly character, and relevant ministry.',
    significance:
      'Like the school of the prophets in ancient Israel (2 Kings 2:3), the founders envisioned a place where Scripture would be honored, holiness pursued, and ministry skills cultivated.',
    archivalImage: MEDIA.schoolBuilding,
    imageCaption: 'Orimolade Theological Institute campus entrance and main building, Ilorin.'
  },
  {
    year: '1987',
    eraTitle: 'Early Days & Commitment',
    headline: 'Biblical Fidelity, Prayer & Academic Excellence',
    narrative:
      'From its early days in 1987, the school committed itself to biblical fidelity, prayer, and academic excellence.',
    significance:
      'Laid an enduring spiritual and scholarly foundation dedicated to honoring Scripture and cultivating faithful ministers.',
    archivalImage: MEDIA.schoolCompound,
    imageCaption: 'The institute grounds and main academic hall at Etche Educational Resource Center, Ilorin.'
  },
  {
    year: 'Steady Growth',
    eraTitle: 'Teaching, Mentoring & Service',
    headline: 'Affiliation & Expanding Academic Pathways',
    narrative:
      'Growth has been steady through years of teaching, mentoring, and service—expanding into Refresher Courses, Diplomas, Bachelor in Theology, and affiliation with Ahmadu Bello University, Zaria.',
    significance:
      'Offers the ABU Zaria Diploma in Christian Religious Education alongside institute diplomas, degrees, and refresher programmes.',
    archivalImage: MEDIA.examHall1,
    imageCaption: 'Students undergoing formal academic assessment inside the institute examination hall.'
  },
  {
    year: 'Present Day',
    eraTitle: '1 Samuel 7:12',
    headline: '“Hitherto hath the LORD helped us”',
    narrative:
      'Through every season, the hand of the Lord has remained evident. We say with confidence, “Hitherto hath the LORD helped us” (1 Samuel 7:12).',
    significance:
      'Admissions remain open at Etche Educational Resource Center, Sango-Niger Basin Road, Ilorin, Kwara State.',
    archivalImage: MEDIA.examHall2,
    imageCaption: 'Dedicated theological students and faculty during academic examinations at OTI Ilorin.'
  }
];

export const ADMISSION_FAQS: FAQItem[] = [
  {
    question: 'What are the admission requirements for Orimolade Theological Institute?',
    answer:
      'Candidates need a minimum of five credits in O’Level papers or equivalents. Candidates without English Language can resit for it while on the course.',
    category: 'Admissions'
  },
  {
    question: 'Is admission currently open at the institute?',
    answer:
      'Yes. Admission is now available in the institute across our Refresher Courses, Diploma in Christian Religious Education (ABU Zaria), Diploma in Theology, and Bachelor in Theology programmes.',
    category: 'Admissions'
  },
  {
    question: 'What programmes are affiliated to Ahmadu Bello University, Zaria?',
    answer:
      'Orimolade Theological Institute is affiliated to Ahmadu Bello University, Zaria, offering the two-year Diploma in Christian Religious Education from Ahmadu Bello University, Zaria.',
    category: 'Affiliation'
  },
  {
    question: 'What are the durations of the available programmes?',
    answer:
      'The Refresher Course is three months, the Part-Time Refresher Course is six months, the Diploma in Christian Religious Education (ABU Zaria) and Diploma in Theology are two years each, the Bachelor in Theology is four years, and the Leadership Refresher Course duration is flexible/not specified.',
    category: 'Programmes'
  },
  {
    question: 'How can prospective candidates contact the Registrar for further enquiries?',
    answer:
      'Write to The Registrar, Orimolade Theological Institute, Etchie Educational Resource Center, Sango-Niger River Basin Road, Beside Mount Sinai Hill, Ilorin, Kwara State, email orimoladetheology@gmail.com, or call 08037611655, 08035785432, or 08033857443.',
    category: 'Enquiries'
  }
];

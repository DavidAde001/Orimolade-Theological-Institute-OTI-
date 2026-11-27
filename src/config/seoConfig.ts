export type SeoRouteKey =
  | 'home'
  | 'about'
  | 'programmes'
  | 'admissions'
  | 'contact'
  | 'history'
  | 'privacy'
  | 'not-found';

export interface PageSeoMetadata {
  key: SeoRouteKey;
  path: string;
  title: string;
  description: string;
  keywords: string;
  breadcrumbLabel: string;
  robots: string;
  includeCoursesSchema?: boolean;
  includeFaqSchema?: boolean;
}

export const SEO_CONSTANTS = {
  brandName: 'Orimolade Theological Institute (OTI)',
  organizationName: 'Orimolade Theological Institute',
  alternateName: 'OTI',
  institutionType: 'Theological and Christian Educational Institution',
  affiliation: 'Ahmadu Bello University, Zaria',
  foundedYear: '1987',
  locale: 'en_NG',
  language: 'en-NG',
  themeColor: '#BE123C',
  author: 'Orimolade Theological Institute',
  email: 'orimoladetheology@gmail.com',
  phonesInternational: ['+2348033857443', '+2348035785432', '+2348037611655'],
  facebookUrl: 'https://www.facebook.com/groups/3442628135982892',
  streetAddress:
    'P.O. Box 39, Etche Educational Resource Center, Sango-Niger Basin Road, Beside Mount Sinai',
  city: 'Ilorin',
  state: 'Kwara State',
  country: 'NG',
  countryName: 'Nigeria',
  coordinates: {
    lat: 8.511282,
    lng: 4.59299
  },
  googleMapsUrl: 'https://www.google.com/maps?q=8.511282,4.592990',
  ogImagePath: '/og-image.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    'Orimolade Theological Institute (OTI) campus and official crest in Ilorin, Kwara State, Nigeria',
  logoPath: '/logo.png'
} as const;

export const PRIMARY_KEYWORDS = [
  'Orimolade Theological Institute',
  'Orimolade Theological Institute Ilorin',
  'theological school in Ilorin',
  'Bible college in Ilorin',
  'theology school in Nigeria',
  'theological institute in Kwara State',
  'theology admission in Nigeria',
  'Bible school in Nigeria',
  'Christian Religious Education'
];

const DEFAULT_KEYWORDS = [
  ...PRIMARY_KEYWORDS,
  'Bachelor in Theology',
  'Diploma in Theology',
  'Diploma in Christian Religious Education',
  'Ahmadu Bello University Zaria'
].join(', ');

export const PAGE_SEO_MAP: Record<SeoRouteKey, PageSeoMetadata> = {
  home: {
    key: 'home',
    path: '/',
    title: 'Orimolade Theological Institute | Theology School in Ilorin',
    description:
      'Study Theology and Christian Religious Education at Orimolade Theological Institute, Ilorin, affiliated with Ahmadu Bello University, Zaria. Explore admission and programmes.',
    keywords: DEFAULT_KEYWORDS,
    breadcrumbLabel: 'Home',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    includeCoursesSchema: true
  },
  about: {
    key: 'about',
    path: '/about',
    title: 'About Orimolade Theological Institute | Established 1987',
    description:
      'Learn about Orimolade Theological Institute (OTI), founded in 1987 in Ilorin, Kwara State, and affiliated with Ahmadu Bello University, Zaria for sound doctrine and ministry.',
    keywords:
      'Orimolade Theological Institute, OTI Ilorin, about Orimolade Theology School, theological institute in Kwara State, Ahmadu Bello University affiliated theological institute',
    breadcrumbLabel: 'About Us',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  },
  programmes: {
    key: 'programmes',
    path: '/programmes',
    title: 'Theology & Christian Education Programmes | OTI Ilorin',
    description:
      'Explore theology programmes at OTI Ilorin: Bachelor in Theology, Diploma in Theology, ABU Zaria Diploma in Christian Religious Education, and Refresher Courses.',
    keywords:
      'Bachelor in Theology, Diploma in Theology, Diploma in Christian Religious Education, Theology courses in Ilorin, Part-time theology programmes, Theology refresher courses, Leadership refresher courses',
    breadcrumbLabel: 'Academic Programmes',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    includeCoursesSchema: true,
    includeFaqSchema: true
  },
  admissions: {
    key: 'admissions',
    path: '/admissions',
    title: 'Theology Admission & Entry Requirements | OTI Ilorin',
    description:
      'Apply to Orimolade Theological Institute, Ilorin. View O’Level admission requirements, English Language resit guidance, and submit your theology admission enquiry online.',
    keywords:
      'theology admission in Nigeria, Bible school admission in Ilorin, Theology admission 2026/2027, Orimolade Theological Institute admission, pastoral training in Nigeria',
    breadcrumbLabel: 'Admissions',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    includeFaqSchema: true
  },
  contact: {
    key: 'contact',
    path: '/contact',
    title: 'Contact Orimolade Theological Institute | Ilorin, Kwara',
    description:
      'Contact The Registrar at Orimolade Theological Institute, Etche Educational Resource Center, Sango-Niger Basin Road, Ilorin, Kwara State, Nigeria or call +2348033857443.',
    keywords:
      'Contact Orimolade Theological Institute, OTI Ilorin Registrar, Etche Educational Resource Center Ilorin, theological school in Ilorin contact',
    breadcrumbLabel: 'Contact Us',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  },
  history: {
    key: 'history',
    path: '/history',
    title: 'History of Orimolade Theological Institute | Since 1987',
    description:
      'Read the history and founding vision of Orimolade Theological Institute since 1987—founded by the forefathers of Ilorin District for sound doctrine and godly character.',
    keywords:
      'History of Orimolade Theological Institute, Cherubim and Seraphim theological school, theological seminary in Ilorin, founded 1987 Ilorin District',
    breadcrumbLabel: 'History & Vision',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  },
  privacy: {
    key: 'privacy',
    path: '/privacy',
    title: 'Privacy Policy | Orimolade Theological Institute',
    description:
      'Privacy and data stewardship policy for applicants, students, and visitors at Orimolade Theological Institute (OTI), Ilorin, Kwara State, Nigeria.',
    keywords: 'Orimolade Theological Institute privacy policy, OTI Ilorin data policy',
    breadcrumbLabel: 'Privacy Policy',
    robots: 'index, follow'
  },
  'not-found': {
    key: 'not-found',
    path: '/404',
    title: 'Page Not Found | Orimolade Theological Institute',
    description:
      'The requested page could not be found on the Orimolade Theological Institute (OTI) website.',
    keywords: 'Orimolade Theological Institute',
    breadcrumbLabel: 'Page Not Found',
    robots: 'noindex, nofollow'
  }
};

export interface VerifiedCourseSchemaInput {
  id: string;
  name: string;
  code: string;
  description: string;
  duration: string;
  studyMode: string;
  awardingInstitution: string;
  isAbuAffiliated: boolean;
}

export const VERIFIED_PROGRAMMES_FOR_SCHEMA: VerifiedCourseSchemaInput[] = [
  {
    id: 'refresher-course',
    name: 'Refresher Course',
    code: 'OTI-REF-01',
    description:
      'Three-month Refresher Course equipping ministers and church workers in sound doctrine, prayer, and practical ministry.',
    duration: 'P3M',
    studyMode: 'Modular / Intensive',
    awardingInstitution: 'Orimolade Theological Institute',
    isAbuAffiliated: false
  },
  {
    id: 'leadership-refresher',
    name: 'Leadership Refresher Course',
    code: 'OTI-LRC-02',
    description:
      'Leadership Refresher Course from Orimolade Theological Institute focused on godly character, stewardship, and relevant church leadership.',
    duration: 'Flexible',
    studyMode: 'Modular / Intensive',
    awardingInstitution: 'Orimolade Theological Institute',
    isAbuAffiliated: false
  },
  {
    id: 'part-time-refresher',
    name: 'Part-Time Refresher Course',
    code: 'OTI-PTR-03',
    description:
      'Six-month Part-Time Refresher Course from Orimolade Theological Institute structured for working ministers and candidates.',
    duration: 'P6M',
    studyMode: 'Part-time',
    awardingInstitution: 'Orimolade Theological Institute',
    isAbuAffiliated: false
  },
  {
    id: 'diploma-cre-abu',
    name: 'Diploma in Christian Religious Education',
    code: 'ABU-DCRE-04',
    description:
      'Two-year Diploma in Christian Religious Education awarded in affiliation with Ahmadu Bello University, Zaria.',
    duration: 'P2Y',
    studyMode: 'Full-time',
    awardingInstitution: 'Ahmadu Bello University, Zaria',
    isAbuAffiliated: true
  },
  {
    id: 'diploma-theology',
    name: 'Diploma in Theology',
    code: 'OTI-DIP-05',
    description:
      'Two-year Diploma in Theology from Orimolade Theological Institute building strong foundations in Scripture, doctrine, and pastoral service.',
    duration: 'P2Y',
    studyMode: 'Full-time',
    awardingInstitution: 'Orimolade Theological Institute',
    isAbuAffiliated: false
  },
  {
    id: 'bachelor-theology',
    name: 'Bachelor in Theology',
    code: 'OTI-BTH-06',
    description:
      'Four-year Bachelor in Theology from Orimolade Theological Institute offering comprehensive theological scholarship, mentoring, and ministerial formation.',
    duration: 'P4Y',
    studyMode: 'Full-time',
    awardingInstitution: 'Orimolade Theological Institute',
    isAbuAffiliated: false
  }
];

export const VERIFIED_FAQS_FOR_SCHEMA = [
  {
    question: 'What are the admission requirements for Orimolade Theological Institute?',
    answer:
      'Candidates need a minimum of five credits in O’Level papers or equivalents. Candidates without English Language can resit for it while on the course.'
  },
  {
    question: 'Is admission currently open at the institute?',
    answer:
      'Yes. Admission is now available in the institute across our Refresher Courses, Diploma in Christian Religious Education (ABU Zaria), Diploma in Theology, and Bachelor in Theology programmes.'
  },
  {
    question: 'What programmes are affiliated to Ahmadu Bello University, Zaria?',
    answer:
      'Orimolade Theological Institute is affiliated to Ahmadu Bello University, Zaria, offering the two-year Diploma in Christian Religious Education from Ahmadu Bello University, Zaria.'
  },
  {
    question: 'What are the durations of the available programmes?',
    answer:
      'The Refresher Course is three months, the Part-Time Refresher Course is six months, the Diploma in Christian Religious Education (ABU Zaria) and Diploma in Theology are two years each, the Bachelor in Theology is four years, and the Leadership Refresher Course duration is flexible/not specified.'
  },
  {
    question: 'How can prospective candidates contact the Registrar for further enquiries?',
    answer:
      'Write to The Registrar, Orimolade Theological Institute, Etchie Educational Resource Center, Sango-Niger River Basin Road, Beside Mount Sinai Hill, Ilorin, Kwara State, email orimoladetheology@gmail.com, or call 08037611655, 08035785432, or 08033857443.'
  }
];

export function resolveRuntimeSiteUrl(): string | null {
  if (typeof window !== 'undefined' && window.location) {
    const host = window.location.hostname.toLowerCase();
    const isDevOrLocal =
      !host ||
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.startsWith('192.168.') ||
      host.includes('ais-dev') ||
      host.includes('ais-pre') ||
      host.endsWith('.local');

    if (!isDevOrLocal && window.location.origin.startsWith('http')) {
      return window.location.origin.replace(/\/+$/, '');
    }
  }
  return null;
}

export function buildStructuredDataGraph(
  routeKey: SeoRouteKey,
  baseUrl?: string | null
): Record<string, unknown> {
  const cleanBase = baseUrl ? baseUrl.replace(/\/+$/, '') : '';
  const meta = PAGE_SEO_MAP[routeKey] || PAGE_SEO_MAP.home;
  const resolveUrl = (path: string): string | undefined =>
    cleanBase ? `${cleanBase}${path}` : undefined;

  const pageUrl = resolveUrl(meta.path === '/' ? '/' : meta.path);
  const orgId = cleanBase ? `${cleanBase}/#organization` : '#organization';
  const websiteId = cleanBase ? `${cleanBase}/#website` : '#website';

  const campusPlace = {
    '@type': 'Place',
    name: 'Orimolade Theological Institute Campus, Ilorin',
    address: {
      '@type': 'PostalAddress',
      postOfficeBoxNumber: 'P.O. Box 39',
      streetAddress:
        'Etche Educational Resource Center, Sango-Niger Basin Road, Beside Mount Sinai',
      addressLocality: SEO_CONSTANTS.city,
      addressRegion: SEO_CONSTANTS.state,
      addressCountry: SEO_CONSTANTS.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SEO_CONSTANTS.coordinates.lat,
      longitude: SEO_CONSTANTS.coordinates.lng
    },
    hasMap: SEO_CONSTANTS.googleMapsUrl
  };

  const organizationNode: Record<string, unknown> = {
    '@type': 'EducationalOrganization',
    '@id': orgId,
    name: SEO_CONSTANTS.organizationName,
    alternateName: SEO_CONSTANTS.alternateName,
    description:
      'Orimolade Theological Institute (OTI) is a theological and Christian educational institution founded in 1987 in Ilorin, Kwara State, Nigeria, offering theology degrees, diplomas, refresher courses, and the Diploma in Christian Religious Education affiliated with Ahmadu Bello University, Zaria.',
    logo: {
      '@type': 'ImageObject',
      url: resolveUrl(SEO_CONSTANTS.logoPath) || SEO_CONSTANTS.logoPath
    },
    image: resolveUrl(SEO_CONSTANTS.ogImagePath) || SEO_CONSTANTS.ogImagePath,
    foundingDate: SEO_CONSTANTS.foundedYear,
    email: SEO_CONSTANTS.email,
    telephone: [...SEO_CONSTANTS.phonesInternational],
    sameAs: [SEO_CONSTANTS.facebookUrl],
    address: campusPlace.address,
    geo: campusPlace.geo,
    hasMap: SEO_CONSTANTS.googleMapsUrl,
    areaServed: [
      { '@type': 'City', name: 'Ilorin' },
      { '@type': 'AdministrativeArea', name: 'Kwara State' },
      { '@type': 'Country', name: 'Nigeria' }
    ],
    memberOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Ahmadu Bello University, Zaria',
      description:
        'Affiliated university for the Two-Year Diploma in Christian Religious Education programme.'
    }
  };
  if (cleanBase) organizationNode.url = `${cleanBase}/`;

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: SEO_CONSTANTS.brandName,
    inLanguage: SEO_CONSTANTS.language,
    publisher: { '@id': orgId }
  };
  if (cleanBase) websiteNode.url = `${cleanBase}/`;

  const webPageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': pageUrl ? `${pageUrl}#webpage` : `${meta.path}#webpage`,
    name: meta.title,
    description: meta.description,
    inLanguage: SEO_CONSTANTS.language,
    isPartOf: { '@id': websiteId },
    about: { '@id': orgId }
  };
  if (pageUrl) webPageNode.url = pageUrl;

  const graph: Record<string, unknown>[] = [organizationNode, websiteNode, webPageNode];

  if (routeKey !== 'home' && routeKey !== 'not-found' && cleanBase && pageUrl) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${cleanBase}/`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: meta.breadcrumbLabel,
          item: pageUrl
        }
      ]
    });
  }

  if (meta.includeCoursesSchema) {
    VERIFIED_PROGRAMMES_FOR_SCHEMA.forEach((course) => {
      const courseInstance: Record<string, unknown> = {
        '@type': 'CourseInstance',
        courseMode: course.studyMode,
        location: campusPlace
      };

      if (course.duration !== 'Flexible') {
        courseInstance.courseWorkload = course.duration;
      }

      const courseNode: Record<string, unknown> = {
        '@type': 'Course',
        name: course.name,
        courseCode: course.code,
        description: course.description,
        provider: {
          '@id': orgId
        },
        educationalCredentialAwarded: course.isAbuAffiliated
          ? `${course.name} (Ahmadu Bello University, Zaria)`
          : `${course.name} (Orimolade Theological Institute)`,
        coursePrerequisites:
          'Minimum of five credits in O’Level papers or equivalents. Candidates without English Language can resit for it while on the course.',
        hasCourseInstance: [courseInstance]
      };

      const programmesUrl = resolveUrl('/programmes');
      if (programmesUrl) courseNode.url = programmesUrl;

      if (course.isAbuAffiliated) {
        courseNode.recognizedBy = {
          '@type': 'CollegeOrUniversity',
          name: 'Ahmadu Bello University, Zaria'
        };
      }

      graph.push(courseNode);
    });
  }

  if (meta.includeFaqSchema) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: VERIFIED_FAQS_FOR_SCHEMA.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

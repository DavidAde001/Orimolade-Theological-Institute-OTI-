export type PageRoute = 
  | 'home'
  | 'programmes'
  | 'history'
  | 'admissions'
  | 'about'
  | 'privacy'
  | 'not-found';

export interface AcademicProgramme {
  id: string;
  serial: number;
  title: string;
  code: string;
  degreeType: 'Bachelor Degree' | 'Diploma' | 'Refresher Course';
  awardingBody: string;
  duration: string;
  deliveryFormat: 'Full-Time' | 'Part-Time' | 'Modular / Intensive';
  shortDescription: string;
  overview: string;
  objectives: string[];
  focusAreas: string[];
  entryRequirements: string[];
  admissionStatus: string;
}

export interface HistoricalMilestone {
  year: string;
  eraTitle: string;
  headline: string;
  narrative: string;
  significance: string;
  archivalImage?: string;
  imageCaption?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Admissions' | 'Programmes' | 'Affiliation' | 'Enquiries';
}

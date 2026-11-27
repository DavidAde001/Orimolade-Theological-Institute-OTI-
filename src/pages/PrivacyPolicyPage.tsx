import React from 'react';
import { PageRoute } from '../types';
import { INSTITUTION_INFO } from '../data/institutionData';
import { AnimatedSection, TextReveal } from '../components/AnimatedSection';
import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyPageProps {
  onRouteChange: (route: PageRoute, sectionId?: string) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onRouteChange }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#050811] pt-24 transition-colors duration-300">
      <section className="bg-white dark:bg-[#070B14] border-b border-zinc-200/80 dark:border-white/[0.08] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onRouteChange('home')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE123C] dark:text-rose-400 hover:underline mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </button>

          <p className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400 mb-2">
            Institutional Policy
          </p>
          <TextReveal>
            <h1 className="font-display-modern text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 dark:text-white">
              Privacy & Data Stewardship Policy
            </h1>
          </TextReveal>
          <p className="mt-4 text-xs text-zinc-500 dark:text-slate-400 font-mono-tabular">
            {INSTITUTION_INFO.name} ({INSTITUTION_INFO.shortName}) · Ilorin, Kwara State
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC] dark:bg-[#050811]">
        <AnimatedSection animation="rise" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm text-zinc-600 dark:text-slate-300 leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-display-modern text-xl font-bold text-zinc-950 dark:text-white">
              1. Commitment to Confidentiality
            </h2>
            <p>
              {INSTITUTION_INFO.name} ("the Institute") is committed to safeguarding the personal records, academic dossiers, and correspondence provided by students, applicants, alumni, and partners.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display-modern text-xl font-bold text-zinc-950 dark:text-white">
              2. Information Collected
            </h2>
            <p>
              In administering admissions and academic programmes—including our programme affiliated to Ahmadu Bello University, Zaria—the Institute may collect:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>Full legal names and personal contact details;</li>
              <li>O’Level results, equivalents, and academic credentials;</li>
              <li>Enrolment enquiries submitted to The Registrar.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display-modern text-xl font-bold text-zinc-950 dark:text-white">
              3. Registrar Contact & Enquiries
            </h2>
            <p>
              For records verification or data inquiries, please contact:
            </p>
            <div className="p-5 bg-white dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/10 rounded-2xl text-xs font-mono-tabular space-y-1 text-zinc-900 dark:text-slate-200">
              <div>{INSTITUTION_INFO.registrarOfficeTitle}</div>
              <div>{INSTITUTION_INFO.registrarAddress}</div>
              <div>Email: {INSTITUTION_INFO.email}</div>
              <div>Phone: {INSTITUTION_INFO.phoneNumbers.join(', ')}</div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

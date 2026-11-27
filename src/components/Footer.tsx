import React from 'react';
import { motion } from 'motion/react';
import { PageRoute } from '../types';
import { INSTITUTION_INFO, ACADEMIC_PROGRAMMES } from '../data/institutionData';
import { MEDIA } from '../assets/media';
import { AnimatedSection } from './AnimatedSection';
import { MapPin, Phone, Mail, ArrowUp, ArrowUpRight, Facebook } from 'lucide-react';

interface FooterProps {
  onRouteChange: (route: PageRoute, sectionId?: string) => void;
  onSelectProgramme?: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onRouteChange, onSelectProgramme }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-white dark:bg-[#050811] border-t border-zinc-200/80 dark:border-white/10 text-zinc-950 dark:text-slate-100 transition-colors duration-300 overflow-hidden">
      {/* Ambient top glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-40 bg-rose-500/[0.04] dark:bg-rose-500/[0.08] blur-3xl rounded-full" />

      {/* Modern Pre-Footer Band */}
      <div className="relative z-10 border-b border-zinc-200/80 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <AnimatedSection animation="rise" className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
                {INSTITUTION_INFO.affiliation} · Est. {INSTITUTION_INFO.foundedYear}
              </p>
              <h3 className="font-display-modern text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 dark:text-white tracking-tight leading-[1.08]">
                Sound Doctrine. Godly Character. Relevant Ministry.
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-400">
                {INSTITUTION_INFO.admissionNotice} Committed to biblical fidelity, prayer, and academic excellence in Ilorin, Kwara State.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onRouteChange('admissions')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 transition-colors rounded-full shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>Apply for Admission</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onRouteChange('about', 'contact-section')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold text-zinc-900 dark:text-slate-100 bg-zinc-100 dark:bg-white/10 hover:bg-zinc-200 dark:hover:bg-white/15 transition-colors rounded-full cursor-pointer whitespace-nowrap"
              >
                <span>Contact The Registrar</span>
              </motion.button>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Main Directory */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Brand Column with Logo + OTI */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src={MEDIA.logo}
                alt="Orimolade Theological Institute Crest"
                className="w-12 h-12 object-contain rounded-full bg-white p-0.5 ring-1 ring-zinc-200 dark:ring-white/15 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-display-modern text-xl font-bold text-zinc-950 dark:text-white">
                  {INSTITUTION_INFO.name} ({INSTITUTION_INFO.shortName})
                </h4>
                <p className="text-xs text-[#BE123C] dark:text-rose-400 font-medium mt-0.5">
                  {INSTITUTION_INFO.affiliation}
                </p>
              </div>
            </div>

            <p className="text-sm text-zinc-600 dark:text-slate-400 leading-relaxed max-w-md">
              Founded in 1987 by the forefathers of Ilorin District. A place where Scripture is honored, holiness pursued, and ministry skills cultivated ({INSTITUTION_INFO.motto}).
            </p>

            <div className="pt-4 text-xs text-zinc-600 dark:text-slate-400 space-y-2.5 border-t border-zinc-200/80 dark:border-white/10">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#BE123C] dark:text-rose-400 shrink-0 mt-0.5" />
                <span>{INSTITUTION_INFO.fullAddress}</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="/#our-location-section"
                  onClick={(e) => {
                    e.preventDefault();
                    onRouteChange('home', 'our-location-section');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE123C] dark:text-rose-400 hover:underline cursor-pointer"
                >
                  <MapPin className="w-3 h-3" />
                  <span>Find Location on Map</span>
                </a>
                <a
                  href="https://www.facebook.com/groups/3442628135982892"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Orimolade Theological Institute Facebook Group"
                  title="Join Orimolade Theological Institute on Facebook"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-white/10 text-zinc-800 dark:text-slate-200 hover:bg-[#1877F2] hover:text-white dark:hover:bg-[#1877F2] dark:hover:text-white transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          {/* Academic Programmes */}
          <div className="lg:col-span-3">
            <h5 className="text-xs font-mono-tabular font-semibold text-zinc-950 dark:text-white mb-4">
              Available Programmes
            </h5>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-slate-400">
              {ACADEMIC_PROGRAMMES.map((prog) => (
                <li key={prog.id}>
                  <button
                    onClick={() => {
                      if (onSelectProgramme) onSelectProgramme(prog.id);
                      onRouteChange('programmes');
                    }}
                    className="text-left hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors leading-snug cursor-pointer"
                  >
                    {prog.title}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button
                  onClick={() => onRouteChange('programmes')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 dark:text-white hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  <span>View All Programmes</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h5 className="text-xs font-mono-tabular font-semibold text-zinc-950 dark:text-white mb-4">
              Institute
            </h5>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-slate-400">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onRouteChange('home');
                  }}
                  className="hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/history"
                  onClick={(e) => {
                    e.preventDefault();
                    onRouteChange('history');
                  }}
                  className="hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  History & Vision
                </a>
              </li>
              <li>
                <a
                  href="/admissions"
                  onClick={(e) => {
                    e.preventDefault();
                    onRouteChange('admissions');
                  }}
                  className="hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  Admissions
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onRouteChange('about');
                  }}
                  className="hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  About & Contact
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onRouteChange('about', 'contact-section');
                  }}
                  className="hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  Contact Registry
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onRouteChange('privacy');
                  }}
                  className="hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-2">
            <h5 className="text-xs font-mono-tabular font-semibold text-zinc-950 dark:text-white mb-4">
              Further Enquiries
            </h5>
            <div className="space-y-3 text-xs text-zinc-600 dark:text-slate-400">
              <div>
                <span className="block font-medium text-zinc-900 dark:text-slate-200 mb-1">Telephone Numbers</span>
                <div className="space-y-1">
                  {INSTITUTION_INFO.phoneNumbers.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors flex items-center gap-1.5 font-mono-tabular"
                    >
                      <Phone className="w-3 h-3 shrink-0" />
                      <span>{phone}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <span className="block font-medium text-zinc-900 dark:text-slate-200">Email Address</span>
                <a
                  href={`mailto:${INSTITUTION_INFO.email}`}
                  className="hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors inline-flex items-center gap-1.5 mt-1 break-all"
                >
                  <Mail className="w-3 h-3 shrink-0" />
                  <span>{INSTITUTION_INFO.email}</span>
                </a>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onRouteChange('about', 'contact-section')}
                  className="text-xs font-semibold text-[#BE123C] dark:text-rose-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Contact Registrar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative z-10 border-t border-zinc-200/80 dark:border-white/10 bg-zinc-50/70 dark:bg-[#03050B] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span>© {new Date().getFullYear()} {INSTITUTION_INFO.name} ({INSTITUTION_INFO.shortName})</span>
            <span aria-hidden="true">·</span>
            <span>Ilorin, Kwara State, Nigeria</span>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => onRouteChange('privacy')}
              className="hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-slate-300 hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

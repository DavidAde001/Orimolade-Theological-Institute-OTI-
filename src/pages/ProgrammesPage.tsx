import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageRoute } from '../types';
import { ACADEMIC_PROGRAMMES, ADMISSION_FAQS, INSTITUTION_INFO } from '../data/institutionData';
import {
  AnimatedSection,
  TextReveal,
  SpotlightCard,
  EASE_PREMIUM
} from '../components/AnimatedSection';
import { Search, BookOpen, ArrowRight, ChevronDown, X } from 'lucide-react';

interface ProgrammesPageProps {
  onRouteChange: (route: PageRoute, sectionId?: string) => void;
  onSelectProgramme: (programmeId: string) => void;
}

export const ProgrammesPage: React.FC<ProgrammesPageProps> = ({
  onRouteChange,
  onSelectProgramme
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const categories = ['All', 'Bachelor Degree', 'Diploma', 'Refresher Course'];

  const filteredProgrammes = useMemo(() => {
    return ACADEMIC_PROGRAMMES.filter((prog) => {
      const matchesCategory = selectedCategory === 'All' || prog.degreeType === selectedCategory;
      const matchesSearch =
        prog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prog.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prog.awardingBody.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prog.duration.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prog.code.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#050811] pt-24 transition-colors duration-300">
      {/* 1. Asymmetric Modern Catalogue Hero */}
      <section className="relative bg-white dark:bg-[#070B14] border-b border-zinc-200/80 dark:border-white/[0.08] py-16 lg:py-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-modern-dots opacity-40" />
        <div className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[360px] bg-rose-500/[0.06] dark:bg-rose-500/[0.12] blur-3xl rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <AnimatedSection animation="fade-down">
                <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
                  {INSTITUTION_INFO.name} · {INSTITUTION_INFO.affiliation}
                </p>
              </AnimatedSection>

              <TextReveal>
                <h1 className="font-display-modern text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-950 dark:text-white tracking-tight leading-[1.05]">
                  Available Academic Programmes
                </h1>
              </TextReveal>

              <AnimatedSection animation="rise" delay={100}>
                <p className="text-base sm:text-lg text-zinc-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                  Explore our six approved programmes across Refresher Courses, Diplomas (including Ahmadu Bello University, Zaria affiliation), and the Bachelor in Theology.
                </p>
              </AnimatedSection>
            </div>

            <AnimatedSection animation="scale" delay={140} className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/10 space-y-3">
                <span className="text-xs font-mono-tabular text-[#BE123C] dark:text-rose-400 font-semibold block">
                  {INSTITUTION_INFO.admissionNotice}
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="font-display-modern text-3xl font-bold text-zinc-950 dark:text-white tabular-nums">
                    {filteredProgrammes.length} / {ACADEMIC_PROGRAMMES.length}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-slate-400">
                    Programmes Shown
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-slate-400 pt-2 border-t border-zinc-200/70 dark:border-white/10">
                  {INSTITUTION_INFO.admissionRequirementPrimary}
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Search & Interactive Segmented Tabs */}
          <AnimatedSection animation="rise" delay={180} className="mt-10 pt-8 border-t border-zinc-200/80 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search programme, ABU, duration..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-2.5 text-sm bg-zinc-50 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 rounded-full text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1.5 bg-zinc-100/80 dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/10 rounded-full">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-white'
                        : 'text-zinc-600 dark:text-slate-400 hover:text-zinc-950 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="programmeCategoryPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-zinc-950 dark:bg-rose-600 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 2. Quick Reference Summary Table */}
      <section className="py-12 bg-[#F8FAFC] dark:bg-[#050811] border-b border-zinc-200/80 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="rise" className="bg-white dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.09] rounded-3xl overflow-hidden shadow-xs">
            <div className="px-6 py-4 border-b border-zinc-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
                Official Programme Schedule
              </span>
              <span className="text-xs text-zinc-500 dark:text-slate-400">
                {INSTITUTION_INFO.name}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-200/80 dark:border-white/10 text-[11px] font-mono-tabular uppercase tracking-wider text-zinc-500 dark:text-slate-400">
                    <th className="py-3.5 px-6">S/N</th>
                    <th className="py-3.5 px-6">Programme</th>
                    <th className="py-3.5 px-6">Awarding Body</th>
                    <th className="py-3.5 px-6">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200/60 dark:divide-white/[0.06] text-xs sm:text-sm">
                  {ACADEMIC_PROGRAMMES.map((prog) => (
                    <tr
                      key={prog.id}
                      onClick={() => onSelectProgramme(prog.id)}
                      className="hover:bg-zinc-50 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
                    >
                      <td className="py-4 px-6 font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
                        {prog.serial}
                      </td>
                      <td className="py-4 px-6 font-semibold text-zinc-950 dark:text-white">
                        {prog.title}
                      </td>
                      <td className="py-4 px-6 text-zinc-600 dark:text-slate-300">
                        {prog.awardingBody}
                      </td>
                      <td className="py-4 px-6 font-mono-tabular text-zinc-900 dark:text-slate-200">
                        {prog.duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Detailed Programmes Cards */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] dark:bg-[#050811] border-b border-zinc-200/80 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="popLayout">
            {filteredProgrammes.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="text-center py-20 bg-white dark:bg-[#0B1120] border border-dashed border-zinc-300 dark:border-white/15 rounded-3xl p-8"
              >
                <BookOpen className="w-8 h-8 text-zinc-400 mx-auto mb-3" />
                <h3 className="font-display-modern text-2xl font-bold text-zinc-950 dark:text-white">
                  No matching programmes found
                </h3>
                <p className="text-sm text-zinc-500 dark:text-slate-400 mt-1">
                  Try adjusting your search terms or selecting 'All' categories.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-5 px-6 py-2.5 text-xs font-semibold text-white bg-zinc-950 dark:bg-rose-600 rounded-full cursor-pointer hover:opacity-90"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <div className="space-y-6">
                {filteredProgrammes.map((prog, idx) => (
                  <motion.div
                    layout
                    key={prog.id}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_PREMIUM }}
                  >
                    <SpotlightCard className="bg-white dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.09] p-6 sm:p-8 lg:p-10 rounded-3xl hover:border-zinc-300 dark:hover:border-rose-500/40 transition-colors shadow-xs">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        
                        <div className="lg:col-span-8 space-y-5">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-slate-400">
                            <span className="font-mono-tabular text-[#BE123C] dark:text-rose-400 font-semibold">
                              0{prog.serial} · {prog.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{prog.degreeType}</span>
                            <span aria-hidden="true">·</span>
                            <span>{prog.deliveryFormat}</span>
                          </div>

                          <h2 className="font-display-modern text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white leading-tight">
                            {prog.title}
                          </h2>

                          <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
                            {prog.shortDescription}
                          </p>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 sm:p-5 bg-[#F8FAFC] dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/10 rounded-2xl text-xs">
                            <div>
                              <span className="block text-[11px] text-zinc-500 dark:text-slate-400">
                                Awarding Institution
                              </span>
                              <span className="font-semibold text-zinc-950 dark:text-white mt-1 block">
                                {prog.awardingBody}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[11px] text-zinc-500 dark:text-slate-400">
                                Duration
                              </span>
                              <span className="font-mono-tabular text-zinc-950 dark:text-slate-200 mt-1 block">
                                {prog.duration}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[11px] text-zinc-500 dark:text-slate-400">
                                Admission Status
                              </span>
                              <span className="font-semibold text-[#BE123C] dark:text-rose-400 mt-1 block">
                                {prog.admissionStatus}
                              </span>
                            </div>
                          </div>

                          <div className="pt-1">
                            <span className="text-xs font-semibold text-zinc-900 dark:text-slate-200 block mb-2">
                              Entry Requirements
                            </span>
                            <ul className="text-xs text-zinc-600 dark:text-slate-300 space-y-1.5">
                              {prog.entryRequirements.slice(0, 2).map((req, rIdx) => (
                                <li key={rIdx} className="flex items-start gap-2">
                                  <span className="text-[#BE123C] dark:text-rose-400 font-bold">·</span>
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-zinc-200/80 dark:border-white/10 pt-6 lg:pt-0 lg:pl-8 flex flex-col justify-between h-full space-y-6">
                          <div className="space-y-2.5 bg-[#F8FAFC] dark:bg-white/[0.04] p-5 border border-zinc-200/70 dark:border-white/10 rounded-2xl">
                            <span className="text-xs font-semibold text-zinc-950 dark:text-white block">
                              Areas of Focus
                            </span>
                            <ul className="text-xs text-zinc-600 dark:text-slate-300 space-y-1.5">
                              {prog.focusAreas.map((area, aIdx) => (
                                <li key={aIdx} className="flex items-start gap-2">
                                  <span className="text-[#BE123C] dark:text-rose-400 font-bold">·</span>
                                  <span>{area}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-2.5">
                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => onSelectProgramme(prog.id)}
                              className="w-full flex items-center justify-center gap-2 py-3 text-xs font-semibold text-zinc-900 dark:text-white bg-zinc-100 dark:bg-white/10 hover:bg-zinc-200/80 dark:hover:bg-white/15 transition-colors rounded-full cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>View Full Details</span>
                            </motion.button>

                            <motion.button
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => onRouteChange('admissions')}
                              className="w-full flex items-center justify-center gap-2 py-3 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 transition-colors rounded-full cursor-pointer shadow-xs"
                            >
                              <span>Apply for Programme</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </motion.button>
                          </div>
                        </div>

                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 4. Academic FAQs Accordion */}
      <section className="py-20 bg-white dark:bg-[#070B14]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <AnimatedSection animation="blur-in" className="text-center space-y-3">
            <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
              Further Enquiries
            </p>
            <h2 className="font-display-modern text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-white">
              Frequently Asked Questions
            </h2>
          </AnimatedSection>

          <div className="space-y-3">
            {ADMISSION_FAQS.map((faq, idx) => {
              const isOpen = expandedFaq === idx;
              return (
                <AnimatedSection
                  key={idx}
                  animation="rise"
                  delay={idx * 40}
                  className="bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.08] rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display-modern text-base sm:text-lg font-bold text-zinc-950 dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#BE123C] dark:text-rose-400' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-2 text-sm text-zinc-600 dark:text-slate-300 leading-relaxed border-t border-zinc-200/60 dark:border-white/10">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </AnimatedSection>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => onRouteChange('about', 'contact-section')}
              className="text-sm font-semibold text-[#BE123C] dark:text-rose-400 hover:underline cursor-pointer"
            >
              Contact The Registrar for Further Enquiries →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

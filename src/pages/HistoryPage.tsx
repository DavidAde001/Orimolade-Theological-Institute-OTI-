import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PageRoute } from '../types';
import { INSTITUTION_INFO } from '../data/institutionData';
import { MEDIA } from '../assets/media';
import {
  AnimatedSection,
  TextReveal,
  ParallaxFrame,
  ReadingProgressBar
} from '../components/AnimatedSection';
import { Clock, ArrowRight } from 'lucide-react';

interface HistoryPageProps {
  onRouteChange: (route: PageRoute, sectionId?: string) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ onRouteChange }) => {
  const [activeChapter, setActiveChapter] = useState(1);

  const chapters = [
    { num: 1, id: 'chapter-1', title: '01. Founding Burden & Vision' },
    { num: 2, id: 'chapter-2', title: '02. Early Days in 1987' },
    { num: 3, id: 'chapter-3', title: '03. Steady Growth & Affiliation' },
    { num: 4, id: 'chapter-4', title: '04. Hitherto Hath the LORD Helped Us' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = chapters.find((c) => c.id === entry.target.id);
            if (match) setActiveChapter(match.num);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    chapters.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToChapter = (chapterId: string, chapterNum: number) => {
    setActiveChapter(chapterNum);
    const element = document.getElementById(chapterId);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#050811] pt-24 transition-colors duration-300">
      <ReadingProgressBar />

      {/* 1. Editorial Cover Banner with Real Campus Photography */}
      <section className="relative bg-white dark:bg-[#070B14] border-b border-zinc-200/80 dark:border-white/[0.08] py-16 lg:py-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-modern-dots opacity-40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <AnimatedSection animation="fade-down">
                <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
                  A Brief History & Vision · Founded {INSTITUTION_INFO.foundedYear}
                </p>
              </AnimatedSection>

              <TextReveal>
                <h1 className="font-display-modern text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-950 dark:text-white tracking-tight leading-[1.06]">
                  The History of Orimolade Theological Institute
                </h1>
              </TextReveal>

              <AnimatedSection animation="rise" delay={100}>
                <p className="text-base sm:text-lg text-zinc-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  Founded by the forefathers of Ilorin District out of a clear burden for sound doctrine, godly character, and relevant ministry.
                </p>
              </AnimatedSection>

              <AnimatedSection animation="rise" delay={150} className="pt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-slate-400 border-t border-zinc-200/80 dark:border-white/10">
                <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                  <Clock className="w-3.5 h-3.5 text-[#BE123C] dark:text-rose-400" />
                  <span>Ilorin, Kwara State, Nigeria</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{INSTITUTION_INFO.affiliation}</span>
              </AnimatedSection>
            </div>

            <AnimatedSection animation="clip-up" delay={120} className="lg:col-span-5">
              <ParallaxFrame
                src={MEDIA.schoolBuilding}
                alt="Orimolade Theological Institute main entrance and compound in Ilorin"
                className="h-[320px] sm:h-[380px] rounded-3xl border border-zinc-200/80 dark:border-white/10 bg-zinc-900"
                overlay={
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="text-[11px] font-mono-tabular text-rose-300">Established {INSTITUTION_INFO.foundedYear}</span>
                    <p className="font-display-modern text-base font-semibold mt-1">Ilorin District Heritage Campus</p>
                  </div>
                }
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 2. Two-Column Reading Canvas with Auto-Updating Chapter Index */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] dark:bg-[#050811]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Sticky Left Chapter Outline Rail */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-2">
              <p className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-zinc-500 dark:text-slate-400 mb-4 px-3">
                History & Vision
              </p>
              <div className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
                {chapters.map((ch) => {
                  const isActive = activeChapter === ch.num;
                  return (
                    <button
                      key={ch.num}
                      onClick={() => scrollToChapter(ch.id, ch.num)}
                      className={`relative px-4 py-2.5 text-xs font-medium text-left rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-white font-semibold'
                          : 'text-zinc-600 dark:text-slate-400 hover:bg-zinc-200/60 dark:hover:bg-white/10 hover:text-zinc-950 dark:hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="historyChapterActive"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 bg-zinc-950 dark:bg-rose-600 rounded-xl"
                        />
                      )}
                      <span className="relative z-10">{ch.title}</span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Optimal Reading Column */}
            <article className="lg:col-span-9 max-w-3xl space-y-20">
              
              {/* Chapter 1 */}
              <section id="chapter-1" className="scroll-mt-28 space-y-6">
                <AnimatedSection animation="fade-left">
                  <div className="text-xs font-mono-tabular text-[#BE123C] dark:text-rose-400 font-semibold mb-2">
                    Chapter I · 2 Kings 2:3 Vision
                  </div>
                  <h2 className="font-display-modern text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 dark:text-white leading-snug">
                    Founded by the Forefathers of Ilorin District
                  </h2>
                </AnimatedSection>

                <AnimatedSection animation="rise" delay={100} className="space-y-5 text-base sm:text-lg text-zinc-600 dark:text-slate-300 leading-[1.8]">
                  <p className="modern-dropcap">
                    This theological school was founded by the forefathers of Ilorin District. It was founded out of a clear burden for sound doctrine, godly character, and relevant ministry.
                  </p>
                  <p>
                    Like the school of the prophets in ancient Israel (2 Kings 2:3), the founders envisioned a place where Scripture would be honored, holiness pursued, and ministry skills cultivated.
                  </p>
                </AnimatedSection>
              </section>

              {/* Chapter 2 */}
              <section id="chapter-2" className="scroll-mt-28 space-y-6 pt-14 border-t border-zinc-200/80 dark:border-white/10">
                <AnimatedSection animation="fade-right">
                  <div className="text-xs font-mono-tabular text-[#BE123C] dark:text-rose-400 font-semibold mb-2">
                    Chapter II · Since 1987
                  </div>
                  <h2 className="font-display-modern text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 dark:text-white leading-snug">
                    Biblical Fidelity, Prayer & Academic Excellence
                  </h2>
                </AnimatedSection>

                <AnimatedSection animation="rise" delay={100} className="space-y-5 text-base sm:text-lg text-zinc-600 dark:text-slate-300 leading-[1.8]">
                  <p>
                    From its early days in 1987, the school committed itself to biblical fidelity, prayer, and academic excellence.
                  </p>
                  <p>
                    Situated at the Etche Educational Resource Center along Sango-Niger Basin Road, Beside Mount Sinai in Ilorin, Kwara State, the institute compound provides a dedicated seat for theological learning, chapel prayer, and pastoral formation.
                  </p>
                </AnimatedSection>

                <AnimatedSection animation="clip-up" delay={150} className="my-8">
                  <figure className="space-y-3">
                    <ParallaxFrame
                      src={MEDIA.schoolCompound}
                      alt="Orimolade Theological Institute academic hall and campus compound"
                      className="h-[360px] sm:h-[420px] rounded-3xl border border-zinc-200/80 dark:border-white/10 bg-zinc-900"
                    />
                    <figcaption className="text-xs text-zinc-500 dark:text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1">
                      <span>
                        Fig. 1 — Main academic hall and institute compound in Ilorin, Kwara State.
                      </span>
                      <span className="font-mono-tabular text-[11px] shrink-0">Ilorin Campus</span>
                    </figcaption>
                  </figure>
                </AnimatedSection>
              </section>

              {/* Chapter 3 */}
              <section id="chapter-3" className="scroll-mt-28 space-y-6 pt-14 border-t border-zinc-200/80 dark:border-white/10">
                <AnimatedSection animation="blur-in">
                  <div className="text-xs font-mono-tabular text-[#BE123C] dark:text-rose-400 font-semibold mb-2">
                    Chapter III · Teaching, Mentoring & Service
                  </div>
                  <h2 className="font-display-modern text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 dark:text-white leading-snug">
                    Steady Growth & Ahmadu Bello University Affiliation
                  </h2>
                </AnimatedSection>

                <AnimatedSection animation="rise" delay={100} className="space-y-5 text-base sm:text-lg text-zinc-600 dark:text-slate-300 leading-[1.8]">
                  <p>
                    Growth has been steady through years of teaching, mentoring, and service. Today, Orimolade Theological Institute is proudly affiliated to Ahmadu Bello University, Zaria, offering the two-year Diploma in Christian Religious Education alongside the institute’s Refresher Courses, Diploma in Theology, and four-year Bachelor in Theology.
                  </p>
                </AnimatedSection>

                <AnimatedSection animation="tilt-rise" delay={150} className="my-8">
                  <figure className="space-y-3">
                    <ParallaxFrame
                      src={MEDIA.examHall1}
                      alt="Students writing examinations inside the Orimolade Theological Institute hall"
                      className="h-[360px] sm:h-[420px] rounded-3xl border border-zinc-200/80 dark:border-white/10 bg-zinc-900"
                    />
                    <figcaption className="text-xs text-zinc-500 dark:text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1">
                      <span>
                        Fig. 2 — Candidates undergoing supervised academic examination at Orimolade Theological Institute.
                      </span>
                      <span className="font-mono-tabular text-[11px] shrink-0">Examination Hall</span>
                    </figcaption>
                  </figure>
                </AnimatedSection>
              </section>

              {/* Chapter 4 */}
              <section id="chapter-4" className="scroll-mt-28 space-y-6 pt-14 border-t border-zinc-200/80 dark:border-white/10">
                <AnimatedSection animation="fade-left">
                  <div className="text-xs font-mono-tabular text-[#BE123C] dark:text-rose-400 font-semibold mb-2">
                    Chapter IV · 1 Samuel 7:12
                  </div>
                  <h2 className="font-display-modern text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 dark:text-white leading-snug">
                    “Hitherto Hath the LORD Helped Us”
                  </h2>
                </AnimatedSection>

                <AnimatedSection animation="rise" delay={100} className="space-y-5 text-base sm:text-lg text-zinc-600 dark:text-slate-300 leading-[1.8]">
                  <p>
                    Through every season, the hand of the Lord has remained evident. We say with confidence, “Hitherto hath the LORD helped us” (1 Samuel 7:12).
                  </p>
                </AnimatedSection>

                <AnimatedSection animation="blur-in" className="my-8 p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.09] text-center space-y-3">
                  <blockquote className="font-display-modern text-xl sm:text-2xl font-semibold text-zinc-950 dark:text-white leading-snug">
                    “Through every season, the hand of the Lord has remained evident. We say with confidence, ‘Hitherto hath the LORD helped us.’”
                  </blockquote>
                  <cite className="block text-xs font-mono-tabular text-[#BE123C] dark:text-rose-400 not-italic">
                    1 Samuel 7:12 · Orimolade Theological Institute (Est. 1987)
                  </cite>
                </AnimatedSection>

                <AnimatedSection animation="scale" delay={150} className="my-8">
                  <figure className="space-y-3">
                    <ParallaxFrame
                      src={MEDIA.examHall2}
                      alt="OTI students during theological academic assessment"
                      className="h-[360px] sm:h-[420px] rounded-3xl border border-zinc-200/80 dark:border-white/10 bg-zinc-900"
                    />
                    <figcaption className="text-xs text-zinc-500 dark:text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1">
                      <span>
                        Fig. 3 — Preparing faithful ministers and educators for service across church and society.
                      </span>
                      <span className="font-mono-tabular text-[11px] shrink-0">OTI Ilorin</span>
                    </figcaption>
                  </figure>
                </AnimatedSection>

                {/* Epilogue Box */}
                <AnimatedSection animation="scale" className="p-8 sm:p-10 bg-zinc-950 dark:bg-[#0B1120] border border-zinc-800 dark:border-white/10 rounded-3xl space-y-4 text-white">
                  <h3 className="font-display-modern text-2xl sm:text-3xl font-bold">
                    {INSTITUTION_INFO.admissionNotice}
                  </h3>
                  <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                    Explore our six academic tracks and apply to study at Orimolade Theological Institute, Ilorin.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onRouteChange('programmes')}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-full transition-colors cursor-pointer"
                    >
                      <span>View Academic Programmes</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onRouteChange('admissions')}
                      className="px-6 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors cursor-pointer"
                    >
                      Apply for Admission
                    </motion.button>
                  </div>
                </AnimatedSection>
              </section>

            </article>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { PageRoute } from '../types';
import { INSTITUTION_INFO } from '../data/institutionData';
import { MEDIA } from '../assets/media';
import { EASE_PREMIUM } from './AnimatedSection';
import { Play, Pause, ArrowRight, ArrowDown, Compass, MapPin } from 'lucide-react';

interface CinematicScrollerProps {
  onRouteChange: (route: PageRoute, sectionId?: string) => void;
  onExploreProgrammes: () => void;
  onDiscoverInstitution: () => void;
}

interface Chapter {
  id: number;
  label: string;
  kicker: string;
  title: string;
  narrative: string;
  highlightText: string;
  image: string;
  imageAlt: string;
}

const CHAPTERS: Chapter[] = [
  {
    id: 1,
    label: '01',
    kicker: 'Established 1987',
    title: 'Honoring Scripture. Cultivating Ministry.',
    narrative:
      'Founded by the forefathers of Ilorin District out of a clear burden for sound doctrine, godly character, and relevant ministry.',
    highlightText: 'School of the Prophets (2 Kings 2:3) · Biblical Fidelity · Prayer',
    image: MEDIA.schoolCompound,
    imageAlt: 'Orimolade Theological Institute academic hall and campus compound in Ilorin'
  },
  {
    id: 2,
    label: '02',
    kicker: 'Ilorin Campus',
    title: 'Etche Educational Resource Center.',
    narrative:
      'Located along Sango-Niger Basin Road, Beside Mount Sinai, Ilorin, Kwara State, serving candidates across Nigeria in spiritual and academic excellence.',
    highlightText: 'Affiliated to Ahmadu Bello University, Zaria · Philippians 4:13',
    image: MEDIA.schoolBuilding,
    imageAlt: 'Orimolade Theological Institute front gate and campus building, Ilorin'
  },
  {
    id: 3,
    label: '03',
    kicker: 'Academic Rigor',
    title: 'Disciplined Theological Assessment.',
    narrative:
      'Committed since 1987 to teaching, mentoring, and scholarly examination across Refresher Courses, Diplomas, and Bachelor in Theology tracks.',
    highlightText: 'Bachelor in Theology · Diploma in Theology · ABU CRE Diploma',
    image: MEDIA.examHall1,
    imageAlt: 'Students taking formal theological examinations inside the OTI exam hall'
  },
  {
    id: 4,
    label: '04',
    kicker: 'Admissions Open',
    title: 'Admission Is Now Available.',
    narrative:
      'Open to candidates with a minimum of five credits in O’Level papers or equivalents. Candidates without English Language can resit while on the course.',
    highlightText: 'Full-Time · Part-Time · Refresher & Leadership Modules',
    image: MEDIA.examHall2,
    imageAlt: 'OTI students during supervised academic examination session in Ilorin'
  }
];

export const CinematicScroller: React.FC<CinematicScrollerProps> = ({
  onRouteChange,
  onExploreProgrammes,
  onDiscoverInstitution
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CHAPTERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const currentChapter = CHAPTERS[activeIndex];

  return (
    <section
      ref={heroRef}
      className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 bg-[#F8FAFC] dark:bg-[#050811] overflow-hidden border-b border-zinc-200/80 dark:border-white/[0.08]"
      aria-label="Orimolade Theological Institute Showcase"
    >
      {/* Subtle Architectural Dot Backdrop & Ambient Radial Glow */}
      <div className="pointer-events-none absolute inset-0 bg-modern-dots opacity-50 dark:opacity-40" />
      <div className="pointer-events-none absolute -top-32 right-0 w-[680px] h-[540px] bg-gradient-to-bl from-rose-500/[0.10] via-sky-500/[0.04] to-transparent dark:from-rose-600/[0.16] dark:via-indigo-600/[0.08] blur-3xl rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          
          {/* Left 6 Cols: Editorial Headline, Interactive Chapter Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_PREMIUM }}
                className="flex flex-wrap items-center gap-2.5 text-xs font-mono-tabular text-zinc-500 dark:text-slate-400"
              >
                <span className="font-semibold text-[#BE123C] dark:text-rose-400">
                  {INSTITUTION_INFO.name} ({INSTITUTION_INFO.shortName})
                </span>
                <span aria-hidden="true">·</span>
                <span>{INSTITUTION_INFO.affiliation}</span>
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                  className="space-y-5"
                >
                  <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
                    {currentChapter.label} / 04 · {currentChapter.kicker}
                  </p>

                  <h1 className="font-display-modern text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.04] text-balance">
                    {currentChapter.title}
                  </h1>

                  <p className="text-base sm:text-lg text-zinc-600 dark:text-slate-300 leading-relaxed max-w-xl">
                    {currentChapter.narrative}
                  </p>

                  <p className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-slate-400">
                    {currentChapter.highlightText}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Action Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: EASE_PREMIUM }}
                className="pt-2 flex flex-wrap items-center gap-3.5"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onExploreProgrammes}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 transition-colors rounded-full shadow-lg shadow-zinc-950/10 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Academic Programmes</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onDiscoverInstitution}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-slate-100 bg-white dark:bg-white/[0.06] hover:bg-zinc-100 dark:hover:bg-white/[0.12] border border-zinc-200/90 dark:border-white/15 transition-colors rounded-full cursor-pointer whitespace-nowrap"
                >
                  <span>History & Campus</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onRouteChange('home', 'our-location-section')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#BE123C] dark:text-rose-400 bg-rose-50/90 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 border border-rose-200/80 dark:border-rose-500/30 transition-colors rounded-full cursor-pointer whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Find Location</span>
                </motion.button>
              </motion.div>
            </div>

            {/* Interactive 4-Chapter Selector Controls */}
            <div className="pt-6 border-t border-zinc-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="grid grid-cols-4 gap-2 w-full sm:w-auto sm:flex-1">
                {CHAPTERS.map((ch, idx) => {
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => {
                        setActiveIndex(idx);
                        setIsAutoPlaying(false);
                      }}
                      className={`group relative px-3 py-2.5 text-left rounded-xl transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-white dark:bg-[#0F172A] border-zinc-300 dark:border-white/20 shadow-xs'
                          : 'bg-transparent border-transparent hover:bg-zinc-200/50 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <span
                        className={`block text-[11px] font-mono-tabular font-semibold ${
                          isActive
                            ? 'text-[#BE123C] dark:text-rose-400'
                            : 'text-zinc-400 dark:text-slate-500'
                        }`}
                      >
                        {ch.label}
                      </span>
                      <span
                        className={`block text-xs font-medium truncate mt-0.5 ${
                          isActive
                            ? 'text-zinc-950 dark:text-white'
                            : 'text-zinc-600 dark:text-slate-400'
                        }`}
                      >
                        {ch.kicker.split(' ')[0]}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="heroChapterActiveBar"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#BE123C] dark:bg-rose-500 rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white dark:bg-white/10 border border-zinc-200 dark:border-white/15 text-zinc-700 dark:text-slate-200 hover:border-[#BE123C] dark:hover:border-rose-400 transition-colors shrink-0 cursor-pointer self-end sm:self-center"
                title={isAutoPlaying ? 'Pause Auto-Cycle' : 'Resume Auto-Cycle'}
                aria-label={isAutoPlaying ? 'Pause showcase' : 'Play showcase'}
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
            </div>
          </div>

          {/* Right 6 Cols: Parallax Real Campus Visual Viewport */}
          <div className="lg:col-span-6">
            <motion.div
              style={{ y: mediaY }}
              className="relative h-full min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-200/80 dark:border-white/15 shadow-2xl shadow-zinc-950/10 dark:shadow-black/50"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentChapter.id}
                  initial={{ opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.65, ease: EASE_PREMIUM }}
                  className="absolute inset-0"
                >
                  <motion.img
                    style={{ scale: mediaScale }}
                    src={currentChapter.image}
                    alt={currentChapter.imageAlt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Measured cinematic scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

              {/* Clean bottom overlay caption inside glass frame */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div className="space-y-1.5 text-white">
                  <span className="text-[11px] font-mono-tabular text-rose-300 font-semibold block">
                    {currentChapter.label} / 04 · Ilorin, Kwara State
                  </span>
                  <p className="font-display-modern text-lg sm:text-xl font-semibold leading-snug">
                    {currentChapter.kicker}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Full-Width Key Institutional Facts Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25, ease: EASE_PREMIUM }}
          className="mt-14 pt-8 border-t border-zinc-200/80 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          <div>
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white block">
              1987
            </span>
            <span className="text-xs text-zinc-600 dark:text-slate-400 mt-1 block">
              Founded in Ilorin District
            </span>
          </div>
          <div>
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white block">
              06
            </span>
            <span className="text-xs text-zinc-600 dark:text-slate-400 mt-1 block">
              Degree, Diploma & Refresher Programmes
            </span>
          </div>
          <div>
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white block">
              ABU Zaria
            </span>
            <span className="text-xs text-zinc-600 dark:text-slate-400 mt-1 block">
              Affiliated to Ahmadu Bello University
            </span>
          </div>
          <div>
            <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#BE123C] dark:text-rose-400 block">
              Open
            </span>
            <span className="text-xs text-zinc-600 dark:text-slate-400 mt-1 block">
              Admission Now Available in the Institute
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

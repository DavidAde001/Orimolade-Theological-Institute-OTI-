import React from 'react';
import { motion } from 'motion/react';
import { PageRoute } from '../types';
import { INSTITUTION_INFO, ACADEMIC_PROGRAMMES, HISTORICAL_MILESTONES } from '../data/institutionData';
import { MEDIA } from '../assets/media';
import { CinematicScroller } from '../components/CinematicScroller';
import { OurLocationSection } from '../components/OurLocationSection';
import {
  AnimatedSection,
  TextReveal,
  ParallaxFrame,
  SpotlightCard,
  StaggerGrid,
  StaggerItem
} from '../components/AnimatedSection';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';

interface HomePageProps {
  onRouteChange: (route: PageRoute, sectionId?: string) => void;
  onSelectProgramme: (programmeId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onRouteChange,
  onSelectProgramme
}) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#050811] text-zinc-950 dark:text-slate-100 transition-colors duration-300">
      {/* 1. Modern Architectural Hero Showcase */}
      <CinematicScroller
        onRouteChange={onRouteChange}
        onExploreProgrammes={() => {
          const el = document.getElementById('academic-programmes-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onDiscoverInstitution={() => {
          const el = document.getElementById('institutional-introduction-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 2. Institutional Identity — Bento Split with Real Campus Building */}
      <section
        id="institutional-introduction-section"
        className="py-24 lg:py-32 bg-white dark:bg-[#070B14] border-b border-zinc-200/80 dark:border-white/[0.08] overflow-hidden"
        aria-label="Institutional Introduction"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            
            {/* Left Column: Masked Typography & Numbered Bento Pillars */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
              <div className="space-y-6">
                <AnimatedSection animation="fade-left">
                  <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
                    Founded {INSTITUTION_INFO.foundedYear} · {INSTITUTION_INFO.affiliation}
                  </p>
                </AnimatedSection>

                <TextReveal>
                  <h2 className="font-display-modern text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 dark:text-white leading-[1.08] tracking-tight text-balance">
                    Sound doctrine, godly character, and relevant ministry.
                  </h2>
                </TextReveal>

                <AnimatedSection animation="rise" delay={100}>
                  <p className="text-base sm:text-lg text-zinc-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    <strong className="text-zinc-950 dark:text-white font-semibold">{INSTITUTION_INFO.name}</strong> was founded by the forefathers of Ilorin District. Like the school of the prophets in ancient Israel (2 Kings 2:3), the founders envisioned a place where Scripture would be honored, holiness pursued, and ministry skills cultivated.
                  </p>
                </AnimatedSection>
              </div>

              {/* Bento Pillars Row with Spotlight Hover */}
              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {[
                  {
                    num: '01',
                    title: 'Biblical Fidelity',
                    desc: 'Where Holy Scripture is honored and sound doctrine is taught without compromise.'
                  },
                  {
                    num: '02',
                    title: 'Prayer & Holiness',
                    desc: 'Committed since 1987 to godly character, spiritual discipline, and faithful devotion.'
                  },
                  {
                    num: '03',
                    title: 'Academic Excellence',
                    desc: 'Training ministers and educators, affiliated to Ahmadu Bello University, Zaria.'
                  }
                ].map((item) => (
                  <StaggerItem key={item.num}>
                    <SpotlightCard className="h-full p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/20 transition-colors">
                      <div>
                        <span className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400 block mb-2">
                          {item.num}.
                        </span>
                        <h3 className="font-display-modern text-base font-bold text-zinc-950 dark:text-white mb-1.5">
                          {item.title}
                        </h3>
                        <p className="text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </SpotlightCard>
                  </StaggerItem>
                ))}
              </StaggerGrid>

              <AnimatedSection animation="rise" delay={180}>
                <motion.button
                  whileHover={{ x: 6 }}
                  onClick={() => onRouteChange('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 dark:text-white hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
                >
                  <span>About the Institute & Contact Registrar</span>
                  <ArrowRight className="w-4 h-4 text-[#BE123C] dark:text-rose-400" />
                </motion.button>
              </AnimatedSection>
            </div>

            {/* Right Column: Scroll-Linked Parallax Real Campus Building */}
            <AnimatedSection animation="clip-up" delay={120} className="lg:col-span-5">
              <ParallaxFrame
                src={MEDIA.schoolBuilding}
                alt="Orimolade Theological Institute Campus Gate & Building in Ilorin"
                className="h-full min-h-[420px] rounded-3xl bg-zinc-900 border border-zinc-200/80 dark:border-white/10"
                overlay={
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                    <span className="text-xs font-mono-tabular text-rose-300 font-medium">
                      Ilorin, Kwara State, Nigeria
                    </span>
                    <p className="font-display-modern text-xl font-semibold mt-1.5 leading-snug">
                      Etche Educational Resource Center, Sango-Niger Basin Road.
                    </p>
                  </div>
                }
              />
            </AnimatedSection>

          </div>
        </div>
      </section>

      {/* 3. Available Academic Programmes — All 6 Verified Programmes */}
      <section
        id="academic-programmes-section"
        className="relative py-24 lg:py-32 bg-[#F8FAFC] dark:bg-[#050811] border-b border-zinc-200/80 dark:border-white/[0.08] overflow-hidden"
        aria-label="Available Academic Programmes"
      >
        <div className="pointer-events-none absolute top-0 left-1/4 w-[520px] h-[380px] bg-sky-500/[0.04] dark:bg-rose-500/[0.06] blur-3xl rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <AnimatedSection animation="rise" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
                Available Academic Programmes
              </p>
              <h2 className="font-display-modern text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 dark:text-white tracking-tight">
                Degrees, Diplomas & Refresher Tracks
              </h2>
              <p className="text-base text-zinc-600 dark:text-slate-300 max-w-2xl">
                Six structured theological and ministerial tracks offered at Orimolade Theological Institute, including our programme affiliated to Ahmadu Bello University, Zaria.
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onRouteChange('programmes')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-zinc-950 dark:text-white bg-white dark:bg-white/[0.06] border border-zinc-200 dark:border-white/15 hover:border-zinc-400 dark:hover:border-white/30 transition-all rounded-full self-start md:self-auto cursor-pointer whitespace-nowrap shadow-xs"
            >
              <span>View Programmes Table</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.button>
          </AnimatedSection>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACADEMIC_PROGRAMMES.map((prog) => (
              <StaggerItem key={prog.id}>
                <SpotlightCard className="h-full bg-white dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.09] p-7 rounded-3xl hover:border-zinc-300 dark:hover:border-rose-500/40 transition-colors group shadow-xs">
                  <div>
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-slate-400 mb-3">
                      <span className="font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">0{prog.serial}</span>
                      <span aria-hidden="true">·</span>
                      <span>{prog.degreeType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{prog.deliveryFormat}</span>
                    </div>

                    <h3 className="font-display-modern text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white group-hover:text-[#BE123C] dark:group-hover:text-rose-400 transition-colors leading-snug">
                      {prog.title}
                    </h3>

                    <p className="mt-3 text-sm text-zinc-600 dark:text-slate-300 leading-relaxed">
                      {prog.shortDescription}
                    </p>

                    <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-white/10 space-y-2.5 text-xs">
                      <div className="flex justify-between items-center gap-3">
                        <span className="text-zinc-500 dark:text-slate-400">Awarded By</span>
                        <span className="font-semibold text-zinc-950 dark:text-white text-right">{prog.awardingBody}</span>
                      </div>
                      <div className="flex justify-between items-center gap-3">
                        <span className="text-zinc-500 dark:text-slate-400">Duration</span>
                        <span className="font-mono-tabular text-zinc-900 dark:text-slate-200 text-right">{prog.duration}</span>
                      </div>
                      <div className="flex justify-between items-center gap-3">
                        <span className="text-zinc-500 dark:text-slate-400">Admission</span>
                        <span className="font-semibold text-[#BE123C] dark:text-rose-400 text-right">{prog.admissionStatus}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-zinc-100 dark:border-white/10 flex items-center justify-between gap-4">
                    <button
                      onClick={() => onSelectProgramme(prog.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-white hover:text-[#BE123C] dark:hover:text-rose-400 transition-colors cursor-pointer"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onRouteChange('admissions')}
                      className="px-4 py-2 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 rounded-full transition-colors cursor-pointer"
                    >
                      Apply Now
                    </motion.button>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>

        </div>
      </section>

      {/* 4. Heritage, Campus Compound & Examination Hall Showcase (with Uploaded Video + Photos) */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#070B14] border-b border-zinc-200/80 dark:border-white/[0.08]" aria-label="Campus Life and Heritage">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Top Split Header & Milestones */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <AnimatedSection animation="fade-left" className="lg:col-span-5 space-y-5">
              <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
                Brief History & Vision
              </p>
              <h2 className="font-display-modern text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 dark:text-white leading-[1.08] tracking-tight">
                Growth through teaching, mentoring, and service since 1987.
              </h2>
              <p className="text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
                Through every season, the hand of the Lord has remained evident. We say with confidence, “Hitherto hath the LORD helped us” (1 Samuel 7:12).
              </p>
              <motion.button
                whileHover={{ x: 6 }}
                onClick={() => onRouteChange('history')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#BE123C] dark:text-rose-400 cursor-pointer pt-2"
              >
                <span>Read Full History & Vision</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </AnimatedSection>

            <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HISTORICAL_MILESTONES.map((ms, idx) => (
                <StaggerItem key={idx}>
                  <SpotlightCard className="h-full p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.08] space-y-2">
                    <div>
                      <div className="text-xs font-mono-tabular text-[#BE123C] dark:text-rose-400 font-semibold">
                        0{idx + 1} · {ms.year}
                      </div>
                      <h4 className="font-display-modern text-lg font-bold text-zinc-950 dark:text-white mt-1.5">
                        {ms.headline}
                      </h4>
                      <p className="text-xs text-zinc-600 dark:text-slate-400 leading-relaxed mt-2">
                        {ms.significance}
                      </p>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          {/* Real Campus Photos + Uploaded Exam Video Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <AnimatedSection animation="tilt-rise" delay={80} className="md:col-span-7">
              <ParallaxFrame
                src={MEDIA.schoolCompound}
                alt="Orimolade Theological Institute academic hall and campus compound"
                className="rounded-3xl border border-zinc-200/80 dark:border-white/10 h-[360px] sm:h-[420px] bg-zinc-900"
                overlay={
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                    <span className="text-xs font-mono-tabular text-rose-300 font-medium">
                      Main Campus Grounds
                    </span>
                    <h4 className="font-display-modern text-2xl sm:text-3xl font-bold mt-1">
                      Institute Chapel & Lecture Complex
                    </h4>
                    <p className="text-xs sm:text-sm text-white/80 mt-1.5 max-w-lg">
                      Etche Educational Resource Center, Sango-Niger Basin Road, Beside Mount Sinai, Ilorin.
                    </p>
                  </div>
                }
              />
            </AnimatedSection>

            <AnimatedSection animation="tilt-rise" delay={180} className="md:col-span-5">
              <ParallaxFrame
                src={MEDIA.examHall3}
                alt="Students inside the Orimolade Theological Institute Examination Hall"
                className="rounded-3xl border border-zinc-200/80 dark:border-white/10 h-[360px] sm:h-[420px] bg-zinc-900"
                overlay={
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                    <span className="text-xs font-mono-tabular text-rose-300 font-medium">
                      Academic Integrity
                    </span>
                    <h4 className="font-display-modern text-2xl sm:text-3xl font-bold mt-1">
                      Examination & Study Hall
                    </h4>
                    <p className="text-xs sm:text-sm text-white/80 mt-1.5">
                      Students seated for formal academic evaluation inside the main hall.
                    </p>
                  </div>
                }
              />
            </AnimatedSection>
          </div>

          {/* Featured Exam Hall Video Showcase */}
          <AnimatedSection animation="scale" delay={120} className="rounded-3xl overflow-hidden bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/10 p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
                  Campus Highlights · Live Examination Session
                </p>
                <h3 className="font-display-modern text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white leading-snug">
                  Inside the Examination Hall at OTI Ilorin
                </h3>
                <p className="text-sm text-zinc-600 dark:text-slate-300 leading-relaxed">
                  Watch candidates participating in supervised theological assessments inside the institute hall, reflecting our ongoing commitment to biblical fidelity and academic excellence.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => onRouteChange('admissions')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 rounded-full transition-colors cursor-pointer"
                  >
                    <span>Apply for Admission</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-200/80 dark:border-white/10 aspect-video shadow-lg">
                  <video
                    src={MEDIA.examVideo}
                    poster={MEDIA.examHall1}
                    controls
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>

        </div>
      </section>

      {/* 5. Scripture & Heritage Statement */}
      <section className="py-24 lg:py-32 bg-[#F8FAFC] dark:bg-[#050811] border-b border-zinc-200/80 dark:border-white/[0.08]" aria-label="Heritage Statement">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection animation="blur-in" className="space-y-8 py-12 px-6 sm:px-12 rounded-3xl bg-white dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.09] shadow-xs">
            <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
              Institutional Testimony · 1 Samuel 7:12
            </p>

            <TextReveal>
              <blockquote className="font-display-modern text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold text-zinc-950 dark:text-white leading-[1.18] text-balance">
                “Through every season, the hand of the Lord has remained evident. We say with confidence, ‘Hitherto hath the LORD helped us.’”
              </blockquote>
            </TextReveal>

            <p className="text-base text-zinc-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
              From its early days in 1987, Orimolade Theological Institute has committed itself to biblical fidelity, prayer, and academic excellence—honoring Scripture, pursuing holiness, and cultivating ministry skills.
            </p>

            <div className="pt-2 flex flex-col items-center gap-1">
              <span className="font-display-modern font-bold text-base text-zinc-950 dark:text-white">
                {INSTITUTION_INFO.name} ({INSTITUTION_INFO.shortName})
              </span>
              <span className="text-xs text-zinc-500 dark:text-slate-400">
                {INSTITUTION_INFO.affiliation} · Motto: {INSTITUTION_INFO.motto}
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 6. Admissions Open Banner */}
      <section className="py-20 lg:py-24 bg-white dark:bg-[#070B14]" aria-label="Admissions Call to Action">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="scale" className="relative rounded-3xl overflow-hidden bg-zinc-950 dark:bg-[#0B1221] text-white p-10 sm:p-16 lg:p-20 text-center border border-white/10 shadow-2xl">
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] bg-rose-600/20 blur-3xl rounded-full" />
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <img
                src={MEDIA.examHall2}
                alt="Orimolade Theological Institute students in examination session"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <p className="text-xs font-mono-tabular font-semibold tracking-wide text-rose-300">
                {INSTITUTION_INFO.admissionNotice}
              </p>

              <h2 className="font-display-modern text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08] text-balance">
                Begin your theological studies at OTI Ilorin.
              </h2>

              <p className="text-base text-white/80 leading-relaxed">
                Minimum of five credits in O’Level papers or equivalents. Candidates without English Language can resit for it while on the course.
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onRouteChange('admissions')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-full shadow-lg cursor-pointer whitespace-nowrap"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onRouteChange('about', 'contact-section')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full cursor-pointer whitespace-nowrap"
                >
                  <span>Contact The Registrar</span>
                </motion.button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 7. Our Location — Responsive Interactive Google Map */}
      <OurLocationSection />
    </div>
  );
};

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AcademicProgramme } from '../types';
import { EASE_PREMIUM } from './AnimatedSection';
import { X, CheckCircle2, BookOpen, ShieldCheck, ArrowRight, GraduationCap } from 'lucide-react';

interface ProgrammeDetailModalProps {
  programme: AcademicProgramme | null;
  onClose: () => void;
  onApplyForProgramme: (programmeId: string) => void;
}

export const ProgrammeDetailModal: React.FC<ProgrammeDetailModalProps> = ({
  programme,
  onClose,
  onApplyForProgramme
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (programme) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [programme, onClose]);

  return (
    <AnimatePresence>
      {programme && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white dark:bg-[#0B1120] w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-zinc-200 dark:border-white/10 shadow-2xl rounded-3xl text-zinc-950 dark:text-slate-100"
            role="dialog"
            aria-modal="true"
            aria-labelledby="programme-modal-title"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 bg-white/90 dark:bg-[#0B1120]/90 backdrop-blur-xl border-b border-zinc-200/80 dark:border-white/10 px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-slate-400 font-mono-tabular">
                <span className="text-[#BE123C] dark:text-rose-400 font-semibold">{programme.code}</span>
                <span aria-hidden="true">·</span>
                <span>{programme.degreeType}</span>
              </div>

              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center text-zinc-500 dark:text-slate-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                aria-label="Close programme details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <h2 id="programme-modal-title" className="font-display-modern text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 dark:text-white leading-tight">
                  {programme.title}
                </h2>
                <p className="mt-3 text-base text-zinc-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                  {programme.shortDescription}
                </p>

                {/* Operational Strip */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-[#F8FAFC] dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/10 rounded-2xl text-xs">
                  <div>
                    <span className="block text-zinc-500 dark:text-slate-400 text-[11px]">
                      Awarding Institution
                    </span>
                    <span className="font-semibold text-zinc-950 dark:text-white mt-1 block">
                      {programme.awardingBody}
                    </span>
                  </div>
                  <div>
                    <span className="block text-zinc-500 dark:text-slate-400 text-[11px]">
                      Duration
                    </span>
                    <span className="font-mono-tabular text-zinc-950 dark:text-slate-200 mt-1 block">
                      {programme.duration}
                    </span>
                  </div>
                  <div>
                    <span className="block text-zinc-500 dark:text-slate-400 text-[11px]">
                      Study Mode
                    </span>
                    <span className="font-semibold text-zinc-950 dark:text-slate-200 mt-1 block">
                      {programme.deliveryFormat}
                    </span>
                  </div>
                  <div>
                    <span className="block text-zinc-500 dark:text-slate-400 text-[11px]">
                      Status
                    </span>
                    <span className="font-semibold text-[#BE123C] dark:text-rose-400 mt-1 block">
                      {programme.admissionStatus}
                    </span>
                  </div>
                </div>
              </div>

              {/* Academic Overview */}
              <div className="space-y-3">
                <h3 className="font-display-modern text-xl font-bold text-zinc-950 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#BE123C] dark:text-rose-400" />
                  <span>Programme Overview</span>
                </h3>
                <p className="text-sm text-zinc-600 dark:text-slate-300 leading-relaxed">
                  {programme.overview}
                </p>
              </div>

              {/* Learning Objectives */}
              <div className="space-y-4">
                <h3 className="font-display-modern text-xl font-bold text-zinc-950 dark:text-white">
                  Core Objectives
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {programme.objectives.map((obj, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-4 bg-[#F8FAFC] dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/10 rounded-2xl text-xs text-zinc-600 dark:text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#BE123C] dark:text-rose-400 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Study Focus Areas */}
              <div className="space-y-3">
                <h3 className="font-display-modern text-xl font-bold text-zinc-950 dark:text-white">
                  Areas of Theological Study
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-700 dark:text-slate-300">
                  {programme.focusAreas.map((area, aIdx) => (
                    <div key={aIdx} className="border border-zinc-200/80 dark:border-white/10 px-4 py-3 bg-white dark:bg-white/[0.02] rounded-xl flex items-center gap-2.5">
                      <GraduationCap className="w-4 h-4 text-[#BE123C] dark:text-rose-400 shrink-0" />
                      <span className="font-medium">{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Entry Requirements & Action */}
              <div className="border border-zinc-200/80 dark:border-white/10 p-6 bg-[#F8FAFC] dark:bg-white/[0.04] rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3">
                  <h4 className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-zinc-950 dark:text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#BE123C] dark:text-rose-400" />
                    <span>Admission Requirements</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-slate-300">
                    {programme.entryRequirements.map((req, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2">
                        <span className="text-[#BE123C] dark:text-rose-400 font-bold">·</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onApplyForProgramme(programme.id)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 transition-colors rounded-full cursor-pointer shadow-xs shrink-0 whitespace-nowrap"
                >
                  <span>Apply for this Programme</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

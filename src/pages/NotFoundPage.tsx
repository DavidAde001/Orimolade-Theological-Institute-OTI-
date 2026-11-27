import React from 'react';
import { PageRoute } from '../types';
import { INSTITUTION_INFO } from '../data/institutionData';
import { AnimatedSection } from '../components/AnimatedSection';
import { Home, BookOpen, Mail } from 'lucide-react';

interface NotFoundPageProps {
  onRouteChange: (route: PageRoute, sectionId?: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onRouteChange }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#050811] pt-28 pb-20 flex items-center justify-center">
      <AnimatedSection animation="scale" className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
          Error 404 · Page Not Found
        </p>

        <h1 className="font-display-modern text-4xl sm:text-5xl font-bold text-zinc-950 dark:text-white">
          The Requested Page Cannot Be Located
        </h1>

        <p className="text-base text-zinc-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
          The page or record you are looking for may have moved or no longer exists.
        </p>

        <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          <button
            onClick={() => onRouteChange('home')}
            className="p-5 border border-zinc-200/80 dark:border-white/10 hover:border-[#BE123C] dark:hover:border-rose-500 bg-white dark:bg-[#0B1120] transition-all text-xs space-y-1.5 rounded-2xl cursor-pointer"
          >
            <Home className="w-4 h-4 text-[#BE123C] dark:text-rose-400" />
            <span className="font-display-modern font-bold text-sm text-zinc-950 dark:text-white block">Home</span>
            <span className="text-zinc-500 dark:text-slate-400">Return to overview</span>
          </button>

          <button
            onClick={() => onRouteChange('programmes')}
            className="p-5 border border-zinc-200/80 dark:border-white/10 hover:border-[#BE123C] dark:hover:border-rose-500 bg-white dark:bg-[#0B1120] transition-all text-xs space-y-1.5 rounded-2xl cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#BE123C] dark:text-rose-400" />
            <span className="font-display-modern font-bold text-sm text-zinc-950 dark:text-white block">Programmes</span>
            <span className="text-zinc-500 dark:text-slate-400">View courses</span>
          </button>

          <button
            onClick={() => onRouteChange('about', 'contact-section')}
            className="p-5 border border-zinc-200/80 dark:border-white/10 hover:border-[#BE123C] dark:hover:border-rose-500 bg-white dark:bg-[#0B1120] transition-all text-xs space-y-1.5 rounded-2xl cursor-pointer"
          >
            <Mail className="w-4 h-4 text-[#BE123C] dark:text-rose-400" />
            <span className="font-display-modern font-bold text-sm text-zinc-950 dark:text-white block">Contact</span>
            <span className="text-zinc-500 dark:text-slate-400">Reach The Registrar</span>
          </button>
        </div>

        <div className="pt-8 text-xs text-zinc-500 dark:text-slate-400">
          {INSTITUTION_INFO.name} ({INSTITUTION_INFO.shortName})
        </div>
      </AnimatedSection>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageRoute } from '../types';
import { useTheme } from '../context/ThemeContext';
import { MEDIA } from '../assets/media';
import { Menu, X, ArrowUpRight, Sun, Moon, GraduationCap, Mail } from 'lucide-react';

interface NavbarProps {
  currentRoute: PageRoute;
  onRouteChange: (route: PageRoute, sectionId?: string) => void;
  onOpenAdmissions?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onRouteChange,
  onOpenAdmissions
}) => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: 'home' },
    { label: 'Programmes', route: 'programmes' },
    { label: 'History', route: 'history' },
    { label: 'Admissions', route: 'admissions' },
    { label: 'About', route: 'about' },
  ];

  const handleNavClick = (route: PageRoute, sectionId?: string) => {
    onRouteChange(route, sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'px-3 sm:px-6 pt-3' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ${
          isScrolled
            ? 'max-w-6xl bg-white/85 dark:bg-[#0B1120]/85 backdrop-blur-2xl border border-zinc-200/80 dark:border-white/10 rounded-2xl shadow-lg shadow-zinc-950/5 dark:shadow-black/40 px-4 sm:px-6 py-2.5'
            : 'max-w-7xl bg-transparent border-b border-transparent px-4 sm:px-6 lg:px-8 py-4'
        }`}
      >
        <div className="flex items-center justify-between gap-8">
          
          {/* Zone 1: Institute Crest Logo + "OTI" Wordmark */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-[#E11D48] rounded-lg whitespace-nowrap shrink-0"
            aria-label="Orimolade Theological Institute (OTI) Home"
          >
            <img
              src={MEDIA.logo}
              alt="Orimolade Theological Institute Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-full bg-white p-0.5 shadow-xs ring-1 ring-zinc-200/70 dark:ring-white/15 shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="font-display-modern text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white group-hover:text-[#BE123C] dark:group-hover:text-rose-400 transition-colors">
              OTI
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links starting with Home */}
          <nav
            className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-zinc-100/80 dark:bg-white/[0.05] border border-zinc-200/70 dark:border-white/[0.08]"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive = currentRoute === link.route;
              const href = link.route === 'home' ? '/' : `/${link.route}`;
              return (
                <a
                  key={link.route}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.route);
                  }}
                  className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-zinc-950 dark:text-white font-semibold'
                      : 'text-zinc-600 dark:text-slate-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-white dark:bg-white/15 rounded-full shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Theme Switcher right next to it */}
          <div className="flex items-center gap-2.5 shrink-0">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                if (onOpenAdmissions) onOpenAdmissions();
                else handleNavClick('admissions');
              }}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-tight text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 transition-colors rounded-full shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Apply for Admission</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.button>

            {/* Dark / Light Mode Toggle Button next to Apply button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              onClick={toggleTheme}
              className="w-10 h-10 flex items-center justify-center text-zinc-800 dark:text-slate-200 bg-white/90 dark:bg-white/10 hover:bg-zinc-100 dark:hover:bg-white/15 border border-zinc-200/80 dark:border-white/15 rounded-full transition-colors cursor-pointer shrink-0 shadow-xs"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-4 h-4 text-amber-400" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-4 h-4 text-zinc-700" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Menu Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={() => {
                  if (onOpenAdmissions) onOpenAdmissions();
                  else handleNavClick('admissions');
                }}
                className="sm:hidden px-3.5 py-2 text-xs font-semibold text-white bg-[#BE123C] rounded-full cursor-pointer whitespace-nowrap"
              >
                Apply
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="w-10 h-10 flex items-center justify-center text-zinc-900 dark:text-white bg-white/80 dark:bg-white/10 border border-zinc-200/70 dark:border-white/10 rounded-full transition-colors"
                aria-label={isMobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Modern Mobile Slide-Down Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mx-3 mt-2 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-2xl border border-zinc-200 dark:border-white/10 rounded-2xl shadow-2xl max-h-[calc(100vh-84px)] overflow-y-auto px-5 py-5"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link, idx) => {
                const href = link.route === 'home' ? '/' : `/${link.route}`;
                return (
                  <motion.a
                    key={link.route}
                    href={href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.route);
                    }}
                    className={`flex items-center justify-between py-3 px-4 text-sm font-medium text-left rounded-xl transition-colors ${
                      currentRoute === link.route
                        ? 'bg-rose-50 dark:bg-rose-500/15 text-[#BE123C] dark:text-rose-400 font-semibold'
                        : 'text-zinc-800 dark:text-slate-200 hover:bg-zinc-100 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </motion.a>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-white/10 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (onOpenAdmissions) onOpenAdmissions();
                  else handleNavClick('admissions');
                }}
                className="w-full flex items-center justify-center gap-2 py-3 text-xs font-semibold text-white bg-[#BE123C] hover:bg-[#9F1239] rounded-full transition-colors cursor-pointer"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Apply for Admission</span>
              </button>
              <button
                onClick={() => handleNavClick('about', 'contact-section')}
                className="w-full flex items-center justify-center gap-2 py-3 text-xs font-medium text-zinc-800 dark:text-slate-200 bg-zinc-100 dark:bg-white/10 rounded-full transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact Registry</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageRoute } from '../types';
import { INSTITUTION_INFO } from '../data/institutionData';
import { MEDIA } from '../assets/media';
import {
  AnimatedSection,
  TextReveal,
  ParallaxFrame,
  SpotlightCard,
  StaggerGrid,
  StaggerItem
} from '../components/AnimatedSection';
import {
  Compass,
  Anchor,
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  ArrowRight,
  Building2
} from 'lucide-react';

interface AboutPageProps {
  onRouteChange: (route: PageRoute, sectionId?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onRouteChange }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'The Registrar (General & Admissions)',
    subject: '',
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Full name is required.';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Valid email address is required.';
    if (!formData.subject.trim()) errors.subject = 'Subject line is required.';
    if (!formData.message.trim() || formData.message.length < 15) {
      errors.message = 'Please provide detailed message contents (min. 15 characters).';
    }
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#050811] pt-24 transition-colors duration-300">
      {/* 1. Modern Split About Hero with Real Examination Hall Photography & Official Crest */}
      <section className="relative bg-white dark:bg-[#070B14] border-b border-zinc-200/80 dark:border-white/[0.08] py-16 lg:py-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-modern-dots opacity-40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <AnimatedSection animation="fade-down" className="flex items-center gap-3">
                <img
                  src={MEDIA.logo}
                  alt="Orimolade Theological Institute Crest"
                  className="w-11 h-11 rounded-full bg-white p-0.5 ring-1 ring-zinc-200 dark:ring-white/15 object-contain shrink-0"
                  referrerPolicy="no-referrer"
                />
                <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
                  {INSTITUTION_INFO.affiliation} · Est. {INSTITUTION_INFO.foundedYear}
                </p>
              </AnimatedSection>

              <TextReveal>
                <h1 className="font-display-modern text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-950 dark:text-white tracking-tight leading-[1.06]">
                  About Orimolade Theological Institute
                </h1>
              </TextReveal>

              <AnimatedSection animation="rise" delay={100}>
                <p className="text-base sm:text-lg text-zinc-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                  Founded by the forefathers of Ilorin District out of a clear burden for sound doctrine, godly character, and relevant ministry.
                </p>
              </AnimatedSection>

              <AnimatedSection animation="rise" delay={150} className="pt-4 flex flex-wrap items-center gap-4 text-xs text-zinc-500 dark:text-slate-400 border-t border-zinc-200/80 dark:border-white/10">
                <span className="font-display-modern font-semibold text-sm text-zinc-900 dark:text-white">
                  {INSTITUTION_INFO.motto}
                </span>
                <span aria-hidden="true">·</span>
                <span>Ilorin, Kwara State, Nigeria</span>
              </AnimatedSection>
            </div>

            <AnimatedSection animation="clip-up" delay={120} className="lg:col-span-5">
              <ParallaxFrame
                src={MEDIA.examHall3}
                alt="Students inside Orimolade Theological Institute hall in Ilorin"
                className="h-[340px] sm:h-[400px] rounded-3xl border border-zinc-200/80 dark:border-white/10 bg-zinc-900"
                overlay={
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="text-[11px] font-mono-tabular text-rose-300">Teaching, Mentoring & Service</span>
                    <p className="font-display-modern text-base font-semibold mt-1">Orimolade Theological Institute, Ilorin</p>
                  </div>
                }
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 2. Brief History, Vision & Core Pillars */}
      <section className="py-20 bg-[#F8FAFC] dark:bg-[#050811] border-b border-zinc-200/80 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Editorial Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <AnimatedSection animation="fade-left" className="md:col-span-5 space-y-2">
              <p className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
                History & Founding Vision
              </p>
              <h2 className="font-display-modern text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 dark:text-white leading-tight">
                Honoring Scripture, Pursuing Holiness, Cultivating Ministry
              </h2>
            </AnimatedSection>

            <AnimatedSection animation="fade-right" delay={100} className="md:col-span-7 space-y-4 text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
              <p>
                This theological school was founded by the forefathers of Ilorin District out of a clear burden for sound doctrine, godly character, and relevant ministry. Like the school of the prophets in ancient Israel (2 Kings 2:3), the founders envisioned a place where Scripture would be honored, holiness pursued, and ministry skills cultivated.
              </p>
              <p>
                From its early days in 1987, the school committed itself to biblical fidelity, prayer, and academic excellence. Growth has been steady through years of teaching, mentoring, and service. Through every season, the hand of the Lord has remained evident. We say with confidence, “Hitherto hath the LORD helped us” (1 Samuel 7:12).
              </p>
            </AnimatedSection>
          </div>

          {/* Vision & Affiliation Spotlight Bento */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <AnimatedSection animation="tilt-rise" delay={80}>
              <SpotlightCard className="h-full border border-zinc-200/80 dark:border-white/[0.09] p-8 sm:p-10 bg-white dark:bg-[#0B1120] space-y-4 rounded-3xl shadow-xs">
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#BE123C] text-white flex items-center justify-center mb-5">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="font-display-modern text-2xl font-bold text-zinc-950 dark:text-white mb-3">
                    Founding Vision (2 Kings 2:3)
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
                    Like the school of the prophets in ancient Israel, OTI is dedicated to being a place where Scripture is honored, holiness is pursued, and practical ministry skills are faithfully cultivated in godly character.
                  </p>
                </div>
              </SpotlightCard>
            </AnimatedSection>

            <AnimatedSection animation="tilt-rise" delay={180}>
              <SpotlightCard className="h-full border border-zinc-200/80 dark:border-white/[0.09] p-8 sm:p-10 bg-white dark:bg-[#0B1120] space-y-4 rounded-3xl shadow-xs">
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-zinc-950 dark:bg-white/10 text-white flex items-center justify-center mb-5">
                    <Anchor className="w-5 h-5" />
                  </div>
                  <h3 className="font-display-modern text-2xl font-bold text-zinc-950 dark:text-white mb-3">
                    University Affiliation
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
                    Orimolade Theological Institute is proudly affiliated to Ahmadu Bello University, Zaria, offering the two-year Diploma in Christian Religious Education alongside our Refresher, Diploma, and Bachelor in Theology tracks.
                  </p>
                </div>
              </SpotlightCard>
            </AnimatedSection>
          </div>

          {/* Core Commitments Grid */}
          <div className="space-y-8">
            <AnimatedSection animation="blur-in">
              <p className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400 mb-1">
                Institutional Pillars
              </p>
              <h2 className="font-display-modern text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-white">
                Our Commitments Since 1987
              </h2>
            </AnimatedSection>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Sound Doctrine',
                  desc: 'Honoring the Holy Scriptures and preserving faithful biblical teaching in every classroom.'
                },
                {
                  title: 'Godly Character',
                  desc: 'Pursuing holiness, spiritual integrity, and Christlike maturity among all candidates.'
                },
                {
                  title: 'Prayer & Devotion',
                  desc: 'Maintaining a disciplined culture of prayerful dependence upon the Lord since 1987.'
                },
                {
                  title: 'Academic Excellence',
                  desc: 'Delivering structured theological and Christian Religious Education training.'
                },
                {
                  title: 'Mentoring & Service',
                  desc: 'Steady growth guided by experienced teachers equipping ministers for church and society.'
                },
                {
                  title: 'Relevant Ministry',
                  desc: 'Cultivating practical skills for pastors, evangelists, leaders, and educators.'
                }
              ].map((val, idx) => (
                <StaggerItem key={idx}>
                  <SpotlightCard className="h-full border border-zinc-200/80 dark:border-white/[0.08] p-6 bg-white dark:bg-[#0B1120] rounded-2xl hover:border-zinc-300 dark:hover:border-rose-500/40 transition-colors">
                    <div>
                      <span className="text-xs font-mono-tabular text-[#BE123C] dark:text-rose-400 font-semibold block mb-2">
                        0{idx + 1}.
                      </span>
                      <h4 className="font-display-modern text-lg font-bold text-zinc-950 dark:text-white">
                        {val.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-slate-400 leading-relaxed mt-2">
                        {val.desc}
                      </p>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          {/* Academic Programmes Link */}
          <AnimatedSection animation="scale" className="p-7 sm:p-8 bg-white dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.09] rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-zinc-950 dark:text-white block">
                {INSTITUTION_INFO.admissionNotice}
              </span>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-slate-400 leading-relaxed">
                Explore our Refresher Courses, Diploma in Christian Religious Education (ABU Zaria), Diploma in Theology, and Bachelor in Theology.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onRouteChange('programmes')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-zinc-950 dark:bg-rose-600 hover:opacity-90 rounded-full transition-opacity shrink-0 cursor-pointer"
            >
              <span>Explore Programmes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </AnimatedSection>

        </div>
      </section>

      {/* 3. Integrated Contact & Further Enquiries Section */}
      <section
        id="contact-section"
        className="py-24 bg-white dark:bg-[#070B14] scroll-mt-24"
        aria-label="Contact Orimolade Theological Institute"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="rise" className="max-w-3xl mb-14 space-y-3">
            <p className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
              Address & Further Enquiries
            </p>
            <h2 className="font-display-modern text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 dark:text-white tracking-tight">
              Contact the Institute
            </h2>
            <p className="text-base text-zinc-600 dark:text-slate-300 leading-relaxed">
              Reach out to The Registrar at Orimolade Theological Institute, Ilorin, Kwara State for admissions, programmes, and general correspondence.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left 5 Cols: Real Address, Registrar Address, 3 Phones, Real Email */}
            <div className="lg:col-span-5 space-y-4">
              <AnimatedSection animation="fade-left" delay={60}>
                <SpotlightCard className="p-5 bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.08] rounded-2xl">
                  <div className="flex gap-4 items-start">
                    <MapPin className="w-5 h-5 text-[#BE123C] dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display-modern font-bold text-zinc-950 dark:text-white">
                        Institute Address
                      </h4>
                      <p className="text-xs text-zinc-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                        {INSTITUTION_INFO.addressLine1}<br />
                        {INSTITUTION_INFO.addressLine2}<br />
                        {INSTITUTION_INFO.addressCityState}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRouteChange('home', 'our-location-section')}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#BE123C] dark:text-rose-400 hover:underline cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Find Location on Map</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedSection>

              <AnimatedSection animation="fade-left" delay={120}>
                <SpotlightCard className="p-5 bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.08] rounded-2xl">
                  <div className="flex gap-4 items-start">
                    <Building2 className="w-5 h-5 text-[#BE123C] dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display-modern font-bold text-zinc-950 dark:text-white">
                        Further Enquiries (The Registrar)
                      </h4>
                      <p className="text-xs text-zinc-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                        {INSTITUTION_INFO.registrarOfficeTitle},<br />
                        {INSTITUTION_INFO.registrarAddress}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedSection>

              <AnimatedSection animation="fade-left" delay={180}>
                <SpotlightCard className="p-5 bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.08] rounded-2xl">
                  <div className="flex gap-4 items-start">
                    <Phone className="w-5 h-5 text-[#BE123C] dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display-modern font-bold text-zinc-950 dark:text-white">
                        Phone Numbers
                      </h4>
                      <div className="mt-2 space-y-1.5 text-xs text-zinc-600 dark:text-slate-300">
                        {INSTITUTION_INFO.phoneNumbers.map((num) => (
                          <div key={num}>
                            <a href={`tel:${num}`} className="font-mono-tabular font-semibold text-zinc-900 dark:text-slate-200 hover:text-[#BE123C] dark:hover:text-rose-400">
                              {num}
                            </a>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedSection>

              <AnimatedSection animation="fade-left" delay={240}>
                <SpotlightCard className="p-5 bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.08] rounded-2xl">
                  <div className="flex gap-4 items-start">
                    <Mail className="w-5 h-5 text-[#BE123C] dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display-modern font-bold text-zinc-950 dark:text-white">
                        Email Address
                      </h4>
                      <div className="mt-1.5 text-xs text-zinc-600 dark:text-slate-300">
                        <a href={`mailto:${INSTITUTION_INFO.email}`} className="font-medium text-zinc-900 dark:text-slate-200 hover:text-[#BE123C] dark:hover:text-rose-400 break-all">
                          {INSTITUTION_INFO.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedSection>
            </div>

            {/* Right 7 Cols: Interactive Contact Correspondence Form */}
            <AnimatedSection animation="fade-right" delay={120} className="lg:col-span-7">
              <div className="bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.09] p-7 sm:p-10 rounded-3xl shadow-xs">
                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                      noValidate
                    >
                      <div className="border-b border-zinc-200/80 dark:border-white/10 pb-4">
                        <h3 className="font-display-modern text-2xl font-bold text-zinc-950 dark:text-white">
                          Send an Enquiry to The Registrar
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-slate-400 mt-1">
                          Correspondence will be addressed by Orimolade Theological Institute, Ilorin.
                        </p>
                      </div>

                      <div>
                        <label htmlFor="contactName" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                          Full Name <span className="text-[#BE123C] dark:text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="contactName"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your full name"
                          className={`w-full px-4 py-3 text-sm bg-white dark:bg-white/[0.04] border ${
                            formErrors.name ? 'border-[#BE123C]' : 'border-zinc-200 dark:border-white/10'
                          } rounded-xl text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500 transition-colors`}
                        />
                        {formErrors.name && (
                          <p className="text-xs text-[#BE123C] dark:text-rose-400 mt-1">{formErrors.name}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contactEmail" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                            Email Address <span className="text-[#BE123C] dark:text-rose-400">*</span>
                          </label>
                          <input
                            type="email"
                            id="contactEmail"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="name@example.com"
                            className={`w-full px-4 py-3 text-sm bg-white dark:bg-white/[0.04] border ${
                              formErrors.email ? 'border-[#BE123C]' : 'border-zinc-200 dark:border-white/10'
                            } rounded-xl text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500 transition-colors`}
                          />
                          {formErrors.email && (
                            <p className="text-xs text-[#BE123C] dark:text-rose-400 mt-1">{formErrors.email}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="contactPhone" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="contactPhone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="e.g. 0803..."
                            className="w-full px-4 py-3 text-sm bg-white dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 rounded-xl text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="department" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                          Recipient Office
                        </label>
                        <select
                          id="department"
                          name="department"
                          value={formData.department}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 text-sm bg-white dark:bg-slate-900 border border-zinc-200 dark:border-white/10 rounded-xl text-zinc-950 dark:text-white focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500"
                        >
                          <option value="The Registrar (General & Admissions)">The Registrar (General & Admissions)</option>
                          <option value="Ahmadu Bello University Affiliate Desk">Ahmadu Bello University Affiliate Desk</option>
                          <option value="Bachelor & Diploma in Theology">Bachelor & Diploma in Theology</option>
                          <option value="Refresher & Leadership Courses">Refresher & Leadership Courses</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contactSubject" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                          Subject <span className="text-[#BE123C] dark:text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="contactSubject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          placeholder="e.g. Enquiry on Diploma in Christian Religious Education"
                          className={`w-full px-4 py-3 text-sm bg-white dark:bg-white/[0.04] border ${
                            formErrors.subject ? 'border-[#BE123C]' : 'border-zinc-200 dark:border-white/10'
                          } rounded-xl text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500 transition-colors`}
                        />
                        {formErrors.subject && (
                          <p className="text-xs text-[#BE123C] dark:text-rose-400 mt-1">{formErrors.subject}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contactMessage" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                          Message <span className="text-[#BE123C] dark:text-rose-400">*</span>
                        </label>
                        <textarea
                          id="contactMessage"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Write your enquiry..."
                          className={`w-full px-4 py-3 text-sm bg-white dark:bg-white/[0.04] border ${
                            formErrors.message ? 'border-[#BE123C]' : 'border-zinc-200 dark:border-white/10'
                          } rounded-xl text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500`}
                        />
                        {formErrors.message && (
                          <p className="text-xs text-[#BE123C] dark:text-rose-400 mt-1">{formErrors.message}</p>
                        )}
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 py-3.5 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 transition-colors rounded-full cursor-pointer shadow-sm"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </motion.button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 space-y-6 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-200 dark:border-emerald-500/20">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
                          Message Recorded Successfully
                        </p>
                        <h3 className="font-display-modern text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white">
                          Thank You, {formData.name}
                        </h3>
                        <p className="text-sm text-zinc-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                          Your message for {formData.department} has been logged. For urgent enquiries, please call {INSTITUTION_INFO.phoneNumbers.join(', ')} or email {INSTITUTION_INFO.email}.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setFormSubmitted(false);
                          setFormData({
                            name: '',
                            email: '',
                            phone: '',
                            department: 'The Registrar (General & Admissions)',
                            subject: '',
                            message: ''
                          });
                        }}
                        className="px-6 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white bg-zinc-200/80 dark:bg-white/10 rounded-full cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>
    </div>
  );
};

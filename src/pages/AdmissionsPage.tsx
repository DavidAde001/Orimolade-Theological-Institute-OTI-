import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageRoute } from '../types';
import { INSTITUTION_INFO, ACADEMIC_PROGRAMMES, ADMISSION_FAQS } from '../data/institutionData';
import {
  AnimatedSection,
  TextReveal,
  SpotlightCard,
  EASE_PREMIUM
} from '../components/AnimatedSection';
import { CheckCircle2, Send, Phone, ChevronDown, Download, MessageCircle, FileText } from 'lucide-react';
import { generateAdmissionPdf, AdmissionSubmissionRecord } from '../utils/generateAdmissionPdf';

const REGISTRAR_CONTACT_OPTIONS = [
  {
    number: '08033857443',
    whatsappInternational: '2348033857443',
    label: 'Admissions Desk 1'
  },
  {
    number: '08035785432',
    whatsappInternational: '2348035785432',
    label: 'Admissions Desk 2'
  }
] as const;

interface AdmissionsPageProps {
  onRouteChange: (route: PageRoute, sectionId?: string) => void;
  preselectedProgrammeId?: string;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({
  onRouteChange,
  preselectedProgrammeId
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    programmeId: preselectedProgrammeId || 'bachelor-theology',
    educationalQualification: 'Minimum of Five (5) O’Level Credits (WAEC / NECO / Equivalent)',
    englishStatus: 'Have O’Level Credit in English Language',
    statement: '',
    agreedToTerms: false
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submissionReference, setSubmissionReference] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<AdmissionSubmissionRecord | null>(null);
  const [pdfDownloadCount, setPdfDownloadCount] = useState(0);
  const [selectedContactNumber, setSelectedContactNumber] = useState<'08033857443' | '08035785432'>('08033857443');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full legal name is required.';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Valid email address is required.';
    if (!formData.phone.trim() || formData.phone.length < 7) errors.phone = 'Valid telephone contact is required.';
    if (!formData.statement.trim() || formData.statement.length < 15) {
      errors.statement = 'Please provide a brief statement of calling or inquiry (min. 15 characters).';
    }
    if (!formData.agreedToTerms) {
      errors.agreedToTerms = 'You must confirm that the provided information is accurate.';
    }
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const selectedProgramme = ACADEMIC_PROGRAMMES.find((p) => p.id === formData.programmeId);
    const ref = `OTI-ADM-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: AdmissionSubmissionRecord = {
      reference: ref,
      submittedAt: new Date().toLocaleString('en-NG', {
        dateStyle: 'medium',
        timeStyle: 'short'
      }),
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      programmeTitle: selectedProgramme?.title || formData.programmeId,
      awardingBody: selectedProgramme?.awardingBody || INSTITUTION_INFO.name,
      duration: selectedProgramme?.duration || 'As specified',
      educationalQualification: formData.educationalQualification,
      englishStatus: formData.englishStatus,
      statement: formData.statement.trim()
    };

    setSubmissionReference(ref);
    setSubmittedRecord(record);
    setFormSubmitted(true);
    generateAdmissionPdf(record);
    setPdfDownloadCount(1);
  };

  const handleRedownloadPdf = () => {
    if (!submittedRecord) return;
    generateAdmissionPdf(submittedRecord);
    setPdfDownloadCount((count) => count + 1);
  };

  const activeContact =
    REGISTRAR_CONTACT_OPTIONS.find((opt) => opt.number === selectedContactNumber) ||
    REGISTRAR_CONTACT_OPTIONS[0];

  const buildWhatsAppHref = (intlNumber: string) => {
    if (!submittedRecord) return `https://wa.me/${intlNumber}`;
    const message = [
      `Hello, I am ${submittedRecord.fullName}.`,
      `I have completed the Orimolade Theological Institute Admission Application & Enquiry Form.`,
      `Reference: ${submittedRecord.reference}`,
      `Programme: ${submittedRecord.programmeTitle}`,
      `Phone: ${submittedRecord.phone}`,
      `Email: ${submittedRecord.email}`,
      `I am attaching my downloaded Admission Application PDF (OTI-Admission-Application-${submittedRecord.reference}.pdf) to continue my application process.`
    ].join('\n');
    return `https://wa.me/${intlNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#050811] pt-24 transition-colors duration-300">
      {/* 1. Modern Cohort Hero */}
      <section className="relative bg-white dark:bg-[#070B14] border-b border-zinc-200/80 dark:border-white/[0.08] py-16 lg:py-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-modern-dots opacity-40" />
        <div className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[360px] bg-rose-500/[0.06] dark:bg-rose-500/[0.12] blur-3xl rounded-full" />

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
                  Admissions & Ministerial Enrolment
                </h1>
              </TextReveal>

              <AnimatedSection animation="rise" delay={100}>
                <p className="text-base sm:text-lg text-zinc-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                  {INSTITUTION_INFO.admissionNotice} Candidates seeking sound doctrine, godly character, and relevant ministry training are invited to apply.
                </p>
              </AnimatedSection>
            </div>

            <AnimatedSection animation="scale" delay={140} className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/10 space-y-2.5">
                <span className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400 block">
                  Admission Requirements
                </span>
                <p className="font-display-modern text-lg font-bold text-zinc-950 dark:text-white">
                  {INSTITUTION_INFO.admissionRequirementPrimary}
                </p>
                <p className="text-xs text-zinc-600 dark:text-slate-400">
                  {INSTITUTION_INFO.admissionRequirementEnglishNote}
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* 2. Interactive Vertical Roadmap & Intake Portal */}
      <section className="py-20 bg-[#F8FAFC] dark:bg-[#050811] border-b border-zinc-200/80 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left 5 Cols: Connected Vertical Roadmap & Official Requirements */}
            <div className="lg:col-span-5 space-y-10">
              <AnimatedSection animation="fade-left">
                <p className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400 mb-2">
                  Enrolment Process
                </p>
                <h2 className="font-display-modern text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white">
                  How to Apply to OTI
                </h2>
              </AnimatedSection>

              <div className="relative space-y-6 before:absolute before:left-4 before:top-4 before:bottom-4 before:w-px before:bg-zinc-200 dark:before:bg-white/10">
                {[
                  {
                    step: '01',
                    title: 'Choose Your Programme',
                    desc: 'Select from our Refresher Courses, ABU Zaria affiliated Diploma in Christian Religious Education, Diploma in Theology, or Bachelor in Theology.'
                  },
                  {
                    step: '02',
                    title: 'Verify O’Level Qualifications',
                    desc: 'Confirm a minimum of five credits in O’Level papers or equivalents (English Language can be resat while on the course).'
                  },
                  {
                    step: '03',
                    title: 'Submit Application Enquiry',
                    desc: 'Complete the Admissions Intake Form or contact the Registrar directly at Etche Educational Resource Center, Ilorin.'
                  },
                  {
                    step: '04',
                    title: 'Registrar Screening & Enrolment',
                    desc: 'Complete screening with The Registrar and commence studies at the institute.'
                  }
                ].map((item, idx) => (
                  <AnimatedSection key={idx} animation="fade-left" delay={idx * 70} className="relative flex gap-5 items-start group">
                    <span className="relative z-10 w-8 h-8 rounded-full bg-white dark:bg-[#0B1120] border border-zinc-300 dark:border-white/20 text-zinc-950 dark:text-white flex items-center justify-center shrink-0 text-xs font-mono-tabular font-bold group-hover:bg-[#BE123C] group-hover:text-white group-hover:border-[#BE123C] transition-colors">
                      {item.step}
                    </span>
                    <div className="pt-0.5">
                      <h4 className="font-display-modern text-base font-bold text-zinc-950 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-zinc-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>

              <AnimatedSection animation="tilt-rise" delay={180}>
                <SpotlightCard className="p-6 sm:p-7 bg-white dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.09] space-y-3 rounded-3xl shadow-xs">
                  <div>
                    <span className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-zinc-950 dark:text-white block mb-3">
                      Official Admission Criteria
                    </span>
                    <ul className="text-xs text-zinc-600 dark:text-slate-300 space-y-2.5">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#BE123C] dark:text-rose-400 shrink-0 mt-0.5" />
                        <span>{INSTITUTION_INFO.admissionRequirementPrimary}</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#BE123C] dark:text-rose-400 shrink-0 mt-0.5" />
                        <span>{INSTITUTION_INFO.admissionRequirementEnglishNote}</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#BE123C] dark:text-rose-400 shrink-0 mt-0.5" />
                        <span>{INSTITUTION_INFO.admissionNotice}</span>
                      </li>
                    </ul>
                    <div className="mt-4 pt-4 border-t border-zinc-200/70 dark:border-white/10 text-xs text-zinc-500 dark:text-slate-400">
                      <strong className="text-zinc-900 dark:text-white block mb-1">Further Enquiries:</strong>
                      <span>{INSTITUTION_INFO.registrarOfficeTitle}, {INSTITUTION_INFO.registrarAddress}</span>
                    </div>
                  </div>
                </SpotlightCard>
              </AnimatedSection>
            </div>

            {/* Right 7 Cols: Modern Registry Intake Portal */}
            <AnimatedSection animation="fade-right" delay={120} className="lg:col-span-7">
              <div className="bg-white dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.09] p-7 sm:p-10 rounded-3xl shadow-sm">
                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-6"
                      noValidate
                    >
                      <div className="border-b border-zinc-200/80 dark:border-white/10 pb-5">
                        <p className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
                          Office of The Registrar · Ilorin
                        </p>
                        <h3 className="font-display-modern text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white mt-1">
                          Admission Application & Enquiry Form
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-slate-400 mt-1">
                          Submit your details to register your interest with Orimolade Theological Institute.
                        </p>
                      </div>

                      <div>
                        <label htmlFor="fullName" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                          Full Name <span className="text-[#BE123C] dark:text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className={`w-full px-4 py-3 text-sm bg-[#F8FAFC] dark:bg-white/[0.04] border ${
                            formErrors.fullName ? 'border-[#BE123C]' : 'border-zinc-200 dark:border-white/10'
                          } rounded-xl text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500 transition-colors`}
                        />
                        {formErrors.fullName && (
                          <p className="text-xs text-[#BE123C] dark:text-rose-400 mt-1">{formErrors.fullName}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="email" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                            Email Address <span className="text-[#BE123C] dark:text-rose-400">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="name@example.com"
                            className={`w-full px-4 py-3 text-sm bg-[#F8FAFC] dark:bg-white/[0.04] border ${
                              formErrors.email ? 'border-[#BE123C]' : 'border-zinc-200 dark:border-white/10'
                            } rounded-xl text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500 transition-colors`}
                          />
                          {formErrors.email && (
                            <p className="text-xs text-[#BE123C] dark:text-rose-400 mt-1">{formErrors.email}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="phone" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                            Phone Number <span className="text-[#BE123C] dark:text-rose-400">*</span>
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="e.g. 0803..."
                            className={`w-full px-4 py-3 text-sm bg-[#F8FAFC] dark:bg-white/[0.04] border ${
                              formErrors.phone ? 'border-[#BE123C]' : 'border-zinc-200 dark:border-white/10'
                            } rounded-xl text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500 transition-colors`}
                          />
                          {formErrors.phone && (
                            <p className="text-xs text-[#BE123C] dark:text-rose-400 mt-1">{formErrors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="programmeId" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                          Programme of Interest
                        </label>
                        <select
                          id="programmeId"
                          name="programmeId"
                          value={formData.programmeId}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 text-sm bg-[#F8FAFC] dark:bg-slate-900 border border-zinc-200 dark:border-white/10 rounded-xl text-zinc-950 dark:text-white focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500"
                        >
                          {ACADEMIC_PROGRAMMES.map((prog) => (
                            <option key={prog.id} value={prog.id}>
                              {prog.title} ({prog.awardingBody} — {prog.duration})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="educationalQualification" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                            O’Level / Academic Qualification
                          </label>
                          <select
                            id="educationalQualification"
                            name="educationalQualification"
                            value={formData.educationalQualification}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 text-sm bg-[#F8FAFC] dark:bg-slate-900 border border-zinc-200 dark:border-white/10 rounded-xl text-zinc-950 dark:text-white focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500"
                          >
                            <option value="Minimum of Five (5) O’Level Credits (WAEC / NECO / Equivalent)">Minimum of Five (5) O’Level Credits</option>
                            <option value="O’Level Equivalent / Theological Certificate">O’Level Equivalent / Certificate</option>
                            <option value="Diploma in Theology / CRE">Diploma in Theology / CRE</option>
                            <option value="Higher Academic Qualification">Higher Academic Qualification</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="englishStatus" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                            English Language Requirement
                          </label>
                          <select
                            id="englishStatus"
                            name="englishStatus"
                            value={formData.englishStatus}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 text-sm bg-[#F8FAFC] dark:bg-slate-900 border border-zinc-200 dark:border-white/10 rounded-xl text-zinc-950 dark:text-white focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500"
                          >
                            <option value="Have O’Level Credit in English Language">Have O’Level Credit in English Language</option>
                            <option value="Will resit English Language while on the course">Will resit English Language while on the course</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="statement" className="block text-xs font-semibold text-zinc-900 dark:text-slate-200 mb-1.5">
                          Statement of Calling / Enquiries <span className="text-[#BE123C] dark:text-rose-400">*</span>
                        </label>
                        <textarea
                          id="statement"
                          name="statement"
                          rows={4}
                          value={formData.statement}
                          onChange={handleInputChange}
                          placeholder="Share your interest or questions for The Registrar..."
                          className={`w-full px-4 py-3 text-sm bg-[#F8FAFC] dark:bg-white/[0.04] border ${
                            formErrors.statement ? 'border-[#BE123C]' : 'border-zinc-200 dark:border-white/10'
                          } rounded-xl text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-hidden focus:border-[#BE123C] dark:focus:border-rose-500`}
                        />
                        {formErrors.statement && (
                          <p className="text-xs text-[#BE123C] dark:text-rose-400 mt-1">{formErrors.statement}</p>
                        )}
                      </div>

                      <div>
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            name="agreedToTerms"
                            checked={formData.agreedToTerms}
                            onChange={handleInputChange}
                            className="mt-1 rounded text-[#BE123C] focus:ring-[#BE123C]"
                          />
                          <span className="text-xs text-zinc-600 dark:text-slate-300 leading-relaxed">
                            I certify that the information supplied is accurate and understand that admission is subject to verification by Orimolade Theological Institute.
                          </span>
                        </label>
                        {formErrors.agreedToTerms && (
                          <p className="text-xs text-[#BE123C] dark:text-rose-400 mt-1">{formErrors.agreedToTerms}</p>
                        )}
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 py-3.5 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 transition-colors rounded-full cursor-pointer shadow-sm"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Admission Enquiry</span>
                      </motion.button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-6 space-y-6"
                    >
                      <div className="text-center space-y-3">
                        <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-200 dark:border-emerald-500/20">
                          <CheckCircle2 className="w-7 h-7" />
                        </div>

                        <div className="space-y-1.5">
                          <p className="text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
                            Application Recorded · PDF Downloaded
                          </p>
                          <h3 className="font-display-modern text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white">
                            Thank You, {submittedRecord?.fullName || formData.fullName}
                          </h3>
                          <p className="text-xs sm:text-sm text-zinc-600 dark:text-slate-300 max-w-lg mx-auto">
                            Your application PDF has been generated. Re-download it anytime below, then choose one of the two Registrar lines to submit your PDF on WhatsApp or call directly.
                          </p>
                        </div>
                      </div>

                      {/* Submitted Summary + PDF Re-download Box */}
                      <div className="p-5 bg-[#F8FAFC] dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/10 rounded-2xl space-y-3 text-xs">
                        <div className="flex flex-wrap justify-between items-center gap-2 pb-2.5 border-b border-zinc-200/80 dark:border-white/10">
                          <span className="text-zinc-500 dark:text-slate-400">Reference Number</span>
                          <span className="font-mono-tabular font-bold text-zinc-950 dark:text-white">{submissionReference}</span>
                        </div>
                        <div className="flex flex-wrap justify-between items-center gap-2">
                          <span className="text-zinc-500 dark:text-slate-400">Programme</span>
                          <span className="font-semibold text-zinc-950 dark:text-white text-right">
                            {submittedRecord?.programmeTitle}
                          </span>
                        </div>
                        <div className="flex flex-wrap justify-between items-center gap-2">
                          <span className="text-zinc-500 dark:text-slate-400">Document File</span>
                          <span className="font-mono-tabular text-zinc-700 dark:text-slate-300 text-right">
                            OTI-Admission-Application-{submissionReference}.pdf
                          </span>
                        </div>

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={handleRedownloadPdf}
                            className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-zinc-950 dark:text-white bg-white dark:bg-[#0B1120] border border-zinc-300 dark:border-white/20 hover:border-[#BE123C] dark:hover:border-rose-400 rounded-xl transition-colors cursor-pointer shadow-xs"
                          >
                            <Download className="w-4 h-4 text-[#BE123C] dark:text-rose-400" />
                            <span>
                              {pdfDownloadCount > 1
                                ? `Re-download Application PDF (Downloaded ${pdfDownloadCount}×)`
                                : 'Download / Re-download Application PDF'}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Step 2: Choose Phone Number to Submit PDF via WhatsApp or Call */}
                      <div className="p-5 sm:p-6 bg-[#F8FAFC] dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/10 rounded-2xl space-y-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
                            <FileText className="w-3.5 h-3.5" />
                            <span>Continue Application Process</span>
                          </div>
                          <h4 className="font-display-modern text-lg font-bold text-zinc-950 dark:text-white">
                            Choose a Registrar Number (WhatsApp or Direct Call)
                          </h4>
                          <p className="text-xs text-zinc-600 dark:text-slate-400 leading-relaxed">
                            Select either <span className="font-mono-tabular font-semibold text-zinc-900 dark:text-white">08033857443</span> or <span className="font-mono-tabular font-semibold text-zinc-900 dark:text-white">08035785432</span> to open a WhatsApp chat and send your downloaded PDF, or call directly instead.
                          </p>
                        </div>

                        {/* Number Selection Radio Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Select Registrar Phone Number">
                          {REGISTRAR_CONTACT_OPTIONS.map((option) => {
                            const isSelected = selectedContactNumber === option.number;
                            return (
                              <label
                                key={option.number}
                                className={`flex items-center justify-between gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                                  isSelected
                                    ? 'bg-white dark:bg-[#0B1120] border-[#BE123C] dark:border-rose-500 ring-1 ring-[#BE123C]/30 dark:ring-rose-500/30 shadow-xs'
                                    : 'bg-white/60 dark:bg-white/[0.02] border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <input
                                    type="radio"
                                    name="registrarContact"
                                    value={option.number}
                                    checked={isSelected}
                                    onChange={() => setSelectedContactNumber(option.number)}
                                    className="text-[#BE123C] focus:ring-[#BE123C]"
                                  />
                                  <div>
                                    <span className="block text-[11px] font-medium text-zinc-500 dark:text-slate-400">
                                      {option.label}
                                    </span>
                                    <span className="font-mono-tabular text-sm font-bold text-zinc-950 dark:text-white">
                                      {option.number}
                                    </span>
                                  </div>
                                </div>
                                {isSelected && (
                                  <span className="text-[10px] font-mono-tabular font-semibold text-[#BE123C] dark:text-rose-400">
                                    Selected
                                  </span>
                                )}
                              </label>
                            );
                          })}
                        </div>

                        {/* Primary WhatsApp & Alternative Call Actions for Chosen Number */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          <a
                            href={buildWhatsAppHref(activeContact.whatsappInternational)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-full transition-colors shadow-sm text-center"
                          >
                            <MessageCircle className="w-4 h-4 shrink-0" />
                            <span>Submit PDF via WhatsApp ({activeContact.number})</span>
                          </a>

                          <a
                            href={`tel:${activeContact.number}`}
                            className="flex items-center justify-center gap-2 py-3.5 px-4 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#BE123C] dark:bg-rose-600 dark:hover:bg-rose-500 rounded-full transition-colors shadow-sm text-center"
                          >
                            <Phone className="w-4 h-4 shrink-0" />
                            <span>Call {activeContact.number} Instead</span>
                          </a>
                        </div>
                      </div>

                      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setFormSubmitted(false);
                            setSubmittedRecord(null);
                            setPdfDownloadCount(0);
                            setFormData({
                              fullName: '',
                              email: '',
                              phone: '',
                              programmeId: 'bachelor-theology',
                              educationalQualification: 'Minimum of Five (5) O’Level Credits (WAEC / NECO / Equivalent)',
                              englishStatus: 'Have O’Level Credit in English Language',
                              statement: '',
                              agreedToTerms: false
                            });
                          }}
                          className="px-5 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white bg-zinc-100 dark:bg-white/10 rounded-full cursor-pointer"
                        >
                          Submit Another Enquiry
                        </button>
                        <button
                          type="button"
                          onClick={() => onRouteChange('programmes')}
                          className="px-5 py-2.5 text-xs font-semibold text-white bg-zinc-950 dark:bg-rose-600 rounded-full cursor-pointer"
                        >
                          Return to Programmes
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>

      {/* 3. Accordion FAQ Section */}
      <section className="py-20 bg-white dark:bg-[#070B14]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <AnimatedSection animation="blur-in" className="text-center space-y-3">
            <p className="text-xs font-mono-tabular font-semibold tracking-wide text-[#BE123C] dark:text-rose-400">
              Admissions Support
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
                  className="bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/[0.08] overflow-hidden rounded-2xl"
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

          <AnimatedSection animation="scale" className="p-6 sm:p-7 bg-[#F8FAFC] dark:bg-[#0B1120] border border-zinc-200/80 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl">
            <div>
              <span className="font-display-modern font-bold text-base text-zinc-950 dark:text-white block">
                Further Enquiries — Contact The Registrar
              </span>
              <span className="text-xs text-zinc-500 dark:text-slate-400 font-mono-tabular">
                {INSTITUTION_INFO.phoneNumbers.join(' · ')}
              </span>
            </div>
            <a
              href={`tel:${INSTITUTION_INFO.phoneNumbers[0]}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-950 dark:bg-rose-600 text-white text-xs font-semibold rounded-full hover:opacity-90 transition-opacity shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call {INSTITUTION_INFO.phoneNumbers[0]}</span>
            </a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

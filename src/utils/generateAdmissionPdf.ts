import { jsPDF } from 'jspdf';
import { INSTITUTION_INFO } from '../data/institutionData';

export interface AdmissionSubmissionRecord {
  reference: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  programmeTitle: string;
  awardingBody: string;
  duration: string;
  educationalQualification: string;
  englishStatus: string;
  statement: string;
}

export function generateAdmissionPdf(record: AdmissionSubmissionRecord): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;

  // Header Banner
  doc.setFillColor(190, 18, 60); // #BE123C
  doc.rect(0, 0, pageWidth, 38, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text(INSTITUTION_INFO.name.toUpperCase(), margin, 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(
    `${INSTITUTION_INFO.affiliation}  |  Founded ${INSTITUTION_INFO.foundedYear}`,
    margin,
    22
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('ADMISSION APPLICATION & ENQUIRY FORM', margin, 31);

  // Reference & Timestamp Bar
  let y = 48;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(228, 228, 231);
  doc.roundedRect(margin, y, contentWidth, 16, 2, 2, 'FD');

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('APPLICATION REFERENCE', margin + 5, y + 6);
  doc.text('DATE SUBMITTED', pageWidth - margin - 55, y + 6);

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(record.reference, margin + 5, y + 12.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(record.submittedAt, pageWidth - margin - 55, y + 12.5);

  y += 26;

  const drawSectionHeading = (title: string) => {
    doc.setTextColor(190, 18, 60);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(title.toUpperCase(), margin, y);
    y += 2.5;
    doc.setDrawColor(228, 228, 231);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6.5;
  };

  const drawField = (label: string, value: string) => {
    doc.setTextColor(100, 116, 139);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(label, margin, y);

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const wrapped = doc.splitTextToSize(value || '—', contentWidth - 52);
    doc.text(wrapped, margin + 52, y);
    y += Math.max(wrapped.length * 5.2, 6.5) + 1.5;
  };

  drawSectionHeading('Applicant Details');
  drawField('Full Name:', record.fullName);
  drawField('Email Address:', record.email);
  drawField('Phone Number:', record.phone);

  y += 4;
  drawSectionHeading('Programme & Qualifications');
  drawField('Programme:', record.programmeTitle);
  drawField('Awarding Body:', record.awardingBody);
  drawField('Duration:', record.duration);
  drawField('O’Level Qualification:', record.educationalQualification);
  drawField('English Requirement:', record.englishStatus);

  y += 4;
  drawSectionHeading('Statement of Calling / Enquiries');
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const statementLines = doc.splitTextToSize(record.statement, contentWidth);
  doc.text(statementLines, margin, y);
  y += statementLines.length * 5.4 + 10;

  // Next Steps Box
  if (y > 235) {
    doc.addPage();
    y = 20;
  }

  doc.setFillColor(254, 242, 242);
  doc.setDrawColor(254, 205, 211);
  doc.roundedRect(margin, y, contentWidth, 34, 2, 2, 'FD');

  doc.setTextColor(159, 18, 57);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text('NEXT STEP: SUBMIT THIS PDF TO COMPLETE YOUR APPLICATION', margin + 5, y + 7.5);

  doc.setTextColor(39, 39, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  const nextStepText = doc.splitTextToSize(
    `Send this downloaded PDF via WhatsApp to 08033857443 or 08035785432, or call either number directly to continue your admission screening with The Registrar.`,
    contentWidth - 10
  );
  doc.text(nextStepText, margin + 5, y + 14);

  doc.setFont('helvetica', 'bold');
  doc.text(
    `Registrar Lines: 08033857443  |  08035785432  |  08037611655`,
    margin + 5,
    y + 27.5
  );

  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setDrawColor(228, 228, 231);
  doc.line(margin, pageHeight - 20, pageWidth - margin, pageHeight - 20);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(
    `${INSTITUTION_INFO.registrarOfficeTitle}, ${INSTITUTION_INFO.registrarAddress}`,
    margin,
    pageHeight - 14
  );
  doc.text(`Email: ${INSTITUTION_INFO.email}`, margin, pageHeight - 9.5);

  doc.save(`OTI-Admission-Application-${record.reference}.pdf`);
}

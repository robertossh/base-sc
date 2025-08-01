import jsPDF from 'jspdf';
import { portfolioData } from '../data/portfolioData';

export const generatePDF = () => {
  const doc = new jsPDF();
  const { personal, about, experience, courses, skills } = portfolioData;
  
  let yPosition = 20;
  const lineHeight = 7;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 20;

  // Helper function to add new page if needed
  const checkPageBreak = (requiredSpace = 20) => {
    if (yPosition + requiredSpace > pageHeight - margin) {
      doc.addPage();
      yPosition = 20;
    }
  };

  // Helper function to add text with word wrap
  const addText = (text, x, y, maxWidth = 170, fontSize = 10) => {
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, x, y);
    return lines.length * lineHeight;
  };

  // Header
  doc.setFontSize(20);
  doc.setFont(undefined, 'bold');
  doc.text(personal.name, 20, yPosition);
  yPosition += 10;

  doc.setFontSize(14);
  doc.setFont(undefined, 'normal');
  doc.text(personal.title, 20, yPosition);
  yPosition += 15;

  // Contact Info
  doc.setFontSize(10);
  doc.text(`Email: ${personal.email}`, 20, yPosition);
  yPosition += lineHeight;
  doc.text(`Telefone: ${personal.phone}`, 20, yPosition);
  yPosition += lineHeight;
  doc.text(`Localização: ${personal.location}`, 20, yPosition);
  yPosition += lineHeight;
  doc.text(`LinkedIn: ${personal.linkedin}`, 20, yPosition);
  yPosition += 15;

  // Summary
  checkPageBreak(30);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('RESUMO PROFISSIONAL', 20, yPosition);
  yPosition += 10;

  doc.setFont(undefined, 'normal');
  doc.setFontSize(10);
  const summaryHeight = addText(personal.summary, 20, yPosition);
  yPosition += summaryHeight + 10;

  // Experience
  checkPageBreak(40);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('EXPERIÊNCIA PROFISSIONAL', 20, yPosition);
  yPosition += 10;

  experience.forEach((exp, index) => {
    checkPageBreak(35);
    
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text(exp.position, 20, yPosition);
    yPosition += lineHeight;

    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`${exp.company} | ${exp.period}`, 20, yPosition);
    yPosition += lineHeight;
    doc.text(exp.location, 20, yPosition);
    yPosition += lineHeight + 2;

    exp.responsibilities.forEach(resp => {
      checkPageBreak(10);
      const respHeight = addText(`• ${resp}`, 25, yPosition, 165);
      yPosition += respHeight + 2;
    });
    
    yPosition += 5;
  });

  // Education
  checkPageBreak(30);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('FORMAÇÃO ACADÊMICA', 20, yPosition);
  yPosition += 10;

  about.education.forEach(edu => {
    checkPageBreak(20);
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'bold');
    doc.text(edu.degree, 20, yPosition);
    yPosition += lineHeight;

    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`${edu.institution} | ${edu.year}`, 20, yPosition);
    yPosition += lineHeight;
    
    if (edu.description) {
      const descHeight = addText(edu.description, 20, yPosition, 170, 9);
      yPosition += descHeight + 5;
    } else {
      yPosition += 5;
    }
  });

  // Courses
  checkPageBreak(30);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('CURSOS E CERTIFICAÇÕES', 20, yPosition);
  yPosition += 10;

  courses.forEach(course => {
    checkPageBreak(15);
    
    doc.setFontSize(11);
    doc.setFont(undefined, 'bold');
    doc.text(course.name, 20, yPosition);
    yPosition += lineHeight;

    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`${course.institution} | ${course.year} | ${course.hours}`, 20, yPosition);
    yPosition += lineHeight;
    
    if (course.description) {
      const descHeight = addText(course.description, 20, yPosition, 170, 9);
      yPosition += descHeight + 5;
    } else {
      yPosition += 5;
    }
  });

  // Technical Skills
  checkPageBreak(30);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('HABILIDADES TÉCNICAS', 20, yPosition);
  yPosition += 10;

  skills.technical.forEach(skill => {
    checkPageBreak(8);
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`• ${skill.name} (${skill.level}%)`, 20, yPosition);
    yPosition += lineHeight;
  });

  yPosition += 5;

  // Soft Skills
  checkPageBreak(20);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('COMPETÊNCIAS COMPORTAMENTAIS', 20, yPosition);
  yPosition += 10;

  const softSkillsText = skills.soft.join(' • ');
  const softSkillsHeight = addText(`• ${softSkillsText}`, 20, yPosition);
  yPosition += softSkillsHeight + 10;

  // Languages
  checkPageBreak(20);
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.text('IDIOMAS', 20, yPosition);
  yPosition += 10;

  skills.languages.forEach(lang => {
    checkPageBreak(8);
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`• ${lang.name}: ${lang.level}`, 20, yPosition);
    yPosition += lineHeight;
  });

  // Save the PDF
  const fileName = `CV_${personal.name.replace(/\s+/g, '_')}_${new Date().getFullYear()}.pdf`;
  doc.save(fileName);
};
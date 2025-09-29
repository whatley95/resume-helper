'use client';

import React from 'react';
import { PDFDownloadLink, Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { Resume } from '@/types/resume';
import { ResumeTheme } from '@/constants/templates';
import { PdfPreferences } from '@/store/resumeStore';
import { FileDown } from 'lucide-react';

const withAlpha = (hex: string, alpha: number) => {
  const sanitized = hex.replace('#', '');
  const bigint = parseInt(sanitized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const createStyles = (theme: ResumeTheme['pdf'], preferences: PdfPreferences) => {
  const accent = preferences.accentColor || theme.accentColor;
  const contactColor = preferences.accentColor ? withAlpha(accent, 0.85) : theme.contactColor;

  return StyleSheet.create({
    page: {
      fontFamily: preferences.bodyFont,
      fontSize: preferences.bodyFontSize,
      paddingTop: 40,
      paddingBottom: 40,
      paddingHorizontal: 50,
      color: theme.textColor,
      backgroundColor: theme.backgroundColor,
    },
    header: {
      textAlign: 'center',
      marginBottom: 20,
    },
    name: {
      fontSize: preferences.headingFontSize,
      fontWeight: 'bold',
      color: theme.headingColor,
      fontFamily: preferences.headingFont,
    },
    contactInfo: {
      fontSize: 10,
      color: contactColor,
      marginTop: 4,
    },
    section: {
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 14,
      fontWeight: 'bold',
      color: accent,
      borderBottomWidth: 1,
      borderBottomColor: withAlpha(accent, 0.35),
      borderBottomStyle: 'solid',
      paddingBottom: 4,
      marginBottom: 8,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    entry: {
      marginBottom: 12,
    },
    entryHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    title: {
      fontSize: 12,
      fontWeight: 'bold',
      color: theme.headingColor,
      fontFamily: preferences.headingFont,
    },
    subtitle: {
      fontSize: 10,
      fontWeight: 'normal',
      color: contactColor,
      marginTop: 2,
    },
    date: {
      fontSize: 9,
      color: withAlpha(accent, 0.7),
    },
    description: {
      marginTop: 4,
      lineHeight: 1.45,
    },
    skillsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: 4,
    },
    skill: {
      backgroundColor: withAlpha(accent, 0.12),
      color: theme.skillText,
      paddingVertical: 3,
      paddingHorizontal: 8,
      borderRadius: 4,
      fontSize: 9,
      marginRight: 6,
      marginBottom: 6,
    },
    emptyState: {
      fontSize: 12,
      color: withAlpha(theme.textColor, 0.6),
      textAlign: 'center',
      marginTop: 12,
    },
  });
};

const trimValue = (value?: string | null) => (typeof value === 'string' ? value.trim() : '');
const hasText = (value?: string | null) => trimValue(value).length > 0;
const stripProtocol = (value?: string | null) => {
  const trimmed = trimValue(value);
  return trimmed ? trimmed.replace(/^https?:\/\//i, '') : '';
};

const ResumePDF: React.FC<{ resume: Resume; template: ResumeTheme; preferences: PdfPreferences }> = ({
  resume,
  template,
  preferences,
}) => {
  const { personalInfo, workExperience, education, skills, projects } = resume;
  const styles = createStyles(template.pdf, preferences);

  const name = trimValue(personalInfo.name);
  const summary = trimValue(personalInfo.summary);

  const contactItems = [
    trimValue(personalInfo.email),
    trimValue(personalInfo.phone),
    stripProtocol(personalInfo.website),
  ].filter(Boolean);

  const normalizedWorkExperience = workExperience
    .map((exp) => ({
      id: exp.id,
      role: trimValue(exp.role),
      company: trimValue(exp.company),
      startDate: trimValue(exp.startDate),
      endDate: trimValue(exp.endDate),
      description: trimValue(exp.description),
    }))
    .filter((exp) => [exp.role, exp.company, exp.startDate, exp.endDate, exp.description].some(Boolean));

  const normalizedEducation = education
    .map((edu) => ({
      id: edu.id,
      institution: trimValue(edu.institution),
      degree: trimValue(edu.degree),
      year: trimValue(edu.year),
    }))
    .filter((edu) => [edu.institution, edu.degree, edu.year].some(Boolean));

  const normalizedSkills = skills.map(trimValue).filter(Boolean);

  const normalizedProjects = projects
    .map((project) => {
      const title = trimValue(project.title);
      const description = trimValue(project.description);
      const link = trimValue(project.link ?? '');
      return {
        id: project.id,
        title,
        description,
        link,
        linkLabel: stripProtocol(link),
      };
    })
    .filter((project) => [project.title, project.description, project.link].some(Boolean));

  const hasPrimaryDetails = hasText(name) || hasText(summary) || contactItems.length > 0;
  const hasSectionDetails =
    normalizedWorkExperience.length > 0 ||
    normalizedEducation.length > 0 ||
    normalizedSkills.length > 0 ||
    normalizedProjects.length > 0;

  const hasResumeContent = hasPrimaryDetails || hasSectionDetails;

  const contactLine = contactItems.join(' | ');

  return (
    <Document>
  <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{name || 'Your Name'}</Text>
          {contactLine && <Text style={styles.contactInfo}>{contactLine}</Text>}
        </View>

        {summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <Text style={styles.description}>{summary}</Text>
          </View>
        )}

        {normalizedWorkExperience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {normalizedWorkExperience.map((exp) => {
              const dateRange = [exp.startDate, exp.endDate].filter(Boolean).join(' - ');
              const title = exp.role || exp.company;
              const subtitle = exp.company && exp.company !== title ? exp.company : '';

              return (
              <View key={exp.id} style={styles.entry}>
                <View style={styles.entryHeader}>
                  {title && <Text style={styles.title}>{title}</Text>}
                  {dateRange && <Text style={styles.date}>{dateRange}</Text>}
                </View>
                {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
                {exp.description && <Text style={styles.description}>{exp.description}</Text>}
              </View>
              );
            })}
          </View>
        )}

        {normalizedEducation.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {normalizedEducation.map((edu) => {
              const title = edu.degree || edu.institution;
              const subtitle = edu.institution && edu.institution !== title ? edu.institution : '';

              return (
              <View key={edu.id} style={styles.entry}>
                <View style={styles.entryHeader}>
                  {title && <Text style={styles.title}>{title}</Text>}
                  {edu.year && <Text style={styles.date}>{edu.year}</Text>}
                </View>
                {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
              </View>
              );
            })}
          </View>
        )}

        {normalizedSkills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.skillsContainer}>
              {normalizedSkills.map((skill, index) => (
                <Text key={index} style={styles.skill}>{skill}</Text>
              ))}
            </View>
          </View>
        )}

        {normalizedProjects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projects</Text>
            {normalizedProjects.map((project) => (
              <View key={project.id} style={styles.entry}>
                {project.title && <Text style={styles.title}>{project.title}</Text>}
                {project.linkLabel && <Text style={styles.subtitle}>{project.linkLabel}</Text>}
                {project.description && <Text style={styles.description}>{project.description}</Text>}
              </View>
            ))}
          </View>
        )}

        {!hasResumeContent && (
          <View style={styles.section}>
            <Text style={styles.emptyState}>
              Add your professional details in the builder to generate a polished PDF resume.
            </Text>
          </View>
        )}
      </Page>
    </Document>
  );
};

interface PdfExportProps {
  resume: Resume;
  template: ResumeTheme;
  preferences: PdfPreferences;
}

export const PdfExport: React.FC<PdfExportProps> = ({ resume, template, preferences }) => {
  const fileName = `${resume.personalInfo.name?.replace(/\s+/g, '-') || 'resume'}.pdf`;

  const hasPersonalDetails = [
    resume.personalInfo.name,
    resume.personalInfo.email,
    resume.personalInfo.phone,
    resume.personalInfo.website,
    resume.personalInfo.summary,
  ].some(hasText);

  const hasWorkEntries = resume.workExperience.some((exp) =>
    [exp.company, exp.role, exp.startDate, exp.endDate, exp.description].some(hasText)
  );

  const hasEducationEntries = resume.education.some((edu) =>
    [edu.institution, edu.degree, edu.year].some(hasText)
  );

  const hasSkills = resume.skills.some(hasText);

  const hasProjects = resume.projects.some((project) =>
    [project.title, project.description, project.link].some(hasText)
  );

  const hasContent =
    hasPersonalDetails || hasWorkEntries || hasEducationEntries || hasSkills || hasProjects;

  if (!hasContent) {
    return (
      <button
        type="button"
        disabled
        className="btn-primary btn-sm w-full cursor-not-allowed opacity-70"
      >
        <FileDown size={16} />
        Add details to export PDF
      </button>
    );
  }

  return (
    <PDFDownloadLink
      document={<ResumePDF resume={resume} template={template} preferences={preferences} />}
      fileName={fileName}
      className="btn-primary btn-sm w-full"
    >
      {({ loading }) => (
        <>
          <FileDown size={16} />
          {loading ? 'Generating PDF...' : 'Download PDF'}
        </>
      )}
    </PDFDownloadLink>
  );
};
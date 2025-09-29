import React from 'react';
import {
  Mail,
  Phone,
  Globe,
  BriefcaseBusiness,
  Calendar,
  Building2,
  GraduationCap,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { Resume } from '@/types/resume';
import { ResumeTheme } from '@/constants/templates';
import { PdfPreferences } from '@/store/resumeStore';

interface ResumePreviewProps {
  resume: Resume;
  template: ResumeTheme;
  preferences: PdfPreferences;
}

const withAlpha = (hex: string, alpha: number) => {
  const sanitized = hex.replace('#', '');
  const bigint = parseInt(sanitized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const ResumePreview: React.FC<ResumePreviewProps> = ({ resume, template, preferences }) => {
  const { personalInfo, workExperience, education, skills, projects } = resume;
  const previewTheme = template.preview;
  const accentColor = preferences.accentColor || previewTheme.accentColor;
  const headingFontFamily =
    preferences.headingFont === 'Helvetica'
      ? '"Helvetica Neue", Helvetica, Arial, sans-serif'
      : '"Times New Roman", Times, serif';
  const bodyFontFamily =
    preferences.bodyFont === 'Helvetica'
      ? '"Helvetica Neue", Helvetica, Arial, sans-serif'
      : '"Times New Roman", Times, serif';

  const formatDate = (value?: string) =>
    value ? new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : null;

  const sectionTitleStyle: React.CSSProperties = {
    color: accentColor,
    letterSpacing: '0.3em',
  };

  const chipStyle: React.CSSProperties = {
    borderColor: withAlpha(accentColor, 0.25),
    backgroundColor: withAlpha(accentColor, 0.08),
    color: accentColor,
  };

  const cardStyle = (tint: string) => ({
    borderColor: withAlpha(tint, 0.35),
    background: `linear-gradient(135deg, #ffffff 0%, ${withAlpha(tint, 0.12)} 100%)`,
    boxShadow: `0 20px 45px -30px ${withAlpha(tint, 0.55)}`,
  });

  return (
    <div
      className="relative mx-auto max-w-4xl overflow-hidden rounded-[32px]"
      id="resume-preview"
      style={{
        border: `1px solid ${previewTheme.cardBorder}`,
        boxShadow: previewTheme.cardShadow,
        backgroundColor: '#ffffff',
        color: previewTheme.textColor,
        fontFamily: bodyFontFamily,
      }}
    >
      <div
        className="absolute inset-0"
        style={{ background: previewTheme.backgroundGradient }}
        aria-hidden
      />
      <div
        className="absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl"
        style={{ background: withAlpha(previewTheme.accentColor, 0.35) }}
        aria-hidden
      />
      <div className="relative space-y-10 p-12" style={{ color: previewTheme.textColor }}>
        {/* Header */}
        <header
          className="flex flex-col gap-6 border-b pb-8"
          style={{ borderColor: previewTheme.cardBorder }}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1
                className="text-4xl font-semibold tracking-tight"
                style={{ color: previewTheme.headingColor, fontFamily: headingFontFamily }}
              >
                {personalInfo.name || 'Your Name'}
              </h1>
              {personalInfo.summary && (
                <p className="mt-3 max-w-2xl text-base leading-relaxed">
                  {personalInfo.summary}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm" style={{ color: previewTheme.textColor }}>
              {personalInfo.email && (
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-medium"
                  style={{
                    borderColor: withAlpha(accentColor, 0.35),
                    backgroundColor: withAlpha(accentColor, 0.08),
                  }}
                >
                  <Mail size={14} />
                  {personalInfo.email}
                </span>
              )}
              {personalInfo.phone && (
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-medium"
                  style={{
                    borderColor: withAlpha(accentColor, 0.35),
                    backgroundColor: withAlpha(accentColor, 0.08),
                  }}
                >
                  <Phone size={14} />
                  {personalInfo.phone}
                </span>
              )}
              {personalInfo.website && (
                <a
                  href={personalInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-medium transition-colors"
                  style={{
                    borderColor: withAlpha(accentColor, 0.35),
                    backgroundColor: withAlpha(accentColor, 0.08),
                    color: accentColor,
                  }}
                >
                  <Globe size={14} />
                  {personalInfo.website.replace(/^https?:\/\//, '')}
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Work Experience */}
        {workExperience.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase" style={sectionTitleStyle}>
              <BriefcaseBusiness size={16} style={{ color: accentColor }} />
              Work Experience
            </div>
            <div className="space-y-6">
              {workExperience.map((exp) => {
                const startLabel = formatDate(exp.startDate) ?? 'Start TBD';
                const endLabel = formatDate(exp.endDate) ?? 'Present';

                return (
                  <div
                    key={exp.id}
                    className="rounded-2xl border p-6 shadow-sm"
                    style={cardStyle(accentColor)}
                  >
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div className="space-y-1">
                        <h3 className="text-lg font-semibold" style={{ color: previewTheme.headingColor }}>
                          {exp.role || 'Position'}
                        </h3>
                        <div className="flex items-center gap-2 text-sm font-medium" style={{ color: previewTheme.textColor }}>
                          <Building2 size={16} />
                          {exp.company || 'Company Name'}
                        </div>
                      </div>
                      <div
                        className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase"
                        style={chipStyle}
                      >
                        <Calendar size={14} />
                        <span>
                          {startLabel} – {endLabel}
                        </span>
                      </div>
                    </div>
                    {exp.description && (
                      <p className="mt-4 text-sm leading-relaxed" style={{ color: previewTheme.textColor }}>
                        {exp.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase" style={sectionTitleStyle}>
              <GraduationCap size={16} style={{ color: accentColor }} />
              Education
            </div>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col gap-3 rounded-2xl border p-6 shadow-sm md:flex-row md:items-center md:justify-between"
                  style={cardStyle(accentColor)}
                >
                  <div>
                    <h3 className="text-lg font-semibold" style={{ color: previewTheme.headingColor }}>
                      {edu.degree || 'Degree'}
                    </h3>
                    <p className="text-sm font-medium" style={{ color: previewTheme.textColor }}>
                      {edu.institution || 'Institution'}
                    </p>
                  </div>
                  {edu.year && (
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase"
                      style={chipStyle}
                    >
                      <Calendar size={14} />
                      {edu.year}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase" style={sectionTitleStyle}>
              <Sparkles size={16} style={{ color: accentColor }} />
              Skills
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium shadow-sm"
                  style={{
                    borderColor: withAlpha(accentColor, 0.25),
                    backgroundColor: previewTheme.tagBackground,
                    color: previewTheme.tagText,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: accentColor }}
                    aria-hidden
                  />
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase" style={sectionTitleStyle}>
              <ExternalLink size={16} style={{ color: accentColor }} />
              Projects
            </div>
            <div className="space-y-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-2xl border p-6 shadow-sm"
                  style={cardStyle(accentColor)}
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold" style={{ color: previewTheme.headingColor }}>
                        {project.title || 'Project Title'}
                      </h3>
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold"
                        style={{ color: accentColor }}
                      >
                        View Project
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  {project.description && (
                    <p className="mt-4 text-sm leading-relaxed" style={{ color: previewTheme.textColor }}>
                      {project.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
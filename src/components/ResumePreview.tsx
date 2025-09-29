import React from 'react';
import { Mail, Phone, Globe, BriefcaseBusiness, Calendar, Building2, GraduationCap, ExternalLink, Sparkles } from 'lucide-react';
import { Resume } from '@/types/resume';

interface ResumePreviewProps {
  resume: Resume;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ resume }) => {
  const { personalInfo, workExperience, education, skills, projects } = resume;
  const formatDate = (value?: string) =>
    value ? new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : null;

  return (
    <div
      className="relative mx-auto max-w-4xl overflow-hidden rounded-[32px] border border-slate-100 bg-white shadow-[0_45px_120px_-50px_rgba(76,29,149,0.45)]"
      id="resume-preview"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.12),transparent_60%)]" aria-hidden />
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-indigo-200/70 to-purple-200/40 blur-3xl" aria-hidden />
      <div className="relative space-y-10 p-12">
        {/* Header */}
        <header className="flex flex-col gap-6 border-b border-slate-200 pb-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight !text-black">
                {personalInfo.name || 'Your Name'}
              </h1>
              {personalInfo.summary && (
                <p className="mt-3 max-w-2xl text-base leading-relaxed !text-black">
                  {personalInfo.summary}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-black">
              {personalInfo.email && (
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 font-medium text-black">
                  <Mail size={14} />
                  {personalInfo.email}
                </span>
              )}
              {personalInfo.phone && (
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 font-medium text-black">
                  <Phone size={14} />
                  {personalInfo.phone}
                </span>
              )}
              {personalInfo.website && (
                <a
                  href={personalInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 font-medium text-black hover:bg-slate-100 transition-colors"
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
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-black">
              <BriefcaseBusiness size={16} className="text-violet-500" />
              Work Experience
            </div>
            <div className="space-y-6">
              {workExperience.map((exp) => {
                const startLabel = formatDate(exp.startDate) ?? 'Start TBD';
                const endLabel = formatDate(exp.endDate) ?? 'Present';

                return (
                  <div
                    key={exp.id}
                    className="rounded-2xl border border-violet-100 bg-gradient-to-br from-white via-white to-violet-50/70 p-6 shadow-sm shadow-violet-500/10"
                  >
                    <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                      <div className="space-y-1">
                        <h3 className="text-lg font-semibold text-black">{exp.role || 'Position'}</h3>
                        <div className="flex items-center gap-2 text-sm font-medium text-black">
                          <Building2 size={16} />
                          {exp.company || 'Company Name'}
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">
                        <Calendar size={14} />
                        <span>
                          {startLabel} – {endLabel}
                        </span>
                      </div>
                    </div>
                    {exp.description && (
                      <p className="mt-4 text-sm leading-relaxed text-black">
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
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-black">
              <GraduationCap size={16} className="text-purple-500" />
              Education
            </div>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col gap-3 rounded-2xl border border-purple-100 bg-gradient-to-br from-white via-white to-purple-50/70 p-6 shadow-sm shadow-purple-500/10 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-black">{edu.degree || 'Degree'}</h3>
                    <p className="text-sm font-medium text-black">{edu.institution || 'Institution'}</p>
                  </div>
                  {edu.year && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-600">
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
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-black">
              <Sparkles size={16} className="text-amber-500" />
              Skills
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700 shadow-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden />
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-black">
              <ExternalLink size={16} className="text-sky-500" />
              Projects
            </div>
            <div className="space-y-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-2xl border border-sky-100 bg-gradient-to-br from-white via-white to-sky-50/70 p-6 shadow-sm shadow-sky-500/10"
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-black">
                        {project.title || 'Project Title'}
                      </h3>
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700"
                      >
                        View Project
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  {project.description && (
                    <p className="mt-4 text-sm leading-relaxed text-black">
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
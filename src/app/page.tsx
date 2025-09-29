'use client';

import React, { useState } from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { PersonalInfoForm } from '@/components/PersonalInfoForm';
import { WorkExperienceForm } from '@/components/WorkExperienceForm';
import { EducationForm } from '@/components/EducationForm';
import { SkillsForm } from '@/components/SkillsForm';
import { ProjectsForm } from '@/components/ProjectsForm';
import { ResumePreview } from '@/components/ResumePreview';
import { BackupRestore } from '@/components/BackupRestore';
import { PdfExportWrapper } from '@/components/PdfExportWrapper';
import { TemplateSelector } from '@/components/TemplateSelector';
import { PdfThemeControls } from '@/components/PdfThemeControls';
import { getThemeById } from '@/constants/templates';
import { InterviewTracker } from '@/components/InterviewTracker';
import { FileText, Github, Star, Maximize2, Minimize2 } from 'lucide-react';

export default function Home() {
  const { resume, selectedTemplateId, pdfPreferences } = useResumeStore();
  const [isPreviewExpanded, setIsPreviewExpanded] = useState(false);
  const template = getThemeById(selectedTemplateId);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      
      {/* GitHub-style Header */}
      <header className="bg-[var(--card-bg)] border-b border-[var(--card-border)] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-[var(--primary)] rounded-md">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-[var(--text-heading)]">
                  Resume Helper
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/your-repo"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[var(--text-muted)] hover:text-[var(--text-heading)] rounded-md hover:bg-[var(--surface)] transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <PdfExportWrapper resume={resume} template={template} preferences={pdfPreferences} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <h1 className="text-2xl font-semibold text-[var(--text-heading)]">Career Toolkit</h1>
            <div className="badge badge-primary">
              <Star className="w-3 h-3 mr-1" />
              Professional
            </div>
          </div>
          <p className="text-[var(--text-content)] text-base">
            Create a professional resume with our easy-to-use builder. Fill out the sections below and get a live preview.
          </p>
        </div>

        <div className={`grid grid-cols-1 gap-6 ${
          isPreviewExpanded 
            ? 'lg:grid-cols-7' 
            : 'lg:grid-cols-2'
        }`}>
          
          {/* Left Column - Forms */}
          <div className={`space-y-8 ${
            isPreviewExpanded 
              ? 'lg:col-span-2' 
              : ''
          }`}>
            
            {/* Quick Actions */}
            <div className="card p-4">
              <h3 className="text-lg font-semibold text-[var(--text-heading)] mb-3">Quick Actions</h3>
              <div className="flex flex-wrap gap-3">
                <BackupRestore />
              </div>
            </div>

            <div className="card p-4">
              <TemplateSelector />
            </div>

            <div className="card p-4">
              <PdfThemeControls template={template} />
            </div>

            {/* Resume Sections */}
            <div className="space-y-6">
              <PersonalInfoForm />
              <WorkExperienceForm />
              <EducationForm />
              <SkillsForm />
              <ProjectsForm />
              <InterviewTracker />
            </div>
          </div>

          {/* Right Column - Preview */}
          <div className={`lg:order-last ${
            isPreviewExpanded 
              ? 'lg:col-span-5' 
              : ''
          }`}>
            <div className="sticky top-24">
              <div className="card p-4 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-semibold text-[var(--text-heading)] flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[var(--primary)]" />
                    Live Preview
                  </h3>
                  <button
                    onClick={() => setIsPreviewExpanded(!isPreviewExpanded)}
                    className="btn btn-secondary btn-sm flex items-center gap-2"
                    title={isPreviewExpanded ? "Minimize Preview" : "Expand Preview"}
                  >
                    {isPreviewExpanded ? (
                      <>
                        <Minimize2 className="w-4 h-4" />
                        Minimize
                      </>
                    ) : (
                      <>
                        <Maximize2 className="w-4 h-4" />
                        Expand
                      </>
                    )}
                  </button>
                </div>
                <div className="alert alert-info mb-4">
                  <p className="text-sm">Your resume updates automatically as you type. Download when ready!</p>
                </div>
                <div className={`bg-white border border-[var(--card-border)] rounded-lg shadow-sm overflow-hidden overflow-y-auto ${isPreviewExpanded ? 'max-h-[85vh]' : 'max-h-[80vh]'}`}>
                  <ResumePreview resume={resume} template={template} preferences={pdfPreferences} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* GitHub-style Footer */}
      <footer className="border-t border-[var(--card-border)] bg-[var(--surface)] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 text-sm text-[var(--text-muted)]">
              <p>© {new Date().getFullYear()} Resume Helper</p>
              <div className="w-1 h-1 bg-[var(--text-muted)] rounded-full"></div>
              <p>Open source career toolkit</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <span>Made with</span>
                <span className="text-[var(--danger)]">♥</span>
                <span>using Next.js</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
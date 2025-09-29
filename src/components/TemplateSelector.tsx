"use client";

import React from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { resumeThemes } from '@/constants/templates';
import { CheckCircle2 } from 'lucide-react';

export const TemplateSelector: React.FC = () => {
  const selectedTemplateId = useResumeStore((state) => state.selectedTemplateId);
  const setSelectedTemplate = useResumeStore((state) => state.setSelectedTemplate);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[var(--text-heading)]">Templates</h3>
          <p className="text-sm text-[var(--text-muted)]">Switch layouts instantly to match your style.</p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {resumeThemes.map((theme) => {
          const isActive = theme.id === selectedTemplateId;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => setSelectedTemplate(theme.id)}
              className={`relative rounded-lg border p-4 text-left transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                isActive
                  ? 'border-[var(--primary)] ring-2 ring-[var(--primary)] ring-offset-2'
                  : 'border-[var(--card-border)] hover:border-[var(--primary)]/60'
              }`}
            >
              <div
                className="absolute inset-0 rounded-lg opacity-60"
                style={{ background: theme.preview.backgroundGradient }}
                aria-hidden
              />
              <div className="relative flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-[var(--text-heading)]">{theme.name}</span>
                  {isActive && <CheckCircle2 className="h-5 w-5 text-[var(--primary)]" />}
                </div>
                <p className="text-sm text-[var(--text-muted)]">{theme.description}</p>
                <div className="flex gap-2 pt-2">
                  <span
                    className="h-6 w-6 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: theme.preview.accentColor }}
                    aria-hidden
                  />
                  <span
                    className="h-6 w-6 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: theme.preview.badgeBackground }}
                    aria-hidden
                  />
                  <span
                    className="h-6 w-6 rounded-full border border-white shadow-sm"
                    style={{ backgroundColor: theme.preview.tagBackground }}
                    aria-hidden
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

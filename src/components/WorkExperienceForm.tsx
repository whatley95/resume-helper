import React from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { X, Briefcase, Plus, Wand2 } from 'lucide-react';
import { achievementSuggestions } from '@/constants/achievements';

export const WorkExperienceForm: React.FC = () => {
  const { resume, addWorkExperience, updateWorkExperience, removeWorkExperience } = useResumeStore();
  const { workExperience } = resume;

  const insertSuggestion = (id: string, currentDescription: string, suggestion: string) => {
    const base = currentDescription?.trimEnd() ?? '';
    const next = base ? `${base}
• ${suggestion}` : `• ${suggestion}`;
    updateWorkExperience(id, { description: next });
  };

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-[var(--secondary)] rounded-md">
            <Briefcase className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-heading)]">Work Experience</h2>
            <p className="text-sm text-[var(--text-muted)]">Add your professional experience</p>
          </div>
        </div>
        <button 
          onClick={addWorkExperience} 
          className="btn btn-primary btn-sm"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      <div className="space-y-4">
        {workExperience.map((exp, index) => (
          <div key={exp.id} className="border border-[var(--card-border)] rounded-lg p-4 bg-[var(--surface)]">
            <div className="flex justify-between items-start mb-3">
              <div className="badge badge-secondary">#{index + 1}</div>
              <button
                onClick={() => removeWorkExperience(exp.id)}
                className="text-[var(--text-muted)] hover:text-[var(--danger)] p-1"
                aria-label="Remove experience"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Company</label>
                <input
                  type="text"
                  value={exp.company}
                  onChange={(e) => updateWorkExperience(exp.id, { company: e.target.value })}
                  placeholder="Company name"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Position</label>
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) => updateWorkExperience(exp.id, { role: e.target.value })}
                  placeholder="Your job title"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Start Date</label>
                <input
                  type="text"
                  value={exp.startDate}
                  onChange={(e) => updateWorkExperience(exp.id, { startDate: e.target.value })}
                  placeholder="e.g., Jan 2020"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">End Date</label>
                <input
                  type="text"
                  value={exp.endDate}
                  onChange={(e) => updateWorkExperience(exp.id, { endDate: e.target.value })}
                  placeholder="e.g., Present"
                  className="form-input"
                />
              </div>

              <div className="form-group md:col-span-2">
                <label className="form-label">Description</label>
                <textarea
                  value={exp.description}
                  onChange={(e) => updateWorkExperience(exp.id, { description: e.target.value })}
                  placeholder="Describe your key achievements and responsibilities..."
                  className="form-input"
                  rows={3}
                />
              </div>

              <div className="md:col-span-2">
                <div className="rounded-lg border border-[var(--card-border)] bg-white/70 p-4 shadow-sm">
                  <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-heading)]">
                    <Wand2 className="h-4 w-4 text-[var(--primary)]" />
                    Achievement ideas
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Click a suggestion to insert a bullet with editable placeholders.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {achievementSuggestions.map((suggestion) => (
                      <button
                        key={suggestion.id}
                        type="button"
                        className="rounded-full border border-[var(--card-border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--text-heading)] transition hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        onClick={() => insertSuggestion(exp.id, exp.description, suggestion.text)}
                        title={suggestion.text}
                      >
                        {suggestion.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {workExperience.length === 0 && (
          <div className="text-center py-8 text-[var(--text-muted)]">
            <Briefcase className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No work experience added yet</p>
            <p className="text-sm">Click &ldquo;Add&rdquo; to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};
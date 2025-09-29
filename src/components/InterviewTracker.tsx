import React, { useMemo } from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { Plus, Target, Trash2, CalendarClock, Link as LinkIcon, StickyNote } from 'lucide-react';
import { ApplicationStatus } from '@/types/resume';

const statusOptions: ApplicationStatus[] = [
  'Applied',
  'Phone Screen',
  'Interviewing',
  'Offer',
  'Accepted',
  'Rejected',
];

const statusColors: Record<ApplicationStatus, string> = {
  Applied: 'bg-blue-50 text-blue-700 border-blue-200',
  'Phone Screen': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Interviewing: 'bg-violet-50 text-violet-700 border-violet-200',
  Offer: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Accepted: 'bg-green-50 text-green-700 border-green-200',
  Rejected: 'bg-rose-50 text-rose-700 border-rose-200',
};

export const InterviewTracker: React.FC = () => {
  const resume = useResumeStore((state) => state.resume);
  const addApplication = useResumeStore((state) => state.addApplication);
  const updateApplication = useResumeStore((state) => state.updateApplication);
  const removeApplication = useResumeStore((state) => state.removeApplication);
  
  const applications = useMemo(() => resume?.applications || [], [resume?.applications]);

  const statusSummary = useMemo(() => {
    return applications.reduce<Record<ApplicationStatus, number>>((acc, app) => {
      acc[app.status] = (acc[app.status] ?? 0) + 1;
      return acc;
    }, {
      Applied: 0,
      'Phone Screen': 0,
      Interviewing: 0,
      Offer: 0,
      Accepted: 0,
      Rejected: 0,
    });
  }, [applications]);

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-[var(--primary)] rounded-md">
            <Target className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-heading)]">Interview Tracker</h2>
            <p className="text-sm text-[var(--text-muted)]">Monitor application progress and next steps</p>
          </div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={addApplication}>
          <Plus className="w-4 h-4" />
          Add Application
        </button>
      </div>

      {applications.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {statusOptions.map((status) => (
            <span
              key={status}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${statusColors[status]}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
              {status}
              <span className="text-[var(--text-muted)]">{statusSummary[status]}</span>
            </span>
          ))}
        </div>
      )}

      <div className="space-y-4">
        {applications.map((application, index) => (
          <div
            key={application.id}
            className="rounded-lg border border-[var(--card-border)] bg-[var(--surface)] p-4"
          >
            <div className="flex items-start justify-between">
              <div className="badge badge-secondary">Lead #{index + 1}</div>
              <button
                type="button"
                className="text-[var(--text-muted)] hover:text-[var(--danger)]"
                onClick={() => removeApplication(application.id)}
                aria-label="Remove application"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="form-group">
                <label className="form-label">Company</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Company name"
                  value={application.company}
                  onChange={(event) => updateApplication(application.id, { company: event.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Role</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Job title"
                  value={application.role}
                  onChange={(event) => updateApplication(application.id, { role: event.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select
                  className="form-input"
                  value={application.status}
                  onChange={(event) => updateApplication(application.id, { status: event.target.value as ApplicationStatus })}
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label flex items-center gap-2">
                  <CalendarClock className="h-4 w-4 text-[var(--primary)]" />
                  Applied Date
                </label>
                <input
                  type="date"
                  className="form-input"
                  value={application.appliedDate}
                  onChange={(event) => updateApplication(application.id, { appliedDate: event.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label flex items-center gap-2">
                  <CalendarClock className="h-4 w-4 text-[var(--primary)]" />
                  Last Interaction
                </label>
                <input
                  type="date"
                  className="form-input"
                  value={application.lastInteractionDate}
                  onChange={(event) => updateApplication(application.id, { lastInteractionDate: event.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label flex items-center gap-2">
                  <LinkIcon className="h-4 w-4 text-[var(--primary)]" />
                  Job Link
                </label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://careers.example.com/role"
                  value={application.link}
                  onChange={(event) => updateApplication(application.id, { link: event.target.value })}
                />
              </div>
              <div className="form-group md:col-span-2">
                <label className="form-label flex items-center gap-2">
                  <StickyNote className="h-4 w-4 text-[var(--primary)]" />
                  Notes
                </label>
                <textarea
                  className="form-input"
                  rows={3}
                  placeholder="Interview prep, follow ups, or next steps"
                  value={application.notes}
                  onChange={(event) => updateApplication(application.id, { notes: event.target.value })}
                />
              </div>
            </div>
          </div>
        ))}

        {applications.length === 0 && (
          <div className="border border-dashed border-[var(--card-border)] bg-[var(--surface)] py-10 text-center text-[var(--text-muted)]">
            <p className="text-sm">No applications tracked yet</p>
            <p className="text-xs">Add your first opportunity to begin scheduling follow-ups.</p>
          </div>
        )}
      </div>
    </div>
  );
};

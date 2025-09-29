import React from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { User } from 'lucide-react';

export const PersonalInfoForm: React.FC = () => {
  const { resume, updatePersonalInfo } = useResumeStore();
  const { personalInfo } = resume;

  const completedFields = [
    personalInfo.name, 
    personalInfo.email, 
    personalInfo.phone, 
    personalInfo.website, 
    personalInfo.summary
  ].filter(field => field && field.trim().length > 0).length;
  const totalFields = 5;

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-[var(--primary)] rounded-md">
            <User className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--text-heading)]">Personal Information</h2>
            <p className="text-sm text-[var(--text-muted)]">Basic details and contact information</p>
          </div>
        </div>
        <div className="badge badge-secondary">{completedFields}/{totalFields}</div>
      </div>

      <div className="space-y-6">
        {/* Personal Data - Row by Row Layout */}
        <div className="space-y-4">
          <div className="form-group">
            <label className="form-label">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="form-input"
              value={personalInfo.name || ''}
              onChange={(e) => updatePersonalInfo({ name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Email Address
            </label>
            <input
              type="email"
              placeholder="your.email@example.com"
              className="form-input"
              value={personalInfo.email || ''}
              onChange={(e) => updatePersonalInfo({ email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+1 (555) 123-4567"
              className="form-input"
              value={personalInfo.phone || ''}
              onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Website
            </label>
            <input
              type="url"
              placeholder="https://yourwebsite.com"
              className="form-input"
              value={personalInfo.website || ''}
              onChange={(e) => updatePersonalInfo({ website: e.target.value })}
            />
          </div>
        </div>

        {/* Professional Summary - Full Width */}
        <div className="form-group">
          <label className="form-label">
            Professional Summary
          </label>
          <textarea
            placeholder="Write a brief professional summary that highlights your key skills and experience..."
            className="form-input"
            rows={4}
            value={personalInfo.summary || ''}
            onChange={(e) => updatePersonalInfo({ summary: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
};
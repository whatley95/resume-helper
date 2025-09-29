import React from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { X, GraduationCap, Plus, School, Award, Calendar } from 'lucide-react';

export const EducationForm: React.FC = () => {
  const { resume, addEducation, updateEducation, removeEducation } = useResumeStore();
  const { education } = resume;

  return (
    <div className="frosted-panel p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-xl shadow-lg">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Education</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Add your educational background and qualifications</p>
          </div>
        </div>
        <button 
          onClick={addEducation} 
          className="btn btn-primary btn-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Education
        </button>
      </div>

      <div className="space-y-6">
        {education.map((edu, index) => (
          <div key={edu.id} className="relative p-5 rounded-2xl bg-gradient-to-br from-cyan-50/50 to-purple-50/50 dark:from-cyan-900/10 dark:to-purple-900/10 border border-cyan-200/50 dark:border-cyan-500/20">
            <button
              onClick={() => removeEducation(edu.id)}
              className="absolute top-3 right-3 p-1 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
              aria-label="Remove education"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 text-white flex items-center justify-center text-xs font-bold">
                {index + 1}
              </div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Education #{index + 1}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-group">
                <label className="form-label flex items-center gap-2">
                  <School className="w-3 h-3" />
                  Institution
                </label>
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                  placeholder="University/School name"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label flex items-center gap-2">
                  <Award className="w-3 h-3" />
                  Degree
                </label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                  placeholder="Degree/Qualification"
                  className="form-input"
                />
              </div>

              <div className="form-group md:col-span-2">
                <label className="form-label flex items-center gap-2">
                  <Calendar className="w-3 h-3" />
                  Graduation Year
                </label>
                <input
                  type="text"
                  value={edu.year}
                  onChange={(e) => updateEducation(edu.id, { year: e.target.value })}
                  placeholder="e.g., 2020 or 2018-2022"
                  className="form-input"
                />
              </div>
            </div>
          </div>
        ))}

        {education.length === 0 && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <GraduationCap className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No education added yet</p>
            <p className="text-sm">Click &ldquo;Add Education&rdquo; to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};
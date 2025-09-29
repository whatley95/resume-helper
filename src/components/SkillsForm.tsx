import React, { useState } from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { X, Plus, Code, Sparkles } from 'lucide-react';

export const SkillsForm: React.FC = () => {
  const { resume, addSkill, removeSkill } = useResumeStore();
  const { skills } = resume;
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      addSkill(newSkill.trim());
      setNewSkill('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  return (
    <div className="frosted-panel p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl shadow-lg">
          <Code className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Skills</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">Add your technical and professional skills</p>
        </div>
      </div>

      <div className="form-group mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a skill (e.g., JavaScript, Project Management)"
            className="form-input flex-1"
          />
          <button 
            onClick={handleAddSkill}
            className="btn btn-primary btn-sm flex items-center gap-2 px-4"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>

      {skills.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400">
            <Sparkles className="w-4 h-4" />
            Your Skills ({skills.length})
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border border-green-200/50 dark:border-green-500/30 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                <span>{skill}</span>
                <button
                  onClick={() => removeSkill(index)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  aria-label={`Remove ${skill}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {skills.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          <Code className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No skills added yet</p>
          <p className="text-sm">Add your technical and professional skills</p>
        </div>
      )}
    </div>
  );
};
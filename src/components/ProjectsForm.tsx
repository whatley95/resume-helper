import React from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { X, FolderOpen, Plus, Folder, Link, FileText } from 'lucide-react';

export const ProjectsForm: React.FC = () => {
  const { resume, addProject, updateProject, removeProject } = useResumeStore();
  const { projects } = resume;

  return (
    <div className="frosted-panel p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg">
            <FolderOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Projects</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Showcase your notable projects and work</p>
          </div>
        </div>
        <button 
          onClick={addProject} 
          className="btn btn-primary btn-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      <div className="space-y-6">
        {projects.map((project, index) => (
          <div key={project.id} className="relative p-5 rounded-2xl bg-gradient-to-br from-orange-50/50 to-red-50/50 dark:from-orange-900/10 dark:to-red-900/10 border border-orange-200/50 dark:border-orange-500/20">
            <button
              onClick={() => removeProject(project.id)}
              className="absolute top-3 right-3 p-1 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
              aria-label="Remove project"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 text-white flex items-center justify-center text-xs font-bold">
                {index + 1}
              </div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Project #{index + 1}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-group">
                <label className="form-label flex items-center gap-2">
                  <Folder className="w-3 h-3" />
                  Project Title
                </label>
                <input
                  type="text"
                  value={project.title}
                  onChange={(e) => updateProject(project.id, { title: e.target.value })}
                  placeholder="Project name"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label flex items-center gap-2">
                  <Link className="w-3 h-3" />
                  Project Link (Optional)
                </label>
                <input
                  type="url"
                  value={project.link || ''}
                  onChange={(e) => updateProject(project.id, { link: e.target.value })}
                  placeholder="https://..."
                  className="form-input"
                />
              </div>

              <div className="form-group md:col-span-2">
                <label className="form-label flex items-center gap-2">
                  <FileText className="w-3 h-3" />
                  Description
                </label>
                <textarea
                  value={project.description}
                  onChange={(e) => updateProject(project.id, { description: e.target.value })}
                  placeholder="Describe the project, technologies used, and key achievements..."
                  className="form-input min-h-[100px] resize-none"
                />
              </div>
            </div>
          </div>
        ))}

        {projects.length === 0 && (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <FolderOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No projects added yet</p>
            <p className="text-sm">Add your notable projects and work</p>
          </div>
        )}
      </div>
    </div>
  );
};
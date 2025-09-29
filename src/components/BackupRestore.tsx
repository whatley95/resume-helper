import React, { useRef } from 'react';
import { useResumeStore } from '@/store/resumeStore';
import { Download, Upload, RotateCcw } from 'lucide-react';

export const BackupRestore: React.FC = () => {
  const { resume, setResume, resetResume } = useResumeStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const downloadBackup = () => {
    const dataStr = JSON.stringify(resume, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `resume-backup-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const parsedResume = JSON.parse(content);
        if (parsedResume && typeof parsedResume === 'object') {
          setResume(parsedResume);
          alert('Resume data restored successfully!');
        } else {
          alert('Invalid file format.');
        }
      } catch {
        alert('Error reading file. Make sure it\'s a valid JSON file.');
      }
    };
    reader.readAsText(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      resetResume();
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={downloadBackup} className="btn btn-secondary btn-sm">
        <Download className="w-4 h-4" />
        Backup
      </button>
      <button
        onClick={() => fileInputRef.current?.click()}
        className="btn btn-secondary btn-sm"
      >
        <Upload className="w-4 h-4" />
        Restore
      </button>
      <button onClick={handleReset} className="btn btn-danger btn-sm">
        <RotateCcw className="w-4 h-4" />
        Reset
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileUpload}
        className="hidden"
      />
    </div>
  );
};
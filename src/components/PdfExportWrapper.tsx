'use client';

import dynamic from 'next/dynamic';
import { Resume } from '@/types/resume';
import { ResumeTheme } from '@/constants/templates';
import { PdfPreferences } from '@/store/resumeStore';
import { FileDown } from 'lucide-react';

const PdfExportComponent = dynamic(
  () => import('./PdfExport').then((mod) => mod.PdfExport),
  {
    ssr: false,
    loading: () => (
      <button disabled className="btn-primary btn-sm">
        <FileDown size={16} />
        Loading...
      </button>
    ),
  }
);

interface PdfExportWrapperProps {
  resume: Resume;
  template: ResumeTheme;
  preferences: PdfPreferences;
}

export const PdfExportWrapper: React.FC<PdfExportWrapperProps> = ({ resume, template, preferences }) => {
  return <PdfExportComponent resume={resume} template={template} preferences={preferences} />;
};
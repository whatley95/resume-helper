'use client';

import dynamic from 'next/dynamic';
import { Resume } from '@/types/resume';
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
}

export const PdfExportWrapper: React.FC<PdfExportWrapperProps> = ({ resume }) => {
  return <PdfExportComponent resume={resume} />;
};
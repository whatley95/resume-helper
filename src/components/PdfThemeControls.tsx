import React from 'react';
import { useResumeStore, defaultPdfPreferences } from '@/store/resumeStore';
import { ResumeTheme } from '@/constants/templates';
import { Droplet, Type, RotateCcw } from 'lucide-react';

interface PdfThemeControlsProps {
  template: ResumeTheme;
}

const fontLabels: Record<'Helvetica' | 'Times-Roman', string> = {
  Helvetica: 'Helvetica (Modern Sans)',
  'Times-Roman': 'Times (Classic Serif)',
};

export const PdfThemeControls: React.FC<PdfThemeControlsProps> = ({ template }) => {
  const pdfPreferences = useResumeStore((state) => state.pdfPreferences);
  const updatePdfPreferences = useResumeStore((state) => state.updatePdfPreferences);
  const resetPdfPreferences = useResumeStore((state) => state.resetPdfPreferences);

  const handleAccentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    updatePdfPreferences({ accentColor: event.target.value });
  };

  const handleHeadingFontChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    updatePdfPreferences({ headingFont: event.target.value as typeof defaultPdfPreferences.headingFont });
  };

  const handleBodyFontChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    updatePdfPreferences({ bodyFont: event.target.value as typeof defaultPdfPreferences.bodyFont });
  };

  const handleBodySizeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    updatePdfPreferences({ bodyFontSize: Number(event.target.value) });
  };

  const handleHeadingSizeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    updatePdfPreferences({ headingFontSize: Number(event.target.value) });
  };

  const syncTemplateAccent = () => updatePdfPreferences({ accentColor: template.pdf.accentColor });

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-[var(--text-heading)]">PDF Theme</h3>
        <p className="text-sm text-[var(--text-muted)]">Fine-tune accent colors and typography for exported resumes.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text-heading)]">
          <span className="flex items-center gap-2">
            <Droplet className="h-4 w-4 text-[var(--primary)]" />
            Accent Color
          </span>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={pdfPreferences.accentColor}
              onChange={handleAccentChange}
              className="h-10 w-16 cursor-pointer rounded border border-[var(--card-border)] bg-white"
              aria-label="PDF accent color"
            />
            <span className="text-xs text-[var(--text-muted)]">Reflects in section headers, chips, and links.</span>
          </div>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text-heading)]">
          <span className="flex items-center gap-2">
            <Type className="h-4 w-4 text-[var(--primary)]" />
            Header Font
          </span>
          <select
            className="form-input"
            value={pdfPreferences.headingFont}
            onChange={handleHeadingFontChange}
          >
            {Object.entries(fontLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text-heading)]">
          <span className="flex items-center gap-2">
            <Type className="h-4 w-4 text-[var(--primary)]" />
            Body Font
          </span>
          <select
            className="form-input"
            value={pdfPreferences.bodyFont}
            onChange={handleBodyFontChange}
          >
            {Object.entries(fontLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text-heading)]">
          <span>Body Font Size</span>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={9}
              max={12}
              step={0.5}
              value={pdfPreferences.bodyFontSize}
              onChange={handleBodySizeChange}
              className="flex-1"
            />
            <span className="w-8 text-sm text-[var(--text-muted)]">{pdfPreferences.bodyFontSize.toFixed(1)}pt</span>
          </div>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-[var(--text-heading)]">
          <span>Heading Size</span>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={24}
              max={36}
              step={1}
              value={pdfPreferences.headingFontSize}
              onChange={handleHeadingSizeChange}
              className="flex-1"
            />
            <span className="w-8 text-sm text-[var(--text-muted)]">{pdfPreferences.headingFontSize}pt</span>
          </div>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={syncTemplateAccent}
        >
          Match Template Accent
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm flex items-center gap-2 text-[var(--text-muted)]"
          onClick={resetPdfPreferences}
        >
          <RotateCcw className="h-4 w-4" />
          Reset Defaults
        </button>
      </div>
    </div>
  );
};

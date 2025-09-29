export interface ResumeTheme {
  id: string;
  name: string;
  description: string;
  preview: {
    backgroundGradient: string;
    cardBorder: string;
    cardShadow: string;
    headingColor: string;
    textColor: string;
    accentColor: string;
    badgeBackground: string;
    badgeText: string;
    tagBackground: string;
    tagText: string;
  };
  pdf: {
    backgroundColor: string;
    textColor: string;
    headingColor: string;
    accentColor: string;
    contactColor: string;
    sectionDivider: string;
    skillBackground: string;
    skillText: string;
  };
}

export const resumeThemes: ResumeTheme[] = [
  {
    id: 'classic',
    name: 'Classic Indigo',
    description: 'Clean typography with indigo accents and a soft gradient backdrop.',
    preview: {
      backgroundGradient: 'radial-gradient(circle at top, rgba(129,140,248,0.18), transparent 55%)',
      cardBorder: 'rgba(99,102,241,0.18)',
      cardShadow: '0 45px 120px -50px rgba(79,70,229,0.45)',
      headingColor: '#0f172a',
      textColor: '#1e293b',
      accentColor: '#6366f1',
      badgeBackground: 'rgba(79,70,229,0.12)',
      badgeText: '#4338ca',
      tagBackground: 'rgba(129,140,248,0.15)',
      tagText: '#4338ca',
    },
    pdf: {
      backgroundColor: '#ffffff',
      textColor: '#334155',
      headingColor: '#0f172a',
      accentColor: '#6366f1',
      contactColor: '#475569',
      sectionDivider: '#e2e8f0',
      skillBackground: '#e2e8f0',
      skillText: '#334155',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight Slate',
    description: 'High-contrast layout with deep blues and electric cyan highlights.',
    preview: {
      backgroundGradient: 'radial-gradient(circle at top, rgba(59,130,246,0.18), transparent 55%)',
      cardBorder: 'rgba(30,58,138,0.25)',
      cardShadow: '0 45px 120px -50px rgba(37,99,235,0.55)',
      headingColor: '#0f172a',
      textColor: '#0f172a',
      accentColor: '#0ea5e9',
      badgeBackground: 'rgba(14,165,233,0.15)',
      badgeText: '#0369a1',
      tagBackground: 'rgba(14,165,233,0.18)',
      tagText: '#0f172a',
    },
    pdf: {
      backgroundColor: '#f8fafc',
      textColor: '#0f172a',
      headingColor: '#0f172a',
      accentColor: '#0ea5e9',
      contactColor: '#0369a1',
      sectionDivider: '#cbd5f5',
      skillBackground: '#e0f2fe',
      skillText: '#0c4a6e',
    },
  },
  {
    id: 'sunrise',
    name: 'Sunrise Coral',
    description: 'Warm gradient tones with coral highlights for creative roles.',
    preview: {
      backgroundGradient: 'radial-gradient(circle at top, rgba(251,191,36,0.18), transparent 55%)',
      cardBorder: 'rgba(249,115,22,0.22)',
      cardShadow: '0 45px 120px -50px rgba(249,115,22,0.35)',
      headingColor: '#7c2d12',
      textColor: '#7f1d1d',
      accentColor: '#f97316',
      badgeBackground: 'rgba(253,186,116,0.35)',
      badgeText: '#9a3412',
      tagBackground: 'rgba(249,115,22,0.2)',
      tagText: '#7c2d12',
    },
    pdf: {
      backgroundColor: '#fff7ed',
      textColor: '#7c2d12',
      headingColor: '#7f1d1d',
      accentColor: '#f97316',
      contactColor: '#b45309',
      sectionDivider: '#fed7aa',
      skillBackground: '#fed7aa',
      skillText: '#7c2d12',
    },
  },
];

export const getThemeById = (id?: string) => {
  if (!id) {
    return resumeThemes[0];
  }
  return resumeThemes.find((theme) => theme.id === id) ?? resumeThemes[0];
};

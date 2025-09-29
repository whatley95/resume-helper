import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Resume, createEmptyResume } from '@/types/resume';

export interface PdfPreferences {
  accentColor: string;
  headingFont: 'Helvetica' | 'Times-Roman';
  bodyFont: 'Helvetica' | 'Times-Roman';
  bodyFontSize: number;
  headingFontSize: number;
}

export const defaultPdfPreferences: PdfPreferences = {
  accentColor: '#6366f1',
  headingFont: 'Helvetica',
  bodyFont: 'Helvetica',
  bodyFontSize: 10,
  headingFontSize: 28,
};

interface ResumeStore {
  resume: Resume;
  setResume: (resume: Resume) => void;
  updatePersonalInfo: (personalInfo: Partial<Resume['personalInfo']>) => void;
  selectedTemplateId: string;
  setSelectedTemplate: (id: string) => void;
  pdfPreferences: PdfPreferences;
  updatePdfPreferences: (preferences: Partial<PdfPreferences>) => void;
  resetPdfPreferences: () => void;
  addWorkExperience: () => void;
  updateWorkExperience: (id: string, experience: Partial<Resume['workExperience'][0]>) => void;
  removeWorkExperience: (id: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, education: Partial<Resume['education'][0]>) => void;
  removeEducation: (id: string) => void;
  addSkill: (skill: string) => void;
  removeSkill: (index: number) => void;
  addProject: () => void;
  updateProject: (id: string, project: Partial<Resume['projects'][0]>) => void;
  removeProject: (id: string) => void;
  addApplication: () => void;
  updateApplication: (id: string, application: Partial<Resume['applications'][0]>) => void;
  removeApplication: (id: string) => void;
  resetResume: () => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      resume: createEmptyResume(),
      selectedTemplateId: 'classic',
  pdfPreferences: { ...defaultPdfPreferences },
      
      setResume: (resume) => set({ resume }),

  setSelectedTemplate: (id) => set({ selectedTemplateId: id }),

      updatePdfPreferences: (preferences) =>
        set((state) => ({
          pdfPreferences: {
            ...state.pdfPreferences,
            ...preferences,
          },
        })),

  resetPdfPreferences: () => set({ pdfPreferences: { ...defaultPdfPreferences } }),
      
      updatePersonalInfo: (personalInfo) =>
        set((state) => ({
          resume: {
            ...state.resume,
            personalInfo: { ...state.resume.personalInfo, ...personalInfo }
          }
        })),
      
      addWorkExperience: () =>
        set((state) => ({
          resume: {
            ...state.resume,
            workExperience: [
              ...state.resume.workExperience,
              {
                id: Date.now().toString(),
                company: '',
                role: '',
                startDate: '',
                endDate: '',
                description: ''
              }
            ]
          }
        })),
      
      updateWorkExperience: (id, experience) =>
        set((state) => ({
          resume: {
            ...state.resume,
            workExperience: state.resume.workExperience.map((exp) =>
              exp.id === id ? { ...exp, ...experience } : exp
            )
          }
        })),
      
      removeWorkExperience: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            workExperience: state.resume.workExperience.filter((exp) => exp.id !== id)
          }
        })),
      
      addEducation: () =>
        set((state) => ({
          resume: {
            ...state.resume,
            education: [
              ...state.resume.education,
              {
                id: Date.now().toString(),
                institution: '',
                degree: '',
                year: ''
              }
            ]
          }
        })),
      
      updateEducation: (id, education) =>
        set((state) => ({
          resume: {
            ...state.resume,
            education: state.resume.education.map((edu) =>
              edu.id === id ? { ...edu, ...education } : edu
            )
          }
        })),
      
      removeEducation: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            education: state.resume.education.filter((edu) => edu.id !== id)
          }
        })),
      
      addSkill: (skill) =>
        set((state) => ({
          resume: {
            ...state.resume,
            skills: [...state.resume.skills, skill]
          }
        })),
      
      removeSkill: (index) =>
        set((state) => ({
          resume: {
            ...state.resume,
            skills: state.resume.skills.filter((_, i) => i !== index)
          }
        })),
      
      addProject: () =>
        set((state) => ({
          resume: {
            ...state.resume,
            projects: [
              ...state.resume.projects,
              {
                id: Date.now().toString(),
                title: '',
                description: '',
                link: ''
              }
            ]
          }
        })),
      
      updateProject: (id, project) =>
        set((state) => ({
          resume: {
            ...state.resume,
            projects: state.resume.projects.map((proj) =>
              proj.id === id ? { ...proj, ...project } : proj
            )
          }
        })),
      
      removeProject: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            projects: state.resume.projects.filter((proj) => proj.id !== id)
          }
        })),

      addApplication: () =>
        set((state) => ({
          resume: {
            ...state.resume,
            applications: [
              ...state.resume.applications,
              {
                id: Date.now().toString(),
                company: '',
                role: '',
                status: 'Applied',
                appliedDate: '',
                lastInteractionDate: '',
                link: '',
                notes: ''
              }
            ]
          }
        })),

      updateApplication: (id, application) =>
        set((state) => ({
          resume: {
            ...state.resume,
            applications: state.resume.applications.map((item) =>
              item.id === id ? { ...item, ...application } : item
            )
          }
        })),

      removeApplication: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            applications: state.resume.applications.filter((item) => item.id !== id)
          }
        })),
      
      resetResume: () => set({ resume: createEmptyResume() })
    }),
    {
      name: 'resume-storage'
    }
  )
);
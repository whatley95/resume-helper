export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  website: string;
  summary: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  year: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  link?: string;
}

export type ApplicationStatus =
  | 'Applied'
  | 'Phone Screen'
  | 'Interviewing'
  | 'Offer'
  | 'Accepted'
  | 'Rejected';

export interface Application {
  id: string;
  company: string;
  role: string;
  status: ApplicationStatus;
  appliedDate: string;
  lastInteractionDate: string;
  link: string;
  notes: string;
}

export interface Resume {
  personalInfo: PersonalInfo;
  workExperience: WorkExperience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  applications: Application[];
}

export const createEmptyResume = (): Resume => ({
  personalInfo: {
    name: '',
    email: '',
    phone: '',
    website: '',
    summary: ''
  },
  workExperience: [],
  education: [],
  skills: [],
  projects: [],
  applications: []
});
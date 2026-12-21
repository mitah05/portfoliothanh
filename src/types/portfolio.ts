export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProjectGalleryItem {
  src: string;
  caption: string;
  category: 'UI' | 'Diagram' | 'Analytics' | 'Admin';
}

export interface ProjectDetail {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  course: string;
  courseCode: string;
  period: string;
  teamInfo: string;
  domainTag: string;
  coverImage: string;
  coverAlt: string;
  summary: string;
  highlightMetrics: ProjectMetric[];
  tags: string[];
  // Detailed case study sections
  background: string;
  objectives: string[];
  challenges: string[];
  myRolePlaceholder: string;
  myRoleNote: string;
  targetUsers: string[];
  processSteps: {
    phase: string;
    description: string;
  }[];
  tools: {
    name: string;
    purpose: string;
  }[];
  deliverables: string[];
  results: {
    heading: string;
    detail: string;
    status: 'verified' | 'simulated' | 'planned' | 'pending';
  }[];
  limitations: string[];
  externalLinks?: {
    label: string;
    url: string;
    note?: string;
  }[];
  gallery: ProjectGalleryItem[];
  sourceFileNote: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: 'operations' | 'platforms' | 'design' | 'ai';
  items: {
    name: string;
    description: string;
  }[];
}

export interface CareerTrack {
  id: string;
  title: string;
  enSubtitle: string;
  description: string;
  focusTasks: string[];
}

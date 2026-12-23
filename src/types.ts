export interface SyllabusUnit {
  unitTitle: string;
  subtopics: string[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  highlight: string;
  pricePlaceholder: string;
  category: 'School' | 'Competitive' | 'College';
  
  // Extended Poster Properties
  tagline?: string;
  instructor?: string;
  rating?: number;
  reviewsCount?: number;
  difficulty?: 'Foundation' | 'Intermediate' | 'Advanced' | 'Elite Ranker' | 'Undergraduate';
  duration?: string;
  badge?: string;
  enrolledCount?: number;
  syllabusTopics?: string[];
  syllabusUnits?: SyllabusUnit[];
  featured?: boolean;
  posterImage?: string;
  accentColor?: string;
  posterFilter?: string;
  batchMedium?: string;
  batchTarget?: string;
  batchSchedule?: string;
  batchMode?: string;
  mrpPlaceholder?: string;
  cardTheme?: 'light' | 'dark';
  bannerTitle?: string;
  bannerSubtitle?: string;
  courseGroup?: 'flagship' | 'semester' | 'cbse' | 'icse' | 'fyug';
  gradeTag?: 'Class 8' | 'Class 9' | 'Class 10' | 'Class 11' | 'Class 12' | 'WBJEE' | 'CBSE' | 'ICSE' | 'FYUG Honours';
}
export type IssueStatus = 'new' | 'in-process' | 'fixed' | 'not-fixed';

export type IssueCategory = 
  | 'roads'
  | 'safety'
  | 'public-spaces'
  | 'environment'
  | 'utilities'
  | 'youth-services'
  | 'transportation'
  | 'housing';

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  location: string;
  district: string;
  status: IssueStatus;
  votes: number;
  commentCount: number;
  author: string;
  createdAt: Date;
  updatedAt: Date;
  images?: string[];
  tags?: string[];
  hasVoted?: boolean;
  statusHistory?: StatusUpdate[];
}

export interface StatusUpdate {
  status: IssueStatus;
  date: Date;
  note?: string;
}

export interface Comment {
  id: string;
  issueId: string;
  author: string;
  text: string;
  createdAt: Date;
  image?: string;
}

export type SortOption = 'attention' | 'newest' | 'nearest';

export interface FilterState {
  status: IssueStatus | 'all';
  category: IssueCategory | 'all';
  district: string | 'all';
  sort: SortOption;
  search: string;
}

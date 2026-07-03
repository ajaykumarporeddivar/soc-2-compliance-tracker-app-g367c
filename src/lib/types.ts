import {
  CompanyProfile,
  Control,
  EvidenceArtifact,
  AuditReport,
  DemoUser,
  RecentActivity,
} from './types';

export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };
export type SortDir = 'asc' | 'desc';

export interface NavItem {
  name: string;
  href: string;
  icon: string; // Lucide icon name
  current: boolean;
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string; // Initials or URL
  joinedAt: string; // ISO Date String
}

export interface CompanyProfile {
  id: string;
  createdAt: string; // ISO Date String
  updatedAt: string; // ISO Date String
  companyName: string;
  targetAuditDate: string; // ISO Date String
  readinessScore: number; // 0-100 percentage
  status: 'onboarding' | 'checklist_generated' | 'in_progress' | 'audit_ready' | 'certified';
}

export type AuditCategory = 'CC6' | 'CC7' | 'CC8' | 'A1' | 'C1';
export type ControlStatus = 'not_started' | 'in_progress' | 'complete' | 'not_applicable';
export type ControlPriority = 'low' | 'medium' | 'high';

export interface Control {
  id: string;
  createdAt: string; // ISO Date String
  updatedAt: string; // ISO Date String
  companyProfileId: string; // Added to match mock data
  categoryId: AuditCategory;
  name: string;
  description: string;
  status: ControlStatus;
  assignedTo: string; // DemoUser.id
  dueDate: string; // ISO Date String
  evidenceCount: number;
  priority: ControlPriority;
  aiSuggestedEvidence: string[];
}

export interface EvidenceArtifact {
  id: string;
  controlId: string;
  uploadedBy: string; // DemoUser.id
  uploadedAt: string; // ISO Date String
  fileName: string;
  fileType: string;
  url: string; // Mock URL for blob storage
  status: 'pending_review' | 'approved' | 'rejected';
}

export interface EvidenceTemplate {
  id: string;
  name: string;
  description: string;
  suggestedControls: string[];
}

export interface AuditReport {
  id: string;
  companyId: string;
  generatedAt: string; // ISO Date String
  status: 'draft' | 'final';
  complianceScoreAtGeneration: number;
  summary: string;
  // This would typically contain references to controls and evidence
  sections: { title: string; content: string; controls: string[] }[];
}

export type ActivityType = 'control_status_update' | 'evidence_upload' | 'assignment_update' | 'profile_update' | 'report_generated';

export interface RecentActivity {
  id: string;
  timestamp: string; // ISO Date String
  userId: string; // DemoUser.id
  type: ActivityType;
  description: string;
  relatedId?: string; // e.g., controlId, evidenceId
}
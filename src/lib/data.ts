import {
  CompanyProfile,
  Control,
  EvidenceArtifact,
  AuditReport,
  DemoUser,
  RecentActivity,
  NavItem, // Imported NavItem
  EvidenceTemplate, // Imported EvidenceTemplate
} from './types';

export const DEMO_USER: DemoUser = {
  id: 'usr_001',
  name: 'Marcus Webb',
  email: 'marcus.webb@example.com',
  role: 'CTO',
  plan: 'Pro',
  avatar: 'MW',
  joinedAt: '2024-01-15T10:00:00Z',
};

export const MOCK_COMPANY_PROFILES: CompanyProfile[] = [
  {
    id: 'cp_001',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    companyName: 'Example Company',
    targetAuditDate: '2024-06-15T00:00:00Z',
    readinessScore: 0,
    status: 'onboarding',
  },
];

export const MOCK_CONTROLS: Control[] = [
  {
    id: 'ctrl_001',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    companyProfileId: 'cp_001',
    name: 'CC6.1 - Control Environment',
    description: 'Management and the board of directors demonstrate a commitment to integrity and ethical values.',
    categoryId: 'CC6', // Corrected to categoryId
    status: 'not_started',
    assignedTo: DEMO_USER.id,
    dueDate: '2024-05-30T00:00:00Z',
    evidenceCount: 0,
    priority: 'high',
    aiSuggestedEvidence: ['Organizational chart', 'Code of Conduct', 'Board meeting minutes'],
  },
  {
    id: 'ctrl_002',
    createdAt: '2024-01-20T11:00:00Z',
    updatedAt: '2024-01-20T11:00:00Z',
    companyProfileId: 'cp_001',
    name: 'CC6.2 - Risk Assessment',
    description: 'The entity identifies risks to the achievement of its objectives across the entity and analyzes risks as a basis for determining how the risks should be managed.',
    categoryId: 'CC6',
    status: 'in_progress',
    assignedTo: DEMO_USER.id,
    dueDate: '2024-06-15T00:00:00Z',
    evidenceCount: 1,
    priority: 'high',
    aiSuggestedEvidence: ['Risk register', 'Risk assessment methodology', 'Management review notes'],
  },
  {
    id: 'ctrl_003',
    createdAt: '2024-02-01T09:00:00Z',
    updatedAt: '2024-02-01T09:00:00Z',
    companyProfileId: 'cp_001',
    name: 'CC7.1 - Logical Access',
    description: 'The entity implements logical access security measures to protect information assets from unauthorized use.',
    categoryId: 'CC7',
    status: 'complete',
    assignedTo: DEMO_USER.id,
    dueDate: '2024-04-30T00:00:00Z',
    evidenceCount: 3,
    priority: 'medium',
    aiSuggestedEvidence: ['Access control policy', 'User access reviews', 'System logs'],
  },
];

export const MOCK_EVIDENCE_ARTIFACTS: EvidenceArtifact[] = [];

export const MOCK_AUDIT_REPORTS: AuditReport[] = [];

export const MOCK_RECENT_ACTIVITIES: RecentActivity[] = [];

export const navItems: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard', current: true },
  { name: 'Onboarding Checklist', href: '/dashboard/onboarding-checklist', icon: 'ListChecks', current: false },
  { name: 'Control & Evidence', href: '/dashboard/control-evidence', icon: 'ClipboardCheck', current: false },
  { name: 'Audit Report', href: '/dashboard/audit-report', icon: 'FileText', current: false },
  { name: 'Settings', href: '/dashboard/settings', icon: 'Settings', current: false },
];

export const controls = MOCK_CONTROLS; // Exporting MOCK_CONTROLS as 'controls'

export const evidenceTemplates: EvidenceTemplate[] = [
  {
    id: 'et_001',
    name: 'Organizational Chart',
    description: 'Document outlining the company\'s structure and reporting lines.',
    suggestedControls: ['ctrl_001'],
  },
  {
    id: 'et_002',
    name: 'Code of Conduct',
    description: 'Company policy detailing ethical principles and expected employee behavior.',
    suggestedControls: ['ctrl_001'],
  },
  {
    id: 'et_003',
    name: 'Risk Register',
    description: 'Record of identified risks, their assessment, and mitigation strategies.',
    suggestedControls: ['ctrl_002'],
  },
  {
    id: 'et_004',
    name: 'Access Control Policy',
    description: 'Policy governing user access to systems and data.',
    suggestedControls: ['ctrl_003'],
  },
  {
    id: 'et_005',
    name: 'User Access Review Logs',
    description: 'Documentation of periodic reviews of user access permissions.',
    suggestedControls: ['ctrl_003'],
  },
];

export const metrics = [
  { id: 'pipeline', label: 'Pipeline Value', value: '$486K', change: '+18.4%', trend: 'up', detail: 'Expansion-ready value this quarter' },
  { id: 'cycle', label: 'Cycle Time', value: '2.1d', change: '-31%', trend: 'down', detail: 'Median time from intake to decision' },
]

export const records = [
  { id: 'rec_001', name: 'Primary workflow intake', customer: 'Current workspace', status: 'queued', owner: 'Operations', value: 82000, priority: 'high', confidence: 96, cycleTime: '1.8d', nextStep: 'Prepare owner-ready output', notes: 'Generated contract fallback preserved deploy compatibility.', createdAt: '2026-05-01' },
  { id: 'rec_002', name: 'Risk review queue', customer: 'Current workspace', status: 'in_review', owner: 'Revenue', value: 64000, priority: 'medium', confidence: 88, cycleTime: '2.4d', nextStep: 'Resolve missing evidence', notes: 'Canonical record shape supports dashboard and feature screens.', createdAt: '2026-05-03' },
  { id: 'rec_003', name: 'Client-ready package', customer: 'Current workspace', status: 'approved', owner: 'Success', value: 41000, priority: 'medium', confidence: 91, cycleTime: '2.0d', nextStep: 'Export report', notes: 'Workflow output is ready for buyer review.', createdAt: '2026-05-04' },
]

export const activity = [
  { id: 'evt_1', title: 'Workflow intake normalized', actor: 'NEXUS OS', timestamp: '2026-05-23T10:30:00Z', status: 'queued' },
  { id: 'evt_2', title: 'Deploy contract checked', actor: 'BUILD gate', timestamp: '2026-05-23T10:45:00Z', status: 'approved' },
]
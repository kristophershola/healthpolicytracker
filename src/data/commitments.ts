export type CommitmentStatus =
  | 'Urgent'
  | 'Under Review'
  | 'On Track'
  | 'Completed';

export type CommitmentSector =
  | 'Healthcare'
  | 'Financing'
  | 'Maternal & Child'
  | 'Immunization'
  | 'Supply Chain';

export interface Commitment {
  id: string;
  code: string;
  title: string;
  sector: CommitmentSector;
  jurisdiction: string;
  status: CommitmentStatus;
  progress: number;
  updatedAt: string;
  timeline: string;
  impactLevel: 'High' | 'Medium' | 'Low';
  summary: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  focus: string;
  active: boolean;
  commitmentsTracked: number;
}

export type UserRole =
  | 'Administrator'
  | 'Policy Analyst'
  | 'State Focal Person'
  | 'Viewer';

export type UserStatus = 'Active' | 'Invited' | 'Suspended';

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  status: UserStatus;
  lastActive: string;
  isPrimary?: boolean;
}

export const INITIAL_COMMITMENTS: Commitment[] = [
  {
    id: 'cmt-1',
    code: 'HPT-2026-01',
    title: 'Abuja Declaration 15% Health Budget Allocation',
    sector: 'Financing',
    jurisdiction: 'Federal & 36 States',
    status: 'Urgent',
    progress: 42,
    updatedAt: '2 hours ago',
    timeline: '90 days',
    impactLevel: 'High',
    summary:
      'Tracks federal and subnational health budget appropriations against the 15% Abuja Declaration benchmark. Immediate legislative follow-up required ahead of Q2 budget defense.',
  },
  {
    id: 'cmt-2',
    code: 'HPT-2026-02',
    title: 'Primary Healthcare Revitalization & BHCPF Disbursement',
    sector: 'Healthcare',
    jurisdiction: 'National',
    status: 'Urgent',
    progress: 68,
    updatedAt: '5 hours ago',
    timeline: '60 days',
    impactLevel: 'High',
    summary:
      'Monitors Basic Health Care Provision Fund (BHCPF) releases to ward-level primary health centers and facility readiness audits across focal states.',
  },
  {
    id: 'cmt-3',
    code: 'HPT-2026-03',
    title: 'National Health Insurance Authority (NHIA) Mandatory Coverage',
    sector: 'Financing',
    jurisdiction: 'Federal',
    status: 'Under Review',
    progress: 55,
    updatedAt: '1 day ago',
    timeline: '120 days',
    impactLevel: 'High',
    summary:
      'Reviews state health insurance agency enrollment rules, vulnerable group fund operational guidelines, and employer compliance timelines.',
  },
  {
    id: 'cmt-4',
    code: 'HPT-2026-04',
    title: 'Maternal & Newborn Mortality Reduction Compact',
    sector: 'Maternal & Child',
    jurisdiction: 'Subnational (12 States)',
    status: 'On Track',
    progress: 78,
    updatedAt: '2 days ago',
    timeline: '180 days',
    impactLevel: 'High',
    summary:
      'Tracks skilled birth attendance expansion, emergency obstetric care equipment procurement, and state-level maternal death surveillance reviews.',
  },
  {
    id: 'cmt-5',
    code: 'HPT-2026-05',
    title: 'Essential Medicines & Cold-Chain Supply Integrity Policy',
    sector: 'Supply Chain',
    jurisdiction: 'Federal & State Ministries',
    status: 'Under Review',
    progress: 61,
    updatedAt: '3 days ago',
    timeline: '90 days',
    impactLevel: 'Medium',
    summary:
      'Assesses pooled procurement standards, stock-out reporting transparency, and solar cold-chain upgrades for rural clinics.',
  },
  {
    id: 'cmt-6',
    code: 'HPT-2026-06',
    title: 'Routine Immunization Counterpart Financing Pact',
    sector: 'Immunization',
    jurisdiction: '36 States & FCT',
    status: 'On Track',
    progress: 84,
    updatedAt: '4 days ago',
    timeline: '45 days',
    impactLevel: 'Medium',
    summary:
      'Monitors state counterpart funding releases for routine childhood immunization campaigns and zero-dose reduction targets.',
  },
  {
    id: 'cmt-7',
    code: 'HPT-2026-07',
    title: 'Community Health Workers Deployment & Retention Framework',
    sector: 'Healthcare',
    jurisdiction: 'National',
    status: 'Completed',
    progress: 100,
    updatedAt: '6 days ago',
    timeline: 'Completed',
    impactLevel: 'High',
    summary:
      'Policy framework ratified with standardized training curricula, rural retention stipends, and digital supervision reporting.',
  },
];

export const INITIAL_PARTNERS: PartnerItem[] = [
  {
    id: 'p-1',
    name: 'UN Women',
    focus: 'Gender-Responsive Health Policy',
    active: true,
    commitmentsTracked: 18,
  },
  {
    id: 'p-2',
    name: 'Girls Who Code',
    focus: 'Health Data & Civic Tech',
    active: true,
    commitmentsTracked: 9,
  },
  {
    id: 'p-3',
    name: 'Women in Tech',
    focus: 'Digital Health Accountability',
    active: true,
    commitmentsTracked: 12,
  },
  {
    id: 'p-4',
    name: "Women's World Banking",
    focus: 'Health Financing Inclusion',
    active: true,
    commitmentsTracked: 15,
  },
  {
    id: 'p-5',
    name: 'Women for Women International',
    focus: 'Community Advocacy & Access',
    active: true,
    commitmentsTracked: 21,
  },
];

export const INITIAL_USERS: ManagedUser[] = [
  {
    id: 'usr-1',
    name: 'ISMPH Admin',
    email: 'admin@ismph.org',
    role: 'Administrator',
    department: 'Executive & Governance',
    status: 'Active',
    lastActive: 'Online now',
    isPrimary: true,
  },
  {
    id: 'usr-2',
    name: 'Dr. Amina Bello',
    email: 'amina.bello@ismph.org',
    role: 'Policy Analyst',
    department: 'Health Financing',
    status: 'Active',
    lastActive: '14 mins ago',
  },
  {
    id: 'usr-3',
    name: 'Chukwuemeka Okafor',
    email: 'c.okafor@ismph.org',
    role: 'State Focal Person',
    department: 'Subnational Tracking',
    status: 'Active',
    lastActive: '2 hours ago',
  },
  {
    id: 'usr-4',
    name: 'Fatima Yusuf',
    email: 'fatima.yusuf@ismph.org',
    role: 'Policy Analyst',
    department: 'Maternal & Child Health',
    status: 'Invited',
    lastActive: 'Invite sent 1d ago',
  },
  {
    id: 'usr-5',
    name: 'Tunde Adeyemi',
    email: 'tunde.adeyemi@ismph.org',
    role: 'Viewer',
    department: 'Media & Advocacy',
    status: 'Suspended',
    lastActive: '12 days ago',
  },
];

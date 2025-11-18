export enum ObjectiveType {
  COMPANY = 'COMPANY',
  TEAM = 'TEAM',
  INDIVIDUAL = 'INDIVIDUAL'
}

export enum CFRType {
  ONE_ON_ONE = 'ONE_ON_ONE',
  FEEDBACK = 'FEEDBACK',
  RECOGNITION = 'RECOGNITION'
}

export enum UserRole {
  GLOBAL_SUPPORT = 'GLOBAL_SUPPORT', // Super Admin (Humanthinking)
  CLINIC_ADMIN = 'CLINIC_ADMIN',     // Tenant Admin (e.g., HR Director at Clinic)
  CLINIC_MANAGER = 'CLINIC_MANAGER', // Team Lead (e.g., Head of Surgery)
  CLINIC_EMPLOYEE = 'CLINIC_EMPLOYEE' // Individual Contributor
}

export interface Tenant {
  id: string;
  name: string;
  industry: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  tenantId: string;
  segments: string[]; // e.g., ["Sede Norte", "Urgencias"]
  avatarInitials: string;
}

export interface Skill {
  id: string;
  tenantId: string;
  name: string;
  category: string;
  level: number; // 1-5
  evidenceCount: number;
}

export interface KeyResult {
  id: string;
  title: string;
  currentValue: number;
  targetValue: number;
  unit: string;
  linkedSkillId?: string; 
}

export interface Objective {
  id: string;
  tenantId: string;
  title: string;
  type: ObjectiveType;
  ownerId: string; // User ID
  ownerName: string;
  segment?: string; // e.g., "Urgencias"
  progress: number; // 0-100
  keyResults: KeyResult[];
  childrenIds?: string[]; 
}

export interface CFRRecord {
  id: string;
  tenantId: string;
  type: CFRType;
  date: string;
  participants: string[]; // Names for display
  participantIds: string[]; // User IDs for logic
  content: string; 
  tags?: string[];
}

export interface DashboardMetrics {
  wellbeingIndex: number;
  collaborationIndex: number;
  purposeIndex: number;
  adoptionRate: number; 
}

export interface SummaryKPI {
  enps: number;
  adoption: number;
  okrCompletion: number;
  staffingReduction: number;
  wellbeingScore: number;
}
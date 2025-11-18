import { Objective, ObjectiveType, Skill, CFRRecord, CFRType, User, UserRole, Tenant, SummaryKPI } from './types';

export const APP_NAME = "Humanthinking Growth App";

// --- Multi-Tenancy Mocks ---

export const TENANTS: Tenant[] = [
  { id: 'HT-001', name: 'Humanthinking HQ', industry: 'Technology' },
  { id: 'CSV-001', name: 'Clínica San Vicente', industry: 'Healthcare' }
];

export const MOCK_USERS: User[] = [
  { 
    id: 'u1', name: 'Adad Orozco', email: 'adad@ht.com', 
    role: UserRole.GLOBAL_SUPPORT, tenantId: 'HT-001', segments: ['Management'], avatarInitials: 'AO' 
  },
  { 
    id: 'u2', name: 'Dr. Sofia Lopez', email: 'sofia@sanvicente.com', 
    role: UserRole.CLINIC_ADMIN, tenantId: 'CSV-001', segments: ['All'], avatarInitials: 'SL' 
  },
  { 
    id: 'u3', name: 'Dr. Marco Perez', email: 'marco@sanvicente.com', 
    role: UserRole.CLINIC_MANAGER, tenantId: 'CSV-001', segments: ['Cirugía', 'Sede Norte'], avatarInitials: 'MP' 
  },
  { 
    id: 'u4', name: 'Nurse Ana Gomez', email: 'ana@sanvicente.com', 
    role: UserRole.CLINIC_EMPLOYEE, tenantId: 'CSV-001', segments: ['Cirugía', 'Turno Noche'], avatarInitials: 'AG' 
  }
];

// --- KPI Data per Tenant/Segment ---

export const getSummaryKPI = (tenantId: string, segment?: string): SummaryKPI => {
  if (tenantId === 'HT-001') {
    return { enps: 65, adoption: 4.8, okrCompletion: 82, staffingReduction: 20, wellbeingScore: 88 };
  }
  // Clinic Data
  if (segment === 'Urgencias') {
    return { enps: 15, adoption: 2.1, okrCompletion: 45, staffingReduction: 5, wellbeingScore: 62 }; // Lower scores for Urgencias
  }
  // Clinic Default (General)
  return { enps: 35, adoption: 3.2, okrCompletion: 68, staffingReduction: 12, wellbeingScore: 75 };
};

// --- Entities ---

export const MOCK_SKILLS: Skill[] = [
  { id: 'sk1', tenantId: 'HT-001', name: 'Strategic Thinking', category: 'Leadership', level: 4, evidenceCount: 3 },
  { id: 'sk2', tenantId: 'HT-001', name: 'React Development', category: 'Technical', level: 5, evidenceCount: 12 },
  // Clinic Skills
  { id: 'sk3', tenantId: 'CSV-001', name: 'Patient Empathy', category: 'Soft Skills', level: 3, evidenceCount: 15 },
  { id: 'sk4', tenantId: 'CSV-001', name: 'Surgical Precision', category: 'Technical', level: 4, evidenceCount: 8 },
  { id: 'sk5', tenantId: 'CSV-001', name: 'Crisis Management', category: 'Leadership', level: 2, evidenceCount: 4 },
];

export const MOCK_OKRS: Objective[] = [
  // Humanthinking OKRs
  {
    id: 'obj1', tenantId: 'HT-001', title: 'Humanize the Startup Ecosystem', type: ObjectiveType.COMPANY,
    ownerId: 'u1', ownerName: 'Adad Orozco', progress: 75,
    keyResults: [
      { id: 'kr1', title: 'Launch HGA MVP', currentValue: 80, targetValue: 100, unit: '%', linkedSkillId: 'sk1' },
    ]
  },
  // Clínica San Vicente OKRs
  {
    id: 'obj2', tenantId: 'CSV-001', title: 'Excelencia en Atención al Paciente', type: ObjectiveType.COMPANY,
    ownerId: 'u2', ownerName: 'Dr. Sofia Lopez', progress: 65, segment: 'All',
    keyResults: [
      { id: 'kr2', title: 'Reducir tiempos de espera', currentValue: 15, targetValue: 10, unit: 'min' }
    ]
  },
  {
    id: 'obj3', tenantId: 'CSV-001', title: 'Optimizar Quirófanos', type: ObjectiveType.TEAM,
    ownerId: 'u3', ownerName: 'Dr. Marco Perez', progress: 40, segment: 'Cirugía',
    keyResults: [
      { id: 'kr3', title: 'Rotación eficiente de salas', currentValue: 3, targetValue: 5, unit: 'turnos', linkedSkillId: 'sk5' }
    ]
  }
];

export const MOCK_CFRS: CFRRecord[] = [
  // HT
  {
    id: 'cfr1', tenantId: 'HT-001', type: CFRType.ONE_ON_ONE, date: '2023-10-25',
    participants: ['Adad Orozco', 'Engineer'], participantIds: ['u1', 'x'],
    content: 'Discussed career trajectory and aligning personal goals with company vision.', tags: ['Career']
  },
  // Clinic
  {
    id: 'cfr2', tenantId: 'CSV-001', type: CFRType.RECOGNITION, date: '2023-10-24',
    participants: ['Dr. Marco Perez', 'Nurse Ana'], participantIds: ['u3', 'u4'],
    content: 'Excelente manejo de la crisis con el paciente de la cama 4. Gran empatía demostrada.', tags: ['Kudos', 'Empathy']
  },
  {
    id: 'cfr3', tenantId: 'CSV-001', type: CFRType.FEEDBACK, date: '2023-10-26',
    participants: ['Dr. Sofia Lopez', 'Dr. Marco Perez'], participantIds: ['u2', 'u3'],
    content: 'Necesitamos mejorar la comunicación entre turnos de enfermería.', tags: ['Process']
  }
];

export const CFR_SCRIPTS = [
  {
    title: "Growth Conversation",
    questions: [
      "What specific skills do you want to develop this quarter?",
      "How can I support your learning journey?",
      "What barriers are preventing you from doing your best work?"
    ]
  },
  {
    title: "Wellbeing Check-in",
    questions: [
      "How are you feeling about your current workload?",
      "Are you finding time to disconnect properly?",
      "What is one thing we could change to reduce stress?"
    ]
  },
  {
    title: "Clinical Debrief (Healthcare)",
    questions: [
      "What went well during the last shift?",
      "Did you feel supported by the wider team?",
      "Were there any safety concerns we need to address?"
    ]
  }
];

// --- Chart Data (Dynamic Simulation) ---

export const getStaffingCorrelation = (tenantId: string) => {
    if(tenantId === 'CSV-001') {
        return [
            { month: 'Jan', skillsProgression: 5, staffingTime: 60 }, 
            { month: 'Feb', skillsProgression: 10, staffingTime: 55 },
            { month: 'Mar', skillsProgression: 15, staffingTime: 50 },
            { month: 'Apr', skillsProgression: 22, staffingTime: 42 }, // Slower improvement
            { month: 'May', skillsProgression: 28, staffingTime: 38 },
            { month: 'Jun', skillsProgression: 35, staffingTime: 30 },
        ];
    }
    return [
        { month: 'Jan', skillsProgression: 12, staffingTime: 45 }, 
        { month: 'Feb', skillsProgression: 18, staffingTime: 40 },
        { month: 'Mar', skillsProgression: 25, staffingTime: 35 },
        { month: 'Apr', skillsProgression: 32, staffingTime: 28 },
        { month: 'May', skillsProgression: 40, staffingTime: 24 },
        { month: 'Jun', skillsProgression: 48, staffingTime: 18 },
    ];
};

export const MOCK_CSAT_CORRELATION = [
  { team: 'Surgery', okrCompletion: 85, csat: 9.2, size: 10, tenantId: 'CSV-001' },
  { team: 'ER', okrCompletion: 60, csat: 7.8, size: 12, tenantId: 'CSV-001' },
  { team: 'Pediatrics', okrCompletion: 92, csat: 9.5, size: 8, tenantId: 'CSV-001' },
  { team: 'Alpha', okrCompletion: 70, csat: 8.1, size: 10, tenantId: 'HT-001' },
];

export const MOCK_ADOPTION_SCATTER = [
  { team: 'Surgery', cfrs: 2.5, wellbeing: 7.2, purpose: 7.5, tenantId: 'CSV-001' },
  { team: 'ER', cfrs: 1.5, wellbeing: 6.5, purpose: 6.8, tenantId: 'CSV-001' },
  { team: 'Eng 1', cfrs: 4.8, wellbeing: 8.5, purpose: 9.0, tenantId: 'HT-001' },
];

export const MOCK_ENPS_TIMELINE = [
  { stage: 'Pre-Launch', score: 15 },
  { stage: '1 Month', score: 42 },
  { stage: '3 Months', score: 68 },
];

export const GOVERNANCE_METRICS = {
  complianceRate: 99.8,
  incidents: 0
};
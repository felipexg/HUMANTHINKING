import React from 'react';
import { Database, Layers, FileText, CheckSquare, Globe, Users, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Specifications: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-10 border-b border-slate-200 pb-6">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">{t('specs.title')}</h1>
        <p className="text-lg text-slate-500 mt-2">{t('specs.subtitle')}</p>
      </div>

      {/* Architecture: Multi-Tenancy */}
      <section className="mb-12">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-800 mb-6">
          <Lock className="text-indigo-600" /> B2B Architecture: Multi-Tenancy
        </h2>
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
           <div className="overflow-x-auto">
             <table className="w-full text-sm text-left text-slate-600">
               <thead className="text-xs text-slate-700 uppercase bg-slate-50 border-b border-slate-200">
                 <tr>
                   <th className="px-6 py-3 font-bold">Requisito</th>
                   <th className="px-6 py-3 font-bold">Detalle Técnico</th>
                   <th className="px-6 py-3 font-bold">Propósito Estratégico</th>
                 </tr>
               </thead>
               <tbody>
                 <tr className="bg-white border-b border-slate-100 hover:bg-slate-50 transition-colors">
                   <td className="px-6 py-4 font-semibold text-slate-800">Aislamiento de Datos (Tenant Isolation)</td>
                   <td className="px-6 py-4 leading-relaxed">Todos los datos (OKR, CFR, usuarios, KPIs) deben estar vinculados obligatoriamente a un ID de Organización (Tenant ID).</td>
                   <td className="px-6 py-4 text-emerald-700 font-medium">Garantiza legal y éticamente que los datos de la Clínica San Vicente no sean vistos por otras empresas o por usuarios de Humanthinking sin permiso expreso.</td>
                 </tr>
                 <tr className="bg-white border-b border-slate-100 hover:bg-slate-50 transition-colors">
                   <td className="px-6 py-4 font-semibold text-slate-800">Filtro de Interfaz Automático</td>
                   <td className="px-6 py-4 leading-relaxed">Todos los Dashboards, reportes y vistas de análisis deben aplicar un filtro automático por el Tenant ID del usuario logueado.</td>
                   <td className="px-6 py-4 text-emerald-700 font-medium">Los Gerentes de la Clínica San Vicente solo verán los datos de su propia clínica.</td>
                 </tr>
                 <tr className="bg-white hover:bg-slate-50 transition-colors">
                   <td className="px-6 py-4 font-semibold text-slate-800">Dominio y Acceso</td>
                   <td className="px-6 py-4 leading-relaxed">Debe existir un sistema de registro que asocie el correo electrónico del usuario al Tenant ID (ej., los correos @clinicasanvicente.com se asocian al Tenant ID "CSV001").</td>
                   <td className="px-6 py-4 text-emerald-700 font-medium">Control de acceso y gestión eficiente de 130+ usuarios.</td>
                 </tr>
               </tbody>
             </table>
           </div>
        </div>
      </section>

      {/* New Role Hierarchy */}
      <section className="mb-12">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-800 mb-6">
          <Users className="text-indigo-600" /> Role Hierarchy (RBAC)
        </h2>
        <div className="space-y-4">
           <div className="bg-white p-5 rounded-xl border-l-4 border-indigo-500 shadow-sm">
              <h3 className="font-bold text-lg text-slate-800">1. Clinic Admin (Administrador de Cliente)</h3>
              <p className="text-sm text-slate-600 mt-1">Full control over the Tenant's user list and organizational structure. Can define Segments and assign roles.</p>
           </div>
           <div className="bg-white p-5 rounded-xl border-l-4 border-blue-400 shadow-sm">
              <h3 className="font-bold text-lg text-slate-800">2. Clinic Manager (Gerente de Cliente)</h3>
              <p className="text-sm text-slate-600 mt-1">Responsible for a specific Segment (e.g., Surgery). Sees aggregated dashboards for their team only. Facilitates CFRs.</p>
           </div>
           <div className="bg-white p-5 rounded-xl border-l-4 border-emerald-400 shadow-sm">
              <h3 className="font-bold text-lg text-slate-800">3. Clinic Employee (Colaborador)</h3>
              <p className="text-sm text-slate-600 mt-1">Standard user. Can view own OKRs, receive CFRs, and participate in surveys. No access to aggregate dashboards.</p>
           </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="mb-12">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-800 mb-6">
          <CheckSquare className="text-indigo-600" /> {t('specs.reqs')}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-lg mb-4 text-indigo-700">{t('specs.func')}</h3>
            <ul className="space-y-3 text-sm text-slate-700 list-disc pl-4">
              <li><strong>OKR Cascading:</strong> Ability to link Individual KRs to Team/Company Objectives.</li>
              <li><strong>One-Pager View:</strong> A consolidated, card-based view for rapid planning.</li>
              <li><strong>CFR Logging:</strong> Dedicated forms for 1:1s, Feedback, and Recognition.</li>
              <li><strong>Advanced Dashboard Correlations:</strong>
                <ul className="list-circle pl-4 mt-1 space-y-1 text-slate-600">
                    <li>Skills vs Staffing Time (Operational Impact).</li>
                    <li>OKR Completion vs Customer Satisfaction (Value).</li>
                    <li>Adoption vs Purpose/Wellbeing (Culture).</li>
                    <li>System eNPS Timeline (Risk Mitigation).</li>
                </ul>
              </li>
              <li><strong>Evidence Repository:</strong> Storage for "proof of skill" derived from work.</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-lg mb-4 text-emerald-700">{t('specs.nonFunc')}</h3>
            <ul className="space-y-3 text-sm text-slate-700 list-disc pl-4">
              <li><strong>Privacy/Ethics:</strong> People Analytics governance applied to dashboard data.</li>
              <li><strong>Governance Tracking:</strong> Visible counters for Policy Compliance and Privacy Incidents.</li>
              <li><strong>Scalability:</strong> React 18+ Architecture with component modularity.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Data Model */}
      <section className="mb-12">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-800 mb-6">
          <Database className="text-indigo-600" /> {t('specs.dataModel')}
        </h2>
        <div className="bg-slate-900 text-slate-300 p-8 rounded-xl overflow-x-auto font-mono text-sm leading-relaxed shadow-lg">
          <p className="text-emerald-400 mb-2">// Tenant Entity Relationship</p>
          <br/>
          <span className="text-purple-400">Tenant</span> {'{'} <br/>
          &nbsp;&nbsp;id: UUID <span className="text-slate-500">// e.g., "CSV-001"</span><br/>
          &nbsp;&nbsp;name: string<br/>
          {'}'}<br/>
          <br/>
          <span className="text-purple-400">User</span> {'{'} <br/>
          &nbsp;&nbsp;tenantId: <span className="text-yellow-300">Tenant.id</span><br/>
          &nbsp;&nbsp;role: 'CLINIC_ADMIN' | 'CLINIC_MANAGER' | ...<br/>
          &nbsp;&nbsp;segments: string[] <span className="text-slate-500">// e.g. ["Surgery", "North Wing"]</span><br/>
          {'}'}<br/>
          <br/>
          <span className="text-purple-400">Objective</span> {'{'} <br/>
          &nbsp;&nbsp;tenantId: <span className="text-yellow-300">Tenant.id</span><br/>
          &nbsp;&nbsp;segment: string <span className="text-slate-500">// For filtering</span><br/>
          &nbsp;&nbsp;...<br/>
          {'}'}<br/>
        </div>
      </section>
    </div>
  );
};

export default Specifications;
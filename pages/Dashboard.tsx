import React, { useState, useMemo } from 'react';
import { 
  getSummaryKPI,
  getStaffingCorrelation,
  MOCK_CSAT_CORRELATION, 
  MOCK_ADOPTION_SCATTER, 
  MOCK_ENPS_TIMELINE,
  GOVERNANCE_METRICS
} from '../constants';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, 
  Line, ComposedChart, ScatterChart, Scatter, ZAxis, AreaChart, Area, Legend
} from 'recharts';
import { Heart, Users, Compass, TrendingUp, ShieldCheck, AlertTriangle, ArrowRight, Activity, BarChart2, Scale, ArrowLeft, Filter } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

type DashboardView = 'HOME' | 'OPERATIONAL' | 'CULTURAL' | 'ETHICS';

const Dashboard: React.FC = () => {
  const { t } = useLanguage();
  const { currentUser } = useAuth();
  const [activeView, setActiveView] = useState<DashboardView>('HOME');
  const [selectedSegment, setSelectedSegment] = useState<string>('All');

  // --- Filtering Logic ---
  
  // Available segments based on user role
  const availableSegments = useMemo(() => {
    if (currentUser.role === UserRole.GLOBAL_SUPPORT || currentUser.role === UserRole.CLINIC_ADMIN) {
        return ['All', 'Cirugía', 'Urgencias', 'Sede Norte'];
    }
    return ['All', ...currentUser.segments];
  }, [currentUser]);

  // Dynamic Data Calculation based on Context & Filters
  const kpiData = useMemo(() => {
      const segmentFilter = selectedSegment === 'All' ? undefined : selectedSegment;
      return getSummaryKPI(currentUser.tenantId, segmentFilter);
  }, [currentUser.tenantId, selectedSegment]);

  const filteredCSAT = MOCK_CSAT_CORRELATION.filter(d => d.tenantId === currentUser.tenantId);
  const filteredAdoption = MOCK_ADOPTION_SCATTER.filter(d => d.tenantId === currentUser.tenantId);
  const staffingData = getStaffingCorrelation(currentUser.tenantId);

  // --- Sub-Component: Home View (Summary) ---
  const HomeView = () => (
    <div className="animate-fadeIn">
      {/* Filter Bar for Managers/Admins */}
      {(currentUser.role !== UserRole.CLINIC_EMPLOYEE) && (
          <div className="mb-6 flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm w-fit">
            <Filter size={16} className="text-slate-400" />
            <span className="text-xs font-bold text-slate-500 uppercase">{t('dashboard.metrics.segment')}:</span>
            <select 
                value={selectedSegment} 
                onChange={(e) => setSelectedSegment(e.target.value)}
                className="bg-slate-50 border-none text-sm font-semibold text-slate-700 focus:ring-0 cursor-pointer rounded hover:bg-slate-100"
            >
                {availableSegments.map(seg => <option key={seg} value={seg}>{seg}</option>)}
            </select>
          </div>
      )}

      {/* 5 Key Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
        
        {/* Card 1: Cultural Health */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-ht-secondary hover:shadow-md transition-all">
           <div className="flex justify-between items-start mb-4">
             <span className="p-2 bg-ht-secondary-light rounded-lg text-ht-secondary-dark"><Heart size={20}/></span>
           </div>
           <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{t('dashboard.cards.culturalHealth')}</h3>
           <p className="text-4xl font-bold text-slate-800">{kpiData.enps > 0 ? '+' : ''}{kpiData.enps}</p>
        </div>

        {/* Card 2: Adoption */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-ht-secondary hover:shadow-md transition-all">
           <div className="flex justify-between items-start mb-4">
             <span className="p-2 bg-ht-secondary-light rounded-lg text-ht-secondary-dark"><Users size={20}/></span>
           </div>
           <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{t('dashboard.cards.adoption')}</h3>
           <p className="text-4xl font-bold text-slate-800">{kpiData.adoption}</p>
           <span className="text-xs text-slate-400">{t('dashboard.metrics.perMonth')}</span>
        </div>

        {/* Card 3: Performance */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-ht-primary hover:shadow-md transition-all">
           <div className="flex justify-between items-start mb-4">
             <span className="p-2 bg-slate-50 rounded-lg text-ht-primary-dark"><TrendingUp size={20}/></span>
           </div>
           <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{t('dashboard.cards.performance')}</h3>
           <p className="text-4xl font-bold text-slate-800">{kpiData.okrCompletion}%</p>
        </div>

        {/* Card 4: Operational Impact */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-ht-primary hover:shadow-md transition-all">
           <div className="flex justify-between items-start mb-4">
             <span className="p-2 bg-slate-50 rounded-lg text-ht-primary-dark"><Activity size={20}/></span>
           </div>
           <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{t('dashboard.cards.operational')}</h3>
           <p className="text-4xl font-bold text-slate-800">-{kpiData.staffingReduction}%</p>
        </div>

        {/* Card 5: Sustainable Performance */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-ht-secondary hover:shadow-md transition-all">
           <div className="flex justify-between items-start mb-4">
             <span className="p-2 bg-ht-secondary-light rounded-lg text-ht-secondary-dark"><Scale size={20}/></span>
           </div>
           <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{t('dashboard.cards.sustainable')}</h3>
           <p className="text-4xl font-bold text-slate-800">{kpiData.wellbeingScore}<span className="text-lg text-slate-400 font-normal">/100</span></p>
        </div>
      </div>

      {/* Drill-Down Navigation Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <button onClick={() => setActiveView('OPERATIONAL')} className="group bg-white p-8 rounded-xl border border-slate-200 text-left hover:border-ht-primary hover:ring-1 hover:ring-ht-primary transition-all shadow-sm">
            <div className="bg-ht-primary/20 w-12 h-12 rounded-full flex items-center justify-center text-ht-primary-content mb-6 group-hover:bg-ht-primary group-hover:text-white transition-colors">
               <BarChart2 size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
                {t('dashboard.modules.operational')}
                <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">{t('dashboard.modules.operationalDesc')}</p>
        </button>

        <button onClick={() => setActiveView('CULTURAL')} className="group bg-white p-8 rounded-xl border border-slate-200 text-left hover:border-ht-secondary hover:ring-1 hover:ring-ht-secondary transition-all shadow-sm">
            <div className="bg-ht-secondary/20 w-12 h-12 rounded-full flex items-center justify-center text-slate-800 mb-6 group-hover:bg-ht-secondary group-hover:text-slate-900 transition-colors">
               <Compass size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
                {t('dashboard.modules.cultural')}
                <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">{t('dashboard.modules.culturalDesc')}</p>
        </button>

        <button onClick={() => setActiveView('ETHICS')} className="group bg-white p-8 rounded-xl border border-slate-200 text-left hover:border-emerald-400 hover:ring-1 hover:ring-emerald-400 transition-all shadow-sm">
            <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center text-emerald-700 mb-6 group-hover:bg-emerald-400 group-hover:text-white transition-colors">
               <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2 flex items-center gap-2">
                {t('dashboard.modules.ethics')}
                <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">{t('dashboard.modules.ethicsDesc')}</p>
        </button>
      </div>
    </div>
  );

  // --- Sub-Component: Operational View ---
  const OperationalView = () => (
    <div className="animate-fadeIn">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Staffing Impact */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{t('dashboard.charts.staffingImpact')}</h3>
                <p className="text-xs text-slate-500 mb-6">{t('dashboard.charts.staffingDesc')}</p>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={staffingData}>
                            <CartesianGrid stroke="#f5f5f5" />
                            <XAxis dataKey="month" scale="point" padding={{ left: 10, right: 10 }} />
                            <YAxis yAxisId="left" label={{ value: t('dashboard.axis.skillsProg'), angle: -90, position: 'insideLeft', fontSize: 10 }} />
                            <YAxis yAxisId="right" orientation="right" label={{ value: t('dashboard.axis.staffingTime'), angle: 90, position: 'insideRight', fontSize: 10 }} />
                            <Tooltip contentStyle={{fontSize: '12px'}} />
                            <Legend />
                            <Bar yAxisId="left" dataKey="skillsProgression" name="Skills Progress %" fill="#AECDEB" barSize={20} radius={[4,4,0,0]} />
                            <Line yAxisId="right" type="monotone" dataKey="staffingTime" name="Staffing Time (Days)" stroke="#FFC0CB" strokeWidth={3} dot={{r: 4}} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* CSAT Impact */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{t('dashboard.charts.csatImpact')}</h3>
                <p className="text-xs text-slate-500 mb-6">{t('dashboard.charts.csatDesc')}</p>
                <div className="h-64">
                    {filteredCSAT.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{top: 20, right: 20, bottom: 20, left: 20}}>
                                <CartesianGrid />
                                <XAxis type="number" dataKey="okrCompletion" name="OKR Completion" unit="%" domain={[0, 100]} label={{ value: t('dashboard.axis.okrComp'), position: 'bottom', offset: 0, fontSize: 12 }} />
                                <YAxis type="number" dataKey="csat" name="CSAT" domain={[5, 10]} label={{ value: t('dashboard.axis.csat'), angle: -90, position: 'insideLeft', fontSize: 12 }} />
                                <ZAxis type="number" dataKey="size" range={[60, 400]} name="Team Size" />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{fontSize: '12px'}} />
                                <Scatter name="Teams" data={filteredCSAT} fill="#8884d8">
                                    {filteredCSAT.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.csat > 8 ? '#AECDEB' : '#FFC0CB'} />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex items-center justify-center h-full text-slate-400 text-sm">No CSAT data for this tenant.</div>
                    )}
                </div>
            </div>
        </div>
    </div>
  );

  // --- Sub-Component: Cultural View ---
  const CulturalView = () => (
    <div className="animate-fadeIn">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Adoption vs Wellbeing/Purpose */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{t('dashboard.charts.cultureHealth')}</h3>
                <p className="text-xs text-slate-500 mb-6">{t('dashboard.charts.cultureDesc')}</p>
                <div className="h-64">
                     {filteredAdoption.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{top: 20, right: 20, bottom: 20, left: 20}}>
                                <CartesianGrid />
                                <XAxis type="number" dataKey="cfrs" name="CFRs/mo" unit="" domain={[0, 10]} label={{ value: t('dashboard.axis.cfrs'), position: 'bottom', offset: 0, fontSize: 12 }} />
                                <YAxis type="number" dataKey="purpose" name="Purpose Index" domain={[5, 10]} label={{ value: t('dashboard.axis.index'), angle: -90, position: 'insideLeft', fontSize: 12 }} />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{fontSize: '12px'}} />
                                <Legend />
                                <Scatter name="Purpose Index" data={filteredAdoption} fill="#FFC0CB" shape="circle" />
                                <Scatter name="Wellbeing Index" data={filteredAdoption.map(d => ({...d, purpose: d.wellbeing}))} fill="#AECDEB" shape="diamond" />
                            </ScatterChart>
                        </ResponsiveContainer>
                     ) : (
                        <div className="flex items-center justify-center h-full text-slate-400 text-sm">No Cultural data for this tenant.</div>
                     )}
                </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-center">
                <div className="text-center p-8">
                    <div className="inline-block p-4 rounded-full bg-ht-secondary-light mb-4">
                         <Heart size={48} className="text-ht-secondary-dark" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">Human-Centric Growth</h3>
                    <p className="text-slate-500 leading-relaxed max-w-md mx-auto">
                        {t('dashboard.charts.wellbeingInfo')}
                    </p>
                </div>
            </div>
        </div>
    </div>
  );

  // --- Sub-Component: Ethics View ---
  const EthicsView = () => (
    <div className="animate-fadeIn space-y-8">
         <div className="bg-slate-900 rounded-xl p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-2 text-ht-primary">
                    <ShieldCheck size={24} />
                    <h3 className="text-lg font-bold">{t('dashboard.ethics.title')}</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                    {t('dashboard.ethics.text')}
                </p>
            </div>
            
            <div className="flex gap-8 border-l border-slate-700 pl-8">
                <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">{t('dashboard.ethics.compliance')}</p>
                    <p className="text-3xl font-bold text-emerald-400">{GOVERNANCE_METRICS.complianceRate}%</p>
                </div>
                <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">{t('dashboard.ethics.incidents')}</p>
                    <div className="flex items-center gap-2">
                        <p className={`text-3xl font-bold ${GOVERNANCE_METRICS.incidents > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                            {GOVERNANCE_METRICS.incidents}
                        </p>
                        {GOVERNANCE_METRICS.incidents > 0 && <AlertTriangle size={20} className="text-red-400" />}
                    </div>
                </div>
            </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">{t('dashboard.charts.riskMitigation')}</h3>
            <p className="text-xs text-slate-500 mb-6">{t('dashboard.charts.riskDesc')}</p>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOCK_ENPS_TIMELINE}>
                        <defs>
                            <linearGradient id="coloreNPS" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="stage" />
                        <YAxis domain={[-100, 100]} />
                        <Tooltip />
                        <Area type="monotone" dataKey="score" stroke="#10b981" fillOpacity={1} fill="url(#coloreNPS)" strokeWidth={3} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    </div>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto pb-20">
      <div className="mb-8 flex items-center justify-between">
        <div>
            <h1 className="text-3xl font-bold text-slate-800">{t('dashboard.title')}</h1>
            <p className="text-slate-500 mt-2">
                {currentUser.tenantId === 'CSV-001' ? 'Clínica San Vicente' : 'Humanthinking HQ'} • {t('dashboard.subtitle')}
            </p>
        </div>
        {activeView !== 'HOME' && (
            <button 
                onClick={() => setActiveView('HOME')}
                className="flex items-center gap-2 text-slate-600 hover:text-ht-primary-dark bg-white border border-slate-200 px-4 py-2 rounded-lg shadow-sm hover:shadow transition-all text-sm font-medium"
            >
                <ArrowLeft size={16} /> {t('dashboard.backToHome')}
            </button>
        )}
      </div>

      {activeView === 'HOME' && <HomeView />}
      {activeView === 'OPERATIONAL' && <OperationalView />}
      {activeView === 'CULTURAL' && <CulturalView />}
      {activeView === 'ETHICS' && <EthicsView />}

    </div>
  );
};

export default Dashboard;
import React, { useState } from 'react';
import { MOCK_OKRS, MOCK_SKILLS } from '../constants';
import { Objective, ObjectiveType } from '../types';
import { Target, ChevronDown, ChevronRight, Plus, Link as LinkIcon } from 'lucide-react';
import { AICoachButton } from '../components/AICoachButton';
import { improveOKR } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';

const OKRModule: React.FC = () => {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ 'obj1': true });
  const [isImproving, setIsImproving] = useState<string | null>(null);
  const [okrs, setOkrs] = useState(MOCK_OKRS);

  const toggleExpand = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAIImprove = async (id: string, currentTitle: string) => {
    setIsImproving(id);
    const improved = await improveOKR(currentTitle);
    setOkrs(prev => prev.map(o => o.id === id ? { ...o, title: improved } : o));
    setIsImproving(null);
  };

  const getTypeColor = (type: ObjectiveType) => {
    switch (type) {
      case ObjectiveType.COMPANY: return 'bg-purple-50 text-purple-700 border-purple-100';
      case ObjectiveType.TEAM: return 'bg-blue-50 text-blue-700 border-blue-100';
      case ObjectiveType.INDIVIDUAL: return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    }
  };

  const renderObjective = (obj: Objective) => {
    const isExpanded = expanded[obj.id];
    
    return (
      <div key={obj.id} className="mb-4 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all hover:shadow-md">
        {/* Objective Header */}
        <div className="p-4 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3 flex-1">
            <button onClick={() => toggleExpand(obj.id)} className="text-slate-400 hover:text-ht-primary-dark transition-colors">
              {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
            </button>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${getTypeColor(obj.type)}`}>
                  {obj.type}
                </span>
                <span className="text-xs text-slate-400">{t('okr.owner')}: {obj.ownerName}</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                 {obj.title}
                 <button 
                   onClick={(e) => { e.stopPropagation(); handleAIImprove(obj.id, obj.title); }}
                   className="text-xs bg-ht-primary/20 text-slate-600 px-2 py-0.5 rounded hover:bg-ht-primary hover:text-slate-800 transition-colors"
                   disabled={isImproving === obj.id}
                 >
                   {isImproving === obj.id ? t('okr.enhancing') : `✨ ${t('okr.aiEnhance')}`}
                 </button>
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="w-32">
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-slate-600">{t('okr.progress')}</span>
                <span className="font-bold text-slate-800">{obj.progress}%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full bg-ht-primary transition-all duration-500" 
                  style={{ width: `${obj.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Results Section (Collapsible) */}
        {isExpanded && (
          <div className="bg-slate-50 p-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 pl-2">{t('okr.krs')}</h4>
            <div className="space-y-3">
              {obj.keyResults.map(kr => {
                 const skill = MOCK_SKILLS.find(s => s.id === kr.linkedSkillId);
                 return (
                  <div key={kr.id} className="bg-white p-3 rounded-lg border border-slate-200 flex items-center justify-between shadow-sm">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-slate-700">{kr.title}</p>
                        {skill && (
                           <span className="flex items-center gap-1 text-[10px] bg-ht-secondary-light text-slate-600 px-2 py-0.5 rounded-full border border-ht-secondary/30" title="Linked to Skill">
                             <LinkIcon size={10} /> {skill.name}
                           </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-500">{t('dashboard.metrics.target')}: {kr.targetValue} {kr.unit}</span>
                      </div>
                    </div>
                    
                    <div className="w-24 flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-700">{Math.round((kr.currentValue / kr.targetValue) * 100)}%</span>
                    </div>
                  </div>
                 );
              })}
              <button className="w-full py-2 border border-dashed border-slate-300 rounded-lg text-slate-400 hover:bg-white hover:border-ht-primary hover:text-ht-primary-dark transition-all text-sm flex items-center justify-center gap-1">
                <Plus size={16} /> {t('okr.addKr')}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-8 max-w-6xl mx-auto relative">
      <div className="flex justify-between items-end mb-8">
        <div>
            <h1 className="text-3xl font-bold text-slate-800">{t('okr.title')}</h1>
            <p className="text-slate-500 mt-2">{t('okr.subtitle')}</p>
        </div>
        <button className="bg-ht-primary text-ht-primary-content px-4 py-2 rounded-lg hover:bg-ht-primary-dark shadow-sm transition-colors flex items-center gap-2 font-semibold">
            <Plus size={18} /> {t('okr.newObj')}
        </button>
      </div>

      <div className="space-y-2">
        {okrs.map(renderObjective)}
      </div>

      <AICoachButton context={t('okr.aiContext')} />
    </div>
  );
};

export default OKRModule;
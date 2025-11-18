import React from 'react';
import { MOCK_SKILLS } from '../constants';
import { BookOpen, Award, Link, CheckCircle, ChevronRight } from 'lucide-react';
import { AICoachButton } from '../components/AICoachButton';
import { useLanguage } from '../context/LanguageContext';

const SkillsHub: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">{t('skills.title')}</h1>
          <p className="text-slate-500 mt-2">{t('skills.subtitle')}</p>
        </div>
        <button className="text-ht-primary-content hover:text-ht-primary-dark font-medium text-sm hover:underline transition-colors">{t('skills.viewMatrix')}</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_SKILLS.map(skill => (
          <div key={skill.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{skill.category}</span>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map(level => (
                    <div 
                      key={level} 
                      className={`w-1.5 h-4 rounded-full ${level <= skill.level ? 'bg-ht-primary' : 'bg-slate-200'}`}
                    ></div>
                  ))}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">{skill.name}</h3>
              <p className="text-sm text-slate-500 mb-4">
                {t('skills.level')} {skill.level}
              </p>
              
              <div className="flex items-center gap-2 text-xs text-ht-success-text bg-ht-success-light p-2 rounded border border-emerald-100">
                <CheckCircle size={14} />
                <span>{skill.evidenceCount} {t('skills.evidence')}</span>
              </div>
            </div>
            
            <div className="bg-slate-50 p-4 border-t border-slate-100 flex justify-between items-center">
               <button className="text-slate-600 hover:text-ht-primary-dark text-sm font-medium flex items-center gap-1 transition-colors">
                 <Award size={16} /> {t('skills.addEvidence')}
               </button>
               <button className="text-slate-600 hover:text-ht-primary-dark text-sm font-medium flex items-center gap-1 transition-colors">
                 <BookOpen size={16} /> {t('skills.resources')}
               </button>
            </div>
          </div>
        ))}
      </div>

      {/* Logic Explanation Area */}
      <div className="mt-12 bg-white p-8 rounded-xl border border-dashed border-slate-300">
        <h3 className="font-bold text-slate-800 mb-4">{t('skills.logic.title')}</h3>
        <div className="flex items-center gap-4 text-sm text-slate-600">
           <div className="flex-1 p-4 bg-slate-50 rounded text-center">
             <strong>{t('skills.logic.okr')}</strong>
             <p className="text-xs mt-1">{t('skills.logic.okrDesc')}</p>
           </div>
           <div className="text-slate-400"><Link /></div>
           <div className="flex-1 p-4 bg-slate-50 rounded text-center">
             <strong>{t('skills.logic.log')}</strong>
             <p className="text-xs mt-1">{t('skills.logic.logDesc')}</p>
           </div>
           <div className="text-slate-400"><ChevronRight /></div>
           <div className="flex-1 p-4 bg-slate-50 rounded text-center">
             <strong>{t('skills.logic.prog')}</strong>
             <p className="text-xs mt-1">{t('skills.logic.progDesc')}</p>
           </div>
        </div>
      </div>
      
      <AICoachButton context={t('skills.aiContext')} />
    </div>
  );
};

export default SkillsHub;
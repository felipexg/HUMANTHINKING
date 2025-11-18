import React, { useState } from 'react';
import { MessageSquare, Star, UserCheck, Calendar, ChevronRight, Quote } from 'lucide-react';
import { CFR_SCRIPTS, MOCK_CFRS } from '../constants';
import { CFRType } from '../types';
import { AICoachButton } from '../components/AICoachButton';
import { useLanguage } from '../context/LanguageContext';

const CFRModule: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'FEED' | 'NEW'>('FEED');
  const [selectedScript, setSelectedScript] = useState<string>('');

  const handleScriptSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedScript(e.target.value);
  };

  const currentScript = CFR_SCRIPTS.find(s => s.title === selectedScript);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">{t('cfr.title')}</h1>
        <p className="text-slate-500 mt-2">{t('cfr.subtitle')}</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 mb-6">
        <button 
          onClick={() => setActiveTab('FEED')}
          className={`pb-3 px-6 font-medium text-sm transition-colors relative ${activeTab === 'FEED' ? 'text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}
        >
          {t('cfr.tabs.feed')}
          {activeTab === 'FEED' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-ht-primary"></div>}
        </button>
        <button 
          onClick={() => setActiveTab('NEW')}
          className={`pb-3 px-6 font-medium text-sm transition-colors relative ${activeTab === 'NEW' ? 'text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}
        >
          {t('cfr.tabs.new')}
          {activeTab === 'NEW' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-ht-primary"></div>}
        </button>
      </div>

      {activeTab === 'FEED' && (
        <div className="space-y-6">
          {MOCK_CFRS.map(cfr => (
            <div key={cfr.id} className={`p-6 rounded-xl shadow-sm border transition-colors flex gap-4 ${
                cfr.type === CFRType.RECOGNITION 
                ? 'bg-ht-secondary-light border-ht-secondary/30' // Salmon for Recognition
                : 'bg-white border-slate-100'
            }`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                  cfr.type === CFRType.RECOGNITION 
                  ? 'bg-ht-secondary text-slate-800' 
                  : 'bg-ht-primary text-slate-800'
              }`}>
                {cfr.type === CFRType.RECOGNITION ? <Star size={24} /> : <UserCheck size={24} />}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-slate-800">
                      {cfr.participants[0]} 
                      <span className="text-slate-400 font-normal mx-2">to</span> 
                      {cfr.participants[1]}
                    </h3>
                    <span className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <Calendar size={12} /> {cfr.date} • {cfr.type}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {cfr.tags?.map(tag => (
                      <span key={tag} className={`text-[10px] px-2 py-1 rounded-full ${
                          cfr.type === CFRType.RECOGNITION 
                          ? 'bg-white text-slate-600 border border-ht-secondary' 
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={`p-4 rounded-lg text-sm italic ${
                    cfr.type === CFRType.RECOGNITION 
                    ? 'bg-white/60 text-slate-700' 
                    : 'bg-slate-50 text-slate-700 border-l-2 border-ht-primary'
                }`}>
                  "{cfr.content}"
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'NEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold mb-4 text-slate-800">{t('cfr.form.title')}</h3>
            <div className="space-y-4">
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">{t('cfr.form.type')}</label>
                 <div className="flex gap-3">
                    {[CFRType.ONE_ON_ONE, CFRType.FEEDBACK, CFRType.RECOGNITION].map(t => (
                      <button key={t} className="flex-1 py-2 border border-slate-200 rounded-lg text-sm hover:border-ht-primary hover:bg-ht-primary/10 transition-all text-slate-600">
                        {t.replace('_', ' ')}
                      </button>
                    ))}
                 </div>
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">{t('cfr.form.participants')}</label>
                 <input type="text" placeholder={t('cfr.form.searchPlaceholder')} className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ht-primary" />
               </div>
               <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">{t('cfr.form.notes')}</label>
                 <textarea rows={5} className="w-full p-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ht-primary" placeholder={t('cfr.form.notesPlaceholder')}></textarea>
               </div>
               <button className="bg-ht-primary text-slate-900 font-semibold px-6 py-2 rounded-lg hover:bg-ht-primary-dark transition-colors w-full shadow-sm">
                 {t('cfr.form.save')}
               </button>
            </div>
          </div>

          {/* Script Templates */}
          <div className="bg-slate-800 p-6 rounded-xl text-white">
            <div className="flex items-center gap-2 mb-4">
               <Quote className="text-ht-primary" />
               <h3 className="text-lg font-semibold">{t('cfr.scripts.title')}</h3>
            </div>
            <p className="text-slate-300 text-sm mb-4">{t('cfr.scripts.desc')}</p>
            
            <select 
              className="w-full bg-slate-700 border-none rounded-lg p-2 text-sm mb-6 focus:ring-2 focus:ring-ht-primary text-white"
              onChange={handleScriptSelect}
              value={selectedScript}
            >
              <option value="">{t('cfr.scripts.select')}</option>
              {CFR_SCRIPTS.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
            </select>

            {currentScript ? (
              <div className="space-y-3 animate-fadeIn">
                {currentScript.questions.map((q, i) => (
                  <div key={i} className="bg-white/10 p-3 rounded border border-white/5">
                    <p className="text-sm text-slate-200">{q}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-slate-500 py-8 text-sm">
                {t('cfr.scripts.select')}
              </div>
            )}
          </div>
        </div>
      )}

      <AICoachButton context={t('cfr.scripts.coachContext')} />
    </div>
  );
};

export default CFRModule;
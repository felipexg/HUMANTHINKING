import React from 'react';
import { MessageSquare, Star, LayoutDashboard } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const DesignGuide: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-10 border-b border-slate-200 pb-6">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">{t('design.title')}</h1>
        <p className="text-lg text-slate-500 mt-2">{t('design.subtitle')}</p>
      </div>

      {/* 1. Palette Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="w-2 h-8 bg-slate-800 rounded-full"></span>
          {t('design.palette')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Primary Blue */}
          <div className="space-y-3">
            <div className="h-32 rounded-xl bg-ht-primary shadow-md flex items-center justify-center">
              <span className="font-bold text-slate-800 text-xl">Primary Blue</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">{t('design.hex')}: #AECDEB</span>
              <span className="text-slate-500">{t('design.usage')}: Main Actions, Progress, Wellbeing</span>
            </div>
          </div>

          {/* Secondary Salmon */}
          <div className="space-y-3">
            <div className="h-32 rounded-xl bg-ht-secondary shadow-md flex items-center justify-center">
              <span className="font-bold text-slate-800 text-xl">Secondary Salmon</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="font-mono bg-slate-100 px-2 py-1 rounded text-slate-600">{t('design.hex')}: #FFC0CB</span>
              <span className="text-slate-500">{t('design.usage')}: Recognition, Containers, Purpose</span>
            </div>
          </div>

        </div>
        
        {/* Backgrounds & Semantics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
           <div className="p-4 bg-ht-bg border border-slate-200 rounded-lg text-center">
              <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">App Background</div>
              <div className="font-mono text-sm font-bold">#F9F9F9</div>
           </div>
           <div className="p-4 bg-slate-900 text-white rounded-lg text-center">
              <div className="text-xs text-slate-400 uppercase tracking-wide mb-1">Sidebar/Text</div>
              <div className="font-mono text-sm font-bold">Slate-900</div>
           </div>
           <div className="p-4 bg-ht-success-light text-ht-success-text rounded-lg text-center">
              <div className="text-xs opacity-70 uppercase tracking-wide mb-1">Soft Success</div>
              <div className="font-mono text-sm font-bold">Green-50</div>
           </div>
           <div className="p-4 bg-ht-alert-light text-red-800 rounded-lg text-center">
              <div className="text-xs opacity-70 uppercase tracking-wide mb-1">Soft Alert</div>
              <div className="font-mono text-sm font-bold">Red-50</div>
           </div>
        </div>
      </section>

      {/* 2. Functional Application Mockup */}
      <section>
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span className="w-2 h-8 bg-ht-primary rounded-full"></span>
          {t('design.mockups')}
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* CFR Rapid Entry Mockup */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
             <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-4">
               <h3 className="font-bold text-slate-700">Mockup: CFR Entry</h3>
               <span className="bg-ht-secondary text-slate-800 text-xs px-2 py-1 rounded-full font-bold">Recognition Mode</span>
             </div>
             
             <div className="space-y-4">
                <div className="p-4 bg-ht-secondary-light rounded-xl border border-ht-secondary border-opacity-40">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-ht-secondary rounded-full flex items-center justify-center text-slate-800">
                            <Star size={16} />
                        </div>
                        <p className="text-sm font-medium text-slate-700">Recognizing a Colleague</p>
                    </div>
                    <div className="h-20 bg-white rounded border border-slate-200 p-2 text-sm text-slate-400 italic">
                        Describe the positive behavior...
                    </div>
                </div>
                <button className="w-full bg-ht-primary hover:bg-ht-primary-dark text-slate-800 font-semibold py-2.5 rounded-lg transition-colors shadow-sm flex justify-center gap-2">
                   <MessageSquare size={18} />
                   Send Recognition
                </button>
             </div>
          </div>

          {/* Leadership Dashboard KPIs */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
            <h3 className="font-bold text-slate-700 mb-4 border-b border-slate-100 pb-4">Mockup: Leadership Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-20">
                        <LayoutDashboard size={40} className="text-ht-primary-dark" />
                    </div>
                    <p className="text-xs text-slate-500 uppercase font-semibold">{t('dashboard.metrics.wellbeing')}</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">8.4</p>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3">
                        <div className="bg-ht-primary h-1.5 rounded-full" style={{ width: '84%' }}></div>
                    </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-20">
                        <Star size={40} className="text-ht-secondary-dark" />
                    </div>
                    <p className="text-xs text-slate-500 uppercase font-semibold">{t('dashboard.metrics.purpose')}</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">9.1</p>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3">
                        <div className="bg-ht-secondary h-1.5 rounded-full" style={{ width: '91%' }}></div>
                    </div>
                </div>
            </div>
            <p className="text-xs text-slate-400 mt-4 italic text-center">
                Pastel Blue represents Wellbeing (Calm) <br/> Pastel Salmon represents Purpose (Heart/Passion)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DesignGuide;
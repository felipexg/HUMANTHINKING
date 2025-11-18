
import React from 'react';
import { BookOpen, UserCheck, Target, Award, Heart, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const AdoptionGuide: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-ht-primary/20 rounded-full mb-4">
            <BookOpen size={32} className="text-ht-primary-dark" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{t('guide.title')}</h1>
        <p className="text-lg text-slate-500 mt-2">{t('guide.subtitle')}</p>
      </div>

      <div className="space-y-10">
        
        {/* Section 1: Role Shift */}
        <section className="bg-white rounded-2xl shadow-lg border border-ht-primary/20 overflow-hidden">
            <div className="bg-gradient-to-r from-ht-primary to-ht-primary-dark p-6 text-white">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                   <UserCheck size={24} />
                   {t('guide.role.title')}
                </h2>
            </div>
            <div className="p-8">
                <p className="text-slate-700 text-lg leading-relaxed mb-6">
                    {t('guide.role.text')}
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <h3 className="font-bold text-ht-primary-dark mb-2">Transparency</h3>
                        <p className="text-sm text-slate-600">{t('guide.role.bullet1')}</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <h3 className="font-bold text-ht-primary-dark mb-2">Development</h3>
                        <p className="text-sm text-slate-600">{t('guide.role.bullet2')}</p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <h3 className="font-bold text-ht-primary-dark mb-2">Impact</h3>
                        <p className="text-sm text-slate-600">{t('guide.role.bullet3')}</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Section 2: The 3 Essential Steps */}
        <section>
             <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-slate-800 text-white flex items-center justify-center text-sm">2</span>
                {t('guide.steps.title')}
             </h2>
             
             <div className="grid gap-6">
                 {/* Step 1 */}
                 <div className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-ht-primary transition-colors group">
                     <div className="md:w-1/4 flex flex-col items-center justify-center bg-purple-50 rounded-lg p-4 text-purple-600 group-hover:bg-purple-100 transition-colors">
                        <Target size={40} />
                        <span className="font-bold mt-2 text-sm uppercase tracking-wider">Step 1</span>
                     </div>
                     <div className="md:w-3/4">
                        <h3 className="text-xl font-bold text-slate-800 mb-2">{t('guide.steps.step1')}</h3>
                        <p className="text-slate-600 leading-relaxed">{t('guide.steps.step1Desc')}</p>
                     </div>
                 </div>

                 {/* Step 2 */}
                 <div className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-ht-secondary transition-colors group">
                     <div className="md:w-1/4 flex flex-col items-center justify-center bg-ht-secondary-light rounded-lg p-4 text-ht-secondary-dark group-hover:bg-ht-secondary group-hover:text-slate-900 transition-colors">
                        <Heart size={40} />
                        <span className="font-bold mt-2 text-sm uppercase tracking-wider">Step 2</span>
                     </div>
                     <div className="md:w-3/4">
                        <h3 className="text-xl font-bold text-slate-800 mb-2">{t('guide.steps.step2')}</h3>
                        <p className="text-slate-600 leading-relaxed">{t('guide.steps.step2Desc')}</p>
                     </div>
                 </div>

                 {/* Step 3 */}
                 <div className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-emerald-400 transition-colors group">
                     <div className="md:w-1/4 flex flex-col items-center justify-center bg-emerald-50 rounded-lg p-4 text-emerald-600 group-hover:bg-emerald-100 transition-colors">
                        <Award size={40} />
                        <span className="font-bold mt-2 text-sm uppercase tracking-wider">Step 3</span>
                     </div>
                     <div className="md:w-3/4">
                        <h3 className="text-xl font-bold text-slate-800 mb-2">{t('guide.steps.step3')}</h3>
                        <p className="text-slate-600 leading-relaxed">{t('guide.steps.step3Desc')}</p>
                     </div>
                 </div>
             </div>
        </section>

        {/* Section 3: Impact Metrics */}
        <section className="bg-slate-900 rounded-xl p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-xl">
            <div className="flex-1">
                <h3 className="text-2xl font-bold mb-4 text-ht-primary">{t('guide.metrics.title')}</h3>
                <p className="text-slate-300 mb-6">{t('guide.metrics.text')}</p>
                <div className="space-y-3">
                    <div className="flex items-start gap-3">
                        <CheckCircle className="text-emerald-400 shrink-0 mt-1" size={20} />
                        <p className="text-sm text-slate-200">{t('guide.metrics.metric1')}</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <CheckCircle className="text-emerald-400 shrink-0 mt-1" size={20} />
                        <p className="text-sm text-slate-200">{t('guide.metrics.metric2')}</p>
                    </div>
                </div>
            </div>
            <div className="w-full md:w-1/3 bg-white/10 p-6 rounded-lg border border-white/20 text-center">
                 <p className="text-xs uppercase tracking-widest text-slate-400 mb-2">Goal</p>
                 <p className="text-3xl font-bold text-white">Human Performance</p>
                 <div className="w-16 h-1 bg-ht-secondary mx-auto mt-4 rounded-full"></div>
            </div>
        </section>

      </div>
    </div>
  );
};

export default AdoptionGuide;

import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { generateCoachingTip } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';

interface Props {
    context: string;
}

export const AICoachButton: React.FC<Props> = ({ context }) => {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [tip, setTip] = useState<string>('');
    const [loading, setLoading] = useState(false);

    const handleGetAdvice = async () => {
        setLoading(true);
        setIsOpen(true);
        const result = await generateCoachingTip(context);
        setTip(result);
        setLoading(false);
    };

    if (isOpen) {
        return (
            <div className="fixed bottom-6 right-6 w-80 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-2xl p-4 text-white z-50 border border-ht-primary/30">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold flex items-center gap-2 text-ht-primary">
                        <Sparkles size={16} className="text-ht-primary" /> 
                        {t('common.aiCoach')}
                    </h3>
                    <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 rounded p-1">
                        <X size={16} />
                    </button>
                </div>
                <div className="text-sm leading-relaxed min-h-[60px]">
                    {loading ? (
                        <div className="animate-pulse flex space-x-2">
                            <div className="h-2 w-2 bg-ht-primary rounded-full animate-bounce"></div>
                            <div className="h-2 w-2 bg-ht-primary rounded-full animate-bounce delay-75"></div>
                            <div className="h-2 w-2 bg-ht-primary rounded-full animate-bounce delay-150"></div>
                        </div>
                    ) : (
                        tip
                    )}
                </div>
            </div>
        );
    }

    return (
        <button 
            onClick={handleGetAdvice}
            className="fixed bottom-6 right-6 bg-ht-primary text-slate-900 p-4 rounded-full shadow-lg hover:bg-ht-primary-dark transition-all hover:scale-105 flex items-center gap-2 z-50 font-semibold"
            title={t('common.aiCoach')}
        >
            <Sparkles size={20} />
            <span className="font-medium">{t('common.aiCoach')}</span>
        </button>
    );
};
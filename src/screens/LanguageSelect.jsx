import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Check, Globe } from 'lucide-react';

const LanguageSelect = () => {
    const { nextScreen, setLanguage, language } = useApp();

    const languages = [
        { name: 'English', motif: '🇬🇧', label: 'English' },
        { name: 'Pidgin', motif: '🇳🇬', label: 'Pidgin' },
        { name: 'Yoruba', motif: '🪘', label: 'Yorùbá' },
        { name: 'Igbo', motif: '🐘', label: 'Asụsụ Igbo' },
        { name: 'Hausa', motif: '🕌', label: 'Harshen Hausa' },
        { name: 'French', motif: '🇫🇷', label: 'Français' },
    ];

    return (
        <div className="cor-screen h-full">
            <div className="flex items-center justify-center gap-4 mb-8">
                <Globe size={24} color="var(--primary-accent)" />
                <h2 className="text-3xl font-bold">Choose language</h2>
            </div>

            <div className="cor-grid flex-grow mb-8">
                {languages.map((lang) => (
                    <motion.div
                        key={lang.name}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setLanguage(lang.name)}
                        className={`cor-card flex flex-col items-center justify-center text-center p-6 ${language === lang.name ? 'cor-card-primary' : ''
                            }`}
                        style={{ cursor: 'pointer', borderStyle: 'solid' }}
                    >
                        <span className="text-4xl mb-4">{lang.motif}</span>
                        <span className="text-lg font-bold mb-1" style={{ color: language === lang.name ? 'var(--primary-accent)' : 'inherit' }}>
                            {lang.name}
                        </span>
                        <span className="text-xs font-medium">
                            {lang.label}
                        </span>

                        {language === lang.name && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute" style={{ top: '16px', right: '16px', color: 'var(--primary-accent)' }}>
                                <Check size={20} strokeWidth={3} />
                            </motion.div>
                        )}
                    </motion.div>
                ))}
            </div>

            <button
                disabled={!language}
                onClick={nextScreen}
                className="cor-button w-full"
            >
                Continue
            </button>
        </div>
    );
};

export default LanguageSelect;

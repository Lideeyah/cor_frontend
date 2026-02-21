import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const MedicalOnboarding = () => {
    const { nextScreen, onboardingData, setOnboardingData } = useApp();
    const [step, setStep] = useState(0); // 0: Diagnosis, 1: Family History, 2: Meds

    const handleNext = () => {
        if (step < 2) setStep(step + 1);
        else nextScreen();
    };

    const updateData = (key, value) => {
        setOnboardingData({ ...onboardingData, [key]: value });
    };

    const questions = [
        { key: 'hypertension', title: 'Hypertension.', sub: 'Have you been diagnosed?', options: ['Yes', 'No', 'Not sure'] },
        { key: 'familyHistory', title: 'History.', sub: 'Any family heart issues?', options: ['Yes', 'No', 'Not sure'] },
        { key: 'medications', title: 'Meds.', sub: 'Taking BP medication?', options: ['Yes, daily', 'Occasional', 'No'] }
    ];

    const q = questions[step];

    return (
        <div className="flex flex-col h-full">
            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex-grow flex flex-col justify-center"
                >
                    <h2 className="text-title">{q.title}</h2>
                    <p className="text-subtitle">{q.sub}</p>
                    <div className="flex flex-col gap-2">
                        {q.options.map(opt => (
                            <button
                                key={opt}
                                onClick={() => { updateData(q.key, opt); handleNext(); }}
                                className={`selectable-item ${onboardingData[q.key] === opt ? 'selected' : ''}`}
                            >
                                {opt}
                            </button>
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default MedicalOnboarding;

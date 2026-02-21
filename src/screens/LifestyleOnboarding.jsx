import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const LifestyleOnboarding = () => {
    const { nextScreen, onboardingData, setOnboardingData } = useApp();
    const [step, setStep] = useState(0); // 0: Salt, 1: Activity, 2: Sleep

    const handleNext = () => {
        if (step < 2) setStep(step + 1);
        else nextScreen();
    };

    const updateData = (key, value) => {
        setOnboardingData({ ...onboardingData, [key]: value });
    };

    const questions = [
        { key: 'saltIntake', title: 'Salt.', sub: 'Daily sodium intake?', options: ['High', 'Normal', 'Low'] },
        { key: 'activityLevel', title: 'Active.', sub: 'Physical activity level?', options: ['Sedentary', 'Moderate', 'Active'] }
    ];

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
                    {step < 2 ? (
                        <>
                            <h2 className="text-title">{questions[step].title}</h2>
                            <p className="text-subtitle">{questions[step].sub}</p>
                            <div className="flex flex-col gap-2">
                                {questions[step].options.map(opt => (
                                    <button
                                        key={opt}
                                        onClick={() => { updateData(questions[step].key, opt); handleNext(); }}
                                        className={`selectable-item ${onboardingData[questions[step].key] === opt ? 'selected' : ''}`}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </>
                    ) : (
                        <>
                            <h2 className="text-title">Rest.</h2>
                            <p className="text-subtitle">Avg. sleep hours?</p>
                            <div className="flex flex-col items-center gap-8 py-8">
                                <span style={{ fontSize: '4rem', fontWeight: 900, color: 'var(--primary)' }}>{onboardingData.sleepHours}h</span>
                                <input
                                    type="range"
                                    min="3"
                                    max="12"
                                    value={onboardingData.sleepHours}
                                    onChange={(e) => updateData('sleepHours', parseInt(e.target.value))}
                                    style={{ width: '100%', height: '8px', accentColor: 'var(--primary)' }}
                                />
                            </div>
                            <button onClick={handleNext} className="btn-primary mt-8">Finish Profile</button>
                        </>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default LifestyleOnboarding;

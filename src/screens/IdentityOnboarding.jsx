import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const IdentityOnboarding = () => {
    const { nextScreen, onboardingData, setOnboardingData, setUserName } = useApp();
    const [step, setStep] = useState(0); // 0: Name, 1: Age, 2: Sex

    const handleNext = () => {
        if (step < 2) setStep(step + 1);
        else nextScreen();
    };

    const updateData = (key, value) => {
        setOnboardingData({ ...onboardingData, [key]: value });
        if (key === 'name') setUserName(value);
    };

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
                    {step === 0 && (
                        <>
                            <h2 className="text-title">Hello.</h2>
                            <p className="text-subtitle">What should Cor call you?</p>
                            <input
                                autoFocus
                                className="cor-input"
                                placeholder="Your name"
                                value={onboardingData.name}
                                onChange={(e) => updateData('name', e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                            />
                        </>
                    )}

                    {step === 1 && (
                        <>
                            <h2 className="text-title">{onboardingData.name.split(' ')[0]}.</h2>
                            <p className="text-subtitle">How old are you?</p>
                            <input
                                autoFocus
                                type="number"
                                className="cor-input"
                                placeholder="Age"
                                value={onboardingData.age}
                                onChange={(e) => updateData('age', e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                            />
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <h2 className="text-title">Sex.</h2>
                            <p className="text-subtitle">Biological profile for heart accuracy.</p>
                            <div className="flex flex-col gap-2">
                                {['Male', 'Female', 'Other'].map(sex => (
                                    <button
                                        key={sex}
                                        onClick={() => { updateData('sex', sex); handleNext(); }}
                                        className={`selectable-item ${onboardingData.sex === sex ? 'selected' : ''}`}
                                    >
                                        {sex}
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </motion.div>
            </AnimatePresence>

            {(step < 2) && (
                <div className="pt-8">
                    <button
                        onClick={handleNext}
                        disabled={step === 0 ? !onboardingData.name : !onboardingData.age}
                        className="btn-primary"
                    >
                        Continue
                    </button>
                </div>
            )}
        </div>
    );
};

export default IdentityOnboarding;

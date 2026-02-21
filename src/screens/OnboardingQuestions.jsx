import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, ChevronRight, ChevronLeft } from 'lucide-react';

const questions = [
    { id: 'name', q: "What's your name?", type: 'text', icon: '👋' },
    { id: 'age', q: "How old are you?", type: 'number', icon: '🎂' },
    { id: 'sex', q: "Biological sex?", type: 'select', options: ['Male', 'Female', 'Other'], icon: '🧬' },
    { id: 'hbp', q: "Ever diagnosed with high blood pressure?", type: 'select', options: ['Yes', 'No'], icon: '💓' },
    { id: 'meds', q: "Do you take regular medication?", type: 'select', options: ['Yes', 'No'], icon: '💊' },
    { id: 'smoke_drink', q: "Do you smoke or drink alcohol?", type: 'select', options: ['Both', 'Smoke only', 'Drink only', 'Neither'], icon: '🍷' },
    { id: 'activity', q: "How active are you?", type: 'select', options: ['Low', 'Moderate', 'High'], icon: '🏃' },
    { id: 'sleep', q: "Hours of sleep on average?", type: 'number', icon: '🌙' },
];

const OnboardingQuestions = () => {
    const { nextScreen, setOnboardingData, onboardingData, setUserName } = useApp();
    const [step, setStep] = useState(0);
    const [inputValue, setInputValue] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);

    const currentQ = questions[step];

    useEffect(() => {
        setIsSpeaking(true);
        const timer = setTimeout(() => setIsSpeaking(false), 2000);
        return () => clearTimeout(timer);
    }, [step]);

    const handleNext = (val) => {
        const value = val !== undefined ? val : inputValue;
        if ((value === '' || value === undefined) && currentQ.type !== 'select') return;

        const data = { ...onboardingData, [currentQ.id]: value };
        setOnboardingData(data);
        if (currentQ.id === 'name') setUserName(value);

        if (step < questions.length - 1) {
            setStep(step + 1);
            setInputValue('');
        } else {
            nextScreen();
        }
    };

    const progress = ((step + 1) / questions.length) * 100;

    return (
        <div className="cor-screen h-full">
            {/* Progress Header */}
            <div className="flex justify-between mb-4">
                <span className="text-xs" style={{ color: 'var(--primary-accent)' }}>Step {step + 1} of 8</span>
                <span className="text-xs">{Math.round(progress)}% Complete</span>
            </div>
            <div className="w-full" style={{ height: '4px', backgroundColor: 'var(--card-border)', borderRadius: '2px', marginBottom: '40px', overflow: 'hidden' }}>
                <motion.div
                    animate={{ width: `${progress}%` }}
                    style={{ height: '100%', backgroundColor: 'var(--primary-accent)', boxShadow: '0 0 10px var(--primary-accent)' }}
                />
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex-grow flex flex-col items-center justify-center text-center"
                >
                    <div className="relative mb-8">
                        <motion.div
                            animate={{ scale: isSpeaking ? [1, 1.1, 1] : 1 }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(0, 229, 204, 0.1)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'var(--primary-accent)' }}
                        >
                            <Mic size={32} />
                        </motion.div>
                        <div className="absolute" style={{ top: '-8px', right: '-8px', fontSize: '24px', backgroundColor: 'var(--card-bg)', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--card-border)' }}>
                            {currentQ.icon}
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold mb-8">
                        {currentQ.q}
                    </h2>

                    <div className="w-full">
                        {currentQ.type === 'text' || currentQ.type === 'number' ? (
                            <input
                                type={currentQ.type}
                                autoFocus
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                                className="cor-input"
                                placeholder="Type here..."
                            />
                        ) : (
                            <div className="flex flex-col gap-4">
                                {currentQ.options.map((opt) => (
                                    <motion.button
                                        key={opt}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleNext(opt)}
                                        className="cor-card text-lg font-bold p-6"
                                        style={{ cursor: 'pointer', borderStyle: 'solid' }}
                                    >
                                        {opt}
                                    </motion.button>
                                ))}
                            </div>
                        )}
                    </div>
                </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex justify-between">
                <button
                    onClick={() => step > 0 && setStep(step - 1)}
                    style={{ visibility: step === 0 ? 'hidden' : 'visible', background: 'transparent', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                >
                    <ChevronLeft size={20} />
                    <span>Back</span>
                </button>

                {(currentQ.type === 'text' || currentQ.type === 'number') && (
                    <button
                        onClick={() => handleNext()}
                        className="cor-button"
                        style={{ padding: '16px 32px', borderRadius: '100px' }}
                    >
                        <span>Next</span>
                        <ChevronRight size={20} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default OnboardingQuestions;

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, CheckCircle2, Zap } from 'lucide-react';

const FirstBPReading = () => {
    const { nextScreen, userName } = useApp();
    const [phase, setPhase] = useState('guide'); // guide, reading, result
    const [countdown, setCountdown] = useState(10); // Reduced for demo speed
    const [signal, setSignal] = useState('good'); // good, adjust, poor

    useEffect(() => {
        let timer;
        if (phase === 'reading' && countdown > 0) {
            timer = setInterval(() => {
                setCountdown(c => c - 1);
                if (Math.random() > 0.8) setSignal('adjust');
                else setSignal('good');
            }, 1000);
        } else if (countdown === 0 && phase === 'reading') {
            setPhase('result');
        }
        return () => clearInterval(timer);
    }, [phase, countdown]);

    const signalColors = { good: 'var(--primary-accent)', adjust: 'var(--nutrition-accent)', poor: 'var(--alert-red)' };

    return (
        <div className="cor-screen h-full justify-center">
            <AnimatePresence mode="wait">
                {phase === 'guide' && (
                    <motion.div
                        key="guide"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex flex-col items-center text-center gap-8"
                    >
                        <div style={{ color: 'var(--primary-accent)' }}>
                            <Zap size={32} fill="currentColor" />
                        </div>
                        <h2 className="text-4xl">Let's get your baseline</h2>

                        <div className="relative mb-4">
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="relative z-10"
                            >
                                <Smartphone size={120} strokeWidth={1} />
                            </motion.div>
                            <div className="absolute inset-0 bg-[#00E5CC]/5 blur-3xl scale-150 rounded-full" />
                        </div>

                        <p className="voice-text" style={{ color: 'var(--text-secondary)' }}>
                            "Place your index finger <span style={{ color: 'var(--text-primary)' }}>gently</span> over the back camera lens."
                        </p>

                        <button
                            onClick={() => setPhase('reading')}
                            className="cor-button w-full"
                        >
                            Start Reading
                        </button>
                    </motion.div>
                )}

                {phase === 'reading' && (
                    <motion.div
                        key="reading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center text-center gap-12"
                    >
                        <div className="relative" style={{ width: '200px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                                <circle cx="100" cy="100" r="90" fill="none" stroke="var(--card-border)" strokeWidth="8" />
                                <motion.circle
                                    cx="100" cy="100" r="90" fill="none"
                                    stroke={signalColors[signal]}
                                    strokeWidth="8"
                                    strokeDasharray="565"
                                    animate={{ strokeDashoffset: 565 - (565 * (10 - countdown)) / 10 }}
                                />
                            </svg>
                            <div className="flex flex-col items-center">
                                <span className="text-6xl font-black">{countdown}s</span>
                                <p className="text-xs">Scanning...</p>
                            </div>
                        </div>

                        <div className="cor-card p-6" style={{ borderLeft: `4px solid ${signalColors[signal]}`, width: '100%' }}>
                            <p className="text-lg font-bold" style={{ color: signalColors[signal] }}>
                                {signal === 'good' ? 'Signal is strong. Keep still.' : 'Adjust finger placement.'}
                            </p>
                        </div>
                    </motion.div>
                )}

                {phase === 'result' && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center text-center gap-8"
                    >
                        <div className="cor-card p-2" style={{ borderRadius: '50%', color: 'var(--primary-accent)' }}>
                            <CheckCircle2 size={48} />
                        </div>

                        <div className="cor-card cor-card-primary p-10 w-full mb-8">
                            <h3 className="text-3xl mb-4">You're all set, {userName}.</h3>
                            <p className="text-lg italic" style={{ color: 'var(--text-secondary)' }}>
                                "Your heart rate looks normal. Your baseline is set."
                            </p>
                        </div>

                        <button
                            onClick={nextScreen}
                            className="cor-button w-full"
                        >
                            Enter Cor
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FirstBPReading;

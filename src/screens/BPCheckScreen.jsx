import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const BPCheckScreen = () => {
    const { goToScreen } = useApp();
    const [phase, setPhase] = useState('idle'); // idle, reading, result
    const [countdown, setCountdown] = useState(10);

    const startReading = () => {
        setPhase('reading');
        const timer = setInterval(() => {
            setCountdown(c => {
                if (c <= 1) {
                    clearInterval(timer);
                    setPhase('result');
                    return 0;
                }
                return c - 1;
            });
        }, 1000);
    };

    return (
        <div className="flex flex-col h-full justify-center">
            <AnimatePresence mode="wait">
                {phase === 'idle' && (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col gap-8 text-center"
                    >
                        <h2 className="text-title">Manual Sync.</h2>
                        <p className="text-subtitle">"Place finger over camera lens."</p>
                        <button onClick={startReading} className="btn-primary">Start Reading</button>
                    </motion.div>
                )}

                {phase === 'reading' && (
                    <motion.div
                        key="reading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center gap-12"
                    >
                        <span style={{ fontSize: '8rem', fontWeight: 900 }}>{countdown}</span>
                        <p className="text-subtitle italic">"Syncing with heart pattern..."</p>
                    </motion.div>
                )}

                {phase === 'result' && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col gap-8 text-center"
                    >
                        <div className="selectable-item" style={{ padding: '40px', borderColor: 'var(--primary)' }}>
                            <h3 style={{ fontSize: '3.5rem', fontWeight: 900 }}>118 <span style={{ fontSize: '1.2rem', color: 'var(--text-dim)' }}>/ 79</span></h3>
                            <p className="text-subtitle" style={{ color: 'var(--primary)', fontWeight: 900 }}>Optimal Sync</p>
                        </div>
                        <button onClick={() => goToScreen(6)} className="btn-primary">Done</button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default BPCheckScreen;

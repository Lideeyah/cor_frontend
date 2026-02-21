import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const BaselineScan = () => {
    const { nextScreen, userName } = useApp();
    const [phase, setPhase] = useState('guide'); // guide, scanning, done
    const [countdown, setCountdown] = useState(10);

    useEffect(() => {
        let timer;
        if (phase === 'scanning' && countdown > 0) {
            timer = setInterval(() => setCountdown(c => c - 1), 1000);
        } else if (countdown === 0) {
            setPhase('done');
        }
        return () => clearInterval(timer);
    }, [phase, countdown]);

    return (
        <div className="flex flex-col h-full items-center justify-center text-center">
            <AnimatePresence mode="wait">
                {phase === 'guide' && (
                    <motion.div
                        key="guide"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex flex-col items-center gap-8"
                    >
                        <h2 className="text-title">Baseline.</h2>
                        <p className="text-subtitle">"Place your index finger gently over the back camera lens."</p>
                        <button onClick={() => setPhase('scanning')} className="btn-primary">Start Scan</button>
                    </motion.div>
                )}

                {phase === 'scanning' && (
                    <motion.div
                        key="scanning"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center gap-12"
                    >
                        <div className="relative" style={{ width: '160px', height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <svg style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }} viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="45" fill="none" stroke="var(--card-border)" strokeWidth="4" />
                                <motion.circle
                                    cx="50" cy="50" r="45" fill="none" stroke="var(--primary)" strokeWidth="4"
                                    strokeDasharray="283"
                                    animate={{ strokeDashoffset: 283 - (283 * (10 - countdown)) / 10 }}
                                />
                            </svg>
                            <span style={{ fontSize: '4rem', fontWeight: 900 }}>{countdown}</span>
                        </div>
                        <p className="text-subtitle italic">"Pulse signal detected. Keep still."</p>
                    </motion.div>
                )}

                {phase === 'done' && (
                    <motion.div
                        key="done"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center gap-8"
                    >
                        <h2 className="text-title">Synced.</h2>
                        <p className="text-subtitle">"Your heart is now under Cor surveillance."</p>
                        <button onClick={nextScreen} className="btn-primary">Enter Dashboard</button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default BaselineScan;

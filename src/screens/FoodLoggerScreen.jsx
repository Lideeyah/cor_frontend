import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const FoodLoggerScreen = () => {
    const { goToScreen } = useApp();
    const [state, setState] = useState('idle'); // idle, scanning, result

    const simulateScan = () => {
        setState('scanning');
        setTimeout(() => setState('result'), 2000);
    };

    return (
        <div className="flex flex-col h-full gap-8">
            <h2 className="text-title">Lens.</h2>

            <AnimatePresence mode="wait">
                {state === 'idle' && (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex-grow flex flex-col gap-6"
                    >
                        <div className="selectable-item flex-grow flex items-center justify-center italic text-dim text-center border-dashed">
                            "Point at meal to detect impact."
                        </div>
                        <button onClick={simulateScan} className="btn-primary">Capture Meal</button>
                    </motion.div>
                )}

                {state === 'scanning' && (
                    <motion.div
                        key="scanning"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex-grow flex flex-col items-center justify-center gap-4 text-center"
                    >
                        <h2 className="text-title">Analyzing...</h2>
                        <p className="text-subtitle">Cross-referencing with BP history</p>
                    </motion.div>
                )}

                {state === 'result' && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex-grow flex flex-col gap-6"
                    >
                        <div className="selectable-item" style={{ borderColor: 'var(--primary)' }}>
                            <h3 className="text-title" style={{ fontSize: '1.5rem', marginBottom: '4px' }}>Jollof Rice</h3>
                            <p className="text-subtitle">~ 450 Calories</p>
                            <div className="p-4 bg-primary" style={{ background: 'rgba(0, 255, 209, 0.1)', borderRadius: '8px', marginTop: '16px' }}>
                                <p className="font-bold italic" style={{ color: 'var(--primary)' }}>
                                    "Expected BP rise: +5 points. Recommend extra hydration."
                                </p>
                            </div>
                        </div>
                        <button onClick={() => goToScreen(6)} className="btn-primary">Log to Score</button>
                        <button onClick={() => setState('idle')} className="btn-secondary">Retake</button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FoodLoggerScreen;

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const ProactiveAlert = () => {
    const { setShowAlert } = useApp();
    const [step, setStep] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setStep(s => (s < 2 ? s + 1 : s));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ position: 'fixed', inset: 0, zIndex: 200, backgroundColor: 'rgba(5, 8, 15, 0.98)', backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}
        >
            <div className="w-full flex flex-col gap-4">
                <h2 className="text-title" style={{ color: '#FF4D4D', textAlign: 'center' }}>Trigger.</h2>

                <AnimatePresence>
                    {step >= 0 && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="selectable-item" style={{ borderColor: '#FF4D4D' }}>
                            <p style={{ color: '#FF4D4D', fontWeight: 900, fontSize: '10px', textTransform: 'uppercase', marginBottom: '8px' }}>Notice</p>
                            <p className="font-bold">Sodium intake is 230% of limit.</p>
                        </motion.div>
                    )}

                    {step >= 1 && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="selectable-item" style={{ borderColor: '#FFD700' }}>
                            <p style={{ color: '#FFD700', fontWeight: 900, fontSize: '10px', textTransform: 'uppercase', marginBottom: '8px' }}>Action</p>
                            <p className="font-bold">Drink 500ml water immediately.</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {step >= 2 && (
                    <button onClick={() => setShowAlert(false)} className="btn-primary" style={{ marginTop: '24px' }}>
                        Acknowledge
                    </button>
                )}
            </div>
        </motion.div>
    );
};

export default ProactiveAlert;

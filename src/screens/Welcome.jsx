import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';

const Welcome = () => {
    const { nextScreen } = useApp();

    return (
        <div className="flex flex-col items-center justify-center text-center h-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
            >
                <h1 className="text-title" style={{ fontSize: '4rem', color: 'var(--primary)' }}>Cor</h1>
                <p className="text-subtitle" style={{ fontSize: '1.2rem' }}>Your heart's proactive guardian.</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="w-full"
            >
                <button onClick={nextScreen} className="btn-primary">
                    Get Started
                </button>
            </motion.div>
        </div>
    );
};

export default Welcome;

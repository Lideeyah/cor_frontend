import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';

const HomeScreen = () => {
    const { userName, goToScreen, setShowAlert } = useApp();

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h2 className="text-title">Hello, {userName.split(' ')[0]}.</h2>
                <p className="text-subtitle">Lifestyle Sync Active</p>
            </div>

            <motion.div
                whileTap={{ scale: 0.98 }}
                className="selectable-item"
                style={{ padding: '32px', border: '2px solid var(--primary)', background: 'rgba(0, 255, 209, 0.05)' }}
            >
                <p style={{ fontSize: '0.8rem', fontWeight: 900, textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '8px' }}>Sync Score</p>
                <h3 style={{ fontSize: '3.5rem', fontWeight: 900 }}>88 <span style={{ fontSize: '1.2rem', color: 'var(--text-dim)' }}>/ 100</span></h3>
                <p style={{ marginTop: '16px', color: 'var(--text-white)', fontWeight: 600 }}>"Sodium is high today, but sleep is helping recovery."</p>
            </motion.div>

            <div className="flex flex-col gap-4">
                <button onClick={() => goToScreen(7)} className="selectable-item flex items-center justify-between">
                    <span>Cor Lens</span>
                    <span style={{ color: 'var(--primary)' }}>Scan Meal</span>
                </button>
                <button onClick={() => goToScreen(9)} className="selectable-item flex items-center justify-between">
                    <span>Manual Sync</span>
                    <span style={{ color: 'var(--primary)' }}>Check BP</span>
                </button>
            </div>

            <button
                onClick={() => setShowAlert(true)}
                className="btn-secondary mt-8"
            >
                Simulate Trigger
            </button>
        </div>
    );
};

export default HomeScreen;

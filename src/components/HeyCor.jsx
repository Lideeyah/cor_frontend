import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Zap } from 'lucide-react';

const HeyCor = ({ isActive, onClick }) => {
    return (
        <div style={{ position: 'fixed', bottom: '110px', right: '24px', zIndex: 90 }}>
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
            >
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClick}
                    className="cor-card flex items-center justify-center"
                    style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        backgroundColor: isActive ? 'var(--primary-accent)' : 'var(--card-bg)',
                        color: isActive ? '#000' : 'var(--primary-accent)',
                        cursor: 'pointer',
                        border: `2px solid ${isActive ? 'var(--primary-accent)' : 'var(--card-border)'}`,
                        boxShadow: isActive ? '0 0 20px var(--primary-accent)' : 'none',
                        padding: 0
                    }}
                >
                    <motion.div
                        animate={isActive ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ repeat: Infinity, duration: 1 }}
                    >
                        <Mic size={28} strokeWidth={3} />
                    </motion.div>
                </motion.button>

                {!isActive && (
                    <div style={{ position: 'absolute', top: '-30px', left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' }}>
                        <p className="text-label" style={{ fontSize: '8px', color: 'var(--primary-accent)' }}>Hey Cor</p>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default HeyCor;

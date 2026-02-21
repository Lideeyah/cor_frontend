import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';

const HeyCorOverlay = ({ onClose }) => {
    const { language, userName } = useApp();
    const [typedText, setTypedText] = useState("");

    const fullText = language === 'Pidgin'
        ? `I dey here, ${userName.split(' ')[0]}. Wetin dey happen?`
        : `I'm here, ${userName.split(' ')[0]}. What's on your mind?`;

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setTypedText(fullText.slice(0, i));
            i++;
            if (i > fullText.length) clearInterval(interval);
        }, 50);
        return () => clearInterval(interval);
    }, [fullText]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 150, backgroundColor: 'rgba(5, 8, 15, 0.98)', backdropFilter: 'blur(40px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}
        >
            <div className="flex flex-col items-center gap-12 w-full text-center">
                <div style={{ width: '120px', height: '120px', borderRadius: '50%', border: '4px solid var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary)', boxShadow: '0 0 20px var(--primary)' }} />
                </div>

                <p className="text-title" style={{ fontSize: '2rem', height: '80px' }}>
                    "{typedText}"
                </p>

                <button onClick={onClose} className="btn-secondary" style={{ marginTop: '40px' }}>
                    Close Cor
                </button>
            </div>
        </motion.div>
    );
};

export default HeyCorOverlay;

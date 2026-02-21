import React from 'react';
import { motion } from 'framer-motion';

const ScreenContainer = ({ children, screenKey }) => {
    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <motion.div
                key={screenKey}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                style={{ width: '100%', height: '100%' }}
            >
                {children}
            </motion.div>
        </div>
    );
};

export default ScreenContainer;

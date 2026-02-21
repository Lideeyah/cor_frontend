import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Watch, ArrowLeft } from 'lucide-react';

const SmartwatchConnect = () => {
    const { nextScreen } = useApp();

    return (
        <div className="cor-screen h-full justify-center">
            <div className="flex flex-col items-center text-center gap-8">
                <h2 className="text-3xl font-bold">Smartwatch</h2>
                <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                    "Sync your Apple Health or Google Fit for continuous monitoring."
                </p>

                <div className="cor-card p-12 w-full flex flex-col items-center gap-6">
                    <Watch size={64} color="var(--primary-accent)" />
                    <p className="text-lg font-bold">No Watch Detected</p>
                    <p className="text-xs">Make sure Bluetooth is active</p>
                </div>

                <button onClick={nextScreen} className="cor-button w-full">Search for Devices</button>
                <button onClick={nextScreen} className="cor-button cor-button-secondary w-full">Skip for now</button>
            </div>
        </div>
    );
};

export default SmartwatchConnect;

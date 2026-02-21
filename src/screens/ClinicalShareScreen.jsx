import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Share2, FileText, Download, ArrowLeft, CheckCircle2 } from 'lucide-react';

const ClinicalShareScreen = () => {
    const { goToScreen } = useApp();

    return (
        <div className="cor-screen h-full gap-8">
            <div className="flex items-center gap-4">
                <button onClick={() => goToScreen(7)} style={{ background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <ArrowLeft size={24} />
                </button>
                <h2 className="text-3xl font-bold">Export Report</h2>
            </div>

            <div className="cor-card cor-card-primary p-12 flex flex-col items-center justify-center gap-8 text-center">
                <div style={{ color: 'var(--primary-accent)', opacity: 0.2 }}>
                    <FileText size={120} />
                </div>
                <div>
                    <h3 className="text-2xl mb-2">Health Transcript</h3>
                    <p className="text-lg font-medium" style={{ color: 'var(--text-secondary)' }}>Full 7-day clinical dataset prepared for your provider.</p>
                </div>
            </div>

            <div className="flex flex-col gap-4">
                <button className="cor-button w-full">
                    <Download size={24} />
                    <span>Save PDF</span>
                </button>
                <button className="cor-button cor-button-secondary w-full">
                    <Share2 size={24} />
                    <span>Share directly</span>
                </button>
            </div>

            <p className="text-xs text-center px-8" style={{ textTransform: 'none', fontStyle: 'italic' }}>
                Cor generates clinical-grade data visuals for provider review. This is not a diagnosis.
            </p>
        </div>
    );
};

export default ClinicalShareScreen;

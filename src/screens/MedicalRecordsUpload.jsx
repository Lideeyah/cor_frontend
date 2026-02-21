import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Upload, ArrowLeft } from 'lucide-react';

const MedicalRecordsUpload = () => {
    const { nextScreen } = useApp();

    return (
        <div className="cor-screen h-full justify-center">
            <div className="flex flex-col items-center text-center gap-8">
                <h2 className="text-3xl font-bold">Medical History</h2>
                <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                    "Upload your recent medical records or lab tests for better context."
                </p>

                <div className="cor-card p-12 w-full flex flex-col items-center gap-6" style={{ borderStyle: 'dashed', borderDashoffset: 4 }}>
                    <Upload size={48} color="var(--primary-accent)" />
                    <p className="text-xs">Drag and drop or tap to browse</p>
                </div>

                <button onClick={nextScreen} className="cor-button w-full">Upload & Continue</button>
                <button onClick={nextScreen} className="cor-button cor-button-secondary w-full">I'll do it later</button>
            </div>
        </div>
    );
};

export default MedicalRecordsUpload;

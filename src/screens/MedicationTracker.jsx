import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';

const MedicationTracker = () => {
    const { goToScreen } = useApp();
    const [meds, setMeds] = useState([
        { name: 'Amlodipine', time: '08:30 AM', taken: false },
        { name: 'Valsartan', time: '09:00 PM', taken: false },
    ]);

    return (
        <div className="flex flex-col h-full gap-8">
            <h2 className="text-title">Care.</h2>

            <div className="flex flex-col gap-3">
                {meds.map((med, i) => (
                    <button
                        key={i}
                        onClick={() => {
                            const newMeds = [...meds];
                            newMeds[i].taken = !newMeds[i].taken;
                            setMeds(newMeds);
                        }}
                        className={`selectable-item flex items-center justify-between ${med.taken ? 'opacity-40' : ''}`}
                    >
                        <div>
                            <p className="font-bold text-lg">{med.name}</p>
                            <p className="text-xs text-dim">{med.time}</p>
                        </div>
                        {med.taken ? <div style={{ color: 'var(--primary)' }}>● Taken</div> : <div style={{ opacity: 0.3 }}>○ Take</div>}
                    </button>
                ))}
            </div>

            <button className="btn-secondary mt-auto">Add Medication</button>
        </div>
    );
};

export default MedicationTracker;

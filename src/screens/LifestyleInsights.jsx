import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Moon, Activity, Utensils, Zap, ArrowLeft } from 'lucide-react';

const InsightCard = ({ icon: Icon, label, status, color }) => (
    <div className="flex flex-col items-center gap-2 flex-1">
        <div className="cor-card p-4 items-center justify-center flex" style={{ color, width: '64px', height: '64px', borderRadius: '20px' }}>
            <Icon size={28} />
        </div>
        <div className="text-center">
            <p className="text-xs">{label}</p>
            <p className="text-lg font-bold" style={{ color }}>{status}</p>
        </div>
    </div>
);

const LifestyleInsights = () => {
    const { language, goToScreen, userName } = useApp();

    const getNarrative = () => {
        if (language === 'Pidgin') {
            return `${userName}, you try this week but your sleep don dey suffer. You sleep well only two nights, and most days you just sidon work. This combination dey give your heart small wahala. Abeg, try take 15-minute walk tomorrow morning and enter bed early tonight.`;
        }
        return `This week your sleep was disrupted on four nights and you were largely sedentary. This combination is putting your cardiovascular system under moderate stress. Try a 15-minute walk tomorrow morning and aim for bed by 10pm.`;
    };

    return (
        <div className="cor-screen h-full gap-8">
            <div className="flex items-center gap-4">
                <button onClick={() => goToScreen(7)} style={{ background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <ArrowLeft size={24} />
                </button>
                <h2 className="text-3xl font-bold">Week in Review</h2>
            </div>

            <div className="flex justify-between gap-2">
                <InsightCard icon={Moon} label="Sleep" status="Low" color="var(--nutrition-accent)" />
                <InsightCard icon={Activity} label="Activity" status="Fair" color="var(--nutrition-accent)" />
                <InsightCard icon={Utensils} label="Food" status="Good" color="var(--primary-accent)" />
                <InsightCard icon={Zap} label="Stress" status="High" color="var(--alert-red)" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="cor-card p-8 glow-primary"
                style={{ borderLeft: '6px solid var(--primary-accent)' }}
            >
                <p className="text-lg font-medium leading-relaxed italic">
                    "{getNarrative()}"
                </p>
            </motion.div>

            <div className="flex flex-col gap-4">
                <h3 className="text-xs">Recommendation</h3>
                <div className="cor-card p-6 flex flex-col gap-2" style={{ borderLeft: '4px solid var(--primary-accent)' }}>
                    <p className="text-lg font-bold">Walk for 15 mins before 9 AM.</p>
                    <p className="text-xs" style={{ textTransform: 'none' }}>Boosts morning rPPG resilience</p>
                </div>
            </div>
        </div>
    );
};

export default LifestyleInsights;

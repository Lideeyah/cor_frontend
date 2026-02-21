import React from 'react';
import { useApp } from '../context/AppContext';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend);

const TrendHistory = () => {
    const { goToScreen } = useApp();

    const data = {
        labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
        datasets: [
            {
                label: 'Sync Score',
                data: [78, 86, 80, 92, 88, 74, 88],
                fill: true,
                borderColor: '#00FFD1',
                backgroundColor: 'rgba(0, 255, 209, 0.05)',
                tension: 0.5,
                borderWidth: 4,
                pointRadius: 0
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#A0ABC0', font: { weight: 'bold' } } },
            y: { display: false, min: 60, max: 100 }
        },
    };

    return (
        <div className="flex flex-col h-full gap-8">
            <h2 className="text-title">Trends.</h2>

            <div className="selectable-item" style={{ height: '240px' }}>
                <p className="text-label mb-4">Stability</p>
                <div style={{ height: '160px' }}>
                    <Line data={data} options={options} />
                </div>
            </div>

            <div className="selectable-item" style={{ background: 'rgba(255, 215, 0, 0.05)', borderColor: '#FFD700' }}>
                <p style={{ color: '#FFD700', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', marginBottom: '8px' }}>Insight</p>
                <p className="italic font-medium">
                    "Your weekend score drops due to high sodium. Recommend Saturday meal prep."
                </p>
            </div>
        </div>
    );
};

export default TrendHistory;

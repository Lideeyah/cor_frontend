import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Home, Camera, BarChart2, Settings as SettingsIcon } from 'lucide-react';

const BottomNav = () => {
    const { currentScreen, goToScreen } = useApp();

    const navItems = [
        { id: 6, icon: Home, label: 'Pulse' },
        { id: 7, icon: Camera, label: 'Lens' },
        { id: 10, icon: BarChart2, label: 'Trends' },
        { id: 11, icon: SettingsIcon, label: 'Care' },
    ];

    return (
        <nav className="bottom-nav">
            {navItems.map((item) => {
                const isActive = currentScreen === item.id;
                return (
                    <button
                        key={item.id}
                        onClick={() => goToScreen(item.id)}
                        className={`nav-item ${isActive ? 'active' : ''}`}
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', outline: 'none' }}
                    >
                        <item.icon size={22} strokeWidth={isActive ? 3 : 2} />
                        <span>{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
};

export default BottomNav;

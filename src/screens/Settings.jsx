import React from 'react';
import { useApp } from '../context/AppContext';

const Settings = () => {
    const { language, goToScreen, userName } = useApp();

    return (
        <div className="flex flex-col h-full gap-8">
            <h2 className="text-title">Care.</h2>

            <div className="selectable-item flex items-center gap-4">
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary)', opacity: 0.2 }} />
                <div>
                    <p className="font-bold text-lg">{userName || 'Member'}</p>
                    <p className="text-xs text-dim">Active Status: Guarded</p>
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <button className="selectable-item flex justify-between items-center" onClick={() => goToScreen(1)}>
                    <span>Language</span>
                    <span style={{ color: 'var(--primary)' }}>{language}</span>
                </button>
                <button className="selectable-item flex justify-between items-center">
                    <span>Clinical Sync</span>
                    <span style={{ color: 'var(--primary)' }}>Locked</span>
                </button>
                <button className="selectable-item flex justify-between items-center">
                    <span>Notifications</span>
                    <span style={{ color: 'var(--primary)' }}>Active</span>
                </button>
            </div>

            <div className="mt-auto text-center opacity-30 text-xs py-4">
                Cor v2.1稳定版
            </div>
        </div>
    );
};

export default Settings;

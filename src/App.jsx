import React from 'react';
import { useApp } from './context/AppContext';
import BottomNav from './components/BottomNav';
import ScreenContainer from './components/ScreenContainer';

// Screens
import Welcome from './screens/Welcome';
import IdentityOnboarding from './screens/IdentityOnboarding';
import MedicalOnboarding from './screens/MedicalOnboarding';
import LifestyleOnboarding from './screens/LifestyleOnboarding';
import BaselineScan from './screens/BaselineScan';
import HomeScreen from './screens/HomeScreen';
import FoodLoggerScreen from './screens/FoodLoggerScreen';
import MedicationTracker from './screens/MedicationTracker';
import TrendHistory from './screens/TrendHistory';
import Settings from './screens/Settings';
import BPCheckScreen from './screens/BPCheckScreen';

// Overlays
import ProactiveAlert from './screens/ProactiveAlert';
import HeyCorOverlay from './components/HeyCorOverlay';
import HeyCor from './components/HeyCor';

function App() {
    const { currentScreen, isHeyCorActive, setIsHeyCorActive, showAlert } = useApp();

    const renderScreen = () => {
        switch (currentScreen) {
            case 1: return <Welcome />;
            case 2: return <IdentityOnboarding />;
            case 3: return <MedicalOnboarding />;
            case 4: return <LifestyleOnboarding />;
            case 5: return <BaselineScan />;
            case 6: return <HomeScreen />;
            case 10: return <TrendHistory />;
            case 11: return <Settings />;
            case 7: return <FoodLoggerScreen />;
            case 8: return <MedicationTracker />;
            case 9: return <BPCheckScreen />;
            default: return <Welcome />;
        }
    };

    const showNav = currentScreen >= 6;

    return (
        <div className="cor-app-shell">
            {/* Background Glow */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-10%',
                width: '300px',
                height: '300px',
                background: 'var(--primary)',
                opacity: 0.05,
                filter: 'blur(100px)',
                zIndex: 0
            }} />

            <main className="cor-screen-content">
                <ScreenContainer screenKey={currentScreen}>
                    {renderScreen()}
                </ScreenContainer>
            </main>

            {showNav && <HeyCor isActive={isHeyCorActive} onClick={() => setIsHeyCorActive(true)} />}
            {showNav && <BottomNav />}

            {/* Overlays */}
            {isHeyCorActive && <HeyCorOverlay onClose={() => setIsHeyCorActive(false)} />}
            {showAlert && <ProactiveAlert />}
        </div>
    );
}

export default App;

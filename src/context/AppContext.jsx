import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [currentScreen, setCurrentScreen] = useState(1);
    const [userName, setUserName] = useState('');
    const [language, setLanguage] = useState('English');
    const [stressLevel, setStressLevel] = useState(0.2);
    const [isHeyCorActive, setIsHeyCorActive] = useState(false);
    const [showAlert, setShowAlert] = useState(false);

    // Cor Medical & Lifestyle State
    const [onboardingData, setOnboardingData] = useState({
        name: '',
        age: '',
        sex: '',
        hypertension: null, // Yes/No
        medications: null,  // Yes/No
        familyHistory: null, // Yes/No
        saltIntake: 'Normal', // Normal/High/Low
        activityLevel: 'Moderate',
        sleepHours: 7,
    });

    // Mocked Food History for Demo
    const [foodLog, setFoodLog] = useState([
        { id: 1, name: 'Jollof Rice', cals: 450, impact: 'High Sodium', bpRise: 5, time: '2h ago' }
    ]);

    const nextScreen = () => setCurrentScreen(prev => Math.min(prev + 1, 15));
    const prevScreen = () => setCurrentScreen(prev => Math.max(prev - 1, 1));
    const goToScreen = (screenId) => setCurrentScreen(screenId);

    return (
        <AppContext.Provider value={{
            currentScreen, setCurrentScreen,
            userName, setUserName,
            language, setLanguage,
            stressLevel, setStressLevel,
            isHeyCorActive, setIsHeyCorActive,
            showAlert, setShowAlert,
            onboardingData, setOnboardingData,
            foodLog, setFoodLog,
            nextScreen, prevScreen, goToScreen
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);

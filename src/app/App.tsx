import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import RegistrationPage from './components/RegistrationPage';

type ViewType = 'landing' | 'login' | 'register';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [selectedRole, setSelectedRole] = useState<string>('');

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
    setCurrentView('login');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
    setSelectedRole('');
  };

  const handleSwitchToRegister = () => {
    setCurrentView('register');
  };

  const handleBackToLogin = () => {
    setCurrentView('login');
  };

  const handleRegistrationComplete = () => {
    // In a real app, this would navigate to the user dashboard
    alert('Registration completed successfully! Welcome to MedVault.');
    setCurrentView('landing');
  };

  return (
    <>
      {currentView === 'landing' && (
        <LandingPage onRoleSelect={handleRoleSelect} />
      )}
      
      {currentView === 'login' && selectedRole && (
        <LoginPage
          role={selectedRole}
          onBack={handleBackToLanding}
          onSwitchToRegister={handleSwitchToRegister}
        />
      )}
      
      {currentView === 'register' && selectedRole && (
        <RegistrationPage
          role={selectedRole}
          onBack={handleBackToLogin}
          onComplete={handleRegistrationComplete}
        />
      )}
    </>
  );
}

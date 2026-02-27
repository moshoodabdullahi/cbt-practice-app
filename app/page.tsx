'use client';

import React, { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { CreateProfilePage, ProfileData } from './components/CreateProfilePage';

type AppScreen = 'login' | 'register' | 'subject-selection';

interface UserData {
  fullName: string;
  email: string;
  registrationNumber: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('login');
  const [userData, setUserData] = useState<UserData | null>(null);

  const handleLogin = (email: string, password: string): void => {
    const mockUser: UserData = {
      fullName: 'Oluwaseun Adeleke',
      email: email,
      registrationNumber: '12345678AB',
    };

    setUserData(mockUser);
    setCurrentScreen('subject-selection');
  };

  const handleNavigateToRegister = (): void => {
    setCurrentScreen('register');
  };

  const handleCreateProfile = (profileData: ProfileData): void => {
    const newUser: UserData = {
      fullName: profileData.fullName,
      email: profileData.email,
      registrationNumber: profileData.registrationNumber,
    };

    setUserData(newUser);
    alert(
      `Profile created successfully! Welcome, ${profileData.fullName}. Please select your subjects to begin your exam.`
    );

    setCurrentScreen('subject-selection');
  };

  const handleNavigateToLogin = (): void => {
    setCurrentScreen('login');
  };

  const handleGoBackFromSettings = (): void => {
    setCurrentScreen('subject-selection');
  };

  if (currentScreen === 'login') {
    return (
      <LoginPage
        onLogin={handleLogin}
        onNavigateToRegister={handleNavigateToRegister}
      />
    );
  }

  if (currentScreen === 'register') {
    return (
      <CreateProfilePage
        onCreateProfile={handleCreateProfile}
        onNavigateToLogin={handleNavigateToLogin}
      />
    );
  }

  if (currentScreen === 'subject-selection') {
    return <div>Subject Selection Page</div>;
  }

  return null;
}
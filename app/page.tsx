'use client';

import React, { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { CreateProfilePage, ProfileData } from './components/CreateProfilePage';
import { ForgetPasswordPage } from './components/ForgetPasswordPage';
import { SubjectSelectionPage } from './components/SubjectSelectionPage';

type AppScreen = 'login' | 'register' | 'forget-password' | 'subject-selection' | 'exam-settings';

interface UserData {
  fullName: string;
  email: string;
  registrationNumber: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('login');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);

  const handleLogin = (email: string, password: string): void => {
    const mockUser: UserData = {
      fullName: 'Abdullahi Moshood',
      email: email,
      registrationNumber: '12345678AB',
    };

    setUserData(mockUser);
    setCurrentScreen('subject-selection');
  };

   const handleProceedToSettings = (subjects: string[]): void => {
    setSelectedSubjects(subjects);
    setCurrentScreen('exam-settings');
  };

    const handleLogout = (): void => {
    if (confirm('Are you sure you want to logout?')) {
      setUserData(null);
      setSelectedSubjects([]);
      setCurrentScreen('login');
    }
  };

  const handleNavigateToRegister = (): void => {
    setCurrentScreen('register');
  };

  const handleNavigateToLogin = (): void => {
    setCurrentScreen('login');
  };

  const handleNavigateToForgetPassword = (): void => {
    setCurrentScreen('forget-password');
  };

  const handleForgotPasswordVerification = (email: string): void => {
    const mockUser: UserData = {
      fullName: 'Abdullahi Moshood',
      email: email,
      registrationNumber: '12345678AB',
    };

    setUserData(mockUser);
    setCurrentScreen('subject-selection');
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

  if (currentScreen === 'login') {
    return (
      <LoginPage
        onLogin={handleLogin}
        onNavigateToRegister={handleNavigateToRegister}
        onNavigateToForgetPassword={handleNavigateToForgetPassword}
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

  if (currentScreen === 'forget-password') {
    return (
      <ForgetPasswordPage
        onVerificationSuccess={handleForgotPasswordVerification}
        onNavigateToLogin={handleNavigateToLogin}
      />
    );
  }

  if (currentScreen === 'subject-selection' && userData) {
    return (
      <SubjectSelectionPage
        candidateName={userData.fullName}
        registrationNumber={userData.registrationNumber}
        onProceedToConfirmation={handleProceedToSettings}
        onLogout={handleLogout}
      />
    );
  }

  return null;
}
'use client';

import React, { useState } from 'react';
import { BookOpen, Mail, ArrowLeft, ArrowRight, KeyRound } from 'lucide-react';

interface ForgetPasswordPageProps {
    onVerificationSuccess: (email: string) => void;
    onNavigateToLogin: () => void;
}

type ForgetPasswordStep = 'email' | 'verification';

export function ForgetPasswordPage({ onVerificationSuccess, onNavigateToLogin }: ForgetPasswordPageProps) {
    const [currentStep, setCurrentStep] = useState<ForgetPasswordStep>('email');
    const [email, setEmail] = useState('');
    const [verificationCode, setVerificationCode] = useState(['', '', '', '', '']);
    const [emailError, setEmailError] = useState('');
    const [verificationError, setVerificationError] = useState('');
    const [generatedCode, setGeneratedCode] = useState('');

    const validateEmail = (emailValue: string): boolean => {
        if (!emailValue) {
            setEmailError('Email is required');
            return false;
        }
        if (!/\S+@\S+\.\S+/.test(emailValue)) {
            setEmailError('Email is invalid');
            return false;
        }
        setEmailError('');
        return true;
    };

    const generateVerificationCode = (): string => {
        return Math.floor(10000 + Math.random() * 90000).toString();
    };

    const handleEmailSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (validateEmail(email)) {
            const code = generateVerificationCode();
            setGeneratedCode(code);

            console.log(`Verification code sent to ${email}: ${code}`);

            alert(`A 5-digit verification code has been sent to ${email}.\n\nFor demo purposes, your code is: ${code}`);

            setCurrentStep('verification');
        }
    };

    const handleCodeChange = (index: number, value: string) => {
        if (value && !/^\d$/.test(value)) return;

        const newCode = [...verificationCode];
        newCode[index] = value;
        setVerificationCode(newCode);
        setVerificationError('');

        if (value && index < 4) {
            const nextInput = document.getElementById(`code-${index + 1}`);
            nextInput?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
            const prevInput = document.getElementById(`code-${index - 1}`);
            prevInput?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').trim();

        if (/^\d{5}$/.test(pastedData)) {
            const newCode = pastedData.split('');
            setVerificationCode(newCode);
            setVerificationError('');

            const lastInput = document.getElementById('code-4');
            lastInput?.focus();
        }
    };

    const handleVerificationSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const enteredCode = verificationCode.join('');

        if (enteredCode.length !== 5) {
            setVerificationError('Please enter all 5 digits');
            return;
        }

        if (enteredCode !== generatedCode) {
            setVerificationError('Invalid verification code. Please try again.');
            setVerificationCode(['', '', '', '', '']);
            document.getElementById('code-0')?.focus();
            return;
        }

        onVerificationSuccess(email);
    };

    const handleResendCode = () => {
        const code = generateVerificationCode();
        setGeneratedCode(code);
        setVerificationCode(['', '', '', '', '']);
        setVerificationError('');

        alert(`A new verification code has been sent to ${email}.\n\nFor demo purposes, your code is: ${code}`);

        document.getElementById('code-0')?.focus();
    };

    return (
        <div className="min-h-screen from-[#1E3A8A] to-[#3B82F6] flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-4 shadow-lg">
                        <BookOpen className="w-8 h-8 text-[#1E3A8A]" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-2">ExamPro</h1>
                    <p className="text-blue-100">Computer-Based Testing Platform</p>
                </div>

                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <button
                        onClick={onNavigateToLogin}
                        className="flex items-center gap-2 text-gray-600 hover:text-[#1E3A8A] mb-6 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span className="text-sm font-medium cursor-pointer">Back to Login</span>
                    </button>

                    {currentStep === 'email' ? (
                        <>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Forgot Password?</h2>
                            <p className="text-gray-600 mb-6">
                                Enter your email address and we will send you a verification code to reset your password.
                            </p>

                            <form onSubmit={handleEmailSubmit} className="space-y-5">
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Mail className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <input
                                            id="email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                setEmailError('');
                                            }}
                                            className={`w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] transition-all ${emailError
                                                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                                : 'border-gray-200 focus:border-[#1E3A8A] bg-black'
                                                }`}
                                            placeholder="your.email@example.com"
                                            autoFocus
                                        />
                                    </div>
                                    {emailError && (
                                        <p className="mt-1.5 text-sm text-red-600">{emailError}</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-[#1E3A8A] text-white py-3.5 rounded-lg font-semibold hover:bg-[#1E3A8A]/90 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                                >
                                    Send Verification Code
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </form>
                        </>
                    ) : (
                        <>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Enter Verification Code</h2>
                            <p className="text-gray-600 mb-6">
                                We have sent a 5-digit verification code to <span className="font-semibold text-gray-900">{email}</span>
                            </p>

                            <form onSubmit={handleVerificationSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                                        Verification Code
                                    </label>
                                    <div className="flex gap-3 justify-center">
                                        {verificationCode.map((digit, index) => (
                                            <input
                                                key={index}
                                                id={`code-${index}`}
                                                type="text"
                                                maxLength={1}
                                                value={digit}
                                                onChange={(e) => handleCodeChange(index, e.target.value)}
                                                onKeyDown={(e) => handleKeyDown(index, e)}
                                                onPaste={index === 0 ? handlePaste : undefined}
                                                className={`w-14 h-14 text-center text-2xl font-bold border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] transition-all ${verificationError
                                                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                                                    : 'border-gray-200 focus:border-[#1E3A8A] bg-black'
                                                    }`}
                                                autoFocus={index === 0}
                                            />
                                        ))}
                                    </div>
                                    {verificationError && (
                                        <p className="mt-3 text-sm text-red-600 text-center">{verificationError}</p>
                                    )}
                                </div>

                                <div className="text-center">
                                    <button
                                        type="button"
                                        onClick={handleResendCode}
                                        className="text-sm text-[#1E3A8A] hover:text-[#1E3A8A]/80 font-medium"
                                    >
                                        Resend Code
                                    </button>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-[#16A34A] text-white py-3.5 rounded-lg font-semibold hover:bg-[#16A34A]/90 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                                >
                                    <KeyRound className="w-5 h-5" />
                                    Verify & Login
                                </button>

                                <div className="text-center">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCurrentStep('email');
                                            setVerificationCode(['', '', '', '', '']);
                                            setVerificationError('');
                                        }}
                                        className="text-sm text-gray-600 hover:text-gray-900 font-medium"
                                    >
                                        Use a different email address
                                    </button>
                                </div>
                            </form>
                        </>
                    )}
                </div>

                <p className="text-center text-blue-100 text-sm mt-6">
                    © 2026 ExamPro. All rights reserved.
                </p>
            </div>
        </div>
    );
}
'use client';

import React, { useState } from 'react';
import { BookOpen, Clock, FileText, ArrowRight, CheckCircle2, LogOut, AlertCircle } from 'lucide-react';

interface Subject {
  id: string;
  name: string;
  description: string;
  duration: string;
  questions: number;
  icon: string;
  color: string;
}

interface SubjectSelectionPageProps {
  candidateName: string;
  registrationNumber: string;
  onProceedToConfirmation: (subjects: string[]) => void;
  onLogout: () => void;
}

const availableSubjects: Subject[] = [
  {
    id: '29',
    name: 'Use of English',
    description: 'Advanced English, Essay Writing, Comprehension, and Communication',
    duration: '25 minutes',
    questions: 60,
    icon: '✏️',
    color: '#1E40AF',
  },
  {
    id: '1',
    name: 'English Language',
    description: 'Comprehension, Grammar, Vocabulary, and Literary Appreciation',
    duration: '25 minutes',
    questions: 60,
    icon: '📚',
    color: '#1E3A8A',
  },
  {
    id: '2',
    name: 'Mathematics',
    description: 'Algebra, Geometry, Calculus, Statistics, and Trigonometry',
    duration: '25 minutes',
    questions: 60,
    icon: '🔢',
    color: '#7C3AED',
  },
  {
    id: '3',
    name: 'Physics',
    description: 'Mechanics, Electricity, Waves, Modern Physics, and Thermodynamics',
    duration: '25 minutes',
    questions: 60,
    icon: '⚡',
    color: '#DC2626',
  },
  {
    id: '4',
    name: 'Chemistry',
    description: 'Organic, Inorganic, Physical Chemistry, and Chemical Reactions',
    duration: '25 minutes',
    questions: 60,
    icon: '🧪',
    color: '#16A34A',
  },
  {
    id: '5',
    name: 'Biology',
    description: 'Cell Biology, Genetics, Ecology, Human Anatomy, and Evolution',
    duration: '25 minutes',
    questions: 60,
    icon: '🧬',
    color: '#10B981',
  },
  {
    id: '6',
    name: 'Literature',
    description: 'Poetry, Prose, Drama, Literary Devices, and Critical Analysis',
    duration: '25 minutes',
    questions: 60,
    icon: '📖',
    color: '#EA580C',
  },
  {
    id: '7',
    name: 'Government',
    description: 'Political Systems, Governance, Democracy, and Constitutional Law',
    duration: '25 minutes',
    questions: 60,
    icon: '🏛️',
    color: '#6366F1',
  },
  {
    id: '8',
    name: 'Yoruba',
    description: 'Yoruba Language, Grammar, Composition, and Cultural Studies',
    duration: '25 minutes',
    questions: 60,
    icon: '🗣️',
    color: '#D97706',
  },
  {
    id: '9',
    name: 'Economics',
    description: 'Microeconomics, Macroeconomics, Trade, and Economic Systems',
    duration: '25 minutes',
    questions: 60,
    icon: '💰',
    color: '#CA8A04',
  },
  {
    id: '10',
    name: 'Civic Education',
    description: 'Citizenship, Rights, Responsibilities, and Social Studies',
    duration: '25 minutes',
    questions: 60,
    icon: '⚖️',
    color: '#0891B2',
  },
  {
    id: '11',
    name: 'Arabic',
    description: 'Arabic Language, Grammar, Reading, Writing, and Comprehension',
    duration: '25 minutes',
    questions: 60,
    icon: '✍️',
    color: '#0D9488',
  },
  {
    id: '12',
    name: 'Christian Religious Studies',
    description: 'Bible Studies, Christian Ethics, History, and Doctrines',
    duration: '25 minutes',
    questions: 60,
    icon: '✝️',
    color: '#3B82F6',
  },
  {
    id: '13',
    name: 'Islamic Religious Studies',
    description: 'Quran, Hadith, Islamic Law, History, and Moral Teachings',
    duration: '25 minutes',
    questions: 60,
    icon: '☪️',
    color: '#059669',
  },
  {
    id: '14',
    name: 'Catering Craft Practices',
    description: 'Food Preparation, Nutrition, Kitchen Management, and Hospitality',
    duration: '25 minutes',
    questions: 60,
    icon: '👨‍🍳',
    color: '#EF4444',
  },
  {
    id: '15',
    name: 'Marketing',
    description: 'Marketing Principles, Consumer Behavior, Advertising, and Sales',
    duration: '25 minutes',
    questions: 60,
    icon: '📊',
    color: '#EC4899',
  },
  {
    id: '16',
    name: 'Accounting',
    description: 'Financial Accounting, Cost Accounting, Bookkeeping, and Auditing',
    duration: '25 minutes',
    questions: 60,
    icon: '💼',
    color: '#475569',
  },
  {
    id: '17',
    name: 'Agriculture',
    description: 'Crop Production, Animal Husbandry, Soil Science, and Agribusiness',
    duration: '25 minutes',
    questions: 60,
    icon: '🌾',
    color: '#84CC16',
  },
  {
    id: '18',
    name: 'Geography',
    description: 'Physical Geography, Human Geography, Maps, and Environmental Studies',
    duration: '25 minutes',
    questions: 60,
    icon: '🌍',
    color: '#14B8A6',
  },
  {
    id: '19',
    name: 'History',
    description: 'World History, African History, Colonialism, and Historical Analysis',
    duration: '25 minutes',
    questions: 60,
    icon: '📜',
    color: '#92400E',
  },
  {
    id: '20',
    name: 'Fine Arts',
    description: 'Drawing, Painting, Sculpture, Art History, and Visual Arts',
    duration: '25 minutes',
    questions: 60,
    icon: '🎨',
    color: '#DB2777',
  },
  {
    id: '21',
    name: 'Computer Science',
    description: 'Programming, Algorithms, Data Structures, and Computer Systems',
    duration: '25 minutes',
    questions: 60,
    icon: '💻',
    color: '#4F46E5',
  },
  {
    id: '22',
    name: 'Further Mathematics',
    description: 'Advanced Algebra, Mechanics, Statistics, and Mathematical Methods',
    duration: '25 minutes',
    questions: 60,
    icon: '📐',
    color: '#7E22CE',
  },
  {
    id: '23',
    name: 'Data Processing',
    description: 'Data Management, Information Systems, Database, and ICT',
    duration: '25 minutes',
    questions: 60,
    icon: '🖥️',
    color: '#0284C7',
  },
  {
    id: '24',
    name: 'Food and Nutrition',
    description: 'Dietetics, Meal Planning, Food Science, and Health Nutrition',
    duration: '25 minutes',
    questions: 60,
    icon: '🍎',
    color: '#DC2626',
  },
  {
    id: '25',
    name: 'Technical Drawing',
    description: 'Engineering Drawing, Geometric Construction, and Technical Sketching',
    duration: '25 minutes',
    questions: 60,
    icon: '📏',
    color: '#64748B',
  },
  {
    id: '26',
    name: 'Music',
    description: 'Music Theory, Harmony, Musical Instruments, and Music History',
    duration: '25 minutes',
    questions: 60,
    icon: '🎵',
    color: '#A855F7',
  },
  {
    id: '27',
    name: 'Commerce',
    description: 'Business Studies, Trade, Banking, Insurance, and Commerce Principles',
    duration: '25 minutes',
    questions: 60,
    icon: '🏪',
    color: '#059669',
  },
  {
    id: '28',
    name: 'Physical Education',
    description: 'Sports Science, Physical Fitness, Athletics, and Health Education',
    duration: '25 minutes',
    questions: 60,
    icon: '⚽',
    color: '#F97316',
  },
];

export function SubjectSelectionPage({
  candidateName,
  registrationNumber,
  onProceedToConfirmation,
  onLogout,
}: SubjectSelectionPageProps) {
  // Use of English (id: '29') is compulsory and auto-selected
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['29']);

  const handleSubjectToggle = (subjectId: string): void => {
    // Prevent deselecting Use of English (id: '29')
    if (subjectId === '29') {
      return; // Cannot deselect Use of English
    }

    setSelectedSubjects((prev) => {
      if (prev.includes(subjectId)) {
        // Deselect subject
        return prev.filter((id) => id !== subjectId);
      } else {
        // Select subject (only if less than 4 selected)
        if (prev.length < 4) {
          return [...prev, subjectId];
        }
        return prev;
      }
    });
  };

  const handleProceed = (): void => {
    if (selectedSubjects.length === 4) {
      const subjectNames = selectedSubjects.map((id) => {
        const subject = availableSubjects.find((s) => s.id === id);
        return subject ? subject.name : '';
      });
      onProceedToConfirmation(subjectNames);
    }
  };

  const remainingSelections: number = 4 - selectedSubjects.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] to-[#E0E7FF]">
      {/* Header */}
      <div className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 bg-[#1E3A8A] rounded-xl">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ExamPro</h1>
                <p className="text-sm text-gray-600">Computer-Based Testing Platform</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-[#EF4444] hover:bg-red-50 cursor-pointer rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome, {candidateName}!
              </h2>
              <p className="text-gray-600 mb-1">
                Registration Number: <span className="font-semibold text-[#1E3A8A]">{registrationNumber}</span>
              </p>
              <p className="text-gray-600">
                Please select exactly 4 subjects for your examination (Use of English is compulsory)
              </p>
            </div>
            <div className="bg-[#F1F5F9] rounded-xl px-6 py-4">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Exam Date</p>
                <p className="text-lg font-bold text-[#1E3A8A]">Feb 10, 2026</p>
              </div>
            </div>
          </div>
        </div>

        {/* Selection Progress */}
        <div className="bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-1">
                {selectedSubjects.length} of 4 Subjects Selected
              </h3>
              <p className="text-blue-100">
                {remainingSelections > 0
                  ? `Select ${remainingSelections} more subject${remainingSelections !== 1 ? 's' : ''} (Use of English already selected)`
                  : 'All subjects selected! Click "Proceed to Settings"'}
              </p>
            </div>
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((num) => (
                <div
                  key={num}
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    selectedSubjects.length >= num
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-white/20 text-white/60'
                  }`}
                >
                  {selectedSubjects.length >= num ? <CheckCircle2 className="w-6 h-6" /> : num}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Instructions Card */}
        <div className="bg-blue-50 border-2 border-[#1E3A8A]/20 rounded-2xl p-6 mb-8">
          <h3 className="text-lg font-bold text-[#1E3A8A] mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Exam Instructions
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#16A34A] flex-shrink-0 mt-0.5" />
              <span><strong>Use of English is compulsory</strong> and already selected for you</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#16A34A] flex-shrink-0 mt-0.5" />
              <span>Select 3 additional subjects to complete your examination (total: 4 subjects)</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#16A34A] flex-shrink-0 mt-0.5" />
              <span>You can configure the number of questions and time in the next step</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#16A34A] flex-shrink-0 mt-0.5" />
              <span>Click on any subject card to select or deselect it</span>
            </li>
          </ul>
        </div>

        {/* Subject Selection */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Available Subjects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableSubjects.map((subject) => {
              const isSelected = selectedSubjects.includes(subject.id);
              const isCompulsory = subject.id === '29'; // Use of English is compulsory
              const canSelect = selectedSubjects.length < 4 || isSelected;

              return (
                <button
                  key={subject.id}
                  onClick={() => handleSubjectToggle(subject.id)}
                  disabled={!canSelect && !isCompulsory}
                  className={`text-left cursor-pointer bg-white rounded-2xl p-6 border-3 transition-all relative ${
                    isSelected
                      ? 'border-[#1E3A8A] shadow-lg ring-4 ring-[#1E3A8A]/20'
                      : canSelect
                      ? 'border-gray-200 hover:border-[#1E3A8A]/50 hover:shadow-xl'
                      : 'border-gray-200 opacity-50 cursor-not-allowed'
                  }`}
                >
                  {/* Compulsory Badge */}
                  {isCompulsory && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-[#EF4444] to-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      COMPULSORY
                    </div>
                  )}
                  
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                      className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center text-3xl"
                      style={{ backgroundColor: `${subject.color}15` }}
                    >
                      {subject.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-lg font-bold text-gray-900 pr-2">
                          {subject.name}
                          {isCompulsory && (
                            <span className="text-[#EF4444] ml-1">*</span>
                          )}
                        </h4>
                        {isSelected && (
                          <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${
                            isCompulsory ? 'bg-[#EF4444]' : 'bg-[#16A34A]'
                          }`}>
                            <CheckCircle2 className="w-5 h-5 text-white" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{subject.description}</p>

                      {/* Exam Details */}
                      <div className="flex items-center gap-3 text-xs">
                        <div className="flex items-center gap-1 text-gray-700">
                          <Clock className="w-3.5 h-3.5" style={{ color: subject.color }} />
                          <span className="font-medium">{subject.duration}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-700">
                          <FileText className="w-3.5 h-3.5" style={{ color: subject.color }} />
                          <span className="font-medium">{subject.questions} questions</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Proceed Button */}
        <div className="flex justify-center">
          <button
            onClick={handleProceed}
            disabled={selectedSubjects.length !== 4}
            className={`px-8 py-4 rounded-xl font-bold text-lg flex cursor-pointer items-center gap-3 transition-all shadow-lg ${
              selectedSubjects.length === 4
                ? 'bg-[#16A34A] text-white hover:bg-[#16A34A]/90 hover:shadow-xl'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Proceed to Settings
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>

        {selectedSubjects.length !== 4 && (
          <p className="text-center text-gray-500 text-sm mt-4">
            Please select {4 - selectedSubjects.length} more subject{4 - selectedSubjects.length !== 1 ? 's' : ''} to continue
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <p className="text-center text-gray-600 text-sm">
            © 2026 ExamPro. All rights reserved. | Need help? Contact support@exampro.com
          </p>
        </div>
      </div>
    </div>
  );
}

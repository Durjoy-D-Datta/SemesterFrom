/**
 * Main App Component
 * 
 * Architecture Overview:
 * - components/ : Reusable UI components (Navbar, Sidebar, Logo, etc.)
 * - pages/ : Page-level components (HomePage, FormFillupPage, etc.)
 * - types/ : TypeScript type definitions
 * - constants/ : Application constants and static data
 * 
 * This clean architecture makes it easy for team members to:
 * 1. Find and update components in dedicated folders
 * 2. Reuse components across pages
 * 3. Update static data in one place (constants)
 * 4. Understand the project structure at a glance
 */

import React, { useState } from 'react';
import { Navbar, Sidebar } from './components';
import {
  HomePage,
  FormFillupPage,
  ExaminationFormPage,
  ExamApplicationFormPage,
  PersonalInfoFormPage,
  CoursesForExaminationPage,
  ApplicationDownloadPage,
  PlaceholderPage,
} from './pages';
import { MenuItem } from './types';

type PageType =
  | 'home'
  | 'formFillup'
  | 'examinationForm'
  | 'examApplicationForm'
  | 'personalInfo'
  | 'coursesForExamination'
  | 'applicationDownload'
  | 'payments'
  | 'result';

export default function App() {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('Home');
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const handleNavigateToExaminationForm = () => {
    setCurrentPage('examinationForm');
  };

  const handleNavigateToExamApplicationForm = () => {
    setCurrentPage('examApplicationForm');
  };

  const handleNavigateToPersonalInfo = () => {
    setCurrentPage('personalInfo');
  };

  const handleNavigateToCoursesForExamination = () => {
    setCurrentPage('coursesForExamination');
  };

  const handleNavigateToApplicationDownload = () => {
    setCurrentPage('applicationDownload');
  };

  const handleNavigateBack = () => {
    if (currentPage === 'applicationDownload') {
      setCurrentPage('coursesForExamination');
    } else if (currentPage === 'coursesForExamination') {
      setCurrentPage('personalInfo');
    } else if (currentPage === 'personalInfo') {
      setCurrentPage('examApplicationForm');
    } else if (currentPage === 'examApplicationForm') {
      setCurrentPage('examinationForm');
    } else if (currentPage === 'examinationForm') {
      setCurrentPage('formFillup');
    } else {
      setCurrentPage('formFillup');
    }
  };

  const handleMenuChange = (menu: MenuItem) => {
    setActiveMenu(menu);
    // Reset page view when switching menus
    if (menu === 'Form Fill-up') {
      setCurrentPage('formFillup');
    } else {
      setCurrentPage('home');
    }
  };

  const renderContent = () => {
    // Handle application download page navigation
    if (currentPage === 'applicationDownload') {
      return <ApplicationDownloadPage onBack={handleNavigateBack} />;
    }

    // Handle courses for examination page navigation
    if (currentPage === 'coursesForExamination') {
      return <CoursesForExaminationPage onBack={handleNavigateBack} onSubmit={handleNavigateToApplicationDownload} />;
    }

    // Handle personal info form page navigation
    if (currentPage === 'personalInfo') {
      return <PersonalInfoFormPage onBack={handleNavigateBack} onNext={handleNavigateToCoursesForExamination} />;
    }

    // Handle exam application form page navigation
    if (currentPage === 'examApplicationForm') {
      return <ExamApplicationFormPage onBack={handleNavigateBack} onNext={handleNavigateToPersonalInfo} />;
    }

    // Handle examination form page navigation
    if (currentPage === 'examinationForm') {
      return (
        <ExaminationFormPage
          onBack={handleNavigateBack}
          onApply={handleNavigateToExamApplicationForm}
        />
      );
    }

    // Handle form fillup page
    if (activeMenu === 'Form Fill-up') {
      return <FormFillupPage onNavigateToForm={handleNavigateToExaminationForm} />;
    }

    // Handle other menus
    switch (activeMenu) {
      case 'Home':
        return <HomePage />;
      case 'Payments':
        return <PlaceholderPage title="Payments" />;
      case 'Result':
        return <PlaceholderPage title="Result" />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-50 flex flex-col">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Container */}
      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <Sidebar activeMenu={activeMenu} onMenuChange={handleMenuChange} />

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-3 sm:p-4 md:p-8 flex items-center justify-center">
          <div className="w-full max-w-7xl">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

/**
 * Form Fill-up Page Component
 * Displays all examination forms with table and fill-up button
 */
import React from 'react';
import { FORM_FILLUP_DATA } from '../constants';

interface ExaminationForm {
  id: string;
  examination: string;
  examinationYear: string;
  studentType: string;
  lastEdit: string;
}

interface FormFillupPageProps {
  onNavigateToForm?: () => void;
}

// Mock data - replace with actual API call
const EXAMINATION_FORMS: ExaminationForm[] = [
  {
    id: '23589',
    examination: 'B.Sc. (Hons)',
    examinationYear: '2014',
    studentType: 'Regular',
    lastEdit: '2018-11-18 13:04:19',
  },
  {
    id: '23850',
    examination: 'B.Sc. (Hons)',
    examinationYear: '2023',
    studentType: 'Improvement',
    lastEdit: '2018-11-18 13:04:26',
  },
  {
    id: '23851',
    examination: 'B.Sc. (Hons)',
    examinationYear: '2023',
    studentType: 'Improvement',
    lastEdit: '2018-11-18 13:04:33',
  },
];

export const FormFillupPage: React.FC<FormFillupPageProps> = ({ onNavigateToForm }) => {
  const handleStartFormFillup = () => {
    onNavigateToForm?.();
  };

  return (
    <div className="w-full space-y-4 md:space-y-6">


      {/* Table Container */}
      <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Table Header Strip */}
        <div className="bg-blue-900 text-white px-4 md:px-6 py-2 md:py-3 hidden md:block">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-base md:text-lg">From Fill-Up Records</span>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm md:text-base">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-center font-semibold text-gray-700">ID</th>
                <th className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-center font-semibold text-gray-700">Examination</th>
                <th className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-center font-semibold text-gray-700">Exam Year</th>
                <th className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-center font-semibold text-gray-700">Exam Type</th>
                <th className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-center font-semibold text-gray-700">Last Edit</th>
                <th className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-center font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {EXAMINATION_FORMS.length > 0 ? (
                EXAMINATION_FORMS.map((form, index) => (
                  <tr
                    key={form.id}
                    className={`border-b border-gray-200 hover:bg-gray-50 transition ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-gray-900 font-medium text-center">{form.id}</td>
                    <td className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-gray-700 text-center">{form.examination}</td>
                    <td className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-gray-700 text-center">{form.examinationYear}</td>
                    <td className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-gray-700 text-center">{form.studentType}</td>
                    <td className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-gray-700 text-xs md:text-sm text-center">{form.lastEdit}</td>
                    <td className="px-2 sm:px-3 md:px-6 py-2 md:py-3 text-center">
                      <div className="flex justify-center gap-1 sm:gap-2 flex-wrap">
                        <button className="px-2 sm:px-3 py-1 sm:py-1.5 bg-gray-200 text-gray-700 rounded text-xs font-semibold hover:bg-gray-300 transition">
                          📥 Form
                        </button>
                        <button className="px-2 sm:px-3 py-1 sm:py-1.5 bg-blue-600 text-white rounded text-xs font-semibold hover:bg-blue-700 transition">
                          🔍 View
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-4 md:px-6 py-6 md:py-8 text-center text-gray-500 text-sm md:text-base">
                    No examination forms filled yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fill-Up New Form Button - Positioned below table, responsive */}
      <div className="flex justify-end">
        <button
          onClick={handleStartFormFillup}
          className="bg-blue-500 text-white px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-blue-700 transition shadow-md flex items-center gap-2 whitespace-nowrap"
        >
          ✚ Fill-Up New Form
        </button>
      </div>
    </div>
  );
};

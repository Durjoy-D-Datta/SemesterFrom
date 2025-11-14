/**
 * Examination Form Page Component
 * Displays available examinations for form fill-up
 */
import React, { useState } from 'react';

interface Examination {
  id: string;
  exam: string;
  examYear: string;
  academicYear: string;
  semester: string;
  formfillupStart: string;
  formfillupEnd: string;
  examDate: string;
  action: 'Already Applied' | 'Apply Now';
}

interface ExaminationFormPageProps {
  onBack?: () => void;
  onApply?: () => void;
}

// Mock data - replace with actual API call
const EXAMINATIONS: Examination[] = [
  {
    id: '1',
    exam: 'B.Sc. (Hons)',
    examYear: '2024',
    academicYear: '2nd Year',
    semester: '1st Semester',
    formfillupStart: '2018-02-12',
    formfillupEnd: '2014-03-10 - Without fine\n2014-02-26 With fine',
    examDate: '2014-13-28',
    action: 'Already Applied',
  },
  {
    id: '2',
    exam: 'B.Sc. (Hons)',
    examYear: '2024',
    academicYear: '2nd Year',
    semester: '2nd Semester',
    formfillupStart: '2018-10-11',
    formfillupEnd: '2018-03-15 - Without fine\n2018-04-20 With fine',
    examDate: '2014-12-28',
    action: 'Apply Now',
  },

];

export const ExaminationFormPage: React.FC<ExaminationFormPageProps> = ({ onBack, onApply }) => {
  const handleBack = () => {
    onBack?.();
  };

  const handleApply = (examId: string) => {
    onApply?.();
    console.log(`Apply clicked for exam: ${examId}`);
  };

  return (
    <div className="w-full space-y-4 md:space-y-6">
      {/* Header with Back Button */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-3 md:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Pharmacy - All Examinations
          </h1>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base">
            Below are the list of currently available examination for the Department
          </p>
        </div>
        <button
          onClick={handleBack}
          className="bg-blue-500 text-white px-3 sm:px-4 md:px-6 py-2 rounded-lg font-semibold text-xs sm:text-sm md:text-base hover:bg-blue-600 transition flex items-center gap-2 whitespace-nowrap"
        >
          ← Back
        </button>
      </div>

      {/* Table Container */}
      <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm md:text-base">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200">
                <th className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-center font-semibold text-gray-700">Exam</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-center font-semibold text-gray-700">Exam Year</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-center font-semibold text-gray-700">Academic Year</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-center font-semibold text-gray-700">Semester</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-center font-semibold text-gray-700">Formfillup Start</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-center font-semibold text-gray-700">Formfillup End</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-center font-semibold text-gray-700">Exam Date</th>
                <th className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-center font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {EXAMINATIONS.map((exam, index) => (
                <tr
                  key={exam.id}
                  className={`border-b border-gray-200 hover:bg-gray-50 transition ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  }`}
                >
                  <td className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-gray-900 font-medium text-center">{exam.exam}</td>
                  <td className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-gray-700 text-center">{exam.examYear}</td>
                  <td className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-gray-700 text-center">{exam.academicYear}</td>
                  <td className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-gray-700 text-center">{exam.semester}</td>
                  <td className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-gray-700 text-center">{exam.formfillupStart}</td>
                  <td className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-gray-700 whitespace-pre-line text-center text-xs md:text-sm">{exam.formfillupEnd}</td>
                  <td className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-gray-700 text-center">{exam.examDate}</td>
                  <td className="px-2 sm:px-3 md:px-4 py-2 md:py-3 text-center">
                    {exam.action === 'Already Applied' ? (
                      <span className="px-2 sm:px-3 py-1 bg-green-100 text-green-700 rounded font-semibold text-xs md:text-sm inline-flex items-center gap-1">
                        ✓ {exam.action}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleApply(exam.id)}
                        className="px-3 sm:px-4 py-1 sm:py-1.5 bg-blue-600 text-white rounded font-semibold text-xs md:text-sm hover:bg-blue-700 transition"
                      >
                        Apply Now
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

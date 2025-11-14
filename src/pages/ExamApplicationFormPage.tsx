/**
 * Exam Application Form Page Component
 * Displays the exam application form with exam information and previous exam details
 */
import React, { useState } from 'react';

interface ExamApplicationFormPageProps {
  onBack?: () => void;
  onNext?: () => void;
}

export const ExamApplicationFormPage: React.FC<ExamApplicationFormPageProps> = ({
  onBack,
  onNext,
}) => {
  const [formData, setFormData] = useState({
    studentType: 'Regular',
    attendedPreviously: true,
    previousYear: '2023',
  });

  const handleStudentTypeChange = (value: string) => {
    setFormData({ ...formData, studentType: value });
  };

  const handleAttendedPreviouslyChange = (value: boolean) => {
    setFormData({ ...formData, attendedPreviously: value });
  };

  const handleNext = () => {
    console.log('Next clicked with data:', formData);
    onNext?.();
  };

  return (
    <div className="w-full space-y-4 md:space-y-6">
      {/* Back Button */}
      <div className="flex justify-start">
        <button
          onClick={onBack}
          className="bg-blue-600 text-white px-3 sm:px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-semibold text-xs sm:text-sm md:text-base hover:bg-blue-700 transition flex items-center gap-2"
        >
          ← Back
        </button>
      </div>

      {/* Main Form Container */}
      <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Exam Information Section */}
        <div>
          {/* Section Header */}
          <div className="bg-blue-100 border-l-4 border-blue-600 px-4 md:px-6 py-3 md:py-4 flex items-center gap-3">
            <span className="text-xl md:text-2xl">ℹ️</span>
            <h2 className="text-lg md:text-xl font-bold text-gray-800">Exam Information</h2>
          </div>

          {/* Section Content */}
          <div className="p-4 md:p-6 space-y-4 md:space-y-5">
            {/* Exam Name */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Exam Name
              </label>
              <span className="text-gray-700 text-sm md:text-base">B.Sc. (Hons)</span>
            </div>

            {/* Exam Year */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Exam Year
              </label>
              <span className="text-gray-700 text-sm md:text-base">2024</span>
            </div>

            {/* Semester */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Semester
              </label>
              <span className="text-gray-700 text-sm md:text-base">Final Semester</span>
            </div>


            {/* Year of Examination */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Year of Examination
              </label>
              <span className="text-gray-700 text-sm md:text-base">2024</span>
            </div>

            {/* Student Type */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Student Type
              </label>
              <div className="flex flex-wrap gap-4 md:gap-6">
                {['Regular', '1st Re admission', '2nd Re admission'].map((type) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="studentType"
                      value={type}
                      checked={formData.studentType === type}
                      onChange={(e) => handleStudentTypeChange(e.target.value)}
                      className="w-4 h-4 cursor-pointer"
                    />
                    <span className="text-gray-700 text-xs sm:text-sm md:text-base">
                      {type}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Previous Exam Info Section */}
        <div className="border-t border-gray-200">
          {/* Section Header */}
          <div className="bg-blue-100 border-l-4 border-blue-600 px-4 md:px-6 py-3 md:py-4 flex items-center gap-3">
            <span className="text-xl md:text-2xl">ℹ️</span>
            <h2 className="text-lg md:text-xl font-bold text-gray-800">Previous Exam Info</h2>
          </div>

          {/* Section Content */}
          <div className="p-4 md:p-6 space-y-4 md:space-y-5">
            {/* Attended Previously */}
            <div className="flex flex-col md:flex-row md:items-start md:items-center gap-2 md:gap-4">
              <label className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Attended this exam previously?
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.attendedPreviously}
                    onChange={(e) => handleAttendedPreviouslyChange(e.target.checked)}
                    className="w-4 h-4 cursor-pointer"
                  />
                  <span className="text-gray-700 text-xs sm:text-sm md:text-base">
                    ✓ Yes, I have attended this exam previously
                  </span>
                </label>
              </div>
            </div>

            {/* Previous Year - Conditional */}
            {formData.attendedPreviously && (
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                <label
                  htmlFor="previousYear"
                  className="font-bold text-gray-800 text-sm md:text-base min-w-fit"
                >
                  Year
                </label>
                <input
                  id="previousYear"
                  type="text"
                  value={formData.previousYear}
                  onChange={(e) =>
                    setFormData({ ...formData, previousYear: e.target.value })
                  }
                  className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-40"
                  placeholder="Enter year"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Next Button */}
      <div className="flex justify-end pt-2 md:pt-4">
        <button
          onClick={handleNext}
          className="bg-blue-600 text-white px-6 sm:px-8 md:px-10 py-2.5 md:py-3 rounded-lg font-semibold text-sm md:text-base hover:bg-blue-700 transition shadow-md flex items-center gap-2 whitespace-nowrap"
        >
          Next 
        </button>
      </div>
    </div>
  );
};

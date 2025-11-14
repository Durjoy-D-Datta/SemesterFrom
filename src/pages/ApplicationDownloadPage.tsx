/**
 * Application Download Page Component
 * Displays exam details, personal details, and allows downloading the application
 */
import React from 'react';

interface ApplicationDownloadPageProps {
  onBack?: () => void;
}

export const ApplicationDownloadPage: React.FC<ApplicationDownloadPageProps> = ({ onBack }) => {
  const handleBack = () => {
    onBack?.();
  };

  const handleDelete = () => {
    console.log('Delete application');
  };

  const handleEdit = () => {
    console.log('Edit application');
  };

  const handleDownload = () => {
    console.log('Download application form');
  };

  return (
    <div className="w-full space-y-4 md:space-y-6">
      {/* Back Button */}
      <div className="flex justify-start">
        <button
          onClick={handleBack}
          className="bg-blue-600 text-white px-3 sm:px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-semibold text-xs sm:text-sm md:text-base hover:bg-blue-700 transition flex items-center gap-2"
        >
          ← Back
        </button>
      </div>

      {/* Main Container */}
      <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Action Buttons Section */}
        <div className="bg-blue-50 border-b-2 border-gray-200 px-4 md:px-6 py-4 md:py-5 flex flex-wrap gap-2 sm:gap-3 md:gap-4 justify-center sm:justify-start">
          <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded font-semibold text-xs sm:text-sm md:text-base transition flex items-center gap-1.5 whitespace-nowrap"
          >
            ✕ Delete
          </button>
          <button
            onClick={handleEdit}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded font-semibold text-xs sm:text-sm md:text-base transition flex items-center gap-1.5 whitespace-nowrap"
          >
            ✎ Edit
          </button>
          <button
            onClick={handleDownload}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-2.5 rounded font-semibold text-xs sm:text-sm md:text-base transition flex items-center gap-1.5 whitespace-nowrap"
          >
            ⬇ Download Form
          </button>
        </div>

        {/* Exam Details Section */}
        <div className="p-4 md:p-6 border-b-2 border-gray-200">
          <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Exam Details</h2>
          <div className="space-y-3">
            {/* Department */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Department
              </label>
              <span className="text-gray-600 text-sm md:text-base">Biochemistry & Molecular Biology</span>
            </div>

            {/* Exam Name */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Exam Name
              </label>
              <span className="text-gray-600 text-sm md:text-base">B.Sc. (Hons)</span>
            </div>

            {/* Academic Year */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Academic Year
              </label>
              <span className="text-gray-600 text-sm md:text-base">3rd</span>
            </div>

            {/* Semester */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Semester
              </label>
              <span className="text-gray-600 text-sm md:text-base">1st Semester</span>
            </div>


            {/* Year */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Examination Year
              </label>
              <span className="text-gray-600 text-sm md:text-base">2024</span>
            </div>

            {/* Student Type */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Student Type
              </label>
              <span className="text-gray-600 text-sm md:text-base">Regular</span>
            </div>

            {/* Previous Exam */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Previous Exam
              </label>
              <span className="text-gray-600 text-sm md:text-base">No</span>
            </div>

            {/* Previous Exam Year */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Previous Exam Year
              </label>
              <span className="text-gray-600 text-sm md:text-base">-</span>
            </div>
          </div>
        </div>

        {/* Personal Details Section */}
        <div className="p-4 md:p-6 border-b-2 border-gray-200">
          <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
    
            Personal Details
          </h2>
          <div className="space-y-3">
            {/* Student Name */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Student Name
              </label>
              <span className="text-gray-600 text-sm md:text-base">SAIMON AHOMED SHIHAB</span>
            </div>

            {/* Student Name in Bangla */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Name in Bangla
              </label>
              <span className="text-gray-600 text-sm md:text-base">সাইমন আহমেদ শিহাব</span>
            </div>

            {/* Mobile Number */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Mobile Number
              </label>
              <span className="text-gray-600 text-sm md:text-base">01716146012</span>
            </div>

            {/* Father Name */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Father Name
              </label>
              <span className="text-gray-600 text-sm md:text-base">MD. AHOMED ALI</span>
            </div>

            {/* Mother Name */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Mother Name
              </label>
              <span className="text-gray-600 text-sm md:text-base">NAZMA BEGUM</span>
            </div>

            {/* Birth Date */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Birth Date
              </label>
              <span className="text-gray-600 text-sm md:text-base">1998-05-15</span>
            </div>

            {/* Nationality */}
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                Nationality
              </label>
              <span className="text-gray-600 text-sm md:text-base">Bangladeshi</span>
            </div>
          </div>
        </div>

        {/* Address Details Section */}
        <div className="p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Address Details</h2>
          
          {/* Present Address */}
          <div className="mb-6">
            <h3 className="text-base md:text-lg font-bold text-gray-800 mb-3 pb-2 border-b-2 border-blue-200">
              Present Address
            </h3>
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                  Village/Street No
                </label>
                <span className="text-gray-600 text-sm md:text-base">Mirpur, Dhaka</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                  Post Code
                </label>
                <span className="text-gray-600 text-sm md:text-base">1205</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                  Upazila
                </label>
                <span className="text-gray-600 text-sm md:text-base">Mirpur</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                  District
                </label>
                <span className="text-gray-600 text-sm md:text-base">Dhaka</span>
              </div>
            </div>
          </div>

          {/* Permanent Address */}
          <div>
            <h3 className="text-base md:text-lg font-bold text-gray-800 mb-3 pb-2 border-b-2 border-blue-200">
              Permanent Address
            </h3>
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                  Village/Street No
                </label>
                <span className="text-gray-600 text-sm md:text-base">Badsha Pur, Jessore</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                  Post Code
                </label>
                <span className="text-gray-600 text-sm md:text-base">7400</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                  Upazila
                </label>
                <span className="text-gray-600 text-sm md:text-base">Jessore</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-4">
                <label className="font-bold text-gray-700 text-sm md:text-base min-w-fit sm:min-w-40">
                  District
                </label>
                <span className="text-gray-600 text-sm md:text-base">Jessore</span>
              </div>
            </div>
          </div>
        </div>

        {/* Course Details Section */}
        <div className="p-4 md:p-6 border-t-2 border-gray-200">
          <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Course Details</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 border-b-2 border-gray-300">
                  <th className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base font-bold text-gray-800">
                    Course Code
                  </th>
                  <th className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base font-bold text-gray-800">
                    Credit
                  </th>
                  <th className="px-2 sm:px-3 md:px-6 py-3 text-left text-xs sm:text-sm md:text-base font-bold text-gray-800">
                    Course Name
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 bg-white hover:bg-blue-50 transition">
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-800 font-semibold">
                    401
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-700">
                    4
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-left text-xs sm:text-sm md:text-base text-gray-700">
                    Molecular Biology & Genetic Engineering
                  </td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50 hover:bg-blue-50 transition">
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-800 font-semibold">
                    402
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-700">
                    4
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-left text-xs sm:text-sm md:text-base text-gray-700">
                    Advanced Metabolism
                  </td>
                </tr>
                <tr className="border-b border-gray-200 bg-white hover:bg-blue-50 transition">
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-800 font-semibold">
                    403
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-700">
                    4
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-left text-xs sm:text-sm md:text-base text-gray-700">
                    Biotechniques
                  </td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50 hover:bg-blue-50 transition">
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-800 font-semibold">
                    404
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-700">
                    2
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-left text-xs sm:text-sm md:text-base text-gray-700">
                    Industrial Biotechnology
                  </td>
                </tr>
                <tr className="border-b border-gray-200 bg-white hover:bg-blue-50 transition">
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-800 font-semibold">
                    405
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-700">
                    2
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-left text-xs sm:text-sm md:text-base text-gray-700">
                    Plant Biotechnology
                  </td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50 hover:bg-blue-50 transition">
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-800 font-semibold">
                    406
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-700">
                    4
                  </td>
                  <td className="px-2 sm:px-3 md:px-6 py-3 text-left text-xs sm:text-sm md:text-base text-gray-700">
                    Pharmaceutical Biochemistry
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Total Credits */}
          <div className="bg-blue-50 border-t-2 border-gray-200 px-4 md:px-6 py-3 md:py-4 mt-4 flex justify-end">
            <div className="text-base md:text-lg font-bold text-gray-800">
              Total Credits: <span className="text-blue-600">20</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


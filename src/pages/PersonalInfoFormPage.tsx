/**
 * Personal Information & Address Page Component
 * Displays student personal information and address details
 */
import React, { useState } from 'react';

interface PersonalInfoFormPageProps {
  onBack?: () => void;
  onNext?: () => void;
}

export const PersonalInfoFormPage: React.FC<PersonalInfoFormPageProps> = ({ onBack, onNext }) => {
  const [formData, setFormData] = useState({
    studentName: 'SAIMON AHOMED SHIHAB',
    studentNameBangla: '',
    mobileNumber: '01716146012',
    fatherName: 'MD. AHOMED ALI',
    motherName: 'NAZMA BEGUM',
    guardianName: 'MD. AHOMED ALI',
    birthDate: '1998-05-15',
    nationality: 'Bangladeshi',
    presentVillageStreet: '',
    presentPostCode: '',
    presentUpazila: '',
    presentDistrict: '',
    permanentVillageStreet: '',
    permanentPostCode: '',
    permanentUpazila: '',
    permanentDistrict: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleBack = () => {
    onBack?.();
  };

  const handleNext = () => {
    console.log('Form data:', formData);
    onNext?.();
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

      {/* Main Form Container */}
      <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Personal Information Section */}
        <div>
          {/* Section Header */}
          <div className="bg-blue-100 border-l-4 border-blue-600 px-4 md:px-6 py-3 md:py-4 flex items-center gap-3">
            <span className="text-xl md:text-2xl">👤</span>
            <h2 className="text-lg md:text-xl font-bold text-gray-800">Personal Information</h2>
          </div>

          {/* Section Content */}
          <div className="p-4 md:p-6 space-y-4 md:space-y-5">
            {/* Student Name */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label htmlFor="studentName" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Student Name
              </label>
              <input
                id="studentName"
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleInputChange}
                className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1 bg-gray-50 cursor-not-allowed"
                disabled
              />
            </div>

            {/* Student Name in Bangla */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label htmlFor="studentNameBangla" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Student Name (বাংলা)
              </label>
              <input
                id="studentNameBangla"
                type="text"
                name="studentNameBangla"
                value={formData.studentNameBangla}
                onChange={handleInputChange}
                placeholder="নাম লিখুন"
                className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1"
              />
            </div>

            {/* Mobile Number */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label htmlFor="mobileNumber" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Mobile Number
              </label>
              <input
                id="mobileNumber"
                type="text"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleInputChange}
                className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1 bg-gray-50 cursor-not-allowed"
                disabled
              />
            </div>

            {/* Father Name */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label htmlFor="fatherName" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Father Name
              </label>
              <input
                id="fatherName"
                type="text"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleInputChange}
                className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1 bg-gray-50 cursor-not-allowed"
                disabled
              />
            </div>

            {/* Mother Name */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label htmlFor="motherName" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Mother Name
              </label>
              <input
                id="motherName"
                type="text"
                name="motherName"
                value={formData.motherName}
                onChange={handleInputChange}
                className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1 bg-gray-50 cursor-not-allowed"
                disabled
              />
            </div>
                        {/* Guirdian Name */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label htmlFor="guardianName" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Guardian Name
              </label>
              <input
                id="guardianName"
                type="text"
                name="guardianName"
                value={formData.guardianName}
                onChange={handleInputChange}
                className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1 bg-gray-50 cursor-not-allowed"
                disabled
              />
            </div>

            {/* Birth Date */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label htmlFor="birthDate" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Birth Date
              </label>
              <input
                id="birthDate"
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleInputChange}
                className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1 bg-gray-50 cursor-not-allowed"
                disabled
              />
            </div>

            {/* Nationality */}
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
              <label htmlFor="nationality" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                Nationality
              </label>
              <input
                id="nationality"
                type="text"
                name="nationality"
                value={formData.nationality}
                onChange={handleInputChange}
                className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1 bg-gray-50 cursor-not-allowed"
                disabled
              />
            </div>
          </div>
        </div>

        {/* Address Section */}
        <div className="border-t border-gray-200">
          {/* Section Header */}
          <div className="bg-blue-100 border-l-4 border-blue-600 px-4 md:px-6 py-3 md:py-4 flex items-center gap-3">
            <span className="text-xl md:text-2xl">🏠</span>
            <h2 className="text-lg md:text-xl font-bold text-gray-800">Address Information</h2>
          </div>

          {/* Section Content */}
          <div className="p-4 md:p-6 space-y-6 md:space-y-8">
            {/* Present Address */}
            <div>
              <h3 className="text-base md:text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-200">
                Present Address
              </h3>
              <div className="space-y-4 md:space-y-5">
                {/* Village/Street No */}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <label htmlFor="presentVillageStreet" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                    Village/Street No
                  </label>
                  <input
                    id="presentVillageStreet"
                    type="text"
                    name="presentVillageStreet"
                    value={formData.presentVillageStreet}
                    onChange={handleInputChange}
                    placeholder="Enter village/street"
                    className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1"
                  />
                </div>

                {/* Post Code */}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <label htmlFor="presentPostCode" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                    Post Code
                  </label>
                  <input
                    id="presentPostCode"
                    type="text"
                    name="presentPostCode"
                    value={formData.presentPostCode}
                    onChange={handleInputChange}
                    placeholder="Enter post code"
                    className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1"
                  />
                </div>

                {/* Upazila */}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <label htmlFor="presentUpazila" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                    Upazila
                  </label>
                  <input
                    id="presentUpazila"
                    type="text"
                    name="presentUpazila"
                    value={formData.presentUpazila}
                    onChange={handleInputChange}
                    placeholder="Enter upazila"
                    className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1"
                  />
                </div>

                {/* District */}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <label htmlFor="presentDistrict" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                    District
                  </label>
                  <input
                    id="presentDistrict"
                    type="text"
                    name="presentDistrict"
                    value={formData.presentDistrict}
                    onChange={handleInputChange}
                    placeholder="Enter district"
                    className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1"
                  />
                </div>
              </div>
            </div>

            {/* Permanent Address */}
            <div>
              <h3 className="text-base md:text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-200">
                Permanent Address
              </h3>
              <div className="space-y-4 md:space-y-5">
                {/* Village/Street No */}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <label htmlFor="permanentVillageStreet" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                    Village/Street No
                  </label>
                  <input
                    id="permanentVillageStreet"
                    type="text"
                    name="permanentVillageStreet"
                    value={formData.permanentVillageStreet}
                    onChange={handleInputChange}
                    placeholder="Enter village/street"
                    className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1"
                  />
                </div>

                {/* Post Code */}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <label htmlFor="permanentPostCode" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                    Post Code
                  </label>
                  <input
                    id="permanentPostCode"
                    type="text"
                    name="permanentPostCode"
                    value={formData.permanentPostCode}
                    onChange={handleInputChange}
                    placeholder="Enter post code"
                    className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1"
                  />
                </div>

                {/* Upazila */}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <label htmlFor="permanentUpazila" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                    Upazila
                  </label>
                  <input
                    id="permanentUpazila"
                    type="text"
                    name="permanentUpazila"
                    value={formData.permanentUpazila}
                    onChange={handleInputChange}
                    placeholder="Enter upazila"
                    className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1"
                  />
                </div>

                {/* District */}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <label htmlFor="permanentDistrict" className="font-bold text-gray-800 text-sm md:text-base min-w-fit">
                    District
                  </label>
                  <input
                    id="permanentDistrict"
                    type="text"
                    name="permanentDistrict"
                    value={formData.permanentDistrict}
                    onChange={handleInputChange}
                    placeholder="Enter district"
                    className="border border-gray-300 rounded px-3 md:px-4 py-2 text-xs sm:text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:flex-1"
                  />
                </div>
              </div>
            </div>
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

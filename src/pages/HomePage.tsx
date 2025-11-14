/**
 * Home Page Component
 * Displays student primary information card
 */
import React from 'react';
import { StudentInfoRow } from '../components/StudentInfoRow';
import { STUDENT_DATA } from '../constants';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header Strip */}
        <div className="bg-blue-900 text-white px-6 py-4 flex items-center gap-3">
          {/* <span className="text-xl">ℹ️</span> */}
          <span className="font-semibold text-lg">Primary Information</span>
        </div>

        {/* Card Body */}
        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Photo Placeholder */}
            <div className="flex-shrink-0 flex justify-center md:justify-start">
              <div className="w-24 h-32 bg-gray-300 rounded-lg flex items-center justify-center text-gray-600 font-medium">
                Photo
              </div>
            </div>

            {/* Student Information */}
            <div className="flex-1">
              {/* Name */}
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                {STUDENT_DATA.name}
              </h2>

              {/* Info Table */}
              <div className="space-y-0">
                <StudentInfoRow label="Department" value={STUDENT_DATA.department} />
                <StudentInfoRow label="Program" value={STUDENT_DATA.program} />
                <StudentInfoRow label="Reg No" value={STUDENT_DATA.regNo} />
                <StudentInfoRow label="Class Roll" value={STUDENT_DATA.classRoll} />
                <StudentInfoRow label="Session" value={STUDENT_DATA.session} />
                <StudentInfoRow label="Phone" value={STUDENT_DATA.phone} isLast />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

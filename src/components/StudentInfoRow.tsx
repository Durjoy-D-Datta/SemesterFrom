/**
 * Student Info Row Component
 * Displays a single row of student information with label and value
 */
import React from 'react';
import { StudentInfoRowProps } from '../types';

export const StudentInfoRow: React.FC<StudentInfoRowProps> = ({ label, value, isLast = false }) => {
  return (
    <>
      <div className="grid grid-cols-2 gap-4 py-3">
        <span className="text-gray-700 font-medium">{label}</span>
        <span className="text-gray-900">{value}</span>
      </div>
      {!isLast && <div className="border-b border-gray-200" />}
    </>
  );
};

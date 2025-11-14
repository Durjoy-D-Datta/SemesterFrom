/**
 * Courses For Examination Page Component
 * Displays available courses for examination and allows student to manage course selection
 */
import React, { useState } from 'react';

interface Course {
  id: string;
  code: string;
  credit: number;
  name: string;
}

interface CoursesForExaminationPageProps {
  onBack?: () => void;
  onSubmit?: () => void;
}

export const CoursesForExaminationPage: React.FC<CoursesForExaminationPageProps> = ({
  onBack,
  onSubmit,
}) => {
  const initialCourses: Course[] = [
    { id: '1', code: '401', credit: 4, name: 'Molecular Biology & Genetic Engineering' },
    { id: '2', code: '402', credit: 4, name: 'Advanced Metabolism' },
    { id: '3', code: '403', credit: 4, name: 'Biotechniques' },
    { id: '4', code: '404', credit: 2, name: 'Industrial Biotechnology' },
    { id: '5', code: '405', credit: 2, name: 'Plant Biotechnology' },
    { id: '6', code: '406', credit: 4, name: 'Pharmaceutical Biochemistry' },
  ];

  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [deletedCourses, setDeletedCourses] = useState<Course[]>([]);

  const handleDeleteCourse = (id: string) => {
    const courseToDelete = courses.find((course) => course.id === id);
    if (courseToDelete) {
      setDeletedCourses([...deletedCourses, courseToDelete]);
      setCourses(courses.filter((course) => course.id !== id));
    }
  };

  const handleUndoDelete = () => {
    if (deletedCourses.length > 0) {
      const lastDeleted = deletedCourses[deletedCourses.length - 1];
      setCourses([...courses, lastDeleted]);
      setDeletedCourses(deletedCourses.slice(0, -1));
    }
  };

  const handleBack = () => {
    onBack?.();
  };

  const handleSubmit = () => {
    console.log('Submitted courses:', courses);
    onSubmit?.();
  };

  const totalCredits = courses.reduce((sum, course) => sum + course.credit, 0);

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
        {/* Header Section */}
        <div className="bg-blue-100 border-l-4 border-blue-600 px-4 md:px-6 py-3 md:py-4 flex items-center gap-3">
          <span className="text-xl md:text-2xl">📚</span>
          <div>
            <h2 className="text-lg md:text-xl font-bold text-gray-800">Courses For Examination</h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Available courses for B.Sc. Hons - 2nd year 1st Semester
            </p>
          </div>
        </div>

        {/* Table Section */}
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
                <th className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base font-bold text-gray-800">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {courses.length > 0 ? (
                courses.map((course, index) => (
                  <tr
                    key={course.id}
                    className={`border-b border-gray-200 hover:bg-blue-50 transition ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-800 font-semibold">
                      {course.code}
                    </td>
                    <td className="px-2 sm:px-3 md:px-6 py-3 text-center text-xs sm:text-sm md:text-base text-gray-700">
                      {course.credit}
                    </td>
                    <td className="px-2 sm:px-3 md:px-6 py-3 text-left text-xs sm:text-sm md:text-base text-gray-700">
                      {course.name}
                    </td>
                    <td className="px-2 sm:px-3 md:px-6 py-3 text-center">
                      <button
                        onClick={() => handleDeleteCourse(course.id)}
                        className="bg-red-500 hover:bg-red-600 text-white p-1.5 sm:p-2 transition flex items-center justify-center mx-auto"
                        title="Delete course"
                      >
                        <span className="text-xs sm:text-sm md:text-base font-bold">✕</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-4 md:px-6 py-8 text-center text-gray-500 text-sm md:text-base">
                    No courses selected yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Total Credits Section */}
        {courses.length > 0 && (
          <div className="bg-blue-50 border-t-2 border-gray-200 px-4 md:px-6 py-3 md:py-4">
            <div className="flex justify-end">
              <div className="text-base md:text-lg font-bold text-gray-800">
                Total Credits: <span className="text-blue-600">{totalCredits}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <div className="flex justify-between items-center pt-2 md:pt-4">
        <button
          onClick={handleUndoDelete}
          disabled={deletedCourses.length === 0}
          className={`px-4 sm:px-6 md:px-8 py-2 md:py-2.5 rounded-lg font-semibold text-xs sm:text-sm md:text-base transition shadow-md flex items-center gap-2 whitespace-nowrap ${
            deletedCourses.length === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-yellow-500 text-white hover:bg-yellow-600'
          }`}
        >
          ↶ Undo
        </button>
        <button
          onClick={handleSubmit}
          disabled={courses.length === 0}
          className={`px-6 sm:px-8 md:px-10 py-2.5 md:py-3 rounded-lg font-semibold text-sm md:text-base transition shadow-md flex items-center gap-2 whitespace-nowrap ${
            courses.length === 0
              ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-700'
          }`}
        >
          Submit Form
        </button>
      </div>
    </div>
  );
};

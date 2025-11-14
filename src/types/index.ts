/**
 * Type definitions for the PUST Portal application
 */

export type MenuItem = 'Home' | 'Form Fill-up' | 'Payments' | 'Result';

export interface StudentInfo {
  name: string;
  department: string;
  program: string;
  regNo: string;
  classRoll: string;
  session: string;
  phone: string;
}

export interface StudentInfoRowProps {
  label: string;
  value: string;
  isLast?: boolean;
}

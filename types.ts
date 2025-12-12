export type Language = 'en' | 'uz' | 'ru';

export interface Student {
  id: number;
  name: string;
  course: string;
  status: 'Active' | 'Inactive' | 'Pending';
  paymentStatus: 'Paid' | 'Unpaid';
  joinDate: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
  studentsCount: number;
}

export interface NavItem {
  id: string;
  label: string;
  icon: any;
}

export type ViewState = 'dashboard' | 'students' | 'courses' | 'ai-assistant';

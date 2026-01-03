export type EnrollmentStatus = 'ENROLLED' | 'COMPLETED' | 'DROPPED';

export interface EnrollmentDTO {
  id: number;
  studentId: number;
  studentName: string;
  courseId: number;
  courseName: string;
  semester: string;
  status: EnrollmentStatus;
  grade?: number | null;
}

export interface SaveEnrollmentDTO {
  studentId: number;
  courseId: number;
  semester: string;
  status: EnrollmentStatus;
}

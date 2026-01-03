export type AttendanceStatus = 'PRESENT' | 'LATE' | 'ABSENT' | 'EXCUSED';

export interface AttendanceDTO {
  id: number;
  studentId: number;
  studentName: string;
  lessonId: number;
  status: AttendanceStatus;
  note?: string | null;
}

export interface SaveAttendanceDTO {
  studentId: number;
  lessonId: number;
  status: AttendanceStatus;
  note?: string | null;
}

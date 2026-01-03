export type LessonType = 'LECTURE' | 'PRACTICE' | 'EXAM' | 'CONSULTATION';

export interface LessonDTO {
  id: number;
  courseId: number;
  courseName: string;

  teacherId?: number | null;
  teacherName?: string | null;

  classroomId?: number | null;
  classroomCode?: string | null;

  type: LessonType;
  startTime: string;
  endTime: string;
  topic?: string | null;
}

export interface SaveLessonDTO {
  courseId: number;
  teacherId?: number | null;
  classroomId?: number | null;
  type: LessonType;
  startTime: string;
  endTime: string;
  topic?: string | null;
}

export interface CourseDTO {
  id: number;
  name: string;
  archived: boolean;

  teacherId?: number | null;
  teacherName?: string | null;

  departmentId?: number | null;
  departmentCode?: string | null;
  departmentName?: string | null;
}

export interface SaveCourseDTO {
  id?: number | null;
  name: string;
  archived?: boolean | null;
  teacherId?: number | null;
  departmentId?: number | null;
}

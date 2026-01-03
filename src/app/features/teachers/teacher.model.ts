export interface TeacherDTO {
  id: number;
  name: string;
  email: string;
  office?: string | null;
  departmentId?: number | null;
  departmentCode?: string | null;
  departmentName?: string | null;
}

export interface SaveTeacherDTO {
  id?: number | null;
  name: string;
  email: string;
  office?: string | null;
  departmentId?: number | null;
}

import { Routes } from '@angular/router';
import { ShellComponent } from './shell/shell.component';

import { CoursesPageComponent } from './features/courses/courses-page.component';
import { StudentsPageComponent } from './features/students/students-page.component';
import { TeachersPageComponent } from './features/teachers/teachers-page.component';
import { DepartmentsPageComponent } from './features/departments/departments-page.component';
import { ClassroomsPageComponent } from './features/classrooms/classrooms-page.component';
import { LessonsPageComponent } from './features/lessons/lessons-page.component';
import { EnrollmentsPageComponent } from './features/enrollments/enrollments-page.component';
import { AttendancesPageComponent } from './features/attendances/attendances-page.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'courses' },
      { path: 'courses', component: CoursesPageComponent },
      { path: 'students', component: StudentsPageComponent },
      { path: 'teachers', component: TeachersPageComponent },
      { path: 'departments', component: DepartmentsPageComponent },
      { path: 'classrooms', component: ClassroomsPageComponent },
      { path: 'lessons', component: LessonsPageComponent },
      { path: 'enrollments', component: EnrollmentsPageComponent },
      { path: 'attendances', component: AttendancesPageComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];

import { Injectable } from '@angular/core';
import { CrudService } from '../../core/crud.service';
import { CourseDTO, SaveCourseDTO } from './course.model';

@Injectable({ providedIn: 'root' })
export class CoursesApi extends CrudService<CourseDTO, SaveCourseDTO> {
  constructor() {
    super('courses');
  }
}

import { Injectable } from '@angular/core';
import { CrudService } from '../../core/crud.service';
import { StudentDTO, SaveStudentDTO } from './student.model';

@Injectable({ providedIn: 'root' })
export class StudentsApi extends CrudService<StudentDTO, SaveStudentDTO> {
  constructor() { super('students'); }
}

import { Injectable } from '@angular/core';
import { CrudService } from '../../core/crud.service';
import { TeacherDTO, SaveTeacherDTO } from './teacher.model';

@Injectable({ providedIn: 'root' })
export class TeachersApi extends CrudService<TeacherDTO, SaveTeacherDTO> {
  constructor() { super('teachers'); }
}

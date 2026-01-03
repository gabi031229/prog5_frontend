import { Injectable } from '@angular/core';
import { CrudService } from '../../core/crud.service';
import { ClassroomDTO, SaveClassroomDTO } from './classroom.model';

@Injectable({ providedIn: 'root' })
export class ClassroomsApi extends CrudService<ClassroomDTO, SaveClassroomDTO> {
  constructor() { super('classrooms'); }
}

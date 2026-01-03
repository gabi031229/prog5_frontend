import { Injectable } from '@angular/core';
import { CrudService } from '../../core/crud.service';
import { DepartmentDTO, SaveDepartmentDTO } from './department.model';

@Injectable({ providedIn: 'root' })
export class DepartmentsApi extends CrudService<DepartmentDTO, SaveDepartmentDTO> {
  constructor() { super('departments'); }
}

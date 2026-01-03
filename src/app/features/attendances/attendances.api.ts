import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { AttendanceDTO, SaveAttendanceDTO } from './attendance.model';

@Injectable({ providedIn: 'root' })
export class AttendancesApi {
  constructor(private http: HttpClient) {}

  list(): Observable<AttendanceDTO[]> {
    return this.http.get<AttendanceDTO[]>(`${environment.apiBase}/attendances`);
  }

  upsert(payload: SaveAttendanceDTO): Observable<AttendanceDTO> {
    return this.http.post<AttendanceDTO>(`${environment.apiBase}/attendances`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiBase}/attendances/${id}`);
  }
}

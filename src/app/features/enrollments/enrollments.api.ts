import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { EnrollmentDTO, SaveEnrollmentDTO } from './enrollment.model';

@Injectable({ providedIn: 'root' })
export class EnrollmentsApi {
  constructor(private http: HttpClient) {}

  list(): Observable<EnrollmentDTO[]> {
    return this.http.get<EnrollmentDTO[]>(`${environment.apiBase}/enrollments`);
  }

  create(payload: SaveEnrollmentDTO): Observable<EnrollmentDTO> {
    return this.http.post<EnrollmentDTO>(`${environment.apiBase}/enrollments`, payload);
  }

  setGrade(id: number, grade: number | null): Observable<EnrollmentDTO> {
    return this.http.put<EnrollmentDTO>(`${environment.apiBase}/enrollments/${id}/grade`, { grade });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiBase}/enrollments/${id}`);
  }
}

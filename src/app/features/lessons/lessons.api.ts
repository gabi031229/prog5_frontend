import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { LessonDTO, SaveLessonDTO } from './lesson.model';

@Injectable({ providedIn: 'root' })
export class LessonsApi {
  constructor(private http: HttpClient) {}

  list(): Observable<LessonDTO[]> {
    return this.http.get<LessonDTO[]>(`${environment.apiBase}/lessons`);
  }

  create(payload: SaveLessonDTO): Observable<LessonDTO> {
    return this.http.post<LessonDTO>(`${environment.apiBase}/lessons`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiBase}/lessons/${id}`);
  }
}

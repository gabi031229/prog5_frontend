import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

export class CrudService<TDto, TSave> {
  protected http = inject(HttpClient);

  constructor(private readonly resourcePath: string) {}

  list(): Observable<TDto[]> {
    return this.http.get<TDto[]>(`${environment.apiBase}/${this.resourcePath}`);
  }

  load(id: number): Observable<TDto> {
    return this.http.get<TDto>(`${environment.apiBase}/${this.resourcePath}/${id}`);
  }

  create(payload: TSave): Observable<TDto> {
    return this.http.post<TDto>(`${environment.apiBase}/${this.resourcePath}`, payload);
  }

  update(id: number, payload: TSave): Observable<TDto> {
    return this.http.put<TDto>(`${environment.apiBase}/${this.resourcePath}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiBase}/${this.resourcePath}/${id}`);
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { EntityTableComponent, ColumnDef } from '../../shared/entity-table/entity-table.component';
import { CoursesApi } from './courses.api';
import { CourseDTO, SaveCourseDTO } from './course.model';
import { CourseDialogComponent } from './course-dialog.component';

@Component({
  selector: 'app-courses-page',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatProgressBarModule,
    EntityTableComponent
  ],
  template: `
    <div class="header">
      <h1>Courses</h1>
      <button mat-flat-button color="primary" (click)="create()">New course</button>
    </div>

    <mat-progress-bar *ngIf="loading" mode="indeterminate"></mat-progress-bar>

    <app-entity-table
      [rows]="rows"
      [columns]="columns"
      (edit)="edit($event)"
      (remove)="remove($event)"
    />
  `,
  styles: [`
    .header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    h1 { margin: 0; font-size: 22px; }
  `]
})
export class CoursesPageComponent {
  rows: CourseDTO[] = [];
  loading = false;

  columns: ColumnDef<CourseDTO>[] = [
    { key: 'id', header: 'ID', cell: (r) => String(r.id) },
    { key: 'name', header: 'Name', cell: (r) => r.name },
    { key: 'archived', header: 'Archived', cell: (r) => r.archived ? 'Yes' : 'No' },
    { key: 'teacher', header: 'Teacher', cell: (r) => r.teacherName ?? '-' },
    { key: 'dept', header: 'Department', cell: (r) => r.departmentCode ?? '-' }
  ];

  constructor(private api: CoursesApi, private dialog: MatDialog) {
    this.reload();
  }

  reload() {
    this.loading = true;
    this.api.list().pipe(finalize(() => (this.loading = false))).subscribe(rows => this.rows = rows);
  }

  create() {
    const ref = this.dialog.open(CourseDialogComponent, { width: '560px', data: null });
    ref.afterClosed().subscribe((payload: SaveCourseDTO | undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.create(payload).pipe(finalize(() => (this.loading = false))).subscribe(() => this.reload());
    });
  }

  edit(row: CourseDTO) {
    const ref = this.dialog.open(CourseDialogComponent, { width: '560px', data: { course: row } });
    ref.afterClosed().subscribe((payload: SaveCourseDTO | undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.update(row.id, payload).pipe(finalize(() => (this.loading = false))).subscribe(() => this.reload());
    });
  }

  remove(row: CourseDTO) {
    if (!confirm(`Delete course "${row.name}"?`)) return;
    this.loading = true;
    this.api.delete(row.id).pipe(finalize(() => (this.loading = false))).subscribe(() => this.reload());
  }
}

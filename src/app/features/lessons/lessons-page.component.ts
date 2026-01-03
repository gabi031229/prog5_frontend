import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { EntityTableComponent, ColumnDef } from '../../shared/entity-table/entity-table.component';
import { LessonsApi } from './lessons.api';
import { LessonDTO, SaveLessonDTO } from './lesson.model';
import { LessonDialogComponent } from './lesson-dialog.component';

@Component({
  selector: 'app-lessons-page',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatProgressBarModule, EntityTableComponent],
  template: `
    <div class="header">
      <h1>Lessons</h1>
      <button mat-flat-button color="primary" (click)="create()">New lesson</button>
    </div>

    <mat-progress-bar *ngIf="loading" mode="indeterminate"></mat-progress-bar>

    <app-entity-table [rows]="rows" [columns]="columns" (edit)="noop()" (remove)="remove($event)" />
  `,
  styles: [`.header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;} h1{margin:0;font-size:22px;}`]
})
export class LessonsPageComponent {
  rows: LessonDTO[] = [];
  loading = false;

  columns: ColumnDef<LessonDTO>[] = [
    { key: 'id', header: 'ID', cell: r => String(r.id) },
    { key: 'course', header: 'Course', cell: r => r.courseName },
    { key: 'type', header: 'Type', cell: r => r.type },
    { key: 'start', header: 'Start', cell: r => r.startTime },
    { key: 'room', header: 'Room', cell: r => r.classroomCode ?? '-' }
  ];

  constructor(private api: LessonsApi, private dialog: MatDialog) { this.reload(); }

  noop() { /* no edit endpoint for lessons in backend */ }

  reload() {
    this.loading = true;
    this.api.list().pipe(finalize(() => this.loading = false)).subscribe(rows => this.rows = rows);
  }

  create() {
    const ref = this.dialog.open(LessonDialogComponent, { width: '680px' });
    ref.afterClosed().subscribe((payload: SaveLessonDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.create(payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  remove(row: LessonDTO) {
    if (!confirm(`Delete lesson #${row.id}?`)) return;
    this.loading = true;
    this.api.delete(row.id).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
  }
}

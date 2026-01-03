import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { EntityTableComponent, ColumnDef } from '../../shared/entity-table/entity-table.component';
import { AttendancesApi } from './attendances.api';
import { AttendanceDTO, SaveAttendanceDTO } from './attendance.model';
import { AttendanceDialogComponent } from './attendance-dialog.component';

@Component({
  selector: 'app-attendances-page',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatProgressBarModule, EntityTableComponent],
  template: `
    <div class="header">
      <h1>Attendances</h1>
      <button mat-flat-button color="primary" (click)="upsert()">Upsert attendance</button>
    </div>

    <mat-progress-bar *ngIf="loading" mode="indeterminate"></mat-progress-bar>

    <app-entity-table [rows]="rows" [columns]="columns" (edit)="noop()" (remove)="remove($event)" />
  `,
  styles: [`.header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;} h1{margin:0;font-size:22px;}`]
})
export class AttendancesPageComponent {
  rows: AttendanceDTO[] = [];
  loading = false;

  columns: ColumnDef<AttendanceDTO>[] = [
    { key: 'id', header: 'ID', cell: r => String(r.id) },
    { key: 'student', header: 'Student', cell: r => r.studentName },
    { key: 'lesson', header: 'Lesson ID', cell: r => String(r.lessonId) },
    { key: 'status', header: 'Status', cell: r => r.status },
    { key: 'note', header: 'Note', cell: r => r.note ?? '-' }
  ];

  constructor(private api: AttendancesApi, private dialog: MatDialog) { this.reload(); }

  noop() { /* no edit here */ }

  reload() {
    this.loading = true;
    this.api.list().pipe(finalize(() => this.loading = false)).subscribe(rows => this.rows = rows);
  }

  upsert() {
    const ref = this.dialog.open(AttendanceDialogComponent, { width: '680px' });
    ref.afterClosed().subscribe((payload: SaveAttendanceDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.upsert(payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  remove(row: AttendanceDTO) {
    if (!confirm(`Delete attendance #${row.id}?`)) return;
    this.loading = true;
    this.api.delete(row.id).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
  }
}

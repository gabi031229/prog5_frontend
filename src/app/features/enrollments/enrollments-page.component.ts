import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { EntityTableComponent, ColumnDef } from '../../shared/entity-table/entity-table.component';
import { EnrollmentsApi } from './enrollments.api';
import { EnrollmentDTO, SaveEnrollmentDTO } from './enrollment.model';
import { EnrollmentDialogComponent } from './enrollment-dialog.component';
import { GradeDialogComponent } from './grade-dialog.component';

@Component({
  selector: 'app-enrollments-page',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatProgressBarModule, EntityTableComponent],
  template: `
    <div class="header">
      <h1>Enrollments</h1>
      <button mat-flat-button color="primary" (click)="create()">New enrollment</button>
      <button mat-stroked-button (click)="setGradeSelected()" [disabled]="!selected">Set grade</button>
    </div>

    <mat-progress-bar *ngIf="loading" mode="indeterminate"></mat-progress-bar>

    <table class="hint-table">
      <tr><td><b>Tip:</b></td><td>Kattints egy sorra, hogy kijelöld. Utána “Set grade”.</td></tr>
    </table>

    <app-entity-table
      [rows]="rows"
      [columns]="columns"
      (edit)="select($event)"
      (remove)="remove($event)"
    />
  `,
  styles: [`
    .header{display:flex;align-items:center;gap:12px;margin-bottom:12px;}
    h1{margin:0;font-size:22px;flex:1;}
    .hint-table{opacity:.75;font-size:12px;margin:8px 0 12px;}
  `]
})
export class EnrollmentsPageComponent {
  rows: EnrollmentDTO[] = [];
  loading = false;
  selected: EnrollmentDTO | null = null;

  columns: ColumnDef<EnrollmentDTO>[] = [
    { key: 'id', header: 'ID', cell: r => String(r.id) },
    { key: 'student', header: 'Student', cell: r => r.studentName },
    { key: 'course', header: 'Course', cell: r => r.courseName },
    { key: 'semester', header: 'Semester', cell: r => r.semester },
    { key: 'status', header: 'Status', cell: r => r.status },
    { key: 'grade', header: 'Grade', cell: r => r.grade == null ? '-' : String(r.grade) }
  ];

  constructor(private api: EnrollmentsApi, private dialog: MatDialog) { this.reload(); }

  reload() {
    this.loading = true;
    this.api.list().pipe(finalize(() => this.loading = false)).subscribe(rows => this.rows = rows);
  }

  select(row: EnrollmentDTO) { this.selected = row; }

  create() {
    const ref = this.dialog.open(EnrollmentDialogComponent, { width: '680px' });
    ref.afterClosed().subscribe((payload: SaveEnrollmentDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.create(payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  setGradeSelected() {
    if (!this.selected) return;
    const ref = this.dialog.open(GradeDialogComponent, { width: '420px', data: { grade: this.selected.grade ?? null } });
    ref.afterClosed().subscribe((grade: number|null|undefined) => {
      if (grade === undefined) return;
      this.loading = true;
      this.api.setGrade(this.selected!.id, grade).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  remove(row: EnrollmentDTO) {
    if (!confirm(`Delete enrollment #${row.id}?`)) return;
    this.loading = true;
    this.api.delete(row.id).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
  }
}

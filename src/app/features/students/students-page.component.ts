import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { EntityTableComponent, ColumnDef } from '../../shared/entity-table/entity-table.component';
import { StudentsApi } from './students.api';
import { StudentDTO, SaveStudentDTO } from './student.model';
import { StudentDialogComponent } from './student-dialog.component';

@Component({
  selector: 'app-students-page',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatProgressBarModule, EntityTableComponent],
  template: `
    <div class="header">
      <h1>Students</h1>
      <button mat-flat-button color="primary" (click)="create()">New student</button>
    </div>

    <mat-progress-bar *ngIf="loading" mode="indeterminate"></mat-progress-bar>

    <app-entity-table [rows]="rows" [columns]="columns" (edit)="edit($event)" (remove)="remove($event)" />
  `,
  styles: [`.header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;} h1{margin:0;font-size:22px;}`]
})
export class StudentsPageComponent {
  rows: StudentDTO[] = [];
  loading = false;

  columns: ColumnDef<StudentDTO>[] = [
    { key: 'id', header: 'ID', cell: r => String(r.id) },
    { key: 'name', header: 'Name', cell: r => r.name },
    { key: 'email', header: 'Email', cell: r => r.email }
  ];

  constructor(private api: StudentsApi, private dialog: MatDialog) { this.reload(); }

  reload() {
    this.loading = true;
    this.api.list().pipe(finalize(() => this.loading = false)).subscribe(rows => this.rows = rows);
  }

  create() {
    const ref = this.dialog.open(StudentDialogComponent, { width: '520px', data: null });
    ref.afterClosed().subscribe((payload: SaveStudentDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.create(payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  edit(row: StudentDTO) {
    const ref = this.dialog.open(StudentDialogComponent, { width: '520px', data: { student: row } });
    ref.afterClosed().subscribe((payload: SaveStudentDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.update(row.id, payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  remove(row: StudentDTO) {
    if (!confirm(`Delete student "${row.name}"?`)) return;
    this.loading = true;
    this.api.delete(row.id).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
  }
}

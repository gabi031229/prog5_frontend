import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { EntityTableComponent, ColumnDef } from '../../shared/entity-table/entity-table.component';
import { TeachersApi } from './teachers.api';
import { TeacherDTO, SaveTeacherDTO } from './teacher.model';
import { TeacherDialogComponent } from './teacher-dialog.component';

@Component({
  selector: 'app-teachers-page',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatProgressBarModule, EntityTableComponent],
  template: `
    <div class="header">
      <h1>Teachers</h1>
      <button mat-flat-button color="primary" (click)="create()">New teacher</button>
    </div>

    <mat-progress-bar *ngIf="loading" mode="indeterminate"></mat-progress-bar>

    <app-entity-table [rows]="rows" [columns]="columns" (edit)="edit($event)" (remove)="remove($event)" />
  `,
  styles: [`.header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;} h1{margin:0;font-size:22px;}`]
})
export class TeachersPageComponent {
  rows: TeacherDTO[] = [];
  loading = false;

  columns: ColumnDef<TeacherDTO>[] = [
    { key: 'id', header: 'ID', cell: r => String(r.id) },
    { key: 'name', header: 'Name', cell: r => r.name },
    { key: 'email', header: 'Email', cell: r => r.email },
    { key: 'office', header: 'Office', cell: r => r.office ?? '-' },
    { key: 'dept', header: 'Department', cell: r => r.departmentCode ?? '-' }
  ];

  constructor(private api: TeachersApi, private dialog: MatDialog) { this.reload(); }

  reload() {
    this.loading = true;
    this.api.list().pipe(finalize(() => this.loading = false)).subscribe(rows => this.rows = rows);
  }

  create() {
    const ref = this.dialog.open(TeacherDialogComponent, { width: '520px', data: null });
    ref.afterClosed().subscribe((payload: SaveTeacherDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.create(payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  edit(row: TeacherDTO) {
    const ref = this.dialog.open(TeacherDialogComponent, { width: '520px', data: { teacher: row } });
    ref.afterClosed().subscribe((payload: SaveTeacherDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.update(row.id, payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  remove(row: TeacherDTO) {
    if (!confirm(`Delete teacher "${row.name}"?`)) return;
    this.loading = true;
    this.api.delete(row.id).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
  }
}

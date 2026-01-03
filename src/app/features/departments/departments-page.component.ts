import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { EntityTableComponent, ColumnDef } from '../../shared/entity-table/entity-table.component';
import { DepartmentsApi } from './departments.api';
import { DepartmentDTO, SaveDepartmentDTO } from './department.model';
import { DepartmentDialogComponent } from './department-dialog.component';

@Component({
  selector: 'app-departments-page',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatProgressBarModule, EntityTableComponent],
  template: `
    <div class="header">
      <h1>Departments</h1>
      <button mat-flat-button color="primary" (click)="create()">New department</button>
    </div>

    <mat-progress-bar *ngIf="loading" mode="indeterminate"></mat-progress-bar>

    <app-entity-table [rows]="rows" [columns]="columns" (edit)="edit($event)" (remove)="remove($event)" />
  `,
  styles: [`.header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;} h1{margin:0;font-size:22px;}`]
})
export class DepartmentsPageComponent {
  rows: DepartmentDTO[] = [];
  loading = false;

  columns: ColumnDef<DepartmentDTO>[] = [
    { key: 'id', header: 'ID', cell: r => String(r.id) },
    { key: 'code', header: 'Code', cell: r => r.code },
    { key: 'name', header: 'Name', cell: r => r.name }
  ];

  constructor(private api: DepartmentsApi, private dialog: MatDialog) { this.reload(); }

  reload() {
    this.loading = true;
    this.api.list().pipe(finalize(() => this.loading = false)).subscribe(rows => this.rows = rows);
  }

  create() {
    const ref = this.dialog.open(DepartmentDialogComponent, { width: '520px', data: null });
    ref.afterClosed().subscribe((payload: SaveDepartmentDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.create(payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  edit(row: DepartmentDTO) {
    const ref = this.dialog.open(DepartmentDialogComponent, { width: '520px', data: { department: row } });
    ref.afterClosed().subscribe((payload: SaveDepartmentDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.update(row.id, payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  remove(row: DepartmentDTO) {
    if (!confirm(`Delete department "${row.code}"?`)) return;
    this.loading = true;
    this.api.delete(row.id).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
  }
}

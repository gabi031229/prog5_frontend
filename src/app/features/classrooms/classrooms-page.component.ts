import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { EntityTableComponent, ColumnDef } from '../../shared/entity-table/entity-table.component';
import { ClassroomsApi } from './classrooms.api';
import { ClassroomDTO, SaveClassroomDTO } from './classroom.model';
import { ClassroomDialogComponent } from './classroom-dialog.component';

@Component({
  selector: 'app-classrooms-page',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatProgressBarModule, EntityTableComponent],
  template: `
    <div class="header">
      <h1>Classrooms</h1>
      <button mat-flat-button color="primary" (click)="create()">New classroom</button>
    </div>

    <mat-progress-bar *ngIf="loading" mode="indeterminate"></mat-progress-bar>

    <app-entity-table [rows]="rows" [columns]="columns" (edit)="edit($event)" (remove)="remove($event)" />
  `,
  styles: [`.header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;} h1{margin:0;font-size:22px;}`]
})
export class ClassroomsPageComponent {
  rows: ClassroomDTO[] = [];
  loading = false;

  columns: ColumnDef<ClassroomDTO>[] = [
    { key: 'id', header: 'ID', cell: r => String(r.id) },
    { key: 'code', header: 'Code', cell: r => r.code },
    { key: 'building', header: 'Building', cell: r => r.building ?? '-' },
    { key: 'capacity', header: 'Capacity', cell: r => r.capacity == null ? '-' : String(r.capacity) }
  ];

  constructor(private api: ClassroomsApi, private dialog: MatDialog) { this.reload(); }

  reload() {
    this.loading = true;
    this.api.list().pipe(finalize(() => this.loading = false)).subscribe(rows => this.rows = rows);
  }

  create() {
    const ref = this.dialog.open(ClassroomDialogComponent, { width: '520px', data: null });
    ref.afterClosed().subscribe((payload: SaveClassroomDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.create(payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  edit(row: ClassroomDTO) {
    const ref = this.dialog.open(ClassroomDialogComponent, { width: '520px', data: { classroom: row } });
    ref.afterClosed().subscribe((payload: SaveClassroomDTO|undefined) => {
      if (!payload) return;
      this.loading = true;
      this.api.update(row.id, payload).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
    });
  }

  remove(row: ClassroomDTO) {
    if (!confirm(`Delete classroom "${row.code}"?`)) return;
    this.loading = true;
    this.api.delete(row.id).pipe(finalize(() => this.loading = false)).subscribe(() => this.reload());
  }
}

import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

export type ColumnDef<T> = {
  key: string;
  header: string;
  cell: (row: T) => string;
};

@Component({
  selector: 'app-entity-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule],
  template: `
    <table mat-table [dataSource]="rows" class="mat-elevation-z1">

      <ng-container *ngFor="let col of columns" [matColumnDef]="col.key">
        <th mat-header-cell *matHeaderCellDef>{{ col.header }}</th>
        <td mat-cell *matCellDef="let row">{{ col.cell(row) }}</td>
      </ng-container>

      <ng-container matColumnDef="actions">
        <th mat-header-cell *matHeaderCellDef style="width: 220px;">Actions</th>
        <td mat-cell *matCellDef="let row">
          <button mat-stroked-button (click)="edit.emit(row)">Edit</button>
          <button mat-stroked-button style="margin-left: 8px;" (click)="remove.emit(row)">Delete</button>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="displayed"></tr>
      <tr mat-row *matRowDef="let row; columns: displayed;"></tr>
    </table>
  `,
  styles: [`
    table { width: 100%; }
  `]
})
export class EntityTableComponent<T> {
  @Input({ required: true }) rows: T[] = [];
  @Input({ required: true }) columns: ColumnDef<T>[] = [];

  @Output() edit = new EventEmitter<T>();
  @Output() remove = new EventEmitter<T>();

  get displayed(): string[] {
    return [...this.columns.map(c => c.key), 'actions'];
  }
}

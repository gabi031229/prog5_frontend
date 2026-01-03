import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { AttendanceStatus, SaveAttendanceDTO } from './attendance.model';

@Component({
  selector: 'app-attendance-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Upsert attendance</h2>
    <div mat-dialog-content>
      <form [formGroup]="form" class="form">
        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Student ID</mat-label>
            <input matInput type="number" formControlName="studentId" />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Lesson ID</mat-label>
            <input matInput type="number" formControlName="lessonId" />
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline">
          <mat-label>Status</mat-label>
          <mat-select formControlName="status">
            <mat-option *ngFor="let s of statuses" [value]="s">{{s}}</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Note</mat-label>
          <input matInput formControlName="note" />
        </mat-form-field>

        <div class="hint">Ha ugyanarra a (studentId, lessonId)-re küldöd, frissíti a rekordot.</div>
      </form>
    </div>
    <div mat-dialog-actions align="end">
      <button mat-button (click)="ref.close()">Cancel</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid" (click)="save()">Save</button>
    </div>
  `,
  styles: [`.form{display:grid;gap:12px;} .row{display:grid;gap:12px;grid-template-columns:1fr 1fr;} .hint{opacity:.75;font-size:12px;}`]
})
export class AttendanceDialogComponent {
  statuses: AttendanceStatus[] = ['PRESENT','LATE','ABSENT','EXCUSED'];

  form = this.fb.group({
    studentId: [null as number | null, [Validators.required]],
    lessonId: [null as number | null, [Validators.required]],
    status: ['PRESENT' as AttendanceStatus, [Validators.required]],
    note: ['']
  });

  constructor(private fb: FormBuilder, public ref: MatDialogRef<AttendanceDialogComponent>) {}

  save() {
    const v = this.form.value;
    const payload: SaveAttendanceDTO = {
      studentId: Number(v.studentId),
      lessonId: Number(v.lessonId),
      status: v.status as AttendanceStatus,
      note: (v.note ?? '').trim() || null
    };
    this.ref.close(payload);
  }
}

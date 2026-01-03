import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { EnrollmentStatus, SaveEnrollmentDTO } from './enrollment.model';

@Component({
  selector: 'app-enrollment-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Create enrollment</h2>
    <div mat-dialog-content>
      <form [formGroup]="form" class="form">
        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Student ID</mat-label>
            <input matInput type="number" formControlName="studentId" />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Course ID</mat-label>
            <input matInput type="number" formControlName="courseId" />
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline">
          <mat-label>Semester</mat-label>
          <input matInput formControlName="semester" placeholder="2025/26/1" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Status</mat-label>
          <mat-select formControlName="status">
            <mat-option *ngFor="let s of statuses" [value]="s">{{s}}</mat-option>
          </mat-select>
        </mat-form-field>

        <div class="hint">Tipp: Student/Course ID-kat a listákból tudod kimásolni.</div>
      </form>
    </div>
    <div mat-dialog-actions align="end">
      <button mat-button (click)="ref.close()">Cancel</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid" (click)="save()">Create</button>
    </div>
  `,
  styles: [`.form{display:grid;gap:12px;} .row{display:grid;gap:12px;grid-template-columns:1fr 1fr;} .hint{opacity:.75;font-size:12px;}`]
})
export class EnrollmentDialogComponent {
  statuses: EnrollmentStatus[] = ['ENROLLED','COMPLETED','DROPPED'];

  form = this.fb.group({
    studentId: [null as number | null, [Validators.required]],
    courseId: [null as number | null, [Validators.required]],
    semester: ['', [Validators.required]],
    status: ['ENROLLED' as EnrollmentStatus, [Validators.required]]
  });

  constructor(private fb: FormBuilder, public ref: MatDialogRef<EnrollmentDialogComponent>) {}

  save() {
    const v = this.form.value;
    const payload: SaveEnrollmentDTO = {
      studentId: Number(v.studentId),
      courseId: Number(v.courseId),
      semester: (v.semester ?? '').trim(),
      status: v.status as EnrollmentStatus
    };
    this.ref.close(payload);
  }
}

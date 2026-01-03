import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';

import { CourseDTO, SaveCourseDTO } from './course.model';

@Component({
  selector: 'app-course-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data?.course ? 'Edit course' : 'Create course' }}</h2>

    <div mat-dialog-content>
      <form [formGroup]="form" class="form">
        <mat-form-field appearance="outline">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" />
        </mat-form-field>

        <mat-checkbox formControlName="archived">Archived</mat-checkbox>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Teacher ID (optional)</mat-label>
            <input matInput type="number" formControlName="teacherId" />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Department ID (optional)</mat-label>
            <input matInput type="number" formControlName="departmentId" />
          </mat-form-field>
        </div>
      </form>
    </div>

    <div mat-dialog-actions align="end">
      <button mat-button (click)="ref.close()">Cancel</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid" (click)="save()">Save</button>
    </div>
  `,
  styles: [`
    .form { display: grid; gap: 12px; }
    .row { display: grid; gap: 12px; grid-template-columns: 1fr 1fr; }
  `]
})
export class CourseDialogComponent {
  form = this.fb.group({
    name: ['', [Validators.required]],
    archived: [false],
    teacherId: [null as number | null],
    departmentId: [null as number | null]
  });

  constructor(
    private fb: FormBuilder,
    public ref: MatDialogRef<CourseDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { course?: CourseDTO } | null
  ) {
    if (data?.course) {
      this.form.patchValue({
        name: data.course.name,
        archived: !!data.course.archived,
        teacherId: data.course.teacherId ?? null,
        departmentId: data.course.departmentId ?? null
      });
    }
  }

  save() {
    const v = this.form.value;
    const payload: SaveCourseDTO = {
      name: (v.name ?? '').trim(),
      archived: !!v.archived,
      teacherId: v.teacherId ?? null,
      departmentId: v.departmentId ?? null
    };
    this.ref.close(payload);
  }
}

import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { TeacherDTO, SaveTeacherDTO } from './teacher.model';

@Component({
  selector: 'app-teacher-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data?.teacher ? 'Edit teacher' : 'Create teacher' }}</h2>
    <div mat-dialog-content>
      <form [formGroup]="form" class="form">
        <mat-form-field appearance="outline">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Email</mat-label>
          <input matInput formControlName="email" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Office</mat-label>
          <input matInput formControlName="office" />
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Department ID (optional)</mat-label>
          <input matInput type="number" formControlName="departmentId" />
        </mat-form-field>
      </form>
    </div>
    <div mat-dialog-actions align="end">
      <button mat-button (click)="ref.close()">Cancel</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid" (click)="save()">Save</button>
    </div>
  `,
  styles: [`.form{display:grid;gap:12px;}`]
})
export class TeacherDialogComponent {
  form = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    office: [''],
    departmentId: [null as number | null]
  });

  constructor(
    private fb: FormBuilder,
    public ref: MatDialogRef<TeacherDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { teacher?: TeacherDTO } | null
  ) {
    if (data?.teacher) this.form.patchValue({
      name: data.teacher.name,
      email: data.teacher.email,
      office: data.teacher.office ?? '',
      departmentId: data.teacher.departmentId ?? null
    });
  }

  save() {
    const v = this.form.value;
    const payload: SaveTeacherDTO = {
      name: (v.name ?? '').trim(),
      email: (v.email ?? '').trim(),
      office: (v.office ?? '').trim() || null,
      departmentId: v.departmentId ?? null
    };
    this.ref.close(payload);
  }
}

import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { DepartmentDTO, SaveDepartmentDTO } from './department.model';

@Component({
  selector: 'app-department-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data?.department ? 'Edit department' : 'Create department' }}</h2>
    <div mat-dialog-content>
      <form [formGroup]="form" class="form">
        <mat-form-field appearance="outline">
          <mat-label>Code</mat-label>
          <input matInput formControlName="code" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" />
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
export class DepartmentDialogComponent {
  form = this.fb.group({
    code: ['', [Validators.required]],
    name: ['', [Validators.required]]
  });

  constructor(
    private fb: FormBuilder,
    public ref: MatDialogRef<DepartmentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { department?: DepartmentDTO } | null
  ) {
    if (data?.department) this.form.patchValue({ code: data.department.code, name: data.department.name });
  }

  save() {
    const v = this.form.value;
    const payload: SaveDepartmentDTO = { code: (v.code ?? '').trim(), name: (v.name ?? '').trim() };
    this.ref.close(payload);
  }
}

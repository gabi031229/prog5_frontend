import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ClassroomDTO, SaveClassroomDTO } from './classroom.model';

@Component({
  selector: 'app-classroom-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{ data?.classroom ? 'Edit classroom' : 'Create classroom' }}</h2>
    <div mat-dialog-content>
      <form [formGroup]="form" class="form">
        <mat-form-field appearance="outline">
          <mat-label>Code</mat-label>
          <input matInput formControlName="code" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Building</mat-label>
          <input matInput formControlName="building" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Capacity</mat-label>
          <input matInput type="number" formControlName="capacity" />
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
export class ClassroomDialogComponent {
  form = this.fb.group({
    code: ['', [Validators.required]],
    building: [''],
    capacity: [null as number | null]
  });

  constructor(
    private fb: FormBuilder,
    public ref: MatDialogRef<ClassroomDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { classroom?: ClassroomDTO } | null
  ) {
    if (data?.classroom) this.form.patchValue({
      code: data.classroom.code,
      building: data.classroom.building ?? '',
      capacity: data.classroom.capacity ?? null
    });
  }

  save() {
    const v = this.form.value;
    const payload: SaveClassroomDTO = {
      code: (v.code ?? '').trim(),
      building: (v.building ?? '').trim() || null,
      capacity: v.capacity ?? null
    };
    this.ref.close(payload);
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { LessonType, SaveLessonDTO } from './lesson.model';

@Component({
  selector: 'app-lesson-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Create lesson</h2>
    <div mat-dialog-content>
      <form [formGroup]="form" class="form">
        <mat-form-field appearance="outline">
          <mat-label>Course ID</mat-label>
          <input matInput type="number" formControlName="courseId" />
        </mat-form-field>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Teacher ID (optional)</mat-label>
            <input matInput type="number" formControlName="teacherId" />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Classroom ID (optional)</mat-label>
            <input matInput type="number" formControlName="classroomId" />
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline">
          <mat-label>Type</mat-label>
          <mat-select formControlName="type">
            <mat-option *ngFor="let t of types" [value]="t">{{t}}</mat-option>
          </mat-select>
        </mat-form-field>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Start (ISO)</mat-label>
            <input matInput formControlName="startTime" placeholder="2026-01-05T08:00:00+01:00" />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>End (ISO)</mat-label>
            <input matInput formControlName="endTime" placeholder="2026-01-05T09:30:00+01:00" />
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline">
          <mat-label>Topic</mat-label>
          <input matInput formControlName="topic" />
        </mat-form-field>

        <div class="hint">Tipp: Course/Teacher/Classroom ID-kat a saját listáikból tudod kimásolni.</div>
      </form>
    </div>
    <div mat-dialog-actions align="end">
      <button mat-button (click)="ref.close()">Cancel</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid" (click)="save()">Create</button>
    </div>
  `,
  styles: [`.form{display:grid;gap:12px;} .row{display:grid;gap:12px;grid-template-columns:1fr 1fr;} .hint{opacity:.75;font-size:12px;}`]
})
export class LessonDialogComponent {
  types: LessonType[] = ['LECTURE','PRACTICE','EXAM','CONSULTATION'];

  form = this.fb.group({
    courseId: [null as number | null, [Validators.required]],
    teacherId: [null as number | null],
    classroomId: [null as number | null],
    type: ['LECTURE' as LessonType, [Validators.required]],
    startTime: ['', [Validators.required]],
    endTime: ['', [Validators.required]],
    topic: ['']
  });

  constructor(private fb: FormBuilder, public ref: MatDialogRef<LessonDialogComponent>) {}

  save() {
    const v = this.form.value;
    const payload: SaveLessonDTO = {
      courseId: Number(v.courseId),
      teacherId: v.teacherId ?? null,
      classroomId: v.classroomId ?? null,
      type: v.type as LessonType,
      startTime: (v.startTime ?? '').trim(),
      endTime: (v.endTime ?? '').trim(),
      topic: (v.topic ?? '').trim() || null
    };
    this.ref.close(payload);
  }
}

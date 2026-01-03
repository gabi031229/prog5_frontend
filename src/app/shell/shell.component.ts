import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule
  ],
  template: `
  <mat-sidenav-container class="container">
    <mat-sidenav mode="side" opened class="sidenav">
      <div class="brand">ZH Admin</div>
      <mat-nav-list>
        <a mat-list-item routerLink="/courses" routerLinkActive="active">Courses</a>
        <a mat-list-item routerLink="/students" routerLinkActive="active">Students</a>
        <a mat-list-item routerLink="/teachers" routerLinkActive="active">Teachers</a>
        <a mat-list-item routerLink="/departments" routerLinkActive="active">Departments</a>
        <a mat-list-item routerLink="/classrooms" routerLinkActive="active">Classrooms</a>
        <a mat-list-item routerLink="/lessons" routerLinkActive="active">Lessons</a>
        <a mat-list-item routerLink="/enrollments" routerLinkActive="active">Enrollments</a>
        <a mat-list-item routerLink="/attendances" routerLinkActive="active">Attendances</a>
      </mat-nav-list>
    </mat-sidenav>

    <mat-sidenav-content>
      <mat-toolbar color="primary">

        <span style="margin-left: 8px;">Spring + Angular demo</span>
      </mat-toolbar>

      <div class="content">
        <router-outlet />
      </div>
    </mat-sidenav-content>
  </mat-sidenav-container>
  `,
  styles: [`
    .container { height: 100vh; }
    .sidenav { width: 240px; }
    .brand { padding: 16px; font-weight: 700; }
    .content { padding: 16px; }
    .active { font-weight: 700; }
  `]
})
export class ShellComponent {}

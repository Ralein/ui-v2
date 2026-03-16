import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  template: `
    <div class="header-container d-flex align-items-center justify-content-between w-100">
      
      <!-- Left side: Mobile menu toggle if needed, or breadcrumbs -->
      <div class="header-left d-flex align-items-center">
        <!-- Optional global search input here -->
        <mat-form-field appearance="outline" class="search-field" subscriptSizing="dynamic">
          <mat-icon matPrefix>search</mat-icon>
          <input matInput placeholder="Search logs, metrics...">
        </mat-form-field>
      </div>

      <!-- Right side: Actions & Profile -->
      <div class="header-right d-flex align-items-center gap-3">
        <!-- Notifications -->
        <button mat-icon-button class="text-muted">
          <mat-icon appearance="outlined">notifications</mat-icon>
        </button>
        
        <!-- Settings -->
        <button mat-icon-button class="text-muted">
          <mat-icon appearance="outlined">settings</mat-icon>
        </button>

        <!-- Profile Menu -->
        <button mat-button [matMenuTriggerFor]="profileMenu" class="profile-btn">
          <div class="profile-avatar d-flex align-items-center justify-content-center">
            A
          </div>
        </button>
        <mat-menu #profileMenu="matMenu">
          <button mat-menu-item>
            <mat-icon>person</mat-icon>
            <span>My Profile</span>
          </button>
          <button mat-menu-item (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span>Logout</span>
          </button>
        </mat-menu>
      </div>
    </div>
  `,
  styles: [`
    .header-container {
      height: 100%;
    }

    .search-field {
      width: 250px;
    }
    /* Small density for search field inside top header */
    .search-field ::ng-deep .mdc-text-field--outlined {
      height: 40px;
      border-radius: 8px;
    }
    .search-field ::ng-deep .mat-mdc-text-field-wrapper {
      padding-top: 0;
      padding-bottom: 0;
    }
    .search-field ::ng-deep .mat-mdc-form-field-flex {
      align-items: center;
      height: 40px;
    }

    .profile-btn {
      padding: 0 8px;
      min-width: 40px;
      border-radius: 50%;
    }
    .profile-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background-color: var(--primary);
      color: white;
      font-weight: 600;
      font-size: 0.875rem;
    }
  `]
})
export class HeaderComponent {
  @Input() sidebarCollapsed = false;

  constructor(private router: Router) {}

  logout() {
    this.router.navigate(['/login']);
  }
}

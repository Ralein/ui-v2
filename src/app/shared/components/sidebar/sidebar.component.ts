import { Component, EventEmitter, Output, Input } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  template: `
    <div class="sidebar-container h-100 d-flex flex-column" [class.collapsed]="sidebarCollapsed">
      <!-- Logo Area -->
      <div class="logo-area d-flex align-items-center">
        <!-- Logo Icon Block -->
        <div class="logo-icon-wrap d-flex align-items-center justify-content-center">
          <mat-icon class="logo-icon">account_balance</mat-icon>
        </div>
        
        <!-- App Title (Hidden when collapsed) -->
        <div class="app-title-wrap" *ngIf="!sidebarCollapsed">
          <span class="app-title">OpenBanking</span>
        </div>
      </div>
      
      <!-- Navigation Links -->
      <mat-nav-list class="flex-grow-1 sidebar-nav-list">
        <!-- Dashboard Link -->
        <a mat-list-item routerLink="/dashboard" routerLinkActive="active" class="nav-item">
          <mat-icon matListItemIcon>dashboard</mat-icon>
          <span matListItemTitle *ngIf="!sidebarCollapsed">Dashboard</span>
        </a>

        <!-- API Metrics Link -->
        <a mat-list-item routerLink="/api-metrics" routerLinkActive="active" class="nav-item">
          <mat-icon matListItemIcon>insights</mat-icon>
          <span matListItemTitle *ngIf="!sidebarCollapsed">API Metrics</span>
        </a>
        
        <!-- Logs Link -->
        <a mat-list-item routerLink="/logs" routerLinkActive="active" class="nav-item">
          <mat-icon matListItemIcon>receipt_long</mat-icon>
          <span matListItemTitle *ngIf="!sidebarCollapsed">Logs</span>
        </a>
      </mat-nav-list>

      <!-- Collapse Toggle Region -->
      <div class="collapse-toggle-area d-flex align-items-center justify-content-center">
        <button mat-icon-button (click)="toggleSidebar()">
          <mat-icon>{{ sidebarCollapsed ? 'chevron_right' : 'chevron_left' }}</mat-icon>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .sidebar-container {
      background-color: var(--background-card);
      overflow-x: hidden;
      box-shadow: 2px 0 8px rgba(0,0,0,0.05); /* subtle right shadow */
    }

    /* Logo Area styling */
    .logo-area {
      height: var(--header-height);
      padding: 0 16px;
      border-bottom: 1px dashed var(--border-color);
    }
    .logo-icon-wrap {
      width: 48px;
      height: 48px;
      border-radius: 8px;
      background-color: var(--primary-light);
      color: var(--primary);
    }
    .app-title-wrap {
      margin-left: 12px;
      white-space: nowrap;
    }
    .app-title {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--primary);
    }

    /* Navigation styling */
    .sidebar-nav-list {
      padding-top: 24px;
    }
    .nav-item {
      margin: 8px 16px;
      border-radius: 8px;
      color: var(--text-muted);
      transition: all 0.2s;
    }
    .nav-item:hover {
      background-color: rgba(0, 77, 64, 0.04);
      color: var(--primary);
    }
    .nav-item.active {
      background-color: rgba(0, 77, 64, 0.08);
      color: var(--primary);
      font-weight: 600;
    }
    .nav-item.active mat-icon {
      color: var(--primary);
    }

    /* Collapse Area */
    .collapse-toggle-area {
      height: 64px;
      border-top: 1px dashed var(--border-color);
    }

    /* Collapsed adjustments */
    :host-context(.collapsed) .nav-item {
      margin: 8px auto; /* center icons when text hides */
      width: 48px;
      padding: 0;
      justify-content: center;
    }
    :host-context(.collapsed) .logo-area {
      justify-content: center;
      padding: 0;
    }
  `]
})
export class SidebarComponent {
  @Input() sidebarCollapsed = false;
  @Output() sidebarToggle = new EventEmitter<boolean>();

  toggleSidebar() {
    this.sidebarToggle.emit(!this.sidebarCollapsed);
  }
}

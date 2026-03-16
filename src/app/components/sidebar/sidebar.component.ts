import { Component, Input, Output, EventEmitter } from '@angular/core';

interface NavItem {
  route: string;
  label: string;
  icon: string;
  exact?: boolean;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Input() sidebarCollapsed = false;
  @Output() sidebarToggle = new EventEmitter<boolean>();

  get collapsed(): boolean {
    return this.sidebarCollapsed;
  }

  readonly navItems: NavItem[] = [
    { route: '/dashboard', label: 'Dashboard', icon: 'dashboard', exact: true },
    { route: '/user-creation', label: 'User Creation', icon: 'person_add' },
    { route: '/consent-management', label: 'Consent Management', icon: 'shield' },
    { route: '/quotation-management', label: 'Quotation Management', icon: 'request_quote' },
    { route: '/api-versioning', label: 'API Versioning', icon: 'settings' },
    { route: '/api-monitoring', label: 'API Monitoring', icon: 'monitoring' },
    { route: '/reports', label: 'Reports', icon: 'summarize' },
    { route: '/audit-logs', label: 'Audit Logs', icon: 'manage_search' },
  ];

  toggleCollapse(): void {
    this.sidebarToggle.emit(!this.sidebarCollapsed);
  }
}
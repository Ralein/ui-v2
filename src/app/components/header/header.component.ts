import { Component, Input, HostListener, inject } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  @Input() sidebarCollapsed = false;

  private router = inject(Router);
  userService = inject(UserService);

  isFullscreen = false;
  userDropdownOpen = false;

  @HostListener('document:click')
  onDocumentClick(): void {
    this.userDropdownOpen = false;
  }

  toggleUserDropdown(event: MouseEvent): void {
    event.stopPropagation();
    this.userDropdownOpen = !this.userDropdownOpen;
  }

  navigateToProfile(): void {
    this.userDropdownOpen = false;
    this.router.navigate(['/user-profile']);
  }

  getUserInitials(): string {
    const user = this.userService.currentUser();
    const first = user.firstName?.charAt(0) || '';
    const last = user.lastName?.charAt(0) || '';
    return (first + last).toUpperCase() || 'AD';
  }

  toggleFullscreen(): void {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        this.isFullscreen = true;
      }).catch(() => { });
    } else {
      document.exitFullscreen().then(() => {
        this.isFullscreen = false;
      }).catch(() => { });
    }
  }
}
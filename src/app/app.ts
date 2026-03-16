import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  sidebarCollapsed = false;

  constructor(private router: Router) {}

  ngOnInit() {
  }

  isLoginPage(): boolean {
    return this.router.url === '/login';
  }

  onSidebarToggle(collapsed: boolean) {
    this.sidebarCollapsed = collapsed;
  }
}

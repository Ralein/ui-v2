import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// We will import these directly once they are refactored to remove "standalone",
// but for the sake of setting up routing, we declare the paths exactly.

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ApiMonitoringComponent } from './pages/api-monitoring/api-monitoring.component';
import { ApiVersioningComponent } from './pages/api-versioning/api-versioning.component';
import { DataTransformationComponent } from './pages/api-versioning/data-transformation/data-transformation.component';
import { QuotationManagementComponent } from './pages/quotation-management/quotation-management.component';
import { QuoteDetailsComponent } from './pages/quotation-management/quote-details.component';
import { LoginComponent } from './pages/login/login.component';
import { UserCreationComponent } from './pages/user-creation/user-creation.component';
import { ReportsComponent } from './pages/reports/reports.component';
import { ConsentListComponent } from './pages/consent-list/consent-list.component';
import { ConsentDetailComponent } from './pages/consent-detail/consent-detail.component';
import { AuditLogsComponent } from './pages/audit-logs/audit-logs.component';
import { AuditLogDetailsComponent } from './pages/audit-logs/audit-log-details.component';
import { UserProfileComponent } from './pages/user-profile/user-profile.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'api-monitoring', component: ApiMonitoringComponent },
  { path: 'api-versioning', component: ApiVersioningComponent },
  { path: 'data-transformation/:id', component: DataTransformationComponent },
  { path: 'quotation-management', component: QuotationManagementComponent },
  { path: 'quotation-management/:id', component: QuoteDetailsComponent },
  { path: 'user-management', component: UserCreationComponent },
  { path: 'user-profile', component: UserProfileComponent },
  { path: 'reports', component: ReportsComponent },
  { path: 'consent-management', component: ConsentListComponent },
  { path: 'consent-management/:id', component: ConsentDetailComponent },
  { path: 'audit-logs', component: AuditLogsComponent },
  { path: 'audit-logs/:id', component: AuditLogDetailsComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

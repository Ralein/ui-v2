import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser-animations';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app';

// Material Modules
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';

// Charts
import { BaseChartDirective } from 'ng2-charts';

// Components
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { StatsCardComponent } from './components/stats-card/stats-card.component';
import { ApiSuccessChartComponent } from './components/charts/api-success-chart.component';
import { BaseChartComponent } from './components/charts/base-chart.component';
import { ChartCardComponent } from './components/charts/chart-card.component';
import { ConsentAnalysisChartComponent } from './components/charts/consent-analysis-chart.component';
import { LobDistributionChartComponent } from './components/charts/lob-distribution-chart.component';
import { QuoteLobChartComponent } from './components/charts/quote-lob-chart.component';
import { QuoteStatusChartComponent } from './components/charts/quote-status-chart.component';
import { QuoteTrafficChartComponent } from './components/charts/quote-traffic-chart.component';
import { TppRequestsChartComponent } from './components/charts/tpp-requests-chart.component';

// Pages
import { ApiMonitoringComponent } from './pages/api-monitoring/api-monitoring.component';
import { ApiVersioningComponent } from './pages/api-versioning/api-versioning.component';
import { ApiConfigComponent } from './pages/api-versioning/data-transformation/components/api-config.component';
import { DataMappingComponent } from './pages/api-versioning/data-transformation/components/data-mapping.component';
import { FieldMappingComponent } from './pages/api-versioning/data-transformation/components/field-mapping.component';
import { ObjectConfigComponent } from './pages/api-versioning/data-transformation/components/object-config.component';
import { DataTransformationComponent } from './pages/api-versioning/data-transformation/data-transformation.component';
import { AuditLogDetailsComponent } from './pages/audit-logs/audit-log-details.component';
import { AuditLogsComponent } from './pages/audit-logs/audit-logs.component';
import { ConsentDetailComponent } from './pages/consent-detail/consent-detail.component';
import { ConsentListComponent } from './pages/consent-list/consent-list.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoginComponent } from './pages/login/login.component';
import { QuotationManagementComponent } from './pages/quotation-management/quotation-management.component';
import { QuoteDetailsComponent } from './pages/quotation-management/quote-details.component';
import { ReportsComponent } from './pages/reports/reports.component';
import { UserCreationComponent } from './pages/user-creation/user-creation.component';
import { UserProfileComponent } from './pages/user-profile/user-profile.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    SidebarComponent,
    StatsCardComponent,
    ApiSuccessChartComponent,
    BaseChartComponent,
    ChartCardComponent,
    ConsentAnalysisChartComponent,
    LobDistributionChartComponent,
    QuoteLobChartComponent,
    QuoteStatusChartComponent,
    QuoteTrafficChartComponent,
    TppRequestsChartComponent,
    ApiMonitoringComponent,
    ApiVersioningComponent,
    ApiConfigComponent,
    DataMappingComponent,
    FieldMappingComponent,
    ObjectConfigComponent,
    DataTransformationComponent,
    AuditLogDetailsComponent,
    AuditLogsComponent,
    ConsentDetailComponent,
    ConsentListComponent,
    DashboardComponent,
    LoginComponent,
    QuotationManagementComponent,
    QuoteDetailsComponent,
    ReportsComponent,
    UserCreationComponent,
    UserProfileComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,

    // Material
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatMenuModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTabsModule,
    MatChipsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCheckboxModule,
    MatRadioModule,
    MatDialogModule,
    MatSnackBarModule,

    // Charts
    BaseChartDirective
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

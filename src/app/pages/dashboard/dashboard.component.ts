import { Component, OnInit } from '@angular/core';
import { MetricsService } from '../../services/metrics.service';

@Component({
  selector: 'app-dashboard',
  styleUrl: './dashboard.component.css',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  isLoading = true;
  isRefreshing = false;

  consentData: any[] = [];
  tppData: any[] = [];
  quoteStatusData: any[] = [];
  quoteLobData: any[] = [];
  lobLegend: any[] = [];

  constructor(private metricsService: MetricsService) { }

  refresh() {
    this.isRefreshing = true;
    this.isLoading = true;
    this.fetchData();
  }

  ngOnInit(): void {
    this.fetchData();
  }

  private fetchData() {
    this.metricsService.getConsentData().subscribe(data => this.consentData = data);
    this.metricsService.getTppData().subscribe(data => this.tppData = data);
    this.metricsService.getQuoteStatusData().subscribe(data => this.quoteStatusData = data);
    this.metricsService.getQuoteLobData().subscribe(data => this.quoteLobData = data);
    this.metricsService.getLobLegend().subscribe(data => {
      this.lobLegend = data;
      this.isLoading = false;
      this.isRefreshing = false;
    });
  }
}
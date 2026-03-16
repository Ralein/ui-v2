import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-lob-distribution-chart',
  template: `
    <div class="lob-container">
      <div class="lob-list">
        <div *ngFor="let item of data" class="lob-item group">
          <div class="lob-header">
            <div class="lob-label">
              <div class="lob-dot" [style.background]="item.color" [style.box-shadow]="'0 0 10px ' + item.color"></div>
              <span>{{ item.label }}</span>
            </div>
            <div class="lob-value-wrap">
              <span class="lob-val">{{ item.value }}%</span>
              <span class="lob-count">({{ item.count }} policies)</span>
            </div>
          </div>
          <div class="lob-track">
            <div class="lob-bar animate-fill"
                 [style.width.%]="item.value"
                 [style.background]="item.gradient">
              <div class="lob-shimmer"></div>
            </div>
          </div>
        </div>
      </div>
      
      <div class="lob-footer">
        <div class="lob-total-wrap">
          <span class="lob-total-label">Total Policies</span>
          <span class="lob-total-val">4,820</span>
        </div>
        <div class="lob-badge">
          <span>SUMMARY 2026</span>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./lob-distribution-chart.component.css']
})
export class LobDistributionChartComponent {
  @Input() data: any[] = [];
}

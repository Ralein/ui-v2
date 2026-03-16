import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-chart-card',
  template: `
    <div class="chart-card" [style.height]="height">
      
      <div class="chart-card__header">
        <div class="chart-card__title-wrap">
          <h3 class="chart-card__title">{{ title }}</h3>
          <p class="chart-card__subtitle" *ngIf="subtitle">{{ subtitle }}</p>
        </div>
        
        <div class="chart-card__actions">
            <ng-content select="[header-actions]"></ng-content>
            <span *ngIf="showLive" class="chart-card__live-badge">
                <span class="chart-card__live-dot"></span>
                LIVE
            </span>
        </div>
      </div>

      <div class="chart-card__body">
        <ng-content></ng-content>
      </div>

      <div *ngIf="showFooter" class="chart-card__footer">
        <ng-content select="[footer]"></ng-content>
      </div>
    </div>
  `,
  styleUrls: ['./chart-card.component.css']
})
export class ChartCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
  // @Input() dark = false; // removed, not needed for pure clean B2B
  @Input() height = '340px';
  // @Input() delay = '0ms'; // removed animations for now
  @Input() showLive = false;
  @Input() showFooter = false;
}

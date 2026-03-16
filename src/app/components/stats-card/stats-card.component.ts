import { Component, Input, OnInit, OnChanges } from '@angular/core';

@Component({
  selector: 'app-stats-card',
  templateUrl: './stats-card.component.html',
  styleUrls: ['./stats-card.component.css']
})
export class StatsCardComponent implements OnInit, OnChanges {
  @Input() title = '';
  @Input() count = '';
  @Input() iconType = 'chart';   // kept for backwards compat but now we use iconName
  @Input() iconName = 'bar_chart'; // Material icon name
  @Input() iconBgColor = 'primary'; // 'primary' | 'success' | 'warning' | 'danger' | 'info'
  @Input() subtitle = '';
  @Input() loading = false;

  displayCount = '';

  private readonly bgMap: Record<string, string> = {
    primary: 'rgba(0, 77, 64, 0.10)',
    success: 'rgba(46, 125, 50, 0.10)',
    warning: 'rgba(245, 124, 0, 0.10)',
    danger:  'rgba(198, 40, 40, 0.10)',
    info:    'rgba(2, 136, 209, 0.10)',
  };

  private readonly colorMap: Record<string, string> = {
    primary: '#004d40',
    success: '#2e7d32',
    warning: '#f57c00',
    danger:  '#c62828',
    info:    '#0288D1',
  };

  get accentColor(): string {
    return this.colorMap[this.iconBgColor] ?? '#004d40';
  }

  get iconBgHex(): string {
    return this.bgMap[this.iconBgColor] ?? this.bgMap['primary'];
  }

  get iconColorHex(): string {
    return this.colorMap[this.iconBgColor] ?? this.colorMap['primary'];
  }

  ngOnInit(): void  { this.animateCount(); }
  ngOnChanges(): void { this.animateCount(); }

  private animateCount(): void {
    const raw = parseInt(this.count.replace(/\D/g, ''), 10);
    if (isNaN(raw)) { this.displayCount = this.count; return; }

    const steps    = 32;
    const interval = 600 / steps;
    let current    = 0;
    const suffix   = this.count.replace(/[\d,]/g, '');

    const timer = setInterval(() => {
      current += raw / steps;
      if (current >= raw) {
        current = raw;
        clearInterval(timer);
      }
      this.displayCount = Math.floor(current).toLocaleString() + suffix;
    }, interval);
  }
}
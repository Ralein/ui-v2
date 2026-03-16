import { Component, Input } from '@angular/core';
import { BaseChartComponent } from './base-chart.component';

@Component({
    selector: 'app-consent-analysis-chart',
    template: `<canvas #canvas class="w-full h-full"></canvas>`,
    styles: [`:host { display: block; width: 100%; height: 100%; }`]
})
export class ConsentAnalysisChartComponent extends BaseChartComponent {
    @Input() data: any[] = [];

    protected draw(p: number) {
        const ctx = this.ctx;
        const W = this.width;
        const H = this.height;
        ctx.clearRect(0, 0, W, H);

        const cx = W * 0.32, cy = H / 2;
        const maxR = Math.min(W * 0.3, H * 0.42);
        const minR = maxR * 0.35;
        const data = this.data;
        const step = (maxR - minR) / data.length;
        const start = -Math.PI / 2;

        data.forEach((seg, i) => {
            const r = maxR - i * step;
            const track = step * 0.65;
            const pct = (seg.value / seg.total) * Math.PI * 2 * p;

            // Track ring - subtle depth
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(163, 174, 208, 0.08)';
            ctx.lineWidth = track;
            ctx.lineCap = 'round';
            ctx.stroke();

            // Main arc with gradient
            const grad = ctx.createLinearGradient(
                cx + r * Math.cos(start), cy + r * Math.sin(start),
                cx + r * Math.cos(start + pct), cy + r * Math.sin(start + pct)
            );
            grad.addColorStop(0, this.lighten(seg.color, 0.4));
            grad.addColorStop(1, seg.color);
            
            // Outer glow effect
            ctx.beginPath();
            ctx.arc(cx, cy, r, start, start + pct);
            ctx.strokeStyle = seg.color;
            ctx.lineWidth = track + 3;
            ctx.globalAlpha = 0.05;
            ctx.stroke();
            ctx.globalAlpha = 1;

            ctx.beginPath();
            ctx.arc(cx, cy, r, start, start + pct);
            ctx.strokeStyle = grad;
            ctx.lineWidth = track;
            ctx.lineCap = 'round';
            ctx.stroke();

            // Tip dot with premium shadow
            const endA = start + pct;
            const tx = cx + r * Math.cos(endA);
            const ty = cy + r * Math.sin(endA);
            
            ctx.beginPath();
            ctx.arc(tx, ty, track * 0.45, 0, Math.PI * 2);
            ctx.fillStyle = '#fff';
            ctx.shadowColor = 'rgba(0,0,0,0.15)';
            ctx.shadowBlur = 6;
            ctx.fill();
            ctx.shadowBlur = 0;

            // Labels - Vertical list on the right
            if (p === 1) {
                const lx = W * 0.65;
                const ly = (H * 0.15) + i * ((H * 0.7) / data.length);

                // Indicator
                ctx.beginPath();
                ctx.roundRect(lx - 20, ly - 6, 4, 12, 2);
                ctx.fillStyle = seg.color;
                ctx.fill();

                // Percentage
                ctx.fillStyle = '#1B2559';
                ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
                ctx.textAlign = 'left';
                ctx.textBaseline = 'middle';
                const percentage = Math.round((seg.value / seg.total) * 100);
                ctx.fillText(`${percentage}%`, lx, ly);

                // Label
                ctx.fillStyle = '#A3AED0';
                ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
                ctx.fillText(seg.label, lx + 38, ly);
                
                // Value
                ctx.textAlign = 'right';
                ctx.fillStyle = '#2B3674';
                ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
                ctx.fillText(String(seg.value), W - 12, ly);
            }
        });

        // Center Total
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        ctx.fillStyle = '#1B2559';
        ctx.font = `700 ${Math.round(minR * 0.8)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText('700', cx, cy - 4);

        ctx.fillStyle = '#A3AED0';
        ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('TOTAL', cx, cy + Math.round(minR * 0.45));
    }
}

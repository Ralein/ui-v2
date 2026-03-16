import { Component, Input } from '@angular/core';
import { BaseChartComponent } from './base-chart.component';

@Component({
    selector: 'app-tpp-requests-chart',
    template: `<canvas #canvas class="w-full h-full"></canvas>`,
    styles: [`:host { display: block; width: 100%; height: 100%; }`]
})
export class TppRequestsChartComponent extends BaseChartComponent {
    @Input() data: any[] = [];

    private metrics = [
        { key: 'authorized', label: 'Authorized', color: '#7C5CFF' },
        { key: 'revoked', label: 'Revoked', color: '#FF5252' },
        { key: 'rejected', label: 'Rejected', color: '#FF8F0C' },
    ];

    protected draw(p: number) {
        const ctx = this.ctx;
        const W = this.width;
        const H = this.height;
        ctx.clearRect(0, 0, W, H);

        const legendH = 32;
        const pL = 12, pR = 16, pT = legendH + 20, pB = 30;
        const chartW = W - pL - pR;
        const chartH = H - pT - pB;
        const maxVal = 420;
        const rowH = chartH / this.data.length;
        const lollySpacing = rowH * 0.2;
        const stemOriginX = pL + 140;

        // Legend
        const spacing = (W - pL - pR) / this.metrics.length;
        this.metrics.forEach((m, i) => {
            const lx = pL + i * spacing + 10;
            ctx.beginPath();
            ctx.roundRect(lx, legendH / 2 - 4, 10, 8, 2);
            ctx.fillStyle = m.color;
            ctx.fill();
            
            ctx.fillStyle = '#A3AED0';
            ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(m.label, lx + 16, legendH / 2);
        });

        // Grid Lines
        [0, 100, 200, 300, 400].forEach(v => {
            const x = stemOriginX + (v / maxVal) * (chartW - (stemOriginX - pL));
            ctx.beginPath();
            ctx.moveTo(x, pT - 10);
            ctx.lineTo(x, pT + chartH);
            ctx.strokeStyle = v === 0 ? 'rgba(163, 174, 208, 0.3)' : 'rgba(163, 174, 208, 0.06)';
            ctx.lineWidth = 1;
            ctx.stroke();

            if (v > 0) {
                ctx.fillStyle = '#A3AED0';
                ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(String(v), x, pT + chartH + 15);
            }
        });

        this.data.forEach((row, ri) => {
            const rowCY = pT + ri * rowH + rowH / 2;
            const stemW = chartW - (stemOriginX - pL);

            // Row Label
            // Status Indicator
            ctx.beginPath();
            ctx.arc(pL + 6, rowCY - 6, 3, 0, Math.PI * 2);
            ctx.fillStyle = row.active ? '#05CD99' : '#CBD5E0';
            ctx.fill();

            ctx.fillStyle = '#1B2559';
            ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            
            const words = row.label.split(' ');
            const labelMain = words.slice(0, 2).join(' ');
            const labelSub = words.slice(2).join(' ');
            
            ctx.fillText(labelMain, pL + 15, rowCY - (labelSub ? 6 : 0));
            if (labelSub) {
                ctx.fillStyle = '#A3AED0';
                ctx.font = '500 10px "Plus Jakarta Sans", sans-serif';
                ctx.fillText(labelSub, pL + 15, rowCY + 8);
            }

            this.metrics.forEach((m, mi) => {
                const val = (row as any)[m.key] as number;
                const headX = stemOriginX + (val / maxVal) * stemW * p;
                const dotY = rowCY + (mi - 1.2) * lollySpacing;

                // Base Line
                ctx.beginPath();
                ctx.moveTo(stemOriginX, dotY);
                ctx.lineTo(stemOriginX + stemW, dotY);
                ctx.strokeStyle = 'rgba(163, 174, 208, 0.05)';
                ctx.lineWidth = 1;
                ctx.stroke();

                // Value Line
                ctx.beginPath();
                ctx.moveTo(stemOriginX, dotY);
                ctx.lineTo(headX, dotY);
                ctx.strokeStyle = m.color;
                ctx.lineWidth = 2;
                ctx.lineCap = 'round';
                ctx.stroke();

                // Dot head with white center
                ctx.beginPath();
                ctx.arc(headX, dotY, 4, 0, Math.PI * 2);
                ctx.fillStyle = m.color;
                ctx.fill();
                
                ctx.beginPath();
                ctx.arc(headX, dotY, 2, 0, Math.PI * 2);
                ctx.fillStyle = '#fff';
                ctx.fill();

                if (p === 1 && val > 20) {
                    ctx.fillStyle = '#2B3674';
                    ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
                    ctx.textAlign = 'left';
                    ctx.fillText(String(val), headX + 8, dotY);
                }
            });

            // Row Separator
            if (ri < this.data.length - 1) {
                ctx.beginPath();
                ctx.moveTo(pL, pT + (ri + 1) * rowH);
                ctx.lineTo(W - pR, pT + (ri + 1) * rowH);
                ctx.strokeStyle = 'rgba(163, 174, 208, 0.05)';
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        });
    }
}

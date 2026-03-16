import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MetricsService {
  getConsentData(): Observable<any[]> {
    return of([
      { label: 'Authorized', value: 350, total: 700, color: '#7C5CFF' },
      { label: 'Revoked', value: 120, total: 700, color: '#FF5252' },
      { label: 'Suspended', value: 80, total: 700, color: '#A3AED0' },
      { label: 'Awaiting', value: 50, total: 700, color: '#6AD2FF' },
      { label: 'Rejected', value: 60, total: 700, color: '#FF8F0C' },
      { label: 'Expired', value: 40, total: 700, color: '#FFCA28' },
    ]).pipe(delay(800));
  }

  getTppData(): Observable<any[]> {
    return of([
      { label: 'TPP Client Test', authorized: 360, revoked: 50, rejected: 40, total: 510, color: '#7C5CFF', active: true },
      { label: 'Open Finance Corp', authorized: 210, revoked: 30, rejected: 28, total: 318, color: '#05CD99', active: true },
      { label: 'FinBridge API', authorized: 120, revoked: 22, rejected: 18, total: 195, color: '#6AD2FF', active: true },
      { label: 'DataShare Ltd', authorized: 40, revoked: 15, rejected: 12, total: 87, color: '#FF8F0C', active: false },
    ]).pipe(delay(800));
  }

  getQuoteStatusData(): Observable<any[]> {
    return of([
      { label: 'Pending', value: 286, color: '#6AD2FF' },
      { label: 'Available', value: 139, color: '#A3AED0' },
      { label: 'Expired', value: 75, color: '#05CD99' },
    ]).pipe(delay(800));
  }

  getQuoteLobData(): Observable<any[]> {
    return of([
      { label: 'Health', value: 185, max: 200, color: '#05CD99' },
      { label: 'Home', value: 96, max: 200, color: '#A3AED0' },
      { label: 'Motor', value: 185, max: 200, color: '#6AD2FF' },
      { label: 'Travel', value: 73, max: 200, color: '#7C5CFF' },
    ]).pipe(delay(800));
  }

  getLobLegend(): Observable<any[]> {
    return of([
      { label: 'MOTOR', value: 65, count: '3,133', color: '#4318FF', gradient: 'linear-gradient(90deg,#4318FF,#6AD2FF)' },
      { label: 'TRAVEL', value: 20, count: '964', color: '#05CD99', gradient: 'linear-gradient(90deg,#05CD99,#00E5B4)' },
      { label: 'MEDICAL', value: 10, count: '482', color: '#FF8F0C', gradient: 'linear-gradient(90deg,#FF8F0C,#FFCA28)' },
      { label: 'HOME', value: 10, count: '241', color: '#2B3674', gradient: 'linear-gradient(90deg,#2B3674,#4318FF)' },
    ]).pipe(delay(800));
  }
}

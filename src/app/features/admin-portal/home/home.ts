import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface CraftStat {
  name: string;
  count: number;
  percentage: number;
  accent?: boolean;
}

interface RegionStat {
  name: string;
  ordersCount: number;
}

interface RecentActivity {
  orderCode: string;
  title: string;
  providerName: string;
  typeLabel: string;
  statusLabel: string;
  statusVariant: 'warning' | 'success';
}

@Component({
  selector: 'app-admin-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
})
export class AdminHome {
  pendingPaymentsCount = signal<number>(2);

  craftDistribution = signal<CraftStat[]>([
    { name: 'كهربائي منزل', count: 34, percentage: 78, accent: true },
    { name: 'صحية وتمديدات مياه', count: 29, percentage: 66, accent: true },
    { name: 'معلم سيراميك ورخام', count: 24, percentage: 54, accent: true },
    { name: 'كهربائي طاقة شمسية', count: 22, percentage: 48, accent: false },
    { name: 'طيان وورشة إسمنت', count: 19, percentage: 40, accent: true },
  ]);

  topRegions = signal<RegionStat[]>([
    { name: 'دمشق — المزة', ordersCount: 412 },
    { name: 'دمشق — كفرسوسة', ordersCount: 248 },
    { name: 'ريف دمشق — جرمانا', ordersCount: 196 },
    { name: 'حلب — الفرقان', ordersCount: 164 },
    { name: 'حمص — الوعر', ordersCount: 138 },
  ]);

  recentActivities = signal<RecentActivity[]>([
    {
      orderCode: '#ORD-1041',
      title: 'إشعار شام كاش',
      providerName: 'أبو خالد الحمصي',
      typeLabel: 'طلب مدفوع (15,000 ل.س)',
      statusLabel: 'بانتظار التأكيد',
      statusVariant: 'warning',
    },
    {
      orderCode: '#ORD-1042',
      title: 'طلب خدمة منزلية',
      providerName: 'أبو خالد الحمصي',
      typeLabel: 'ضمن الرصيد المجاني (50)',
      statusLabel: 'مفتوح تلقائياً',
      statusVariant: 'success',
    },
    {
      orderCode: '#ORD-1039',
      title: 'إشعار شام كاش',
      providerName: 'باسل الشامي',
      typeLabel: 'طلب مدفوع (15,000 ل.س)',
      statusLabel: 'مؤكد ومفتوح',
      statusVariant: 'success',
    },
  ]);
}
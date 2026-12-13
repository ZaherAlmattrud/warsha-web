import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export type PaymentReceiptStatus = 'pending' | 'confirmed' | 'rejected';
export type PaymentFilterTab = 'all' | 'pending' | 'confirmed';

export interface PaymentReceiptItem {
  id: number;
  orderCode: string;
  txnCode: string;
  providerName: string;
  serviceName: string;
  amount: string;
  receiptImageUrl: string;
  uploadedAt: string;
  confirmedLabel?: string;
  status: PaymentReceiptStatus;
}

@Component({
  selector: 'app-admin-payments',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './payments.html',
})
export class AdminPayments {
  private readonly defaultReceiptImage =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="280" height="360" viewBox="0 0 280 360">
        <rect width="280" height="360" rx="12" fill="#FAFBFD" stroke="#E1E2EC" stroke-width="2"/>
        <rect x="16" y="16" width="248" height="56" rx="8" fill="#12264F"/>
        <text x="140" y="42" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-size="16" font-weight="bold">إشعار تحويل شام كاش</text>
        <text x="140" y="62" text-anchor="middle" fill="#FFEDE7" font-family="monospace" font-size="12">SHAM CASH RECEIPT</text>
        <line x1="24" y1="96" x2="256" y2="96" stroke="#E1E2EC" stroke-dasharray="4 4"/>
        <text x="252" y="124" text-anchor="end" fill="#344670" font-family="sans-serif" font-size="13">حالة العملية:</text>
        <text x="28" y="124" text-anchor="start" fill="#12264F" font-family="sans-serif" font-size="13" font-weight="bold">ناجحة ✓</text>
        <text x="252" y="156" text-anchor="end" fill="#344670" font-family="sans-serif" font-size="13">المبلغ المحول:</text>
        <text x="28" y="156" text-anchor="start" fill="#A63B00" font-family="sans-serif" font-size="14" font-weight="bold">15,000 ل.س</text>
        <text x="252" y="188" text-anchor="end" fill="#344670" font-family="sans-serif" font-size="13">العملة:</text>
        <text x="28" y="188" text-anchor="start" fill="#12264F" font-family="sans-serif" font-size="13">SYP</text>
        <line x1="24" y1="214" x2="256" y2="214" stroke="#E1E2EC" stroke-dasharray="4 4"/>
        <rect x="28" y="232" width="224" height="76" rx="8" fill="#F2F4F8" stroke="#E1E2EC"/>
        <text x="140" y="262" text-anchor="middle" fill="#12264F" font-family="sans-serif" font-size="13" font-weight="bold">تم التحقق من بيانات الإشعار</text>
        <text x="140" y="286" text-anchor="middle" fill="#344670" font-family="sans-serif" font-size="12">اضغط للمعاينة بالحجم الكامل</text>
        <text x="140" y="338" text-anchor="middle" fill="#4C5D8A" font-family="monospace" font-size="11">بخدمتك • بوابة الإدارة</text>
      </svg>
    `);
  receipts = signal<PaymentReceiptItem[]>([
    {
      id: 1041,
      orderCode: 'طلب #ORD-1041',
      txnCode: 'TXN-88412',
      providerName: 'أبو خالد الحمصي (كهربائي منزل)',
      serviceName: 'تبديل إنارة مطبخ وتركيب سبوتات',
      amount: '15,000 ل.س',
      receiptImageUrl: this.defaultReceiptImage,
      uploadedAt: '2026-12-07 08:10',
      status: 'pending',
    },
    {
      id: 1042,
      orderCode: 'طلب #ORD-1042',
      txnCode: 'TXN-88419',
      providerName: 'رامي الحلبي (معلم سيراميك ورخام)',
      serviceName: 'تبليط أرضية صالة مساحة 30 م²',
      amount: '15,000 ل.س',
      receiptImageUrl: this.defaultReceiptImage,
      uploadedAt: '2026-12-08 14:25',
      status: 'pending',
    },
    {
      id: 1039,
      orderCode: 'طلب #ORD-1039',
      txnCode: 'TXN-88390',
      providerName: 'باسل الشامي (صحية وتمديدات)',
      serviceName: 'كشف تسريب مياه وتبديل مضخة',
      amount: '15,000 ل.س',
      receiptImageUrl: this.defaultReceiptImage,
      uploadedAt: '2026-12-06 11:00',
      confirmedLabel: 'تم الفتح بنجاح',
      status: 'confirmed',
    },
  ]);

  activeFilter = signal<PaymentFilterTab>('all');
  previewImageUrl = signal<string | null>(null);

  allCount = computed(() => this.receipts().length);
  pendingCount = computed(
    () => this.receipts().filter((r) => r.status === 'pending').length
  );
  confirmedCount = computed(
    () => this.receipts().filter((r) => r.status === 'confirmed').length
  );

  filteredReceipts = computed(() => {
    const tab = this.activeFilter();
    if (tab === 'all') return this.receipts();
    return this.receipts().filter((r) => r.status === tab);
  });

  setFilter(tab: PaymentFilterTab): void {
    this.activeFilter.set(tab);
  }

  confirmReceipt(id: number): void {
    this.receipts.update((list) =>
      list.map((item) =>
        item.id === id
          ? {
              ...item,
              status: 'confirmed',
              confirmedLabel: 'تم الفتح بنجاح',
            }
          : item
      )
    );
  }

  rejectReceipt(id: number): void {
    this.receipts.update((list) =>
      list.map((item) =>
        item.id === id
          ? {
              ...item,
              status: 'rejected',
              confirmedLabel: 'مرفوض',
            }
          : item
      )
    );
  }

  openPreview(url: string): void {
    this.previewImageUrl.set(url);
  }

  closePreview(): void {
    this.previewImageUrl.set(null);
  }
}
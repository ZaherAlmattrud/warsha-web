import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

export type OrderStatus = 'FREE_UNLOCKED' | 'LOCKED' | 'PENDING_VERIFICATION' | 'PAID_UNLOCKED';

export interface ProviderOrder {
  id: string;
  title: string;
  status: OrderStatus;
  description?: string;
  customerName?: string;
  customerPhone?: string;
  customerAddress?: string;
  generalArea?: string;
  unlockFee?: string;
}

export interface PortfolioItem {
  imageUrl: string;
  title: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  private router = inject(Router);
  @ViewChild('shamCashPanel') shamCashPanel!: ElementRef<HTMLElement>;

  logoUrl = 'favicon.svg';
  shamCashQrUrl = '';

  provider = {
    name: 'أبو خالد الحمصي',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  };

  isAvailable = true;
  totalFreeQuota = 50;
  remainingQuota = 12;

  get usedQuota(): number {
    return this.totalFreeQuota - this.remainingQuota;
  }

  get quotaPercentage(): number {
    return (this.remainingQuota / this.totalFreeQuota) * 100;
  }

  orders: ProviderOrder[] = [
    {
      id: '#ORD-1042',
      title: 'صيانة لوحة قواطع كهربائية',
      status: 'FREE_UNLOCKED',
      description: 'القاطع الرئيسي يفصل عند تشغيل السخان الكهربائي، نحتاج فحص التمديد وتبديل القاطع إذا لزم.',
      customerName: 'سامر محمد العلي',
      customerPhone: '0933 418 920',
      customerAddress: 'دمشق — المزة جبل، قرب جامع الإيمان، بناء رقم 14، طابق 3'
    },
    {
      id: '#ORD-1043',
      title: 'تمديد خط إنفرتر ومقابس غرفة',
      status: 'LOCKED',
      generalArea: 'دمشق — المزة',
      unlockFee: '15,000 ل.س'
    },
    {
      id: '#ORD-1041',
      title: 'تبديل إنارة مطبخ وتركيب سبوتات',
      status: 'PENDING_VERIFICATION',
      description: 'تم رفع صورة إشعار التحويل عبر شام كاش. ستُفتح بيانات الزبون مباشرة فور اعتماد الإدارة.'
    },
    {
      id: '#ORD-1039',
      title: 'تأسيس خط سخان وحماية رئيسية',
      status: 'PAID_UNLOCKED',
      customerName: 'فادي ناصر',
      customerPhone: '0944 712 308'
    }
  ];

  selectedOrder: ProviderOrder | null = this.orders[1];
  paymentReference = '';
  receiptFileName = '';
  receiptUploadedSuccess = false;

  portfolioItems: PortfolioItem[] = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=400&fit=crop',
      title: 'تجهيز لوحة قواطع ثلاثية الطور'
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
      title: 'توزيع نقاط الإنارة المخفية'
    }
  ];

  newWorkTitle = '';
  newWorkFileName = '';
  newWorkPreviewUrl = '';

  setAvailability(available: boolean): void {
    this.isAvailable = available;
  }

  selectOrderForPayment(order: ProviderOrder): void {
    this.selectedOrder = order;
    this.receiptUploadedSuccess = false;
    this.shamCashPanel?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  onReceiptFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.receiptFileName = input.files[0].name;
    }
  }

  submitShamCashReceipt(): void {
    if (!this.selectedOrder) return;
    this.receiptUploadedSuccess = true;
    this.selectedOrder.status = 'PENDING_VERIFICATION';
    this.selectedOrder.description = 'تم رفع صورة إشعار التحويل عبر شام كاش. ستُفتح بيانات الزبون مباشرة فور اعتماد الإدارة.';
  }

  onWorkFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.newWorkFileName = file.name;
      const reader = new FileReader();
      reader.onload = () => {
        this.newWorkPreviewUrl = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  addPortfolioItem(): void {
    if (!this.newWorkTitle.trim() || !this.newWorkPreviewUrl) return;
    this.portfolioItems.push({
      imageUrl: this.newWorkPreviewUrl,
      title: this.newWorkTitle.trim()
    });
    this.newWorkTitle = '';
    this.newWorkFileName = '';
    this.newWorkPreviewUrl = '';
  }

  removePortfolioItem(index: number): void {
    this.portfolioItems.splice(index, 1);
  }

  goToAccount(): void {
    this.router.navigate(['/provider/account']);
  }

  logout(): void {
    this.router.navigate(['/provider/login']);
  }
}
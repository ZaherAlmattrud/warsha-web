import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './register.html',
})
export class Register {
  fullName = signal('');
  phone = signal('');
  region = signal('دمشق - المزة');
  serviceTitle = signal('');
  password = signal('');
  confirmPassword = signal('');
  isSubmitting = signal(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  regions: string[] = [
    'دمشق - المزة',
    'دمشق - كفرسوسة',
    'دمشق - باب توما',
    'ريف دمشق - جرمانا',
    'ريف دمشق - قدسيا',
    'ريف دمشق - سقبا',
    'حلب - الفرقان',
    'حمص - الوعر',
    'اللاذقية - الزراعة',
  ];

  serviceOptions: string[] = [
    'كهربائي منزل',
    'كهربائي طاقة شمسية',
    'صحية وتمديدات مياه',
    'فني تكييف وتبريد',
    'دعم تقني وصيانة حاسوب',
    'توصيل طلبات وطرود',
    'نقل أثاث وشحن',
    'التعليم والدروس الخصوصية',
    'التصوير والمونتاج',
    'تصميم إعلانات ومحتوى',
    'نجار موبيليا وأبواب',
    'دهان وديكور',
  ];

  onSubmit(event: Event): void {
    event.preventDefault();
    this.errorMessage.set(null);
    this.successMessage.set(null);

    const nameVal = this.fullName().trim();
    const phoneVal = this.phone().trim();
    const serviceVal = this.serviceTitle().trim();
    const passVal = this.password();
    const confirmVal = this.confirmPassword();

    if (!nameVal) {
      this.errorMessage.set('يرجى إدخال الاسم الكامل.');
      return;
    }

    if (!phoneVal) {
      this.errorMessage.set('يرجى إدخال رقم الهاتف للتواصل.');
      return;
    }

    if (!serviceVal) {
      this.errorMessage.set('يرجى اختيار التخصص أو الخدمة الرئيسية.');
      return;
    }

    if (!passVal || passVal.length < 6) {
      this.errorMessage.set('يرجى إدخال كلمة مرور لا تقل عن 6 أحرف.');
      return;
    }

    if (passVal !== confirmVal) {
      this.errorMessage.set('كلمة المرور وتأكيدها غير متطابقين.');
      return;
    }

    this.isSubmitting.set(true);

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.successMessage.set('تم إرسال طلب التسجيل بنجاح! حسابك مؤهل للحصول على أول 50 طلباً مجانياً.');
    }, 500);
  }
}
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './login.html',
})
export class Login {
  identifier = signal('');
  password = signal('');
  rememberMe = signal(true);
  isSubmitting = signal(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  constructor(private router: Router) {}

  onSubmit(event: Event): void {
    event.preventDefault();
    this.errorMessage.set(null);
    this.successMessage.set(null);

    const idVal = this.identifier().trim();
    const passVal = this.password();

    if (!idVal) {
      this.errorMessage.set('يرجى إدخال رقم الهاتف أو البريد الإلكتروني.');
      return;
    }

    if (!passVal || passVal.length < 6) {
      this.errorMessage.set('يرجى إدخال كلمة مرور صحيحة (6 أحرف على الأقل).');
      return;
    }

    this.isSubmitting.set(true);

    // محاكاة تسجيل الدخول مؤقتاً لحين ربط الـ API
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.successMessage.set('تم التحقق من بيانات الدخول بنجاح. جارٍ التوجيه...');
    }, 500);
  }
}
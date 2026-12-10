<div dir="rtl" class="bg-surface text-on-surface font-body min-h-screen flex flex-col">

  <!-- Top Navigation Header -->
  <header class="sticky top-0 z-30 bg-surface-container-lowest border-b border-outline-variant">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <a routerLink="/" class="flex items-center gap-3">
          <ng-container *ngIf="logoUrl; else defaultBrandLogo">
            <img [src]="logoUrl" alt="شعار بخدمتك" class="w-16 h-16 rounded-xl object-contain bg-surface-container-lowest p-0.5">
          </ng-container>
          <ng-template #defaultBrandLogo>
            <div class="w-14 h-14 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-xs">
              <svg viewBox="0 0 48 48" class="w-9 h-9" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M12 16C12 13.7909 13.7909 12 16 12H32C34.2091 12 36 13.7909 36 16V26C36 32.6274 30.6274 38 24 38C17.3726 38 12 32.6274 12 26V16Z" stroke="currentColor" stroke-width="3" />
                <path d="M19 23L23 27L30 20" stroke="#E8590C" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
          </ng-template>
          <div class="flex flex-col">
            <span class="font-headline text-[18px] font-bold text-navy-deep leading-tight">بخدمتك</span>
            <span class="font-label text-[11px] font-medium text-on-surface-variant">لوحة المعلم مقدم الخدمة</span>
          </div>
        </a>
      </div>

      <div class="flex items-center gap-3">
        <a routerLink="/provider/profile" class="hidden sm:flex items-center gap-2.5 rounded-lg px-2 py-1 transition-colors duration-150 hover:bg-surface-container-low">
          <img [src]="avatarUrl()" [alt]="headerDisplayName()" class="w-9 h-9 rounded-full object-cover border border-outline-variant">
          <span class="font-label text-[14px] font-semibold text-navy-deep">{{ headerDisplayName() }}</span>
        </a>
        <button type="button" (click)="logout()" class="inline-flex items-center gap-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest px-3.5 py-2 font-label text-[12px] font-semibold text-on-surface-variant transition-colors duration-150 hover:bg-surface-container-low">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">logout</span>
          <span>خروج</span>
        </button>
      </div>
    </div>
  </header>

  <main class="flex-1 py-8">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">

      <!-- Page Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex flex-col gap-1">
          <h1 class="font-headline text-[28px] font-bold text-navy-deep">معلومات حساب مقدم الخدمة</h1>
          <p class="font-body text-[14px] text-on-surface-variant">
            يمكنك تعديل اسمك، صورتك الشخصية، أرقام التواصل، وكلمة المرور في أي وقت.
          </p>
        </div>
        <a routerLink="/provider/profile" class="inline-flex items-center justify-center gap-2 self-start sm:self-auto rounded-lg border border-outline-variant bg-surface-container-lowest text-navy-deep px-4 py-2.5 transition-colors duration-150 hover:border-brand-blue hover:bg-primary-container/40 shrink-0">
          <span class="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">dashboard</span>
          <span class="font-label text-[14px] font-semibold">لوحة الطلبات</span>
        </a>
      </div>

      <!-- Success Feedback Banner -->
      <div *ngIf="saveSuccess()" role="status" class="rounded-lg border border-outline-variant bg-primary-container p-4 flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <span class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary shrink-0">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">check_circle</span>
          </span>
          <div>
            <p class="font-title text-[16px] font-semibold text-navy-deep">تم حفظ التعديلات بنجاح</p>
            <p class="font-body text-[14px] text-on-surface-variant">تم تحديث بيانات حسابك الظاهرة للعملاء.</p>
          </div>
        </div>
        <button type="button" (click)="dismissBanner()" aria-label="إغلاق التنبيه" class="inline-flex items-center justify-center w-9 h-9 rounded border border-outline-variant bg-surface-container-lowest text-on-surface-variant transition-colors duration-150 hover:bg-surface-container-low">
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
        </button>
      </div>

      <!-- Profile Edit Form -->
      <form (ngSubmit)="saveProfile($event)" class="flex flex-col gap-6">

        <!-- Section 1: Photo & Identity + Phone Numbers -->
        <section aria-label="البيانات الشخصية وأرقام التواصل" class="rounded-lg border border-outline-variant bg-surface-container-lowest p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div class="flex flex-col gap-1 border-b border-outline-variant pb-4">
            <h2 class="font-title text-[18px] font-bold text-navy-deep">المعلومات الشخصية وأرقام التواصل</h2>
            <p class="font-body text-[14px] text-on-surface-variant">تظهر الصورة والاسم وأرقام الهاتف في ملفك العام للعملاء</p>
          </div>

          <!-- Profile Photo Upload Row -->
          <div class="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-4 rounded-lg bg-surface border border-outline-variant">
            <img [src]="avatarUrl()" alt="الصورة الشخصية لمقدم الخدمة" class="w-24 h-24 rounded-full object-cover border-2 border-outline-variant shrink-0">
            <div class="flex flex-col gap-2">
              <span class="font-title text-[16px] font-semibold text-navy-deep">الصورة الشخصية</span>
              <p class="font-body text-[14px] text-on-surface-variant">يفضّل صورة واضحة للوجه بصيغة JPG أو PNG</p>
              <div class="flex flex-wrap items-center gap-3 pt-1">
                <label for="avatar-upload-input" class="cursor-pointer inline-flex items-center justify-center gap-2 rounded border border-outline-variant bg-surface-container-lowest text-navy-deep px-4 py-2 transition-colors duration-150 hover:border-brand-blue hover:bg-primary-container/40">
                  <span class="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">photo_camera</span>
                  <span class="font-label text-[14px] font-semibold">تغيير الصورة</span>
                </label>
                <input #avatarInput id="avatar-upload-input" type="file" accept="image/*" class="sr-only" (change)="onAvatarSelected($event)">
                <button type="button" (click)="resetAvatar(avatarInput)" class="inline-flex items-center justify-center gap-1.5 rounded px-3 py-2 font-label text-[12px] font-semibold text-on-surface-variant transition-colors duration-150 hover:bg-surface-container-low hover:text-navy-deep">
                  <span>استعادة الافتراضية</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Name & Phones Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label class="md:col-span-2 flex flex-col gap-1.5">
              <span class="font-label text-[14px] font-semibold text-navy-deep">الاسم الكامل</span>
              <input type="text" required [ngModel]="fullName()" (ngModelChange)="fullName.set($event)" name="fullName" placeholder="مثال: أحمد محمد الخالد" class="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:border-brand-blue focus:ring-2 focus:ring-primary-container focus:outline-none">
            </label>

            <label class="flex flex-col gap-1.5">
              <span class="font-label text-[14px] font-semibold text-navy-deep">رقم الهاتف الأساسي</span>
              <div class="relative flex items-center">
                <span aria-hidden="true" class="absolute right-3.5 text-primary pointer-events-none">
                  <span class="material-symbols-outlined text-[20px]">call</span>
                </span>
                <input type="tel" inputmode="numeric" required [ngModel]="primaryPhone()" (ngModelChange)="primaryPhone.set($event)" name="primaryPhone" placeholder="09XX XXX XXX" dir="ltr" class="w-full rounded border border-outline-variant bg-surface-container-lowest pr-11 pl-4 py-2.5 text-right font-mono text-[13px] font-medium tabular-nums text-on-surface placeholder:text-outline focus:border-brand-blue focus:ring-2 focus:ring-primary-container focus:outline-none">
              </div>
              <span class="font-label text-[12px] font-semibold text-on-surface-variant">يُستخدم لتسجيل الدخول والتواصل الأساسي</span>
            </label>

            <label class="flex flex-col gap-1.5">
              <span class="font-label text-[14px] font-semibold text-navy-deep">رقم الهاتف الإضافي (اختياري)</span>
              <div class="relative flex items-center">
                <span aria-hidden="true" class="absolute right-3.5 text-outline pointer-events-none">
                  <span class="material-symbols-outlined text-[20px]">add_call</span>
                </span>
                <input type="tel" inputmode="numeric" [ngModel]="secondaryPhone()" (ngModelChange)="secondaryPhone.set($event)" name="secondaryPhone" placeholder="09XX XXX XXX" dir="ltr" class="w-full rounded border border-outline-variant bg-surface-container-lowest pr-11 pl-4 py-2.5 text-right font-mono text-[13px] font-medium tabular-nums text-on-surface placeholder:text-outline focus:border-brand-blue focus:ring-2 focus:ring-primary-container focus:outline-none">
              </div>
              <span class="font-label text-[12px] font-semibold text-on-surface-variant">رقم بديل أو واتساب في حال عدم الرد على الأساسي</span>
            </label>
          </div>
        </section>

        <!-- Section 2: Password Change -->
        <section aria-label="تعديل كلمة المرور" class="rounded-lg border border-outline-variant bg-surface-container-lowest p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div class="flex flex-col gap-1 border-b border-outline-variant pb-4">
            <h2 class="font-title text-[18px] font-bold text-navy-deep">الأمان وكلمة المرور</h2>
            <p class="font-body text-[14px] text-on-surface-variant">اترك الحقول فارغة إذا لم ترغب في تغيير كلمة المرور الحالية</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label class="md:col-span-2 flex flex-col gap-1.5">
              <span class="font-label text-[14px] font-semibold text-navy-deep">كلمة المرور الحالية</span>
              <div class="relative flex items-center">
                <span aria-hidden="true" class="absolute right-3.5 text-outline pointer-events-none">
                  <span class="material-symbols-outlined text-[20px]">lock</span>
                </span>
                <input [type]="showCurrentPassword() ? 'text' : 'password'" [ngModel]="currentPassword()" (ngModelChange)="currentPassword.set($event)" name="currentPassword" placeholder="أدخل كلمة المرور الحالية" class="w-full rounded border border-outline-variant bg-surface-container-lowest pr-11 pl-11 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:border-brand-blue focus:ring-2 focus:ring-primary-container focus:outline-none">
                <button type="button" (click)="togglePasswordVisibility('current')" aria-label="إظهار أو إخفاء كلمة المرور" class="absolute left-3 text-on-surface-variant hover:text-navy-deep">
                  <span class="material-symbols-outlined text-[20px]" aria-hidden="true">{{ showCurrentPassword() ? 'visibility_off' : 'visibility' }}</span>
                </button>
              </div>
            </label>

            <label class="flex flex-col gap-1.5">
              <span class="font-label text-[14px] font-semibold text-navy-deep">كلمة المرور الجديدة</span>
              <div class="relative flex items-center">
                <span aria-hidden="true" class="absolute right-3.5 text-outline pointer-events-none">
                  <span class="material-symbols-outlined text-[20px]">vpn_key</span>
                </span>
                <input [type]="showNewPassword() ? 'text' : 'password'" [ngModel]="newPassword()" (ngModelChange)="newPassword.set($event)" name="newPassword" placeholder="8 أحرف على الأقل" class="w-full rounded border border-outline-variant bg-surface-container-lowest pr-11 pl-11 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:border-brand-blue focus:ring-2 focus:ring-primary-container focus:outline-none">
                <button type="button" (click)="togglePasswordVisibility('new')" aria-label="إظهار أو إخفاء كلمة المرور الجديدة" class="absolute left-3 text-on-surface-variant hover:text-navy-deep">
                  <span class="material-symbols-outlined text-[20px]" aria-hidden="true">{{ showNewPassword() ? 'visibility_off' : 'visibility' }}</span>
                </button>
              </div>
            </label>

            <label class="flex flex-col gap-1.5">
              <span class="font-label text-[14px] font-semibold text-navy-deep">تأكيد كلمة المرور الجديدة</span>
              <div class="relative flex items-center">
                <span aria-hidden="true" class="absolute right-3.5 text-outline pointer-events-none">
                  <span class="material-symbols-outlined text-[20px]">vpn_key</span>
                </span>
                <input [type]="showConfirmPassword() ? 'text' : 'password'" [ngModel]="confirmPassword()" (ngModelChange)="confirmPassword.set($event)" name="confirmPassword" placeholder="أعد إدخال كلمة المرور الجديدة" class="w-full rounded border border-outline-variant bg-surface-container-lowest pr-11 pl-11 py-2.5 text-[14px] text-on-surface placeholder:text-outline focus:border-brand-blue focus:ring-2 focus:ring-primary-container focus:outline-none">
                <button type="button" (click)="togglePasswordVisibility('confirm')" aria-label="إظهار أو إخفاء تأكيد كلمة المرور" class="absolute left-3 text-on-surface-variant hover:text-navy-deep">
                  <span class="material-symbols-outlined text-[20px]" aria-hidden="true">{{ showConfirmPassword() ? 'visibility_off' : 'visibility' }}</span>
                </button>
              </div>
            </label>
          </div>
        </section>

        <!-- Form Actions -->
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3 pt-2">
          <button type="submit" class="inline-flex items-center justify-center gap-2 rounded bg-primary text-on-primary px-7 py-2.5 transition-colors duration-150 hover:bg-navy-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2">
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">save</span>
            <span class="font-label text-[14px] font-semibold">حفظ التعديلات</span>
          </button>
          <a routerLink="/provider/profile" class="inline-flex items-center justify-center gap-2 rounded border border-outline-variant bg-surface-container-lowest text-on-surface px-6 py-2.5 transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2">
            <span class="font-label text-[14px] font-semibold">إلغاء</span>
          </a>
        </div>

      </form>
    </div>
  </main>

  <footer class="bg-surface-container-lowest border-t border-outline-variant py-6 mt-auto">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <p class="font-body text-[14px] text-on-surface-variant text-center">© 2026 بخدمتك</p>
    </div>
  </footer>

</div>
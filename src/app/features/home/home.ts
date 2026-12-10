import { Component, signal, computed, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

export interface QuickServiceChip {
  label: string;
  icon: string;
  query: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './home.html',
})
export class Home implements OnInit, OnDestroy {
  searchQuery = signal('');
  locationMode = signal<'gps' | 'manual'>('gps');
  selectedRegion = signal('دمشق — المزة');
  manualFilterText = signal('');
  showManualDropdown = signal(false);

  regions = [
    'دمشق — المزة',
    'دمشق — المالكي',
    'دمشق — كفرسوسة',
    'ريف دمشق — جرمانا',
    'حلب — الفرقان',
    'حمص — الوعر',
  ];

  filteredRegions = computed(() => {
    const q = this.manualFilterText().trim().toLowerCase();
    if (!q) return this.regions;
    return this.regions.filter((r) => r.toLowerCase().includes(q));
  });

  quickServices: QuickServiceChip[] = [
    { label: 'صيانة وكهرباء منازل', icon: 'bolt', query: 'كهربائي منزل' },
    { label: 'التعليم والدروس الخصوصية', icon: 'school', query: 'التعليم والدروس الخصوصية' },
    { label: 'التصوير والمونتاج', icon: 'photo_camera', query: 'التصوير والمونتاج' },
    { label: 'تصميم إعلانات ومحتوى', icon: 'design_services', query: 'تصميم إعلانات ومحتوى' },
    { label: 'توصيل طلبات وطرود', icon: 'delivery_dining', query: 'توصيل طلبات وطرود' },
    { label: 'طاقة شمسية وإنفرترات', icon: 'solar_power', query: 'كهربائي طاقة شمسية' },
  ];

  private phrases = [
    'ابحث عن كهربائي منازل متاح الآن في منطقتك...',
    'اطلب معلم دروس خصوصية أو مصمم محتوى بضغطة زر...',
    'تواصل مباشر مع مقدمي الخدمات دون عمولة أو وسيط...',
  ];
  typedText = signal(this.phrases[0]);
  private phraseIndex = 0;
  private charIndex = this.phrases[0].length;
  private isDeleting = false;
  private timerId: ReturnType<typeof setTimeout> | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.scheduleTypewriter(1800);
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearTimeout(this.timerId);
    }
  }

  private scheduleTypewriter(delay: number): void {
    if (this.timerId) {
      clearTimeout(this.timerId);
    }
    this.timerId = setTimeout(() => this.tickTypewriter(), delay);
  }

  private tickTypewriter(): void {
    const current = this.phrases[this.phraseIndex];
    if (!this.isDeleting) {
      this.charIndex++;
      this.typedText.set(current.slice(0, this.charIndex));
      if (this.charIndex >= current.length) {
        this.isDeleting = true;
        this.scheduleTypewriter(1600);
        return;
      }
      this.scheduleTypewriter(45);
    } else {
      this.charIndex--;
      this.typedText.set(current.slice(0, this.charIndex));
      if (this.charIndex <= 0) {
        this.isDeleting = false;
        this.phraseIndex = (this.phraseIndex + 1) % this.phrases.length;
        this.scheduleTypewriter(300);
        return;
      }
      this.scheduleTypewriter(25);
    }
  }

  setLocationMode(mode: 'gps' | 'manual'): void {
    this.locationMode.set(mode);
    if (mode === 'gps') {
      this.showManualDropdown.set(false);
      if (!this.selectedRegion()) {
        this.selectedRegion.set('دمشق — المزة');
      }
    } else {
      this.manualFilterText.set(this.selectedRegion());
      this.showManualDropdown.set(true);
    }
  }

  selectRegion(region: string): void {
    this.selectedRegion.set(region);
    this.manualFilterText.set(region);
    this.showManualDropdown.set(false);
  }

  onSearchSubmit(event: Event): void {
    event.preventDefault();
    this.router.navigate(['/search'], {
      queryParams: {
        q: this.searchQuery().trim() || undefined,
        region: this.selectedRegion(),
      },
    });
  }

  goToService(query: string): void {
    this.router.navigate(['/search'], {
      queryParams: {
        q: query,
        region: this.selectedRegion(),
      },
    });
  }
}
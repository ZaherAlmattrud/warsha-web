import { Component, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

export interface ServiceProviderItem {
  id: string;
  name: string;
  serviceTitle: string;
  category: string;
  region: string;
  availableNow: boolean;
  experienceYears: number;
  rating: number;
  phone: string;
  summary: string;
}

@Component({
  selector: 'app-providers',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './providers.html',
})
export class Providers implements OnInit {
  searchQuery = signal('');
  selectedService = signal<string>('all');
  selectedRegion = signal<string>('all');
  onlyAvailable = signal<boolean>(false);
  selectedProvider = signal<ServiceProviderItem | null>(null);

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

  providersList: ServiceProviderItem[] = [
    {
      id: 'prv-1',
      name: 'أبو معاذ الشامي',
      serviceTitle: 'كهربائي طاقة شمسية',
      category: 'الكهرباء والطاقة',
      region: 'ريف دمشق - جرمانا',
      availableNow: true,
      experienceYears: 9,
      rating: 4.9,
      phone: '0933112233',
      summary: 'تركيب منظومات طاقة شمسية، إنفرترات، وبطاريات ليثيوم مع معايرة وصيانة دورية.',
    },
    {
      id: 'prv-2',
      name: 'سامر الحلبي',
      serviceTitle: 'دعم تقني وصيانة حاسوب',
      category: 'التقنية والمنزل',
      region: 'دمشق - المزة',
      availableNow: true,
      experienceYears: 7,
      rating: 4.8,
      phone: '0944223344',
      summary: 'تجهيز أنظمة التشغيل، شبكات محلية وراوترات، وحل مشاكل الأعطال البرمجية والمكتبية.',
    },
    {
      id: 'prv-3',
      name: 'مازن الدمشقي',
      serviceTitle: 'صحية وتمديدات مياه',
      category: 'الصحية والتكييف',
      region: 'دمشق - كفرسوسة',
      availableNow: false,
      experienceYears: 11,
      rating: 4.7,
      phone: '0955334455',
      summary: 'تأسيس شبكات مياه وصرف صحي، معالجة التسريبات، وتركيب سخانات ومضخات.',
    },
    {
      id: 'prv-4',
      name: 'رامي النجار',
      serviceTitle: 'نجار موبيليا وأبواب',
      category: 'النجارة والألمنيوم',
      region: 'ريف دمشق - سقبا',
      availableNow: true,
      experienceYears: 12,
      rating: 4.9,
      phone: '0966445566',
      summary: 'تفصيل أبواب وخزائن خشبية، صيانة مفصلات وأقفال، وتعديلات أثاث حسب المقاس.',
    },
    {
      id: 'prv-5',
      name: 'ليث الساحلي',
      serviceTitle: 'التصوير والمونتاج',
      category: 'التصوير والتصميم',
      region: 'اللاذقية - الزراعة',
      availableNow: true,
      experienceYears: 6,
      rating: 4.8,
      phone: '0988556677',
      summary: 'تصوير منتجات ومناسبات، وإنتاج مقاطع فيديو قصيرة للمشاريع والصفحات.',
    },
    {
      id: 'prv-6',
      name: 'عمر القدسي',
      serviceTitle: 'توصيل طلبات وطرود',
      category: 'التوصيل والنقل',
      region: 'ريف دمشق - قدسيا',
      availableNow: true,
      experienceYears: 4,
      rating: 4.6,
      phone: '0999667788',
      summary: 'توصيل سريع وآمن للطرود والمستلزمات اليومية داخل المدينة والمناطق المجاورة.',
    },
  ];

  serviceOptions = computed(() => {
    const unique = Array.from(new Set(this.providersList.map((p) => p.serviceTitle)));
    return ['all', ...unique];
  });

  filteredProviders = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const srv = this.selectedService();
    const reg = this.selectedRegion();
    const availOnly = this.onlyAvailable();

    return this.providersList.filter((item) => {
      const matchesService = srv === 'all' || item.serviceTitle === srv;
      const matchesRegion = reg === 'all' || item.region === reg;
      const matchesAvail = !availOnly || item.availableNow;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.serviceTitle.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);

      return matchesService && matchesRegion && matchesAvail && matchesQuery;
    });
  });

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const serviceParam = params.get('service');
      const regionParam = params.get('region');
      const qParam = params.get('q');

      if (serviceParam) {
        this.selectedService.set(serviceParam);
      }
      if (regionParam) {
        this.selectedRegion.set(regionParam);
      }
      if (qParam) {
        this.searchQuery.set(qParam);
      }
    });
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedService.set('all');
    this.selectedRegion.set('all');
    this.onlyAvailable.set(false);
  }

  openProviderDetails(provider: ServiceProviderItem): void {
    this.selectedProvider.set(provider);
  }

  closeProviderDetails(): void {
    this.selectedProvider.set(null);
  }
}
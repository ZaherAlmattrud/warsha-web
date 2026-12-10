import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

export interface CraftCategory {
  id: string;
  label: string;
}

export interface CraftServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  availableText: string;
  query: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './services.html',
})
export class Services {
  searchQuery = signal('');
  selectedCategory = signal<string>('all');

  categories: CraftCategory[] = [
    { id: 'all', label: 'الكل' },
    { id: 'education', label: 'التعليم والتدريب' },
    { id: 'media', label: 'التصوير والتصميم' },
    { id: 'delivery', label: 'التوصيل والنقل' },
    { id: 'electric', label: 'الكهرباء والطاقة' },
    { id: 'plumbing', label: 'الصحية والتكييف' },
    { id: 'building', label: 'البناء والترميم' },
    { id: 'decor', label: 'الدهان والديكور' },
    { id: 'wood', label: 'النجارة والألمنيوم' },
    { id: 'appliances', label: 'التقنية والمنزل' },
  ];

  crafts: CraftServiceItem[] = [
    {
      id: 'education-tutoring',
      title: 'التعليم والدروس الخصوصية',
      description: 'معلمون لكافة المواد، اللغات، والبرمجة',
      icon: 'school',
      category: 'education',
      availableText: '19 متاح',
      query: 'التعليم والدروس الخصوصية',
    },
    {
      id: 'photo-video',
      title: 'التصوير والمونتاج',
      description: 'تصوير مناسبات، منتجات، وإعلانات فيديو',
      icon: 'photo_camera',
      category: 'media',
      availableText: '11 متاح',
      query: 'التصوير والمونتاج',
    },
    {
      id: 'ad-design',
      title: 'تصميم إعلانات ومحتوى',
      description: 'تصميم بوسترات وشعارات وإعلانات رقمية',
      icon: 'design_services',
      category: 'media',
      availableText: '15 متاح',
      query: 'تصميم إعلانات ومحتوى',
    },
    {
      id: 'parcel-delivery',
      title: 'توصيل طلبات وطرود',
      description: 'توصيل فوري للطلبات والأغراض داخل المدينة',
      icon: 'delivery_dining',
      category: 'delivery',
      availableText: '24 متاح',
      query: 'توصيل طلبات وطرود',
    },
    {
      id: 'furniture-moving',
      title: 'نقل أثاث وشحن',
      description: 'فك ونقل أثاث منزلي ومكتبي مع تغليف',
      icon: 'local_shipping',
      category: 'delivery',
      availableText: '12 متاح',
      query: 'نقل أثاث وشحن',
    },
    {
      id: 'cleaning',
      title: 'تنظيف منازل ومكاتب',
      description: 'تنظيف شامل، تعقيم، وغسيل مفروشات وسجاد',
      icon: 'cleaning_services',
      category: 'appliances',
      availableText: '15 متاح',
      query: 'تنظيف منازل ومكاتب',
    },
    {
      id: 'it-support',
      title: 'دعم تقني وصيانة حاسوب',
      description: 'فرمتة، شبكات إنترنت، وحل أعطال البرمجيات',
      icon: 'computer',
      category: 'appliances',
      availableText: '10 متاحين',
      query: 'دعم تقني وصيانة حاسوب',
    },
    {
      id: 'translation-writing',
      title: 'ترجمة وكتابة محتوى',
      description: 'ترجمة مستندات، تدقيق لغوي، وكتابة تسويقية',
      icon: 'translate',
      category: 'education',
      availableText: '9 متاحين',
      query: 'ترجمة وكتابة محتوى',
    },
    {
      id: 'home-electrician',
      title: 'كهربائي منزل',
      description: 'تمديدات، لوحات قواطع، صيانة أعطال وإنارة',
      icon: 'bolt',
      category: 'electric',
      availableText: '18 متاح',
      query: 'كهربائي منزل',
    },
    {
      id: 'solar-electrician',
      title: 'كهربائي طاقة شمسية',
      description: 'تركيب ألواح، إنفرترات، وبطاريات ليثيوم',
      icon: 'solar_power',
      category: 'electric',
      availableText: '16 متاح',
      query: 'كهربائي طاقة شمسية',
    },
    {
      id: 'plumbing-water',
      title: 'صحية وتمديدات مياه',
      description: 'تأسيس شبكات، إصلاح تسريبات، وتركيب أطقم',
      icon: 'plumbing',
      category: 'plumbing',
      availableText: '14 متاح',
      query: 'صحية وتمديدات مياه',
    },
    {
      id: 'ac-tech',
      title: 'فني تكييف وتبريد',
      description: 'تركيب، تعبئة غاز، وتنظيف وصيانة مكيفات',
      icon: 'ac_unit',
      category: 'plumbing',
      availableText: '11 متاح',
      query: 'فني تكييف وتبريد',
    },
    {
      id: 'ceramic-marble',
      title: 'معلم سيراميك ورخام',
      description: 'تركيب أرضيات، جدران، ومجالي مطابخ بدقة',
      icon: 'grid_view',
      category: 'building',
      availableText: '12 متاح',
      query: 'معلم سيراميك ورخام',
    },
    {
      id: 'masonry-builder',
      title: 'معمرجي وبناء',
      description: 'تقطيع بلوك، تعديلات معمارية وترميم منازل',
      icon: 'foundation',
      category: 'building',
      availableText: '11 متاح',
      query: 'معمرجي وبناء',
    },
    {
      id: 'plasterer',
      title: 'طيّان وورشة إسمنت',
      description: 'طينة داخلية وخارجية، ترميم جدران وأسقف',
      icon: 'layers',
      category: 'building',
      availableText: '9 متاحين',
      query: 'طيّان وورشة إسمنت',
    },
    {
      id: 'gypsum-board',
      title: 'معلم جبسون بورد',
      description: 'أسقف مستعارة، قواطع ديكور، وإنارة مخفية',
      icon: 'carpenter',
      category: 'decor',
      availableText: '8 متاحين',
      query: 'معلم جبسون بورد',
    },
    {
      id: 'painting-decor',
      title: 'دهان وديكور',
      description: 'دهان زياتي ومائي، معجونة، وورق جدران',
      icon: 'format_paint',
      category: 'decor',
      availableText: '15 متاح',
      query: 'دهان وديكور',
    },
    {
      id: 'wood-carpenter',
      title: 'نجار موبيليا وأبواب',
      description: 'تفصيل وصيانة أبواب، خزائن، وأثاث خشبي',
      icon: 'handyman',
      category: 'wood',
      availableText: '10 متاحين',
      query: 'نجار موبيليا وأبواب',
    },
    {
      id: 'aluminum-glass',
      title: 'نجار ألمنيوم وبلور',
      description: 'تفصيل نوافذ ألمنيوم، بلور سيكوريت، ومطابخ',
      icon: 'window',
      category: 'wood',
      availableText: '7 متاحين',
      query: 'نجار ألمنيوم وبلور',
    },
    {
      id: 'blacksmith',
      title: 'حداد ولحام',
      description: 'أبواب حديد، شبابيك حماية، ومظلات معدنية',
      icon: 'hardware',
      category: 'wood',
      availableText: '9 متاحين',
      query: 'حداد ولحام',
    },
    {
      id: 'home-appliances',
      title: 'صيانة أجهزة منزلية',
      description: 'تصليح غسالات، برادات، أفران، وسخانات',
      icon: 'kitchen',
      category: 'appliances',
      availableText: '13 متاح',
      query: 'صيانة أجهزة منزلية',
    },
    {
      id: 'satellite-cctv',
      title: 'فني ستلايت وكاميرات',
      description: 'تركيب وضبط أطباق استقبال وكاميرات مراقبة',
      icon: 'router',
      category: 'electric',
      availableText: '6 متاحين',
      query: 'فني ستلايت وكاميرات',
    },
    {
      id: 'waterproofing',
      title: 'عزل أسطح ورطوبة',
      description: 'عزل مائي وحراري للأسطح والخزانات ومنع الرطوبة',
      icon: 'water_damage',
      category: 'building',
      availableText: '5 متاحين',
      query: 'عزل أسطح ورطوبة',
    },
    {
      id: 'elevators',
      title: 'تركيب وصيانة مصاعد',
      description: 'صيانة دورية، فحص أعطال، وتحديث أنظمة الأمان',
      icon: 'elevator',
      category: 'appliances',
      availableText: '4 متاحين',
      query: 'تركيب وصيانة مصاعد',
    },
  ];

  filteredCrafts = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const cat = this.selectedCategory();
    return this.crafts.filter((item) => {
      const matchesCat = cat === 'all' || item.category === cat;
      const matchesQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  });

  constructor(private router: Router) {}

  selectCategory(catId: string): void {
    this.selectedCategory.set(catId);
  }

  openService(service: CraftServiceItem): void {
    this.router.navigate(['/craftsmen'], {
      queryParams: { service: service.query },
    });
  }
}
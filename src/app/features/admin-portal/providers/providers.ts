import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export type ProviderStatus = 'active' | 'pending' | 'suspended';

export interface ServiceProviderItem {
  id: number;
  name: string;
  phone: string;
  serviceName: string;
  governorate: string;
  district: string;
  completedJobs: number;
  rating: number;
  status: ProviderStatus;
}

@Component({
  selector: 'app-admin-providers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './providers.html',
})
export class AdminProviders {
  providers = signal<ServiceProviderItem[]>([
    {
      id: 1,
      name: 'أحمد العلي',
      phone: '0933112233',
      serviceName: 'كهربائي منزل',
      governorate: 'دمشق',
      district: 'المزة',
      completedJobs: 48,
      rating: 4.9,
      status: 'active',
    },
    {
      id: 2,
      name: 'محمود الخطيب',
      phone: '0944223344',
      serviceName: 'صحية وتمديدات مياه',
      governorate: 'ريف دمشق',
      district: 'جرمانا',
      completedJobs: 31,
      rating: 4.7,
      status: 'active',
    },
    {
      id: 3,
      name: 'سامر الدمشقي',
      phone: '0955334455',
      serviceName: 'كهربائي طاقة شمسية',
      governorate: 'دمشق',
      district: 'المالكي',
      completedJobs: 12,
      rating: 4.8,
      status: 'pending',
    },
    {
      id: 4,
      name: 'فراس الحلبي',
      phone: '0966445566',
      serviceName: 'معلم سيراميك ورخام',
      governorate: 'حلب',
      district: 'الفرقان',
      completedJobs: 24,
      rating: 4.5,
      status: 'suspended',
    },
  ]);

  searchQuery = signal<string>('');
  selectedServiceFilter = signal<string>('all');
  selectedStatusFilter = signal<string>('all');

  availableServices = computed(() => {
    const unique = new Set(this.providers().map((p) => p.serviceName));
    return Array.from(unique);
  });

  filteredProviders = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const serviceFilter = this.selectedServiceFilter();
    const statusFilter = this.selectedStatusFilter();

    return this.providers().filter((item) => {
      const matchesService =
        serviceFilter === 'all' || item.serviceName === serviceFilter;
      const matchesStatus =
        statusFilter === 'all' || item.status === statusFilter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.phone.includes(q) ||
        item.district.toLowerCase().includes(q) ||
        item.governorate.toLowerCase().includes(q);

      return matchesService && matchesStatus && matchesQuery;
    });
  });

  providerToDelete = signal<ServiceProviderItem | null>(null);

  approveProvider(id: number): void {
    this.providers.update((list) =>
      list.map((p) => (p.id === id ? { ...p, status: 'active' } : p))
    );
  }

  toggleSuspendProvider(id: number): void {
    this.providers.update((list) =>
      list.map((p) => {
        if (p.id !== id) return p;
        const nextStatus: ProviderStatus =
          p.status === 'suspended' ? 'active' : 'suspended';
        return { ...p, status: nextStatus };
      })
    );
  }

  openDeleteModal(provider: ServiceProviderItem): void {
    this.providerToDelete.set(provider);
  }

  closeDeleteModal(): void {
    this.providerToDelete.set(null);
  }

  confirmDelete(): void {
    const target = this.providerToDelete();
    if (!target) return;
    this.providers.update((list) => list.filter((p) => p.id !== target.id));
    this.closeDeleteModal();
  }

  getStatusLabel(status: ProviderStatus): string {
    switch (status) {
      case 'active':
        return 'مفعّل';
      case 'pending':
        return 'بانتظار المراجعة';
      case 'suspended':
        return 'موقوف';
    }
  }
}
import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ServiceItem {
  id: number;
  order: number;
  name: string;
  providersCount: number;
  active: boolean;
}

@Component({
  selector: 'app-admin-services',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './services.html',
})
export class AdminServices {
  services = signal<ServiceItem[]>([
    { id: 1, order: 1, name: 'كهربائي منزل', providersCount: 18, active: true },
    { id: 2, order: 2, name: 'صحية وتمديدات مياه', providersCount: 14, active: true },
    { id: 3, order: 3, name: 'معلم سيراميك ورخام', providersCount: 12, active: true },
    { id: 4, order: 4, name: 'كهربائي طاقة شمسية', providersCount: 16, active: true },
    { id: 5, order: 5, name: 'نجار ألمنيوم وبلور', providersCount: 0, active: false },
  ]);

  sortedServices = computed(() =>
    [...this.services()].sort((a, b) => a.order - b.order)
  );

  // Create / Edit Modal State
  isFormModalOpen = signal<boolean>(false);
  editingServiceId = signal<number | null>(null);
  formName = signal<string>('');
  formOrder = signal<number>(6);
  formActive = signal<boolean>(true);

  // Delete Modal State
  serviceToDelete = signal<ServiceItem | null>(null);

  openCreateModal(): void {
    this.editingServiceId.set(null);
    this.formName.set('');
    const nextOrder =
      this.services().length > 0
        ? Math.max(...this.services().map((s) => s.order)) + 1
        : 1;
    this.formOrder.set(nextOrder);
    this.formActive.set(true);
    this.isFormModalOpen.set(true);
  }

  openEditModal(service: ServiceItem): void {
    this.editingServiceId.set(service.id);
    this.formName.set(service.name);
    this.formOrder.set(service.order);
    this.formActive.set(service.active);
    this.isFormModalOpen.set(true);
  }

  closeFormModal(): void {
    this.isFormModalOpen.set(false);
    this.editingServiceId.set(null);
  }

  saveService(event: Event): void {
    event.preventDefault();
    const trimmedName = this.formName().trim();
    if (!trimmedName) return;

    const editId = this.editingServiceId();
    const orderVal = Number(this.formOrder()) || 1;
    const activeVal = this.formActive();

    if (editId !== null) {
      this.services.update((list) =>
        list.map((item) =>
          item.id === editId
            ? { ...item, name: trimmedName, order: orderVal, active: activeVal }
            : item
        )
      );
    } else {
      const nextId =
        this.services().length > 0
          ? Math.max(...this.services().map((s) => s.id)) + 1
          : 1;
      this.services.update((list) => [
        ...list,
        {
          id: nextId,
          order: orderVal,
          name: trimmedName,
          providersCount: 0,
          active: activeVal,
        },
      ]);
    }

    this.closeFormModal();
  }

  openDeleteModal(service: ServiceItem): void {
    this.serviceToDelete.set(service);
  }

  closeDeleteModal(): void {
    this.serviceToDelete.set(null);
  }

  confirmDelete(): void {
    const target = this.serviceToDelete();
    if (!target) return;
    this.services.update((list) => list.filter((item) => item.id !== target.id));
    this.closeDeleteModal();
  }
}
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface RegionItem {
  id: number;
  governorate: string;
  name: string;
  providersCount: number;
  active: boolean;
}

@Component({
  selector: 'app-admin-regions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './regions.html',
})
export class AdminRegions {
  governorates = ['دمشق', 'ريف دمشق', 'حلب', 'حمص', 'اللاذقية'];

  regions = signal<RegionItem[]>([
    { id: 1, governorate: 'دمشق', name: 'المزة', providersCount: 32, active: true },
    { id: 2, governorate: 'دمشق', name: 'المالكي', providersCount: 19, active: true },
    { id: 3, governorate: 'ريف دمشق', name: 'جرمانا', providersCount: 27, active: true },
    { id: 4, governorate: 'حلب', name: 'الفرقان', providersCount: 15, active: true },
  ]);

  // Create / Edit Modal State
  isFormModalOpen = signal<boolean>(false);
  editingRegionId = signal<number | null>(null);
  formGovernorate = signal<string>('دمشق');
  formName = signal<string>('');
  formActive = signal<boolean>(true);

  // Delete Modal State
  regionToDelete = signal<RegionItem | null>(null);

  openCreateModal(): void {
    this.editingRegionId.set(null);
    this.formGovernorate.set('دمشق');
    this.formName.set('');
    this.formActive.set(true);
    this.isFormModalOpen.set(true);
  }

  openEditModal(region: RegionItem): void {
    this.editingRegionId.set(region.id);
    this.formGovernorate.set(region.governorate);
    this.formName.set(region.name);
    this.formActive.set(region.active);
    this.isFormModalOpen.set(true);
  }

  closeFormModal(): void {
    this.isFormModalOpen.set(false);
    this.editingRegionId.set(null);
  }

  saveRegion(event: Event): void {
    event.preventDefault();
    const trimmedName = this.formName().trim();
    if (!trimmedName) return;

    const editId = this.editingRegionId();
    const gov = this.formGovernorate();
    const active = this.formActive();

    if (editId !== null) {
      this.regions.update((list) =>
        list.map((item) =>
          item.id === editId
            ? { ...item, governorate: gov, name: trimmedName, active }
            : item
        )
      );
    } else {
      const nextId =
        this.regions().length > 0
          ? Math.max(...this.regions().map((r) => r.id)) + 1
          : 1;
      this.regions.update((list) => [
        ...list,
        {
          id: nextId,
          governorate: gov,
          name: trimmedName,
          providersCount: 0,
          active,
        },
      ]);
    }

    this.closeFormModal();
  }

  openDeleteModal(region: RegionItem): void {
    this.regionToDelete.set(region);
  }

  closeDeleteModal(): void {
    this.regionToDelete.set(null);
  }

  confirmDelete(): void {
    const target = this.regionToDelete();
    if (!target) return;
    this.regions.update((list) => list.filter((item) => item.id !== target.id));
    this.closeDeleteModal();
  }
}
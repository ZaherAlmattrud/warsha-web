import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-account-info',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './account-info.html',
})
export class AccountInfo {
  private router = inject(Router);

  logoUrl = 'favicon.svg';

  readonly defaultAvatar =
    'https://lh3.googleusercontent.com/aida/ALJJyrBSPQJGtaj5v3bWVG2UYjNhgtbj3aLQRBLeZRKNKxwsoVSvU6IIpHdck8rpPcJqUn8DLgzn3t_fnrLS15VnPhCQJqPCheAwRcYz4Lcj8XamEM55yNkjunlacQaKByPnFK_uObqPQTI2uDfFqEP5zs9fJ8fxNVgVVQfJSkVOQXAFkYiKjH_txNdgHeRNtA_n4oqAFB2QigmyUbbbDN-ezFFkbWxVSvFJLc4bM-H3J6YbTCYPdQawtBILHDAr';

  avatarUrl = signal<string>(this.defaultAvatar);
  fullName = signal<string>('أبو خالد الحمصي');
  headerDisplayName = signal<string>('أبو خالد الحمصي');
  primaryPhone = signal<string>('0944 123 456');
  secondaryPhone = signal<string>('0988 654 321');

  currentPassword = signal<string>('');
  newPassword = signal<string>('');
  confirmPassword = signal<string>('');

  showCurrentPassword = signal<boolean>(false);
  showNewPassword = signal<boolean>(false);
  showConfirmPassword = signal<boolean>(false);

  saveSuccess = signal<boolean>(false);

  onAvatarSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files && input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        this.avatarUrl.set(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  resetAvatar(fileInput?: HTMLInputElement): void {
    this.avatarUrl.set(this.defaultAvatar);
    if (fileInput) {
      fileInput.value = '';
    }
  }

  togglePasswordVisibility(field: 'current' | 'new' | 'confirm'): void {
    if (field === 'current') {
      this.showCurrentPassword.update((v) => !v);
    } else if (field === 'new') {
      this.showNewPassword.update((v) => !v);
    } else {
      this.showConfirmPassword.update((v) => !v);
    }
  }

  saveProfile(event: Event): void {
    event.preventDefault();
    const trimmedName = this.fullName().trim();
    if (trimmedName) {
      this.headerDisplayName.set(trimmedName);
      this.fullName.set(trimmedName);
    }
    this.saveSuccess.set(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  dismissBanner(): void {
    this.saveSuccess.set(false);
  }

  logout(): void {
    this.router.navigate(['/provider/login']);
  }
}
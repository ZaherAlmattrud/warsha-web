import { Routes } from '@angular/router';
import { PublicLayout } from './layouts/public-layout/public-layout';
import { Home } from './features/home/home';
import { Services } from './features/services/services';
import { Providers } from './features/providers/providers';
import { Login } from './features/provider-portal/login/login';
import { Register } from './features/provider-portal/register/register';
import { Profile } from './features/provider-portal/profile/profile';

export const routes: Routes = [
  {
    path: 'admin/login',
    loadComponent: () =>
      import('./features/admin-portal/login/login').then((m) => m.AdminLogin),
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./layouts/admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      {
        path: 'home',
        loadComponent: () =>
          import('./features/admin-portal/home/home').then((m) => m.AdminHome),
      },
      {
        path: 'services',
        loadComponent: () =>
          import('./features/admin-portal/services/services').then((m) => m.AdminServices),
      },
      {
        path: 'regions',
        loadComponent: () =>
          import('./features/admin-portal/regions/regions').then((m) => m.AdminRegions),
      },
      {
        path: 'providers',
        loadComponent: () =>
          import('./features/admin-portal/providers/providers').then((m) => m.AdminProviders),
      },
      {
        path: 'payments',
        loadComponent: () =>
          import('./features/admin-portal/payments/payments').then((m) => m.AdminPayments),
      },
      {
        path: 'payment-settings',
        loadComponent: () =>
          import('./features/admin-portal/payment-settings/payment-settings').then(
            (m) => m.AdminPaymentSettings
          ),
      },
    ],
  },
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', component: Home },
      { path: 'home', redirectTo: '', pathMatch: 'full' },
      { path: 'services', component: Services },
      { path: 'providers', component: Providers },
    ],
  },
  { path: 'provider/login', component: Login },
  { path: 'provider/register', component: Register },
  { path: 'provider/profile', component: Profile },
  {
    path: 'provider/account',
    loadComponent: () =>
      import('./features/provider-portal/account-info/account-info').then((m) => m.AccountInfo),
  },

];
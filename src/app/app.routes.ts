import { Routes } from '@angular/router';
import { PublicLayout } from './layouts/public-layout/public-layout';
import { Home } from './features/home/home';
import { Services } from './features/services/services';
import { Providers } from './features/providers/providers';

export const routes: Routes = [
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
];
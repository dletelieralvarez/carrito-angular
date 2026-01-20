import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MsalGuard } from '@azure/msal-angular';

export const routes: Routes = [
  {
    path: 'profile',
    canActivate: [MsalGuard],
  },
  {
    path: '',
    component: HomeComponent,
  },
  
];

import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Appointment } from './appointment/appointment';
import { Info } from './info/info';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'appointment', component: Appointment },
  { path: 'info', component: Info },
];

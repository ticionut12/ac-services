import { provideRouter, Routes } from '@angular/router';
import { Home } from './home/home';
import { Appointment } from './appointment/appointment';
import { Info } from './info/info';

const routes: Routes = [
  { path: '', component: Home },
  { path: 'appointment', component: Appointment },
  { path: 'info', component: Info },
];

export const appConfig = {
  providers: [provideRouter(routes)],
};

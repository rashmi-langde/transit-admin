import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layout/admin-layout';
import { VehicleListComponent } from './features/vehicles/pages/vehicle-list';
import { Dashboard } from './features/dashboard/pages/dashboard/dashboard';
export const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
  {
    path: '',
    component: Dashboard
  },
  {
    path: 'vehicles',
    component: VehicleListComponent
  }
]
  }
];
import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layout/admin-layout';
import { VehicleListComponent } from './features/vehicles/pages/vehicle-list';

export const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      {
        path: '',
        component: VehicleListComponent
      }
    ]
  }
];
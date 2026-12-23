import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VehicleListComponent } from './features/vehicles/pages/vehicle-list';
@Component({
  imports: [RouterOutlet, VehicleListComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('transit-admin-app');
}

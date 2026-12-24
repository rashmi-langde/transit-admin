import { Component, signal } from '@angular/core';
import { Vehicle } from '../../../models/vehicle';
import { CommonModule } from '@angular/common';
import { VehicleService } from '../services/vehicle.service';
@Component({
  selector: 'app-vehicle-list',
  standalone: true,
  imports: [CommonModule],
  styleUrl: './vehicle-list.scss',
  template: `
    <h2>Vehicle List</h2>

    <p>Welcome to Transit Admin Portal.</p>
  
  <ul>
  @for (vehicle of vehicles(); track vehicle.id) {
    <li>
      {{ vehicle.id }} - {{ vehicle.name }} -
      <span [class.active]="vehicle.status === 'active'"
            [class.inactive]="vehicle.status === 'inactive'">
        {{ vehicle.status }}
      </span>
    </li>
  }
</ul>
`
})
export class VehicleListComponent {
constructor(private vehicleService: VehicleService) {
  this.vehicleService.getVehicles().subscribe((data: Vehicle[]) => {
    this.vehicles.set(data);
    console.log(this.vehicles);
  });

}
vehicles = signal<Vehicle[]>([]);
}
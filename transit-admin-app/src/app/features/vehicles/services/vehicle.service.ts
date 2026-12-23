import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Vehicle } from '../../../models/vehicle';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  private apiUrl = '/mock/vehicles.json';

  constructor(private http: HttpClient) {}

  getVehicles() {
    return this.http.get<Vehicle[]>(this.apiUrl);
  }
}
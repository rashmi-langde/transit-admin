import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './header/sidebar/sidebar';
import { Header } from './header/header';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [Header, SidebarComponent, RouterOutlet],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss'
})
export class AdminLayoutComponent {}
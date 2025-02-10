import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Button } from 'primeng/button';
import { HeaderComponent } from '../../../shared/layout/header/header.component';
import { NavigationComponent } from '../../../shared/layout/navigation/navigation.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [HeaderComponent, NavigationComponent, RouterOutlet, Button],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent {}

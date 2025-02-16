import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { HeaderComponent } from '../../../shared/layout/header/header.component';
import { NavigationComponent } from '../../../shared/layout/navigation/navigation.component';
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [SharedModule, RouterOutlet, Button, Toast, ConfirmDialog],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent {}

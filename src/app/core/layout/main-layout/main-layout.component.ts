import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingService } from '@service/loading.service';
import { Button } from 'primeng/button';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Toast } from 'primeng/toast';
import { Observable } from 'rxjs';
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
export class MainLayoutComponent {
  loading$: Observable<boolean>;
  constructor(private loadingService: LoadingService) {
    this.loading$ = this.loadingService.loading$;
  }
}

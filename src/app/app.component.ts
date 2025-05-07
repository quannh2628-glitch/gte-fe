import { AfterViewInit, Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    const root = document.querySelector(':root') as HTMLElement;
    if (root) {
      root.style.setProperty('--p-primary-50', '#fefbe8');
      root.style.setProperty('--p-primary-100', '#fef7c3');
      root.style.setProperty('--p-primary-200', '#feee95');
      root.style.setProperty('--p-primary-300', '#fde272');
      root.style.setProperty('--p-primary-400', '#fab005');
      root.style.setProperty('--p-primary-500', '#fab005');
      root.style.setProperty('--p-primary-600', '#eaaa08');
      root.style.setProperty('--p-primary-700', '#ca8504');
      root.style.setProperty('--p-primary-800', '#854a0e');
      root.style.setProperty('--p-primary-900', '#713b12');
      root.style.setProperty('--p-primary-950', '#713b12');
    }
  }

  title = 'gos';
}

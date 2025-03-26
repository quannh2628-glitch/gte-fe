import { HttpClient } from '@angular/common/http';
import { Component, Input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { SizeEnum } from '@enum/size.enum';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
})
export class IconComponent {
  @Input() svgIcon: string = '';
  @Input() size: SizeEnum = SizeEnum.MD;
  @Input() className = '';
  svgContent: SafeHtml | null = null;

  constructor(
    private http: HttpClient,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit(): void {
    if (this.svgIcon) {
      const path = `assets/icon/${this.svgIcon}.svg`;

      this.http.get(path, { responseType: 'text' }).subscribe({
        next: (svgText) => {
          this.svgContent = this.sanitizer.bypassSecurityTrustHtml(svgText);
        },
        error: (err) => {
          console.error(`error while loading icon: ${path}`, err);
        },
      });
    }
  }
}

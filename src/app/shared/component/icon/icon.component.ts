import { Component, Input } from '@angular/core';
import { SafeHtml } from '@angular/platform-browser';
import { SizeEnum } from '@enum/size.enum';
import { IconService } from './icon.service';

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
  private cache: Map<string, SafeHtml> = new Map();

  constructor(private iconService: IconService) {}

  ngOnInit(): void {
    if (this.svgIcon) {
      if (this.svgIcon) {
        this.iconService.getIcon(this.svgIcon).subscribe((icon) => {
          this.svgContent = icon;
        });
      }
    }
  }
}

import { Component, Input } from '@angular/core';
import { ButtonType } from '@enum/button.type';
import { SizeEnum } from '@enum/size.enum';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  @Input() size: SizeEnum = SizeEnum.MD;
  @Input() type: ButtonType = ButtonType.Primary;
  @Input() icon = '';
  @Input() label = '';
  @Input() disabled = false;
}

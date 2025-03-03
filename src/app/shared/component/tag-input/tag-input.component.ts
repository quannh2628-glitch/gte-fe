import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-tag-input',
  templateUrl: './tag-input.component.html',
  styleUrls: ['./tag-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TagInputComponent),
      multi: true
    }
  ]
})
export class TagInputComponent implements ControlValueAccessor {
  tags: string[] = [];
  newTag = '';
  disabled = false;

  private onChange: (value: string[]) => void = () => {
  };
  private onTouched: () => void = () => {
  };

  writeValue(value: string[]): void {
    this.tags = value || [];
  }

  registerOnChange(fn: (value: string[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  addTag(event: KeyboardEvent) {
    if (this.newTag.trim() && event.key === 'Enter') {
      if (!this.tags.includes(this.newTag.trim())) {
        this.tags.push(this.newTag.trim());
        this.onChange(this.tags);
      }
      this.newTag = '';
    }
  }

  removeTag(index: number) {
    this.tags.splice(index, 1);
    this.onChange(this.tags);
  }
}

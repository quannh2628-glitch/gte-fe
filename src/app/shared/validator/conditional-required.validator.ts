import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function conditionalRequiredValidator(isRequiredFn: () => boolean): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (isRequiredFn() && !control.value) {
      return { required: true };
    } else {
      return null;
    }
  };
}

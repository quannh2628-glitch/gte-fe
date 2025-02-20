import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ProfileModel } from '@model/profile.model';
import { UserService } from '@service/user.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();

  mForm: FormGroup;
  avatarUrl = '';
  constructor(
    private fb: FormBuilder,
    private userService: UserService,
  ) {
    this.mForm = this.fb.group({
      id: [{ value: '', disabled: true }],
      engName: [{ value: '', disabled: true }],
      code: [{ value: '', disabled: true }],
      shortName: [{ value: '', disabled: true }],
      avatarUrl: [''],
      phoneNumber: [{ value: '', disabled: true }],
      email: [{ value: '', disabled: true }],
      emailPassword: [''],
      department: [{ value: '', disabled: true }],
      title: [{ value: '', disabled: true }],
      signature: [''],
    });
  }

  ngOnInit(): void {
    this.userService.getProfile().subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        const data = res.data as ProfileModel;
        this.mForm.patchValue(res.data);
        this.avatarUrl = data.avatarUrl;
        return;
      }
    });
  }

  onClose() {
    this.visibleChange.emit(false);
  }

  onSave() {}
}

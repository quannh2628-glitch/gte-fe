import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ApiResponseModel } from '@model/base/api-response.model';
import { ProfileModel } from '@model/profile.model';
import { ToastService } from '@service/toast.service';
import { UserService } from '@service/user.service';
import { EditorInitEvent } from 'primeng/editor';
import { environment } from '../../../../../environments/environment';
import { AppState } from '../../../state/app.state';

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
  image?: any;
  imagePreview: any;
  quillEditor: any;
  get emailPassword() {
    return this.mForm.get('emailPassword') as FormControl;
  }

  get signature() {
    return this.mForm.get('signature') as FormControl;
  }
  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private toastService: ToastService,
    private appState: AppState,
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

  onSave() {
    const formData = new FormData();
    formData.append('EmailPassword', this.emailPassword.value);
    formData.append('Signature', this.signature.value);
    formData.append('Avatar', this.image);
    this.userService.updateProfile(formData).subscribe((res: ApiResponseModel) => {
      if (res.succeeded) {
        const data = res.data as ProfileModel;
        const profile = this.appState.profile()!;
        profile.avatarUrl = data.avatarUrl;
        this.appState.setProfile(profile);
        this.toastService.success('User profile is updated!');
        this.onClose();
        return;
      }
    });
  }

  onChangeImage(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.image = file;
      const fileReader = new FileReader();
      fileReader.onload = () => {
        this.imagePreview = fileReader.result;
      };
      fileReader.readAsDataURL(file);
    }
  }

  get serverUrl() {
    return environment.server;
  }

  onEditorInit(event: EditorInitEvent) {
    this.quillEditor = event.editor;

    this.quillEditor.root.addEventListener('paste', (e: ClipboardEvent) => {
      e.preventDefault();
      const html = (e.clipboardData || (window as any).clipboardData).getData('text/html');
      console.log(html);
      if (html) {
        this.quillEditor.clipboard.dangerouslyPasteHTML(this.quillEditor.getSelection().index, html);
      }
    });
  }
}

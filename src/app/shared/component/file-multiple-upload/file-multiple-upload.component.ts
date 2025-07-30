import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SizeEnum } from '@enum/size.enum';
import { FileModel } from '@model/file.model';
import { FileSelectEvent } from 'primeng/fileupload';

@Component({
  selector: 'app-file-multiple-upload',
  templateUrl: './file-multiple-upload.component.html',
  styleUrl: './file-multiple-upload.component.scss',
})
export class FileMultipleUploadComponent {
  @Input() fileModels: FileModel[] = [];
  @Input() set uploadingFiles(files: any[]) {
    this._uploadingFiles = files || [];
  }
  _uploadingFiles: any[] = [];
  @Output() uploadFileChange = new EventEmitter<any>();

  sizeEnum = SizeEnum;
  onSelectFile(event: FileSelectEvent) {
    this._uploadingFiles = event.currentFiles;
    this.uploadFileChange.emit(this._uploadingFiles);
  }

  onRemoveFile(event: any, idx: number) {
    event.stopPropagation();
    this._uploadingFiles.splice(idx, 1);
    this.uploadFileChange.emit(this._uploadingFiles);
  }

  choose(event: any, callback: any): void {
    callback();
  }

  getDatetime(idx: number) {}
}

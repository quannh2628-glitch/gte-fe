import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { SizeEnum } from '@enum/size.enum';
import { FileModel } from '@model/file.model';
import { FileService } from '@service/file.service';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { FileSelectEvent } from 'primeng/fileupload';
import { CommonHelper } from '../../helper/common.helper';
import { DownloadHelper } from '../../helper/download.helper';

@Component({
  selector: 'app-file-multiple-upload',
  templateUrl: './file-multiple-upload.component.html',
  styleUrl: './file-multiple-upload.component.scss',
})
export class FileMultipleUploadComponent implements OnChanges {
  @Input() fileModels: FileModel[] = [];
  @Input() uploadingFiles: File[] = [];
  @Input() maxFileSize = 3145728;
  @Input() maxFileNum = 10;
  _uploadingFiles: any[] = [];
  @Output() uploadFileChange = new EventEmitter<any>();
  sizeEnum = SizeEnum;
  start = 0;
  changed = false;
  constructor(
    private fileService: FileService,
    private toastService: ToastService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { uploadingFiles, fileModels } = _.cloneDeep(changes);
    console.log(fileModels, uploadingFiles);
    if (uploadingFiles && uploadingFiles.currentValue) {
      this._uploadingFiles = this.uploadingFiles;
    }
  }

  onSelectFile(event: FileSelectEvent) {
    this.changed = true;
    for (let i = 0; i < event.currentFiles.length; i++) {
      const file = event.currentFiles[i];
      if (file.size > this.maxFileSize) {
        this.toastService.error(`File size exceeds ${_.round(this.maxFileSize / (1024 * 1024))} MB`);
        event.currentFiles.splice(i, 1);
        return;
      }
      if (!CommonHelper.isValidFilename(file.name)) {
        this.toastService.error(`File name contains special characters (<, >, :, " ,/, \\, |, ? ,*, ..). Please rename and try again!`);
        event.currentFiles.splice(i, 1);
        return;
      }
    }
    if (this._uploadingFiles.length + 1 > this.maxFileNum) {
      event.currentFiles.splice(event.currentFiles.length - 1, 1);
      this.toastService.error(`Number of files exceeds ${this.maxFileNum}`);
      return;
    }
    this.uploadFileChange.emit({
      type: 'add',
      files: event.currentFiles,
    });
  }

  onRemoveFile(event: any, idx: number) {
    event.stopPropagation();
    this.uploadFileChange.emit({
      type: 'remove',
      files: this._uploadingFiles[idx],
      idx: idx,
    });
  }

  choose(event: any, callback: any): void {
    callback();
  }

  onDownload(event: any, idx: number) {
    event.stopPropagation();
    if (!this.fileModels[idx].id) {
      return;
    }
    this.fileService.downloadFile(this.fileModels[idx].id).subscribe((blob: Blob) => {
      DownloadHelper.downloadFile(blob, this.fileModels[idx].name);
    });
  }
}

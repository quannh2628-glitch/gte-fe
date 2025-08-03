import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { SizeEnum } from '@enum/size.enum';
import { FileModel } from '@model/file.model';
import { FileService } from '@service/file.service';
import { FileSelectEvent } from 'primeng/fileupload';
import { DownloadHelper } from '../../helper/download.helper';

@Component({
  selector: 'app-file-multiple-upload',
  templateUrl: './file-multiple-upload.component.html',
  styleUrl: './file-multiple-upload.component.scss',
})
export class FileMultipleUploadComponent implements OnChanges {
  @Input() fileModels: FileModel[] = [];
  @Input() uploadingFiles: File[] = [];
  _uploadingFiles: any[] = [];
  @Output() uploadFileChange = new EventEmitter<any>();

  sizeEnum = SizeEnum;

  constructor(private fileService: FileService) {}

  ngOnChanges(changes: SimpleChanges): void {
    const { uploadingFiles } = changes;
    if (uploadingFiles && uploadingFiles.currentValue) {
      this._uploadingFiles = this.uploadingFiles;
    }
  }

  onSelectFile(event: FileSelectEvent) {
    this._uploadingFiles.push(event.currentFiles);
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
    this.fileService.downloadFile(this.fileModels[idx].id).subscribe((blob: Blob) => {
      DownloadHelper.downloadFile(blob, this.fileModels[idx].name);
    });
  }
}

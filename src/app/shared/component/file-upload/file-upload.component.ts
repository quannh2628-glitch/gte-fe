import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { SizeEnum } from '@enum/size.enum';
import { FileModel } from '@model/file.model';
import { ToastService } from '@service/toast.service';
import * as _ from 'lodash';
import { CommonHelper } from '../../helper/common.helper';

@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss',
})
export class FileUploadComponent implements OnChanges {
  file: File | null = null;
  hasFile: boolean = false;
  changed = false;
  sizeEnum = SizeEnum;
  @Input() fileModel?: FileModel;
  @Input() inputFile: any;
  @Input() canDownload = false;
  @Input() maxSize = 3145728;
  @Output() inputFileChange = new EventEmitter<File | null>();
  @Output() download = new EventEmitter();

  constructor(private toastService: ToastService) {}
  ngOnChanges(changes: SimpleChanges): void {
    const { inputFile, fileModel } = changes;
    if (inputFile && inputFile.currentValue) {
      this.hasFile = true;
      this.file = new File([], this.inputFile.name, {
        type: 'application/octet-stream',
        lastModified: new Date().getTime(),
      });
    }
  }

  onSelectFile(event: any) {
    if (event.files && event.files.length > 0) {
      this.file = event.files[0];
      if (this.file!.size > this.maxSize) {
        this.toastService.error(`File size exceeds ${_.round(this.maxSize / (1024 * 1024))} MB`);
        event.currentFiles.splice(0, 1);
        this.file = null;
        return;
      }
      if (!CommonHelper.isValidFilename(this.file!.name)) {
        this.toastService.error(`File name contains special characters (<, >, :, " ,/, \\, |, ? ,*, ..). Please rename and try again!`);
        event.currentFiles.splice(0, 1);
        this.file = null;
        return;
      }
      this.hasFile = true;

      this.inputFileChange.emit(this.file);
      this.changed = true;
    }
  }

  onDownload(event: any) {
    event.stopPropagation();
    this.download.emit();
  }

  choose(event: any, callback: any): void {
    callback();
  }

  onRemoveFile(event: any) {
    event.stopPropagation();
    this.file = null;
    this.inputFileChange.emit(null);
  }
}

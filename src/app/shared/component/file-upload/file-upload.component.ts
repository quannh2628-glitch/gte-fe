import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { SizeEnum } from '@enum/size.enum';
import { FileModel } from '@model/file.model';

@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss',
})
export class FileUploadComponent implements OnChanges {
  file: File | null = null;
  hasFile: boolean = false;
  changed = false;
  @Input() fileModel?: FileModel;
  @Input() inputFile: any;
  @Input() canDownload = false;
  @Output() inputFileChange = new EventEmitter<File | null>();
  @Output() download = new EventEmitter();

  ngOnChanges(changes: SimpleChanges): void {
    const { inputFile } = changes;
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

  protected readonly sizeEnum = SizeEnum;

  onRemoveFile(event: any) {
    event.stopPropagation();
    this.file = null;
    this.inputFileChange.emit(null);
  }
}

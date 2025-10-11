import { FileModel } from '@model/file.model';

export class FileHelper {
  static setFile(fileObject: FileModel, file: File) {}

  static setFiles(data: FileModel[]) {
    let fileObjects: FileModel[] = [];
    let files: File[] = [];
    if (!data || data.length === 0) {
      return { fileObjects, files };
    }
    (data || []).forEach((aFile: FileModel) => {
      fileObjects = [...fileObjects, aFile];
      files = [...files, new File([], aFile.name, { type: 'application/octet-stream' })];
    });
    return { fileObjects, files };
  }
}

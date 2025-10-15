import { Component } from '@angular/core';
import { S3Service } from '../s3.service';

@Component({
  selector: 'app-file-upload',
  template: `
    <input type="file" (change)="onFileSelected($event)" />
    <button (click)="upload()" [disabled]="!selectedFile">Upload</button>
  `,
})
export class FileUploadComponent {
  selectedFile: File | null = null;

  constructor(private s3: S3Service) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  async upload() {
    if (this.selectedFile) {
      await this.s3.uploadFile(this.selectedFile.name, this.selectedFile);
      alert('File uploaded!');
    }
  }
}

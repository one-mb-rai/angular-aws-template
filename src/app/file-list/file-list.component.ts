import { Component, OnInit } from '@angular/core';
import { S3Service } from '../s3.service';

@Component({
  selector: 'app-file-list',
  template: `
    <ul>
      <li *ngFor="let file of files">
        {{ file.Key }}
        <button (click)="download(file.Key)">Download</button>
        <button (click)="delete(file.Key)">Delete</button>
        <button (click)="editMetadata(file.Key)">Edit Metadata</button>
      </li>
    </ul>
  `,
})
export class FileListComponent implements OnInit {
  files: any[] = [];

  constructor(private s3: S3Service) {}

  async ngOnInit() {
    const result = await this.s3.listFiles();
    this.files = result.Contents || [];
  }

  async download(key: string) {
    await this.s3.downloadFile(key);
    alert('Download started!');
  }

  async delete(key: string) {
    await this.s3.deleteFile(key);
    alert('File deleted!');
    this.ngOnInit();
  }

  async editMetadata(key: string) {
    const metadata = prompt('Enter new metadata as JSON:');
    if (metadata) {
      await this.s3.editFileMetadata(key, JSON.parse(metadata));
      alert('Metadata updated!');
    }
  }
}

import { Injectable } from '@angular/core';
import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand, ListObjectsV2Command, CopyObjectCommand } from '@aws-sdk/client-s3';
import { awsConfig } from './aws-config';

@Injectable({ providedIn: 'root' })
export class S3Service {
  private s3 = new S3Client({
    region: awsConfig.region,
    credentials: awsConfig.credentials,
  });
  private bucket = awsConfig.bucket;

  async uploadFile(key: string, file: File) {
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      Body: file,
    });
    return this.s3.send(command);
  }

  async downloadFile(key: string) {
    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });
    return this.s3.send(command);
  }

  async deleteFile(key: string) {
    const command = new DeleteObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });
    return this.s3.send(command);
  }

  async listFiles() {
    const command = new ListObjectsV2Command({
      Bucket: this.bucket,
    });
    return this.s3.send(command);
  }

  async editFileMetadata(key: string, metadata: any) {
    // S3 does not support direct metadata editing; workaround: copy object with new metadata
    const command = new CopyObjectCommand({
      Bucket: this.bucket,
      CopySource: `${this.bucket}/${key}`,
      Key: key,
      Metadata: metadata,
      MetadataDirective: 'REPLACE',
    });
    return this.s3.send(command);
  }
}

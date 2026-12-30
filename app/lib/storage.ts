import { S3Client } from '@aws-sdk/client-s3';
export function getStorage() { if (!process.env.AWS_ENDPOINT_URL_S3) throw new Error('Neon object storage is not configured'); return new S3Client({ forcePathStyle: true, endpoint: process.env.AWS_ENDPOINT_URL_S3, region: process.env.AWS_REGION }); }
export const STORAGE_BUCKET = 'uploads';

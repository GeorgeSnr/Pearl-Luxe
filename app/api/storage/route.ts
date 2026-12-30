import { PutObjectCommand } from '@aws-sdk/client-s3';
import { NextResponse } from 'next/server';
import { getStorage, STORAGE_BUCKET } from '../../lib/storage';
export async function POST(request: Request) { try { const body = await request.arrayBuffer(); const key = `healthchecks/${Date.now()}.txt`; await getStorage().send(new PutObjectCommand({ Bucket: STORAGE_BUCKET, Key: key, Body: Buffer.from(body), ContentType: 'text/plain' })); return NextResponse.json({ ok: true, bucket: STORAGE_BUCKET, key }); } catch (error) { console.error(error); return NextResponse.json({ ok: false, message: 'Storage upload failed' }, { status: 500 }); } }

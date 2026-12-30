import { NextResponse } from 'next/server';
import { getDb } from '../../lib/db';
import { GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { getStorage, STORAGE_BUCKET } from '../../lib/storage';
export async function GET(){ try { const rows = await getDb()`SELECT slug, category, object_key, alt_text FROM media ORDER BY id`; const storage = getStorage(); const media = await Promise.all(rows.map(async(row:any)=>({...row, url:await getSignedUrl(storage,new GetObjectCommand({Bucket:STORAGE_BUCKET,Key:row.object_key}),{expiresIn:3600})}))); return NextResponse.json(media,{headers:{'Cache-Control':'no-store, max-age=0'}}); } catch(error){ console.error(error); return NextResponse.json({error:'Unable to load media'},{status:500}); } }

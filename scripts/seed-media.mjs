import { neon } from '@neondatabase/serverless';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
const sql=neon(process.env.DATABASE_URL); const s3=new S3Client({forcePathStyle:true,endpoint:process.env.AWS_ENDPOINT_URL_S3,region:process.env.AWS_REGION});
const assets=[
['hero-car','hero','https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/A_Marrum_Road_through_a_Ranch_in_Lyantonde_District.jpg/1920px-A_Marrum_Road_through_a_Ranch_in_Lyantonde_District.jpg'],
['hero-road','hero','https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/A_home_stands_right_below_a_part_of_the_rift_Valley_in_Bundibugyo%2C_Uganda.jpg/1920px-A_home_stands_right_below_a_part_of_the_rift_Valley_in_Bundibugyo%2C_Uganda.jpg'],
['lake-boat','hero','https://upload.wikimedia.org/wikipedia/commons/c/cb/View_at_Lake_Victoria_%28Uganda%29.jpg'],
['lake-sunset','hero','https://safaripartner.com/sites/default/files/2023-11/mv-vanessa-on-lake-victoria.jpg'],
['airport-arrival','hero','https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2200&q=90'],
['executive-travel','hero','https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2200&q=90'],
['city-evening','hero','https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=2200&q=90'],
['premium-suv','hero','https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=2200&q=90'],
['service-car','service','https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=85'],
['lake-shore','service','https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85']];
for(const [slug,category,source] of assets){const r=await fetch(source);if(!r.ok)throw Error(`${source}: ${r.status}`);const body=Buffer.from(await r.arrayBuffer());const key=`site/${slug}-${Date.now()}.jpg`;await s3.send(new PutObjectCommand({Bucket:'uploads',Key:key,Body:body,ContentType:'image/jpeg',CacheControl:'public, max-age=31536000'}));await sql`INSERT INTO media(slug,category,object_key,content_type,alt_text) VALUES(${slug},${category},${key},'image/jpeg',${slug.replaceAll('-',' ')}) ON CONFLICT(slug) DO UPDATE SET object_key=EXCLUDED.object_key`;console.log(`uploaded ${slug}`)}
console.log('media library ready');

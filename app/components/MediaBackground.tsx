'use client';
import { useEffect, useState } from 'react';
export default function MediaBackground({slug,className=''}:{slug:string;className?:string}){ const [url,setUrl]=useState(''); useEffect(()=>{fetch('/api/media').then(r=>r.json()).then(rows=>{const item=rows.find((x:any)=>x.slug===slug);if(item)setUrl(item.url)}).catch(()=>{});},[slug]); return <div className={className} style={url?{backgroundImage:`url('${url}')`}:{}}/>; }

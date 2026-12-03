import {NextResponse} from 'next/server';
import {cookies} from 'next/headers';
import {createServerClient} from '@supabase/ssr';
import * as officeParser from 'officeparser';

export const runtime='nodejs';
export const maxDuration=60;

function splitIntoChunks(text:string,max=1600,overlap=180){
 const clean=text.replace(/\u0000/g,'').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
 const chunks:string[]=[];let start=0;
 while(start<clean.length&&chunks.length<5000){
  let end=Math.min(start+max,clean.length);
  if(end<clean.length){const boundary=clean.lastIndexOf('\n',end);if(boundary>start+Math.floor(max*.55))end=boundary;}
  const part=clean.slice(start,end).trim();if(part)chunks.push(part);
  if(end>=clean.length)break;
  start=Math.max(start+1,end-overlap);
 }
 return chunks;
}

export async function POST(request:Request){
 try{
  const jar=await cookies();
  const db=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{cookies:{getAll(){return jar.getAll();},setAll(items){try{items.forEach(({name,value,options})=>jar.set(name,value,options));}catch{}}}});
  const {data:{user},error:authError}=await db.auth.getUser();
  if(authError||!user)return NextResponse.json({error:'Sign in again to process this document.'},{status:401});
  const body=await request.json();const documentId=String(body.documentId||'');
  if(!documentId)return NextResponse.json({error:'Document ID is required.'},{status:400});
  const {data:doc,error:docError}=await db.from('knowledge_documents').select('id,company_id,title,storage_path,mime_type,file_size_bytes,uploaded_by').eq('id',documentId).eq('uploaded_by',user.id).single();
  if(docError||!doc)return NextResponse.json({error:'Document not found, or you do not have permission to process it.'},{status:404});
  if(!doc.storage_path||Number(doc.file_size_bytes||0)>20*1024*1024)return NextResponse.json({error:'Document is missing or exceeds the 20 MB processing limit.'},{status:413});
  const ext=String(doc.storage_path||doc.title).split('/').pop()?.split('.').pop()?.toLowerCase()||'';
  const supported=['pdf','docx','pptx','xlsx','xlsm','pptm','docm','odt','ods','odp','rtf','csv','md','txt','html','epub'];
  if(!supported.includes(ext))return NextResponse.json({error:'Unsupported document type. Supported: PDF, DOCX, PPTX, XLSX, ODT, ODS, ODP, RTF, CSV, Markdown and text.'},{status:415});
  const {data:file,error:downloadError}=await db.storage.from('company-documents').download(doc.storage_path);
  if(downloadError||!file)return NextResponse.json({error:'The private document could not be downloaded for processing.'},{status:400});
  const buffer=Buffer.from(await file.arrayBuffer());
  const parsed=await officeParser.parseOffice(buffer,{fileType:ext as any,extractAttachments:false,ocr:false});
  const extracted=await parsed.to('text');
  const textContent=String(extracted?.value||'').trim();
  if(textContent.length<20)return NextResponse.json({error:'No usable text was found. This may be a scanned PDF or an image-only document; OCR is not enabled yet.'},{status:422});
  const parts=splitIntoChunks(textContent);
  if(!parts.length)return NextResponse.json({error:'No text could be indexed from this document.'},{status:422});
  const {error:deleteError}=await db.from('knowledge_chunks').delete().eq('company_id',doc.company_id).eq('document_id',doc.id);
  if(deleteError)return NextResponse.json({error:'Could not prepare the document index: '+deleteError.message},{status:500});
  const records=parts.map((content,index)=>({company_id:doc.company_id,document_id:doc.id,chunk_index:index,content,metadata:{file_name:doc.title,extraction:'officeparser'}}));
  for(let i=0;i<records.length;i+=100){
   const {error}=await db.from('knowledge_chunks').insert(records.slice(i,i+100));
   if(error){await db.from('knowledge_chunks').delete().eq('company_id',doc.company_id).eq('document_id',doc.id);return NextResponse.json({error:'Document indexing failed: '+error.message},{status:500});}
  }
  const {error:updateError}=await db.from('knowledge_documents').update({status:'ready'}).eq('id',doc.id).eq('company_id',doc.company_id);
  if(updateError)return NextResponse.json({error:'Text was indexed but document status could not be updated: '+updateError.message},{status:500});
  return NextResponse.json({success:true,chunks:parts.length,characters:textContent.length});
 }catch(error){
  const message=error instanceof Error?error.message:'Document extraction failed.';
  return NextResponse.json({error:'Document extraction failed: '+message},{status:422});
 }
}

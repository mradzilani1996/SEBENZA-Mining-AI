import {NextResponse} from 'next/server';
import {cookies} from 'next/headers';
import {createServerClient} from '@supabase/ssr';

export async function POST(request:Request){
 try{
  const jar=await cookies();
  const db=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{cookies:{getAll(){return jar.getAll();},setAll(items){try{items.forEach(({name,value,options})=>jar.set(name,value,options));}catch{}}}});
  const {data:{user},error:authError}=await db.auth.getUser();
  if(authError||!user)return NextResponse.json({error:'Sign in again to use the assistant.'},{status:401});
  const body=await request.json();const question=String(body.question||'').trim(),threadId=String(body.threadId||'');
  if(question.length<3||question.length>6000||!threadId)return NextResponse.json({error:'Enter a question between 3 and 6,000 characters.'},{status:400});
  const {data:thread,error:threadError}=await db.from('chat_threads').select('id,company_id,discipline').eq('id',threadId).eq('user_id',user.id).single();
  if(threadError||!thread||thread.company_id!==body.companyId)return NextResponse.json({error:'Conversation is not part of your company workspace.'},{status:403});
  const {error:messageError}=await db.from('chat_messages').insert({thread_id:threadId,company_id:thread.company_id,user_id:user.id,role:'user',content:question});
  if(messageError)return NextResponse.json({error:messageError.message},{status:400});
  const {data:matched,error:searchError}=await db.from('knowledge_chunks').select('content,document_id,metadata').eq('company_id',thread.company_id).textSearch('search_vector',question,{type:'websearch',config:'english'}).limit(8);
  if(searchError)return NextResponse.json({error:'Company knowledge search failed: '+searchError.message},{status:500});
  const chunks=matched||[];
  const ids=[...new Set(chunks.map(x=>x.document_id))];let citations:any[]=[];
  if(ids.length){const {data}=await db.from('knowledge_documents').select('id,title,document_type').eq('company_id',thread.company_id).in('id',ids);citations=data||[];}
  const key=process.env.AI_GATEWAY_API_KEY||request.headers.get('x-vercel-oidc-token');
  if(!key)return NextResponse.json({error:'AI Gateway authentication is unavailable. Confirm Secure Backend Access with OIDC is enabled for this Vercel project, or configure AI_GATEWAY_API_KEY.'},{status:503});
  const excerpts=chunks.map((x,i)=>'[Source '+(i+1)+'] '+x.content).join('\n\n');
  const system='You are SEBENZA Mining AI, a mining-domain assistant. Be practical, structured and concise. Prioritise supplied company documents, cite relevant excerpts as [Source 1], etc. If sources do not contain the answer, say so; never claim to have read a document that was not retrieved. Never invent mine procedures, legal limits, gas thresholds, explosives quantities or engineering requirements. For explosives, ventilation, ground control, electrical, machinery and statutory topics, do not issue operational authorisation or hazardous step-by-step instructions. Direct users to current approved mine procedures and competent authorised persons. Do not replace statutory appointees, engineers, ventilation officers or mine management.\n\nCOMPANY DOCUMENT EXCERPTS:\n'+(excerpts||'No matching indexed company document excerpts were found.');
  const response=await fetch('https://ai-gateway.vercel.sh/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model:'openai/gpt-4.1-mini',temperature:0.2,messages:[{role:'system',content:system},{role:'user',content:question}]})});
  if(!response.ok)return NextResponse.json({error:'AI provider request failed ('+response.status+'). Check the Vercel AI Gateway key and model access.'},{status:502});
  const json=await response.json();const answer=json.choices?.[0]?.message?.content;
  if(typeof answer!=='string'||!answer.trim())return NextResponse.json({error:'AI provider returned no answer.'},{status:502});
  return NextResponse.json({answer,citations});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:'Assistant request failed.'},{status:500});}
}

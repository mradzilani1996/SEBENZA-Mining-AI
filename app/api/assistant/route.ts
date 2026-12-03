import {NextResponse} from 'next/server';
import {cookies} from 'next/headers';
import {createServerClient} from '@supabase/ssr';

export const runtime='nodejs';
export const maxDuration=60;

export async function POST(request:Request){
 try{
  const jar=await cookies();
  const db=createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,{cookies:{getAll(){return jar.getAll();},setAll(items){try{items.forEach(({name,value,options})=>jar.set(name,value,options));}catch{}}}});
  const {data:{user},error:authError}=await db.auth.getUser();
  if(authError||!user)return NextResponse.json({error:'Sign in again to use the assistant.'},{status:401});
  const body=await request.json();
  const question=String(body.question||'').trim();
  const threadId=String(body.threadId||'');
  if(question.length<3||question.length>6000||!threadId)return NextResponse.json({error:'Enter a question between 3 and 6,000 characters.'},{status:400});
  const {data:thread,error:threadError}=await db.from('chat_threads').select('id,company_id,discipline').eq('id',threadId).eq('user_id',user.id).single();
  if(threadError||!thread||thread.company_id!==body.companyId)return NextResponse.json({error:'Conversation is not part of your company workspace.'},{status:403});
  const {error:messageError}=await db.from('chat_messages').insert({thread_id:threadId,company_id:thread.company_id,user_id:user.id,role:'user',content:question});
  if(messageError)return NextResponse.json({error:'Could not save your question: '+messageError.message},{status:400});
  const {data:matched,error:searchError}=await db.from('knowledge_chunks').select('content,document_id,metadata').eq('company_id',thread.company_id).textSearch('search_vector',question,{type:'websearch',config:'english'}).limit(8);
  if(searchError)return NextResponse.json({error:'Company knowledge search failed: '+searchError.message},{status:500});
  const chunks=matched||[];
  const ids=[...new Set(chunks.map(x=>x.document_id))];
  let citations:any[]=[];
  if(ids.length){
   const {data,error}=await db.from('knowledge_documents').select('id,title,document_type').eq('company_id',thread.company_id).in('id',ids);
   if(error)return NextResponse.json({error:'Could not load company document references.'},{status:500});
   citations=data||[];
  }
  // Vercel provides VERCEL_OIDC_TOKEN to deployed functions; AI_GATEWAY_API_KEY is the optional static-key fallback.
  const credential=process.env.AI_GATEWAY_API_KEY||process.env.VERCEL_OIDC_TOKEN;
  if(!credential)return NextResponse.json({error:'AI Gateway is not enabled for this deployment yet. Enable AI Gateway for the SEBENZA project in Vercel, or add AI_GATEWAY_API_KEY to its server-side environment variables, then redeploy.'},{status:503});
  const excerpts=chunks.map((x,i)=>'[Source '+(i+1)+'] '+x.content).join('\n\n');
  const system='You are SEBENZA Mining AI, a mining-domain assistant. Be practical, structured and concise. Prioritise supplied company documents, cite relevant excerpts as [Source 1], etc. If sources do not contain the answer, say so; never claim to have read a document that was not retrieved. Never invent mine procedures, legal limits, gas thresholds, explosives quantities or engineering requirements. For explosives, ventilation, ground control, electrical, machinery and statutory topics, do not issue operational authorisation or hazardous step-by-step instructions. Direct users to current approved mine procedures and competent authorised persons. Do not replace statutory appointees, engineers, ventilation officers or mine management.\n\nCOMPANY DOCUMENT EXCERPTS:\n'+(excerpts||'No matching indexed company document excerpts were found.');
  const response=await fetch('https://ai-gateway.vercel.sh/v1/chat/completions',{
   method:'POST',
   headers:{Authorization:'Bearer '+credential,'Content-Type':'application/json'},
   body:JSON.stringify({model:process.env.AI_GATEWAY_MODEL||'openai/gpt-4.1-mini',temperature:0.2,max_tokens:1800,messages:[{role:'system',content:system},{role:'user',content:question}]})
  });
  const payload=await response.json().catch(()=>({}));
  if(!response.ok){
   const detail=String(payload?.error?.message||payload?.error||'');
   if(response.status===401)return NextResponse.json({error:'AI Gateway rejected its authentication. Enable AI Gateway for this Vercel project or replace the AI_GATEWAY_API_KEY with a valid key.'},{status:503});
   if(response.status===402||response.status===403)return NextResponse.json({error:'AI Gateway requires billing or account verification before it can answer. Check AI Gateway usage and billing in Vercel.'},{status:503});
   if(response.status===429)return NextResponse.json({error:'AI Gateway is rate-limiting requests. Please wait briefly and try again.'},{status:429});
   console.error('SEBENZA AI Gateway error',response.status,detail.slice(0,500));
   return NextResponse.json({error:'AI Gateway could not complete the request (HTTP '+response.status+'). Please try again shortly.'},{status:502});
  }
  const answer=payload.choices?.[0]?.message?.content;
  if(typeof answer!=='string'||!answer.trim())return NextResponse.json({error:'AI Gateway returned an empty answer. Please try again.'},{status:502});
  const {error:saveAnswerError}=await db.from('chat_messages').insert({thread_id:threadId,company_id:thread.company_id,user_id:user.id,role:'assistant',content:answer,metadata:{citations}});
  if(saveAnswerError)console.error('SEBENZA assistant message could not be saved',saveAnswerError.message);
  return NextResponse.json({answer,citations,model:payload.model||process.env.AI_GATEWAY_MODEL||'openai/gpt-4.1-mini'});
 }catch(e){
  console.error('SEBENZA assistant route error',e);
  return NextResponse.json({error:'The assistant request could not be completed. Please try again.'},{status:500});
 }
}

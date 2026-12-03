'use client';

import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { Activity, BookOpen, Bot, ChevronDown, ChevronRight, CircleHelp, ClipboardList, FileSearch, HardHat, LogOut, Menu, Plus, RefreshCw, Search, ShieldCheck, Truck, Waves, X, Zap } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

type ModuleKey='mining_production'|'fleet_engineering'|'ventilation_ground'|'safety_compliance'|'explosives_stores'|'mine_knowledge';
type MineModule={key:ModuleKey;name:string;sub:string;icon:typeof Activity;description:string};
type RecordItem={id:string;title:string;status:string;priority:string;payload:Record<string,unknown>;created_at:string;reference_code:string|null};
const modules:MineModule[]=[
 {key:'mining_production',name:'Mining & production',sub:'Development, extraction and shifts',icon:HardHat,description:'Production activities, shift observations, development progress and operational constraints.'},
 {key:'fleet_engineering',name:'Fleet & engineering',sub:'Equipment, plant and reliability',icon:Truck,description:'Equipment issues, maintenance observations, breakdowns and engineering follow-ups.'},
 {key:'ventilation_ground',name:'Ventilation & ground',sub:'Airflow, strata and geotechnical',icon:Waves,description:'Ventilation observations, ground conditions, inspections and technical follow-ups.'},
 {key:'safety_compliance',name:'Safety & compliance',sub:'Risk, controls and investigations',icon:ShieldCheck,description:'Safety observations, compliance actions, risk controls and investigation records.'},
 {key:'explosives_stores',name:'Explosives & stores',sub:'Receipt, stock and traceability',icon:ClipboardList,description:'Controlled receipt, inventory, issue and reconciliation records. Follow mine authorisations and legal controls.'},
 {key:'mine_knowledge',name:'Mine knowledge',sub:'Procedures, manuals and records',icon:BookOpen,description:'Manage your company knowledge records and references to approved mine documentation.'},
];
export default function WorkspacePage(){
 const router=useRouter();
 const supabase=useMemo(()=>createClient(),[]);
 const [user,setUser]=useState<{id:string;email?:string}>({id:''});
 const [company,setCompany]=useState<{id:string;name:string;role:string}|null>(null);
 const [active,setActive]=useState<ModuleKey>('mining_production');
 const [records,setRecords]=useState<RecordItem[]>([]);
 const [loading,setLoading]=useState(true);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [notice,setNotice]=useState('');
 const [companyName,setCompanyName]=useState('');
 const [companySlug,setCompanySlug]=useState('');
 const [title,setTitle]=useState('');
 const [description,setDescription]=useState('');
 const [priority,setPriority]=useState('normal');
 const [search,setSearch]=useState('');
 const [showForm,setShowForm]=useState(false);
 const [mobileNav,setMobileNav]=useState(false);
 const current=modules.find(m=>m.key===active)!;

 const loadRecords=useCallback(async(companyId:string,moduleKey:ModuleKey)=>{
   setError('');
   const {data,error}=await supabase.from('module_records').select('id,title,status,priority,payload,created_at,reference_code').eq('company_id',companyId).eq('module_key',moduleKey).order('created_at',{ascending:false}).limit(100);
   if(error) throw error;
   setRecords((data||[]) as RecordItem[]);
 },[supabase]);

 const initialise=useCallback(async()=>{
   setLoading(true);setError('');
   try{
     const {data:{user},error:userError}=await supabase.auth.getUser();
     if(userError||!user){router.replace('/login');return;}
     setUser({id:user.id,email:user.email});
     const {data:members,error:memberError}=await supabase.from('company_members').select('company_id,role,companies(id,name)').order('created_at',{ascending:true}).limit(1);
     if(memberError) throw memberError;
     const membership=members?.[0] as any;
     if(membership?.companies){const c={id:membership.companies.id,name:membership.companies.name,role:membership.role};setCompany(c);await loadRecords(c.id,active);}
     else setCompany(null);
   }catch(e){setError(e instanceof Error?e.message:'Could not load your workspace.');}
   finally{setLoading(false);}
 },[active,loadRecords,router,supabase]);

 useEffect(()=>{initialise();},[initialise]);
 useEffect(()=>{if(company)loadRecords(company.id,active).catch(e=>setError(e.message));},[active,company?.id,loadRecords]);

 async function createCompany(e:FormEvent){
   e.preventDefault();setBusy(true);setError('');setNotice('');
   try{
     const {data,error}=await supabase.rpc('create_company_for_current_user',{company_name:companyName.trim(),company_slug:companySlug.trim().toLowerCase()});
     if(error)throw error;
     setNotice('Company workspace created.');await initialise();
   }catch(e){setError(e instanceof Error?e.message:'Could not create company workspace.');}
   finally{setBusy(false);}
 }
 async function createRecord(e:FormEvent){
   e.preventDefault();if(!company)return;setBusy(true);setError('');setNotice('');
   try{
     const {error}=await supabase.from('module_records').insert({company_id:company.id,module_key:active,title:title.trim(),priority,created_by:user.id,payload:{description:description.trim()}});
     if(error)throw error;
     setTitle('');setDescription('');setPriority('normal');setShowForm(false);setNotice('Record saved successfully.');await loadRecords(company.id,active);
   }catch(e){setError(e instanceof Error?e.message:'Could not save this record.');}
   finally{setBusy(false);}
 }
 async function updateStatus(id:string,status:string){
   if(!company)return;setError('');
   const {error}=await supabase.from('module_records').update({status,updated_at:new Date().toISOString()}).eq('id',id).eq('company_id',company.id);
   if(error){setError(error.message);return;} await loadRecords(company.id,active);
 }
 async function signOut(){await supabase.auth.signOut();router.replace('/login');router.refresh();}
 const filtered=records.filter(r=>r.title.toLowerCase().includes(search.toLowerCase())||String(r.payload?.description||'').toLowerCase().includes(search.toLowerCase()));
 const Icon=current.icon;

 if(loading)return <main className="app-loading"><span className="loading-mark"><HardHat size={24}/></span><b>SEBENZA MINING AI</b><small>SECURE WORKSPACE LOADING</small></main>;
 if(!company)return <main className="company-setup"><div className="setup-card"><div className="setup-brand"><HardHat/><b>SEBENZA <span>MINING AI</span></b></div><div className="eyebrow">YOUR COMPANY WORKSPACE</div><h1>Set up your mine workspace.</h1><p>Company data is kept in its own protected workspace. You will be assigned as the company owner.</p><form onSubmit={createCompany}><label>Company or mine name<input value={companyName} onChange={e=>{setCompanyName(e.target.value);setCompanySlug(e.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));}} required minLength={2} maxLength={160} placeholder="e.g. Example Mine"/></label><label>Workspace URL<input value={companySlug} onChange={e=>setCompanySlug(e.target.value)} required pattern="[a-z0-9][a-z0-9-]{1,78}[a-z0-9]" placeholder="example-mine"/></label>{error&&<div className="auth-error">{error}</div>}<button className="auth-submit" disabled={busy}>{busy?'CREATING…':'CREATE SECURE WORKSPACE'}</button></form><button className="setup-signout" onClick={signOut}>Sign out</button></div></main>;

 return <main className="mining-app">
   <aside className={mobileNav?'app-sidebar app-sidebar-open':'app-sidebar'}>
     <div className="app-brand"><img className="workspace-logo-image" src="https://at.adobe.com/BRTtqt0XtKdzXm8l" alt="SEBENZA Mining AI official logo"/><div><b>SEBENZA</b><small>MINING AI</small></div><button className="sidebar-close" onClick={()=>setMobileNav(false)}><X size={17}/></button></div>
     <div className="company-switch"><small>ACTIVE WORKSPACE</small><b>{company.name}</b><span>{company.role.replace('_',' ').toUpperCase()} <ChevronDown size={13}/></span></div>
     <div className="sidebar-label">MINING DISCIPLINES</div>
     <nav className="module-nav">{modules.map(m=>{const I=m.icon;return <button key={m.key} className={active===m.key?'module-link active':'module-link'} onClick={()=>{setActive(m.key);setMobileNav(false);setNotice('');}}><I size={17}/><span>{m.name}</span><ChevronRight size={14}/></button>})}</nav>
     <div className="sidebar-bottom"><div className="secure-note"><ShieldCheck size={16}/><span><b>PRIVATE WORKSPACE</b><small>Company data access controlled</small></span></div><button onClick={signOut}><LogOut size={16}/> Sign out</button></div>
   </aside>
   {mobileNav&&<button className="sidebar-scrim" onClick={()=>setMobileNav(false)} aria-label="Close menu"/>}
   <section className="app-main">
     <header className="app-topbar"><button className="mobile-nav-toggle" onClick={()=>setMobileNav(true)}><Menu size={19}/></button><div className="breadcrumbs">WORKSPACE <ChevronRight size={13}/> <b>{current.name.toUpperCase()}</b></div><div className="top-user"><span className="user-avatar">{(user.email||'S').slice(0,1).toUpperCase()}</span><span>{user.email}</span><button onClick={signOut} title="Sign out"><LogOut size={16}/></button></div></header>
     <div className="module-content"><div className="module-heading"><div><div className="eyebrow">MINING INTELLIGENCE / MODULE {String(modules.findIndex(m=>m.key===active)+1).padStart(2,'0')}</div><h1>{current.name}</h1><p>{current.description}</p></div><button className="refresh-button" onClick={()=>loadRecords(company.id,active)}><RefreshCw size={15}/> REFRESH</button></div>
       <div className="module-stats"><div><small>TOTAL RECORDS</small><b>{records.length}</b></div><div><small>OPEN ITEMS</small><b>{records.filter(r=>!['closed','cancelled'].includes(r.status)).length}</b></div><div><small>HIGH PRIORITY</small><b>{records.filter(r=>['high','critical'].includes(r.priority)).length}</b></div><div><small>COMPLETED</small><b>{records.filter(r=>r.status==='closed').length}</b></div></div>
       <div className="records-toolbar"><div className="records-search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search records..."/></div><button className="new-record-button" onClick={()=>setShowForm(!showForm)}><Plus size={16}/> NEW RECORD</button></div>
       {error&&<div className="workspace-error">{error}</div>}{notice&&<div className="workspace-notice">{notice}</div>}
       {showForm&&<form className="record-form" onSubmit={createRecord}><div className="record-form-title">NEW {current.name.toUpperCase()} RECORD</div><label>Record title<input value={title} onChange={e=>setTitle(e.target.value)} required maxLength={240} placeholder="Enter a clear title"/></label><label>Description<textarea value={description} onChange={e=>setDescription(e.target.value)} rows={3} placeholder="Add relevant details, observations or actions…"/></label><label>Priority<select value={priority} onChange={e=>setPriority(e.target.value)}><option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option><option value="critical">Critical</option></select></label><div className="record-form-actions"><button type="button" className="cancel-button" onClick={()=>setShowForm(false)}>CANCEL</button><button className="new-record-button" disabled={busy}>{busy?'SAVING…':'SAVE RECORD'}</button></div></form>}
       <div className="records-panel"><div className="records-panel-head"><div><b>{current.name} records</b><small>Company operational register</small></div><span>{filtered.length} SHOWN</span></div>
         {filtered.length===0?<div className="empty-records"><span><Icon size={24}/></span><b>No records yet</b><p>Create the first record in this module. Records are saved to your company workspace.</p><button onClick={()=>setShowForm(true)}>CREATE FIRST RECORD <ChevronRight size={14}/></button></div>:<div className="records-list">{filtered.map(r=><article className="record-row" key={r.id}><div className="record-symbol"><Icon size={18}/></div><div className="record-info"><b>{r.title}</b><p>{String(r.payload?.description||'No additional description provided.')}</p><small>{new Date(r.created_at).toLocaleString()} · {r.reference_code||'UNREFERENCED'}</small></div><span className={'priority-pill priority-'+r.priority}>{r.priority}</span><select aria-label={'Update status for '+r.title} value={r.status} onChange={e=>updateStatus(r.id,e.target.value)}><option value="draft">Draft</option><option value="open">Open</option><option value="in_progress">In progress</option><option value="pending_review">Pending review</option><option value="closed">Closed</option><option value="cancelled">Cancelled</option></select></article>)}</div>}
       </div>
       <div className="module-disclaimer"><CircleHelp size={15}/> Operational records support coordination. Always follow approved mine procedures and authorised technical decisions.</div>
     </div>
   </section>
 </main>;
}

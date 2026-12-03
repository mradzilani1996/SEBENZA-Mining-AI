'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Pickaxe } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const [mode,setMode] = useState<'signin'|'signup'>('signin');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [name,setName] = useState('');
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [error,setError] = useState('');
  const [showPassword,setShowPassword] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError(''); setMessage('');
    try {
      const supabase = createClient();
      if (mode === 'signup' && (password.length < 12 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password))) throw new Error('For a new account, use at least 12 characters with uppercase and lowercase letters, a number and a symbol.');
      if (mode === 'signin') {
        const {error} = await supabase.auth.signInWithPassword({email:email.trim(),password});
        if (error) throw error;
        router.replace('/workspace'); router.refresh();
      } else {
        const {data,error} = await supabase.auth.signUp({
          email:email.trim(),password,
          options:{emailRedirectTo:`${window.location.origin}/auth/callback`,data:{full_name:name.trim()}}
        });
        if (error) throw error;
        if (data.session) { router.replace('/workspace'); router.refresh(); }
        else setMessage('Check your email for the confirmation link. After confirming, sign in to continue.');
      }
    } catch (e) { setError(e instanceof Error ? e.message : 'Authentication failed. Please try again.'); }
    finally { setBusy(false); }
  }

  return <main className="auth-page">
    <div className="auth-visual"><div className="auth-brand"><img className="auth-logo-image" src="https://at.adobe.com/BRTtqt0XtKdzXm8l" alt="SEBENZA Mining AI official logo"/></div><div className="auth-message"><div className="auth-kicker">WORK SMARTER. MINE SAFER.</div><h1>Mining knowledge.<br/><em>At your command.</em></h1><p>A secure workspace for mining teams, technical knowledge and operational insight.</p></div><div className="auth-foot">A MATT GROUP (PTY LTD) PRODUCT</div></div>
    <section className="auth-panel"><Link href="/" className="auth-back"><ArrowLeft size={15}/> BACK TO WEBSITE</Link><div className="auth-form-wrap"><div className="auth-icon"><LockKeyhole size={20}/></div><div className="eyebrow">SEBENZA SECURE ACCESS</div><h2>{mode==='signin'?'Welcome back':'Create your account'}</h2><p>{mode==='signin'?'Sign in to access your company mining workspace.':'Register to set up your secure mining workspace.'}</p>
      <form onSubmit={submit} className="auth-form">
        {mode==='signup'&&<label>Full name<input value={name} onChange={e=>setName(e.target.value)} required minLength={2} autoComplete="name" placeholder="Your full name"/></label>}
        <label>Work email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email" placeholder="name@company.com"/></label>
        <label>Password<span className="password-field"><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} required minLength={mode==='signup'?12:8} autoComplete={mode==='signin'?'current-password':'new-password'} placeholder={mode==='signup'?'12+ characters, mixed case, number and symbol':'Your password'}/><button type="button" onClick={()=>setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword?<EyeOff size={16}/>:<Eye size={16}/>}</button></span></label>
        {error&&<div className="auth-error">{error}</div>}{message&&<div className="auth-success">{message}</div>}
        <button className="auth-submit" disabled={busy}>{busy?'PLEASE WAIT…':mode==='signin'?'SIGN IN TO SEBENZA':'CREATE ACCOUNT'}</button>
      </form>
      <div className="auth-switch">{mode==='signin'?'New to SEBENZA?':'Already registered?'} <button onClick={()=>{setMode(mode==='signin'?'signup':'signin');setError('');setMessage('');}}>{mode==='signin'?'Create an account':'Sign in'}</button></div>
      <div className="auth-security">Your company information is protected by access controls and private workspaces.</div>
    </div></section>
  </main>;
}

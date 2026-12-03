'use client';

import { useState } from 'react';
import {
  Activity, ArrowUpRight, BookOpen, Bot, ChevronDown, CircleHelp, FileSearch,
  FileText, HardHat, LayoutDashboard, Menu, MessageSquare, Pickaxe, Search,
  Send, Settings, ShieldCheck, Sparkles, Wrench, X, Zap,
} from 'lucide-react';

const suggestions = [
  { icon: ShieldCheck, title: 'Safety & SHEQ', prompt: 'What should an underground workplace inspection cover?' },
  { icon: Pickaxe, title: 'Mining operations', prompt: 'Explain the main stages of underground mining operations.' },
  { icon: Wrench, title: 'Equipment & maintenance', prompt: 'Help me structure an equipment maintenance checklist.' },
  { icon: FileText, title: 'Reports & documents', prompt: 'What information belongs in a daily mining shift report?' },
];

const nav = [
  { label: 'Workspace', items: [{ icon: LayoutDashboard, name: 'Overview', active: true }, { icon: MessageSquare, name: 'AI Assistant' }, { icon: FileSearch, name: 'Knowledge Library' }, { icon: FileText, name: 'My Documents' }] },
  { label: 'Intelligence', items: [{ icon: ShieldCheck, name: 'Safety & SHEQ' }, { icon: Activity, name: 'Mining Operations' }, { icon: Wrench, name: 'Maintenance Insights' }, { icon: BookOpen, name: 'Mining Knowledge' }] },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [sent, setSent] = useState(false);
  const [active, setActive] = useState('Overview');

  function submitQuestion(value = question) {
    if (!value.trim()) return;
    setQuestion(value);
    setSent(true);
  }

  return (
    <main className="shell">
      {mobileOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-mark"><Pickaxe size={22} /></div><div><strong>SEBENZA</strong><span>MINING AI</span></div><button className="close-menu" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={19}/></button></div>
        <div className="workspace-switch"><div className="workspace-avatar">S</div><div><strong>My Workspace</strong><span>Personal workspace</span></div><ChevronDown size={15}/></div>
        <nav className="navigation">
          {nav.map(group => <div className="nav-group" key={group.label}><p className="nav-label">{group.label}</p>{group.items.map(item => <button key={item.name} onClick={() => { setActive(item.name); setMobileOpen(false); }} className={`nav-item ${active === item.name ? 'nav-active' : ''}`}><item.icon size={18}/><span>{item.name}</span>{item.name === 'AI Assistant' && <span className="new-dot"/>}</button>)}</div>)}
        </nav>
        <div className="sidebar-bottom"><button className="nav-item"><Settings size={18}/><span>Settings</span></button><button className="nav-item"><CircleHelp size={18}/><span>Help & support</span></button><div className="profile"><div className="profile-avatar">MT</div><div><strong>Workspace Admin</strong><span>Administrator</span></div><ChevronDown size={15}/></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={21}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>{active}</strong></div><div className="top-actions"><div className="status-pill"><span/> AI workspace ready</div><button className="icon-button" aria-label="Search"><Search size={18}/></button><div className="top-avatar">MT</div></div></header>

        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> MINING INTELLIGENCE, SIMPLIFIED</div><h1>Your mining knowledge.<br/><em>One intelligent assistant.</em></h1><p className="intro">Ask questions, explore mining knowledge and work smarter with an assistant built for the mining industry.</p></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-icon"><Pickaxe size={42}/></div><span className="orbit-tag tag-one"><ShieldCheck size={15}/> Safety</span><span className="orbit-tag tag-two"><Activity size={15}/> Operations</span><span className="orbit-tag tag-three"><BookOpen size={15}/> Knowledge</span></div></div>

          <div className="assistant-card"><div className="assistant-head"><div className="assistant-identity"><div className="ai-avatar"><Bot size={22}/><span/></div><div><strong>SEBENZA AI Assistant</strong><span><i/> Ready to help with mining questions</span></div></div><div className="model-label"><Zap size={13}/> AI WORKSPACE</div></div>
            {!sent ? <><div className="chat-prompt"><h2>What would you like to know?</h2><p>Start with a question or choose a topic below.</p></div><div className="suggestion-grid">{suggestions.map(s => <button key={s.title} className="suggestion" onClick={() => submitQuestion(s.prompt)}><s.icon size={19}/><span><strong>{s.title}</strong><small>{s.prompt}</small></span><ArrowUpRight size={16} className="suggestion-arrow"/></button>)}</div></> : <div className="demo-response"><div className="question-bubble">{question}</div><div className="response-note"><Sparkles size={17}/><div><strong>AI connection not configured yet</strong><p>This is the Phase 1 interface preview. In Phase 2, we will connect the AI engine so SEBENZA can generate answers, cite sources and search approved mining documents.</p></div></div><button className="reset-chat" onClick={() => {setSent(false);setQuestion('');}}>Start another question</button></div>}
            <form className="composer" onSubmit={e => {e.preventDefault();submitQuestion();}}><input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask anything about mining..." aria-label="Ask a mining question"/><button type="submit" disabled={!question.trim()} aria-label="Send question"><Send size={18}/></button></form><div className="privacy-hint"><ShieldCheck size={13}/> Company knowledge will be protected and access-controlled.</div>
          </div>

          <div className="below-grid"><div className="info-card"><div className="card-icon amber"><HardHat size={19}/></div><div><strong>Built around mining</strong><p>Designed for mining teams, from SHEQ and operations to maintenance and management.</p></div></div><div className="info-card"><div className="card-icon green"><ShieldCheck size={19}/></div><div><strong>Knowledge with context</strong><p>Future answers will reference approved documents and clearly flag uncertainty.</p></div></div><div className="info-card"><div className="card-icon blue"><FileSearch size={19}/></div><div><strong>Your documents, searchable</strong><p>Bring procedures, standards and manuals into one controlled knowledge space.</p></div></div></div>
          <footer><span>© 2026 SEBENZA Mining AI</span><span>Developed by <strong>Matt Tech Solutions</strong></span><span className="prototype-label">FOUNDATION PREVIEW</span></footer>
        </div>
      </section>
    </main>
  );
}
'use client';

import { useState } from 'react';
import {
  Activity, AlertTriangle, ArrowRight, BarChart3, BookOpen, Bot, Boxes,
  Cable, ChevronDown, CircleHelp, Clock3, Command, FileText, Gauge,
  HardHat, Layers3, Menu, MessageSquare, Pickaxe, Radio, Search, Send,
  Settings, Shield, ShieldCheck, Sparkles, Truck, Waves, X, Zap
} from 'lucide-react';

const modules = [
  { icon: Pickaxe, label: 'Mining operations', detail: 'Methods, production, shifts', prompt: 'Explain the key production risks during an underground development shift.' },
  { icon: Gauge, label: 'Engineering & plant', detail: 'Equipment, reliability, maintenance', prompt: 'Help analyse recurring equipment downtime and possible causes.' },
  { icon: Waves, label: 'Ventilation & ground', detail: 'Airflow, strata, geotechnical', prompt: 'What should be checked when investigating poor underground ventilation?' },
  { icon: ShieldCheck, label: 'Safety & compliance', detail: 'Controls, standards, investigations', prompt: 'Help structure a practical mining risk assessment.' },
  { icon: Boxes, label: 'Explosives & logistics', detail: 'Inventory, movement, traceability', prompt: 'Outline the controls for tracking explosives from receipt to issue.' },
  { icon: BookOpen, label: 'Mine knowledge', detail: 'Procedures, manuals, standards', prompt: 'What information should a mine procedure contain?' },
];

const metrics = [
  { label: 'KNOWLEDGE AREAS', value: '06', note: 'CONNECTED DISCIPLINES', icon: Layers3 },
  { label: 'WORKSPACE MODE', value: '01', note: 'PRIVATE ENVIRONMENT', icon: Shield },
  { label: 'AI ENGINE', value: 'STANDBY', note: 'CONFIGURATION REQUIRED', icon: Bot },
];

export default function Home() {
  const [question, setQuestion] = useState('');
  const [sent, setSent] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('Overview');

  function ask(value = question) {
    if (!value.trim()) return;
    setQuestion(value);
    setSent(true);
    setActive('AI Console');
    document.getElementById('console')?.scrollIntoView({ behavior: 'smooth' });
  }

  const nav = [
    { label: 'Overview', icon: BarChart3, href: '#overview' },
    { label: 'AI Console', icon: Command, href: '#console' },
    { label: 'Knowledge', icon: BookOpen, href: '#knowledge' },
    { label: 'Operations', icon: Activity, href: '#operations' },
  ];

  return (
    <main className="control-room" id="overview">
      <aside className={mobileOpen ? 'sidebar sidebar-open' : 'sidebar'}>
        <a className="brand" href="#overview">
          <span className="brand-symbol"><Pickaxe size={22}/></span>
          <span><b>SEBENZA</b><small>MINING AI / PLATFORM</small></span>
        </a>
        <div className="site-selector"><span className="site-icon"><HardHat size={17}/></span><span><small>WORKSPACE</small><b>Mining intelligence</b></span><ChevronDown size={14}/></div>
        <div className="nav-label">COMMAND</div>
        <nav className="side-nav">
          {nav.map(item => <a key={item.label} href={item.href} className={active === item.label ? 'selected' : ''} onClick={() => {setActive(item.label);setMobileOpen(false);}}><item.icon size={17}/>{item.label}{item.label === 'AI Console' && <i className="nav-dot"/>}</a>)}
        </nav>
        <div className="nav-label tools-label">SPECIALIST AREAS</div>
        <nav className="side-nav specialist-nav">
          <a href="#operations"><Truck size={17}/>Fleet & equipment</a>
          <a href="#operations"><Waves size={17}/>Ventilation</a>
          <a href="#operations"><ShieldCheck size={17}/>Risk & SHEQ</a>
          <a href="#operations"><Boxes size={17}/>Explosives</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card"><CircleHelp size={17}/><div><b>Need assistance?</b><small>Platform support</small></div><ArrowRight size={14}/></div>
          <div className="user-row"><div className="avatar">M</div><span><b>Workspace user</b><small>Preview access</small></span><Settings size={16}/></div>
        </div>
      </aside>

      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu"/>}
      <section className="main-area">
        <header className="topbar">
          <button className="menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
          <div className="breadcrumb">SEBENZA <span>/</span> {active.toUpperCase()}</div>
          <div className="topbar-right"><div className="connection"><i/> SYSTEM PREVIEW</div><button className="icon-button" aria-label="Search"><Search size={18}/></button><button className="icon-button" aria-label="Notifications"><AlertTriangle size={17}/></button><div className="top-avatar">M</div></div>
        </header>

        <div className="content">
          <section className="welcome">
            <div className="welcome-copy">
              <div className="eyebrow"><span/> MINE OPERATIONS INTELLIGENCE <b>•</b> PLATFORM 01</div>
              <h1>Think deeper.<br/><em>Work smarter.</em></h1>
              <p>Your mining knowledge command centre. Bring technical questions, operational challenges and mine information into one place.</p>
              <a href="#console" className="primary-link">OPEN AI CONSOLE <ArrowRight size={16}/></a>
            </div>
            <div className="mine-graphic" aria-label="Abstract underground mine tunnel illustration">
              <div className="graphic-grid"/>
              <div className="tunnel tunnel-outer"/><div className="tunnel tunnel-inner"/>
              <div className="tunnel-floor"/>
              <div className="graphic-beam beam-one"/><div className="graphic-beam beam-two"/>
              <div className="graphic-tag tag-top"><span/> UNDERGROUND / NETWORK</div>
              <div className="graphic-tag tag-bottom">SEBENZA <b>01:00</b></div>
              <div className="graphic-coordinate">MINE<br/>INTELLIGENCE</div>
            </div>
          </section>

          <section className="metric-row" aria-label="Platform status">
            {metrics.map((metric, i) => <article className="metric-card" key={metric.label}><div className="metric-icon"><metric.icon size={17}/></div><div className="metric-copy"><small>{metric.label}</small><b className={i === 2 ? 'standby' : ''}>{metric.value}</b><span>{metric.note}</span></div><div className="metric-index">0{i + 1}</div></article>)}
          </section>

          <section className="console-section" id="console">
            <div className="section-head"><div><div className="eyebrow">01 / INTELLIGENCE CONSOLE</div><h2>What do you need to know?</h2></div><div className="console-status"><i/> READY FOR INPUT</div></div>
            <div className="console-grid">
              <div className="ask-card">
                <div className="ask-card-head"><div className="ai-avatar"><Bot size={20}/></div><div><b>SEBENZA AI</b><small>MINING KNOWLEDGE ASSISTANT</small></div><span className="preview-label">PREVIEW</span></div>
                {!sent ? <div className="ask-content">
                  <h3>Ask the mine.<br/><em>Find the answer.</em></h3>
                  <p>Ask a technical question or describe an operational challenge to get started.</p>
                  <form onSubmit={e => {e.preventDefault();ask();}}>
                    <textarea value={question} onChange={e => setQuestion(e.target.value)} placeholder="Describe your mining question or challenge..." rows={3} aria-label="Ask SEBENZA AI"/>
                    <div className="input-footer"><span><ShieldCheck size={14}/> Source-grounded answers planned</span><button type="submit" disabled={!question.trim()} aria-label="Send question"><Send size={17}/></button></div>
                  </form>
                  <div className="suggestions-label">QUICK START / SELECT A PROMPT</div>
                  <div className="suggestions">{['Explain a mining method','Investigate equipment failure','Prepare a shift handover'].map(s => <button key={s} onClick={() => ask(s)}>{s}<ArrowRight size={13}/></button>)}</div>
                </div> : <div className="response-preview"><div className="eyebrow">INPUT RECEIVED / DEMO MODE</div><h3>{question}</h3><div className="engine-alert"><Zap size={19}/><div><b>AI ENGINE NOT CONNECTED</b><p>Your question has been captured in this preview interface. The AI service and approved mine knowledge sources still need to be connected before live answers can be generated.</p></div></div><button className="reset-button" onClick={() => {setSent(false);setQuestion('');}}>← START A NEW QUESTION</button></div>}
                <div className="ask-card-foot"><span><Radio size={13}/> INTERFACE AVAILABLE</span><span>ENCRYPTED WORKSPACE DESIGN</span></div>
              </div>
              <aside className="brief-card">
                <div className="brief-head"><span>OPERATIONAL BRIEF</span><span>06 DOMAINS</span></div>
                <div className="brief-intro">Explore intelligence by discipline.</div>
                <div className="domain-list">{modules.map((m, i) => <button key={m.label} onClick={() => ask(m.prompt)}><span className="domain-icon"><m.icon size={17}/></span><span className="domain-text"><b>{m.label}</b><small>{m.detail}</small></span><span className="domain-no">0{i + 1}</span></button>)}</div>
                <div className="brief-foot">SELECT A DOMAIN TO START <ArrowRight size={14}/></div>
              </aside>
            </div>
          </section>

          <section className="operations-section" id="operations">
            <div className="section-head"><div><div className="eyebrow">02 / PLATFORM CAPABILITIES</div><h2>Built for the realities underground.</h2></div><span className="section-note">ONE INTELLIGENCE LAYER. MANY DISCIPLINES.</span></div>
            <div className="capability-grid">
              <article><span className="cap-no">01</span><FileText size={21}/><h3>Document intelligence</h3><p>Search approved mine procedures, manuals, standards and technical documents.</p></article>
              <article><span className="cap-no">02</span><BarChart3 size={21}/><h3>Operational insight</h3><p>Turn production, maintenance and shift information into useful analysis.</p></article>
              <article><span className="cap-no">03</span><MessageSquare size={21}/><h3>Practical assistance</h3><p>Structure reports, investigations, handovers and technical work.</p></article>
              <article><span className="cap-no">04</span><ShieldCheck size={21}/><h3>Controlled knowledge</h3><p>Keep each organisation’s documents private and access controlled.</p></article>
            </div>
          </section>

          <section className="knowledge-band" id="knowledge"><div className="knowledge-symbol"><Cable size={23}/></div><div><div className="eyebrow">THE SEBENZA APPROACH</div><h2>Mining knowledge, connected.</h2><p>Designed as a dedicated intelligence platform for mining teams — not a generic business dashboard.</p></div><div className="knowledge-stamp">PRODUCT OF<br/><b>MATT GROUP (PTY) LTD</b></div></section>
          <footer><a className="footer-brand" href="#overview"><span className="brand-symbol"><Pickaxe size={17}/></span><b>SEBENZA MINING AI</b></a><span>MINING INTELLIGENCE PLATFORM <i/> FOUNDATION BUILD 2026</span></footer>
        </div>
      </section>
    </main>
  );
}

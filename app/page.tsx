'use client';

import { useState } from 'react';
import {
  Activity, ArrowUpRight, BookOpen, Bot, ChevronRight, CircleHelp,
  ClipboardList, FileSearch, HardHat, Layers, Menu, MessageSquare,
  Pickaxe, Radio, Send, ShieldCheck, Truck, Waves, X, Zap
} from 'lucide-react';

const areas = [
  { icon: Pickaxe, number: '01', title: 'Mining & production', copy: 'Development, extraction, shift planning', prompt: 'Explain the main production constraints during an underground mining shift.' },
  { icon: Truck, number: '02', title: 'Fleet & engineering', copy: 'Mobile equipment, plant, reliability', prompt: 'Help me investigate repeated downtime on underground mobile equipment.' },
  { icon: Waves, number: '03', title: 'Ventilation & ground', copy: 'Air quality, strata, geotechnical', prompt: 'What should be included in an underground ventilation inspection?' },
  { icon: ShieldCheck, number: '04', title: 'Safety & compliance', copy: 'Risk controls, standards, investigations', prompt: 'Help structure a practical underground mining risk assessment.' },
  { icon: Layers, number: '05', title: 'Explosives & stores', copy: 'Receipt, inventory, issue, reconciliation', prompt: 'Describe the control points for explosives inventory and traceability.' },
  { icon: BookOpen, number: '06', title: 'Mine knowledge', copy: 'Procedures, manuals, technical records', prompt: 'What is the best way to organise a mine procedure library?' },
];

export default function Home() {
  const [question, setQuestion] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  function ask(value = question) {
    if (!value.trim()) return;
    setQuestion(value);
    setSubmitted(true);
    document.getElementById('ask-sebenza')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  return (
    <main className="sebenza-page">
      <header className="top-nav">
        <a className="logo-lockup" href="#top" aria-label="SEBENZA Mining AI home">
          <span className="logo-mark"><Pickaxe size={22}/></span>
          <span className="logo-words"><b>SEBENZA</b><small>MINING AI</small></span>
        </a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav-links nav-visible' : 'nav-links'}>
          <a href="#platform" onClick={() => setMenuOpen(false)}>Platform</a>
          <a href="#disciplines" onClick={() => setMenuOpen(false)}>Mining disciplines</a>
          <a href="#knowledge" onClick={() => setMenuOpen(false)}>Knowledge</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>
        <a className="nav-action" href="#ask-sebenza">OPEN WORKSPACE <ArrowUpRight size={15}/></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-main">
          <div className="hero-label"><span className="label-rule"/> MINING KNOWLEDGE. ONE PLACE.</div>
          <h1>Built around<br/>the <em>work</em> of<br/>mining.</h1>
          <p className="hero-lead">A dedicated AI workspace for the people, processes and technical knowledge that keep mines operating.</p>
          <div className="hero-actions"><a href="#ask-sebenza" className="button-primary">EXPLORE THE WORKSPACE <ChevronRight size={17}/></a><span className="hero-note"><i/> PLATFORM PREVIEW</span></div>
        </div>
        <div className="hero-art" aria-label="Technical illustration of underground mine development">
          <div className="art-top"><span>UNDERGROUND DEVELOPMENT</span><span>SECTION A—A / 01</span></div>
          <div className="art-contour contour-one"/><div className="art-contour contour-two"/><div className="art-contour contour-three"/>
          <div className="art-tunnel"><div className="tunnel-track"/><div className="tunnel-light"/></div>
          <div className="art-grid-lines"/>
          <div className="art-callout callout-one"><i/> LEVEL 12</div>
          <div className="art-callout callout-two"><i/> ACCESS DRIVE</div>
          <div className="art-scale"><span>0</span><i/><i/><i/><i/><span>50 M</span></div>
          <div className="art-caption"><b>01</b><span>ENGINEERED FOR<br/>REAL MINE CONDITIONS</span></div>
        </div>
        <div className="hero-bottom"><span>PRODUCT OF MATT GROUP (PTY) LTD</span><span>DESIGNED FOR MINING OPERATIONS <b>↗</b></span></div>
      </section>

      <section className="intro-band" id="platform">
        <div className="intro-number">01 / THE PLATFORM</div>
        <div className="intro-copy"><h2>Less searching.<br/><em>More understanding.</em></h2><p>Mining teams work with complex information every day. SEBENZA brings that knowledge closer — helping users explore technical questions, understand documents and organise operational information in one focused environment.</p></div>
        <div className="intro-stamp"><HardHat size={28}/><span>MINING<br/>FIRST</span></div>
      </section>

      <section className="workspace" id="ask-sebenza">
        <div className="workspace-heading"><div><div className="eyebrow">02 / AI WORKSPACE</div><h2>What are you working through?</h2></div><div className="workspace-state"><i/> PREVIEW ENVIRONMENT</div></div>
        <div className="workspace-card">
          <div className="workspace-main">
            <div className="assistant-title"><div className="assistant-icon"><Bot size={21}/></div><div><b>SEBENZA ASSISTANT</b><small>MINING KNOWLEDGE INTERFACE</small></div><span>EARLY ACCESS</span></div>
            {!submitted ? <div className="assistant-content">
              <div className="assistant-prompt"><h3>Start with a<br/><em>mining question.</em></h3><p>Ask about an operation, equipment, a procedure or a technical challenge.</p></div>
              <form className="ask-form" onSubmit={e => {e.preventDefault();ask();}}>
                <textarea value={question} onChange={e => setQuestion(e.target.value)} placeholder="Type your question here..." rows={3} aria-label="Ask SEBENZA a mining question"/>
                <div className="ask-form-bottom"><span><ShieldCheck size={14}/> Company knowledge connection is planned</span><button type="submit" disabled={!question.trim()} aria-label="Submit question"><Send size={17}/></button></div>
              </form>
              <div className="suggested-label">NEED A STARTING POINT?</div>
              <div className="suggested-questions">{['Explain a mining method','Review an equipment problem','Structure a shift report'].map(s => <button key={s} onClick={() => ask(s)}>{s}<ArrowUpRight size={14}/></button>)}</div>
            </div> : <div className="assistant-response"><div className="eyebrow">YOUR QUESTION</div><h3>{question}</h3><div className="preview-notice"><Zap size={19}/><div><b>AI SERVICE NOT YET CONNECTED</b><p>This is the working interface preview. Live AI answers and mine-specific source references will be enabled in the next development stage.</p></div></div><button className="clear-question" onClick={() => {setSubmitted(false);setQuestion('');}}>← ASK ANOTHER QUESTION</button></div>}
            <div className="assistant-foot"><span><Radio size={13}/> INTERFACE AVAILABLE</span><span>SEBENZA / 2026</span></div>
          </div>
          <aside className="workspace-aside">
            <div className="aside-heading"><span>QUICK ACCESS</span><span>06 AREAS</span></div>
            <p>Choose a discipline to explore.</p>
            {areas.map(area => <button className="quick-area" key={area.number} onClick={() => ask(area.prompt)}><span className="quick-number">{area.number}</span><span className="quick-icon"><area.icon size={17}/></span><span className="quick-copy"><b>{area.title}</b><small>{area.copy}</small></span><ChevronRight size={16}/></button>)}
          </aside>
        </div>
      </section>

      <section className="disciplines" id="disciplines">
        <div className="disciplines-head"><div><div className="eyebrow">03 / MADE FOR THE INDUSTRY</div><h2>One platform.<br/><em>Many disciplines.</em></h2></div><p>From underground operations to the technical office, SEBENZA is being shaped around the real information needs of mining teams.</p></div>
        <div className="discipline-grid">
          <article><span>01</span><Activity/><h3>Operational insight</h3><p>Bring production, shift and maintenance information into clearer focus.</p></article>
          <article><span>02</span><FileSearch/><h3>Document intelligence</h3><p>Find information across approved procedures, manuals and mine standards.</p></article>
          <article><span>03</span><ClipboardList/><h3>Work assistance</h3><p>Structure technical reports, investigations and operational summaries.</p></article>
          <article><span>04</span><ShieldCheck/><h3>Controlled knowledge</h3><p>Keep company information private and available to authorised people.</p></article>
        </div>
      </section>

      <section className="knowledge-banner" id="knowledge"><div className="knowledge-symbol"><MessageSquare size={24}/></div><div><div className="eyebrow">THE SEBENZA PRINCIPLE</div><h2>Mining is specialised. Your AI should be too.</h2><p>A purpose-built intelligence platform, developed with mining realities in mind.</p></div><a href="#ask-sebenza">EXPLORE <ArrowUpRight size={16}/></a></section>
      <footer className="site-footer" id="about"><a className="footer-logo" href="#top"><span className="logo-mark"><Pickaxe size={18}/></span><b>SEBENZA MINING AI</b></a><span>MINING INTELLIGENCE PLATFORM</span><span>PRODUCT OF <b>MATT GROUP (PTY) LTD</b></span></footer>
    </main>
  );
}

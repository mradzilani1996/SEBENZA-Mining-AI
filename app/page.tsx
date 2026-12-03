'use client';

import { useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowUpRight, BookOpen, Bot, ChevronRight,
  CircleHelp, FileSearch, FileText, Gauge, Menu, MessageSquare, Pickaxe,
  Radio, Search, Send, Settings2, ShieldCheck, Sparkles, X, Zap,
} from 'lucide-react';

const topics = [
  { icon: Pickaxe, code: 'OPS / 01', title: 'Mining methods', detail: 'Extraction, development & production', prompt: 'Explain the key differences between bord-and-pillar and longwall mining.' },
  { icon: Gauge, code: 'ENG / 02', title: 'Plant & equipment', detail: 'Machinery, reliability & maintenance', prompt: 'Help me investigate recurring hydraulic failures on underground equipment.' },
  { icon: ShieldCheck, code: 'RISK / 03', title: 'Risk & compliance', detail: 'Controls, procedures & investigations', prompt: 'Help me build a practical risk assessment for underground drilling.' },
  { icon: BookOpen, code: 'KNOW / 04', title: 'Technical knowledge', detail: 'Standards, manuals & mine procedures', prompt: 'What information should an underground mine ventilation survey include?' },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [sent, setSent] = useState(false);
  const [activeTopic, setActiveTopic] = useState('ALL SYSTEMS');

  function ask(value = question) {
    if (!value.trim()) return;
    setQuestion(value);
    setSent(true);
  }

  return (
    <main className="site-shell">
      {mobileOpen && <button className="scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <header className="masthead">
        <a className="wordmark" href="#" aria-label="SEBENZA home">
          <span className="mark"><Pickaxe size={21} strokeWidth={2.2}/></span>
          <span className="wordmark-type"><b>SEBENZA</b><small>MINING INTELLIGENCE</small></span>
        </a>
        <nav className={mobileOpen ? 'main-nav nav-open' : 'main-nav'}>
          <button className="nav-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={19}/></button>
          <a className="nav-current" href="#workspace" onClick={() => setMobileOpen(false)}>Workspace</a>
          <a href="#capabilities" onClick={() => setMobileOpen(false)}>Capabilities</a>
          <a href="#knowledge" onClick={() => setMobileOpen(false)}>Knowledge base</a>
          <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
        </nav>
        <div className="masthead-right">
          <span className="system-state"><i/> SYSTEM PREVIEW</span>
          <button className="help-link" aria-label="Help"><CircleHelp size={17}/></button>
          <button className="mobile-toggle" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={21}/></button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="kicker"><span className="kicker-line"/> THE INTELLIGENCE LAYER FOR MINING</div>
          <h1>THE MINE<br/>IS COMPLEX.<br/><em>MAKE IT CLEAR.</em></h1>
          <p className="hero-description">A new way to work with mining knowledge. Ask better questions, connect operational insight and turn technical information into clear next steps.</p>
          <a href="#workspace" className="hero-cta">ENTER THE WORKSPACE <ArrowDownRight size={17}/></a>
        </div>
        <div className="hero-visual" aria-label="Abstract mining strata illustration">
          <div className="visual-topline"><span>FIELD INTELLIGENCE</span><span>01 — 04</span></div>
          <div className="strata strata-a"/><div className="strata strata-b"/><div className="strata strata-c"/>
          <div className="shaft-line"/><div className="shaft-node node-a"/><div className="shaft-node node-b"/><div className="shaft-node node-c"/>
          <div className="visual-coordinate">24° 52' S<br/>29° 12' E</div>
          <div className="visual-caption"><span className="caption-dot"/> CONNECT KNOWLEDGE. SEE THE BIGGER PICTURE.</div>
          <div className="visual-index">SM / AI</div>
        </div>
        <div className="hero-foot"><span>01 / MINING, RE-THOUGHT</span><span>BUILT FOR THE PEOPLE WHO KEEP MINES MOVING</span></div>
      </section>

      <section className="workspace-section" id="workspace">
        <div className="section-heading">
          <div><div className="section-kicker">YOUR INTELLIGENCE DESK <span>— 001</span></div><h2>What are we working on?</h2></div>
          <div className="workspace-meta"><span className="live-pulse"/> PERSONAL WORKSPACE <b>01</b></div>
        </div>
        <div className="workbench">
          <div className="assistant-panel">
            <div className="panel-top"><div className="panel-name"><span className="bot-symbol"><Bot size={19}/></span><div><b>SEBENZA / ASSISTANT</b><small>MINING KNOWLEDGE INTERFACE</small></div></div><span className="panel-tag">PREVIEW BUILD</span></div>
            {!sent ? <div className="assistant-body">
              <div className="assistant-intro"><span className="intro-index">01 — ASK</span><h3>Start with a<br/><em>good question.</em></h3><p>From the face to the boardroom. Explore a mining challenge, technical concept or operational question.</p></div>
              <form className="question-form" onSubmit={e => {e.preventDefault();ask();}}>
                <textarea value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask SEBENZA anything about mining..." aria-label="Ask SEBENZA a question" rows={3}/>
                <div className="form-bottom"><span><ShieldCheck size={14}/> Answers will be grounded in approved sources when connected.</span><button type="submit" disabled={!question.trim()} aria-label="Send question"><Send size={17}/></button></div>
              </form>
              <div className="prompt-label">NOT SURE WHERE TO START? TRY ONE OF THESE.</div>
              <div className="prompt-chips">{['Explain mine ventilation basics','Investigate equipment downtime','Prepare a shift handover'].map(item => <button key={item} onClick={() => ask(item)}>{item}<ArrowUpRight size={13}/></button>)}</div>
            </div> : <div className="demo-state"><span className="intro-index">REQUEST RECEIVED / 001</span><div className="demo-question">{question}</div><div className="demo-warning"><Sparkles size={18}/><div><b>AI ENGINE NOT CONNECTED</b><p>This interface is ready for the next build stage. Once the AI service is connected, SEBENZA will answer using approved mining sources and show supporting references.</p></div></div><button className="try-again" onClick={() => {setSent(false);setQuestion('');}}>← ASK ANOTHER QUESTION</button></div>}
            <div className="panel-footer"><span><Radio size={13}/> INTERFACE ONLINE</span><span>SECURE WORKSPACE DESIGN</span></div>
          </div>
          <aside className="quick-panel" id="capabilities">
            <div className="quick-top"><span>EXPLORE BY DISCIPLINE</span><span>04 AREAS</span></div>
            {topics.map((topic, index) => <button className="topic-row" key={topic.code} onClick={() => ask(topic.prompt)}><span className="topic-number">0{index + 1}</span><span className="topic-icon"><topic.icon size={18}/></span><span className="topic-copy"><small>{topic.code}</small><b>{topic.title}</b><em>{topic.detail}</em></span><ChevronRight size={17} className="topic-arrow"/></button>)}
            <div className="quick-bottom"><span>MORE KNOWLEDGE AREAS</span><ArrowUpRight size={15}/></div>
          </aside>
        </div>
      </section>

      <section className="capability-strip" id="knowledge">
        <div className="strip-heading"><span>BUILT FOR MINING REALITIES</span><span>02 — CAPABILITIES</span></div>
        <div className="capability-grid">
          <article><span className="cap-index">A / 01</span><FileSearch size={21}/><h3>Document intelligence</h3><p>Find answers across procedures, manuals, standards and technical documents.</p></article>
          <article><span className="cap-index">B / 02</span><Activity size={21}/><h3>Operational insight</h3><p>Make sense of equipment, production and day-to-day mining information.</p></article>
          <article><span className="cap-index">C / 03</span><MessageSquare size={21}/><h3>Practical assistance</h3><p>Draft reports, structure investigations and turn questions into useful work.</p></article>
          <article><span className="cap-index">D / 04</span><ShieldCheck size={21}/><h3>Controlled knowledge</h3><p>Keep company information separated and accessible only to authorised users.</p></article>
        </div>
      </section>

      <footer className="footer" id="about"><a className="footer-brand" href="#"><span className="mark"><Pickaxe size={17}/></span><b>SEBENZA</b></a><span>MINING INTELLIGENCE, BUILT FOR THE REAL WORLD.</span><span>DEVELOPED BY <b>MATT TECH SOLUTIONS</b></span><span className="footer-version">FOUNDATION / 2026</span></footer>
    </main>
  );
}

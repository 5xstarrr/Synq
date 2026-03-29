'use client'

import { useState, useRef, useCallback } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────
const MODES = [
  { id: "guide",   label: "Study Guide", icon: "❑", desc: "Structured notes from any material",
    prompt: (t) => `Create a comprehensive study guide from the following material. Use ## for section headers, - for bullet points, and **bold** for key terms. Be structured and thorough.\n\nMaterial:\n${t}` },
  { id: "quiz",    label: "Quiz Me",     icon: "◎", desc: "Adaptive multiple choice questions",
    prompt: (t) => `Generate 8 multiple choice questions from the following material. Return ONLY a JSON array, no markdown:\n[{"question":"...","options":["A) ...","B) ...","C) ...","D) ..."],"answer":"A","explanation":"..."}]\n\nMaterial:\n${t}` },
  { id: "explain", label: "Explain It",  icon: "◈", desc: "Hard concepts made genuinely simple",
    prompt: (t) => `Explain the following in clear, simple terms using analogies and real-world examples. Write for someone encountering this for the first time.\n\nMaterial:\n${t}` },
  { id: "summary", label: "Summarize",   icon: "◌", desc: "Key takeaways in seconds",
    prompt: (t) => `Write a concise, well-organized summary capturing key points and main takeaways. Make it scannable for quick review.\n\nMaterial:\n${t}` },
];

const FEATURES = [
  { n: "01", title: "Spaced Repetition",    desc: "Synq tracks what you got wrong and surfaces it again — systematically, until it sticks for good." },
  { n: "02", title: "AI Quizzes",           desc: "Adaptive multiple choice generated from your own notes. The AI writes the questions, you answer them." },
  { n: "03", title: "Public Study Library", desc: "Share your study sets publicly or pull from thousands made by students worldwide." },
  { n: "04", title: "Streak Tracking",      desc: "A daily study habit built in. Streaks keep you consistent without the anxiety." },
  { n: "05", title: "Voice Mode",           desc: "Talk through concepts out loud. The AI listens, responds, and challenges your understanding." },
  { n: "06", title: "Multi-Language",       desc: "Study in any language, or switch mid-session. Built for international students from day one." },
];

// ─── Root ────────────────────────────────────────────────────────────────────
export default function Synq() {
  const [view, setView] = useState("landing");
  return (
    <>
      <style>{CSS}</style>
      {view === "landing"
        ? <LandingPage onStart={() => setView("app")} />
        : <StudyApp    onBack={() => setView("landing")} />}
    </>
  );
}

// ─── Landing ─────────────────────────────────────────────────────────────────
function LandingPage({ onStart }) {
  return (
    <div className="root">
      <SiteNav onStart={onStart} />
      <Hero    onStart={onStart} />
      <Marquee />
      <Features />
      <HowItWorks />
      <Pricing onStart={onStart} />
      <Footer />
    </div>
  );
}

function SiteNav({ onStart }) {
  return (
    <nav className="sitenav">
      <span className="wordmark">synq</span>
      <div className="nav-r">
        <a href="#features" className="navlink">Features</a>
        <a href="#pricing"  className="navlink">Pricing</a>
        <button className="btn-ghost"   onClick={onStart}>Log in</button>
        <button className="btn-dark"    onClick={onStart}>Get started free</button>
      </div>
    </nav>
  );
}

function Hero({ onStart }) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-l">
          <div className="hero-kicker">✦ &nbsp;Free forever on the essentials.</div>
          <h1 className="hero-h1">
            learn anything.<br />
            <span className="hero-em">retain everything.</span>
          </h1>
          <p className="hero-p">
            AI study tools that actually work — quizzes, study guides, spaced repetition, and more.
            No paywalls on the stuff that matters.
          </p>
          <div className="hero-actions">
            <button className="btn-dark btn-lg" onClick={onStart}>Start for free →</button>
            <button className="btn-outline btn-lg" onClick={onStart}>Try the tool</button>
          </div>
          <p className="hero-fine">No account required · 20 free AI uses/month · Cancel anytime</p>
        </div>
        <div className="hero-r">
          <AppPreview />
        </div>
      </div>
    </section>
  );
}

function AppPreview() {
  const [tab, setTab] = useState(0);
  const tabs = ["Study Guide", "Quiz Me", "Explain It"];
  const content = [
    <div key="guide">
      <div className="pv-topic">The French Revolution</div>
      <div className="pv-section">
        <div className="pv-h">Causes</div>
        {["Financial crisis and state bankruptcy", "Social inequality (the Three Estates)", "Enlightenment ideas challenging monarchy", "Food shortages and popular unrest"].map((t, i) => (
          <div key={i} className="pv-item">{t}</div>
        ))}
      </div>
      <div className="pv-section">
        <div className="pv-h">Key Events 1789–1799</div>
        {["Storming of the Bastille — July 14, 1789", "Declaration of the Rights of Man"].map((t, i) => (
          <div key={i} className="pv-item">{t}</div>
        ))}
      </div>
    </div>,
    <div key="quiz">
      <div className="pv-q">Who led the radical phase of the French Revolution?</div>
      <div className="pv-opts">
        {["Louis XVI", "Maximilien Robespierre", "Napoleon Bonaparte", "Marie Antoinette"].map((o, i) => (
          <div key={i} className={`pv-opt${i === 1 ? " pv-correct" : ""}`}>
            <span className="pv-opt-l">{["A","B","C","D"][i]}</span> {o}{i === 1 ? " ✓" : ""}
          </div>
        ))}
      </div>
    </div>,
    <div key="explain" className="pv-explain">
      Think of the French Revolution like a company that went bankrupt while its CEO lived in a mansion.<br /><br />
      The French government was <strong>deeply in debt</strong> from wars, while ordinary citizens couldn't afford bread.
      The Enlightenment had taught people they didn't have to accept this…
    </div>,
  ];
  return (
    <div className="app-preview">
      <div className="pv-tabs">
        {tabs.map((t, i) => (
          <button key={i} className={`pv-tab${tab === i ? " pv-tab-a" : ""}`} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>
      <div className="pv-body">{content[tab]}</div>
      <div className="pv-foot">
        <span className="pv-brand">✦ synq</span>
        <span className="pv-stat">Generated in 2.8s</span>
      </div>
    </div>
  );
}

function Marquee() {
  const items = ["Spaced Repetition","AI Quizzes","Voice Mode","Study Library","Streak Tracking","PDF Upload","Multi-Language","Free Forever"];
  const full = [...items, ...items, ...items];
  return (
    <div className="mq-wrap">
      <div className="mq-track">
        {full.map((item, i) => (
          <span key={i} className="mq-item">{item} <span className="mq-dot">·</span></span>
        ))}
      </div>
    </div>
  );
}

function Features() {
  return (
    <section className="features" id="features">
      <div className="sec-inner">
        <div className="sec-head">
          <span className="sec-label">FEATURES</span>
          <h2 className="sec-h2">everything you need to actually learn</h2>
          <p className="sec-p">Not just another flashcard app. Synq is built around how memory actually works.</p>
        </div>
        <div className="feat-grid">
          {FEATURES.map((f, i) => (
            <div key={i} className="feat-card">
              <div className="feat-n">{f.n}</div>
              <div className="feat-title">{f.title}</div>
              <div className="feat-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "1", title: "Drop in your material",  desc: "Paste notes, upload a PDF, or just type a topic. Synq handles the rest — no formatting required." },
    { n: "2", title: "Choose your mode",        desc: "Study guide, quiz, explanation, or summary. Pick what fits the moment. Switch anytime." },
    { n: "3", title: "Actually retain it",      desc: "Spaced repetition tracks what sticks. Come back and close the gaps. That's the system." },
  ];
  return (
    <section className="hiw">
      <div className="sec-inner">
        <div className="sec-head">
          <span className="sec-label">HOW IT WORKS</span>
          <h2 className="sec-h2">three steps to not failing your exam</h2>
        </div>
        <div className="hiw-grid">
          {steps.map((s, i) => (
            <div key={i} className="hiw-card">
              <div className="hiw-n">{s.n}</div>
              <div className="hiw-title">{s.title}</div>
              <div className="hiw-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing({ onStart }) {
  const freeList = ["20 AI generations/month", "4 study modes", "PDF upload + text paste", "5 saved study sets", "Core quiz with feedback"];
  const proList  = ["Unlimited AI generations", "Everything in Free", "Spaced repetition engine", "Unlimited sets + Public Library", "Voice mode", "Multi-language support", "Streak tracking + analytics", "Early access to new features"];
  return (
    <section className="pricing" id="pricing">
      <div className="sec-inner">
        <div className="sec-head">
          <span className="sec-label">PRICING</span>
          <h2 className="sec-h2">free to learn. pro for the serious.</h2>
          <p className="sec-p">The core tools are free — for real. No dark patterns, no feature-gating the basics.</p>
        </div>
        <div className="price-grid">
          <div className="price-card">
            <div className="plan-name">Free</div>
            <div className="plan-price">$0<span className="plan-per"> /month</span></div>
            <div className="plan-note">Everything you need to get started. No credit card.</div>
            <ul className="plan-list">
              {freeList.map((f, i) => <li key={i} className="plan-li"><span className="plan-ck">✓</span>{f}</li>)}
            </ul>
            <button className="btn-outline plan-btn" onClick={onStart}>Start for free</button>
          </div>
          <div className="price-card price-pro">
            <div className="pro-badge">Most popular</div>
            <div className="plan-name plan-name-w">Pro</div>
            <div className="plan-price plan-price-w">$7<span className="plan-per plan-per-w"> /month</span></div>
            <div className="plan-note plan-note-w">For students who are serious about results.</div>
            <ul className="plan-list">
              {proList.map((f, i) => <li key={i} className="plan-li plan-li-w"><span className="plan-ck plan-ck-w">✓</span>{f}</li>)}
            </ul>
            <button className="btn-lite plan-btn">Join waitlist → <span style={{fontSize:"0.7em",opacity:0.6}}>coming soon</span></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="wordmark">synq</span>
        <p className="footer-p">Built for students. Free for the essentials. Always.</p>
        <p className="footer-copy">© 2025 Synq · Made with 📚</p>
      </div>
    </footer>
  );
}

// ─── Study App ────────────────────────────────────────────────────────────────
function StudyApp({ onBack }) {
  const [mode, setMode]           = useState("guide");
  const [inputTab, setInputTab]   = useState("paste");
  const [pasteText, setPasteText] = useState("");
  const [topicText, setTopicText] = useState("");
  const [pdfText, setPdfText]     = useState("");
  const [pdfName, setPdfName]     = useState("");
  const [pdfLoading, setPdfLoading] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [result, setResult]       = useState(null);
  const [resultMode, setResultMode] = useState(null);
  const [quizData, setQuizData]   = useState(null);
  const [currentQ, setCurrentQ]   = useState(0);
  const [answered, setAnswered]   = useState(null);
  const [score, setScore]         = useState({ c: 0, t: 0 });
  const [error, setError]         = useState(null);
  const fileRef = useRef();

  const loadPdf = useCallback(() => new Promise(res => {
    if (window.pdfjsLib) { res(window.pdfjsLib); return; }
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    s.onload = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      res(window.pdfjsLib);
    };
    document.head.appendChild(s);
  }), []);

  const handlePdf = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    setPdfName(file.name); setPdfText(""); setPdfLoading(true);
    try {
      const lib = await loadPdf();
      const buf = await file.arrayBuffer();
      const pdf = await lib.getDocument({ data: buf }).promise;
      let txt = "";
      for (let i = 1; i <= Math.min(pdf.numPages, 20); i++) {
        const pg = await pdf.getPage(i);
        const c  = await pg.getTextContent();
        txt += c.items.map(x => x.str).join(" ") + "\n";
      }
      setPdfText(txt.trim() || "Could not extract text from this PDF.");
    } catch { setPdfText("Failed to read PDF."); }
    setPdfLoading(false);
  };

  const getInput = () => {
    if (inputTab === "paste") return pasteText;
    if (inputTab === "topic") return `Topic to study: ${topicText}. Generate detailed, educational study material about this topic.`;
    return pdfText;
  };

  const canRun = () => {
    if (loading) return false;
    if (inputTab === "paste") return pasteText.trim().length > 10;
    if (inputTab === "topic") return topicText.trim().length > 2;
    if (inputTab === "pdf")   return pdfText.trim().length > 10 && !pdfLoading;
    return false;
  };

  const run = async () => {
    const text = getInput(); if (!text) return;
    setLoading(true); setResult(null); setQuizData(null); setError(null);
    setCurrentQ(0); setAnswered(null); setScore({ c: 0, t: 0 });
    const m = MODES.find(x => x.id === mode);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: m.prompt(text.slice(0, 4000)) }]
        })
      });
      const data = await res.json();
      const out = (data.content || []).map(b => b.text || "").join("");
      if (mode === "quiz") {
        try { setQuizData(JSON.parse(out.replace(/```json|```/g, "").trim())); }
        catch { setResult(out); }
      } else { setResult(out); }
      setResultMode(mode);
    } catch { setError("Something went wrong. Please try again."); }
    setLoading(false);
  };

  const answer = (i) => {
    if (answered !== null) return;
    const correct = ["A","B","C","D"][i] === quizData[currentQ].answer;
    setAnswered(i);
    setScore(s => ({ c: s.c + (correct ? 1 : 0), t: s.t + 1 }));
  };

  const renderMd = (text) => {
    const lines = text.split("\n");
    const out = []; let list = [];
    const flush = () => { if (list.length) { out.push(<ul key={`ul${out.length}`} className="md-ul">{list}</ul>); list = []; } };
    const inl = (t) => t.split(/\*\*(.*?)\*\*/g).map((p, i) => i % 2 === 1 ? <strong key={i}>{p}</strong> : p);
    lines.forEach((line, i) => {
      if (line.startsWith("## "))       { flush(); out.push(<h2 key={i} className="md-h2">{line.slice(3)}</h2>); }
      else if (line.startsWith("### ")) { flush(); out.push(<h3 key={i} className="md-h3">{line.slice(4)}</h3>); }
      else if (line.match(/^[-•] /))   { list.push(<li key={i} className="md-li">{inl(line.slice(2))}</li>); }
      else if (line.trim() === "")     { flush(); out.push(<div key={i} style={{height:"0.5rem"}} />); }
      else                              { flush(); out.push(<p key={i} className="md-p">{inl(line)}</p>); }
    });
    flush(); return out;
  };

  const cm = MODES.find(m2 => m2.id === mode);

  return (
    <div className="app-root">
      {/* Nav */}
      <div className="app-nav">
        <button className="app-back" onClick={onBack}>← synq</button>
        <div className="app-modetabs">
          {MODES.map(m2 => (
            <button key={m2.id} className={`app-mt${mode === m2.id ? " amt-a" : ""}`} onClick={() => setMode(m2.id)}>
              <span className="amt-ico">{m2.icon}</span>{m2.label}
            </button>
          ))}
        </div>
        <div style={{width:"80px"}} />
      </div>

      {/* Main */}
      <div className="app-main">
        <div className="app-col">

          {/* Input */}
          <div className="app-panel">
            <div className="app-itabs">
              {[["paste","Paste Notes"],["pdf","PDF Upload"],["topic","Topic"]].map(([id, label]) => (
                <button key={id} className={`app-itab${inputTab === id ? " ait-a" : ""}`} onClick={() => setInputTab(id)}>{label}</button>
              ))}
            </div>
            <div className="app-pb">
              {inputTab === "paste" && (
                <textarea className="app-ta" rows={8} placeholder="Paste your notes, textbook text, lecture slides..." value={pasteText} onChange={e => setPasteText(e.target.value)} />
              )}
              {inputTab === "topic" && (
                <>
                  <textarea className="app-ta" rows={3} placeholder="e.g. Mitosis and meiosis, The Cold War, Python decorators..." value={topicText} onChange={e => setTopicText(e.target.value)} />
                  <p className="app-hint">Synq will generate material from its knowledge on this topic.</p>
                </>
              )}
              {inputTab === "pdf" && (
                <div className="app-upload" onClick={() => fileRef.current?.click()}>
                  <input ref={fileRef} type="file" accept=".pdf" onChange={handlePdf} style={{display:"none"}} />
                  {pdfName ? (
                    <div style={{textAlign:"center"}}>
                      <div style={{fontSize:"1.5rem",marginBottom:"0.4rem"}}>📄</div>
                      <div className="app-fname">{pdfName}</div>
                      {pdfLoading  && <div className="app-hint" style={{animation:"pulse 1.4s infinite"}}>Reading PDF…</div>}
                      {!pdfLoading && pdfText && <div className="app-hint">~{Math.round(pdfText.length / 5).toLocaleString()} words · click to replace</div>}
                    </div>
                  ) : (
                    <div style={{textAlign:"center"}}>
                      <div style={{fontSize:"1.75rem",color:"#C8C6BC",marginBottom:"0.5rem"}}>↑</div>
                      <div className="app-utitle">Upload your PDF</div>
                      <div className="app-hint">Up to 20 pages extracted automatically</div>
                    </div>
                  )}
                </div>
              )}
              <button className={`app-run${!canRun() ? " run-dis" : ""}`} onClick={run} disabled={!canRun()}>
                {loading
                  ? <><span className="app-spin">◌</span> Generating…</>
                  : `Generate ${cm.label} →`}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && <div className="app-err">{error}</div>}

          {/* Output */}
          {(result || quizData) && (
            <div className="app-panel app-out" style={{animation:"fadeUp 0.3s ease"}}>

              {/* Quiz */}
              {resultMode === "quiz" && quizData && (() => {
                const q = quizData[currentQ];
                const done = currentQ === quizData.length - 1 && answered !== null;
                return (
                  <div>
                    <div className="qz-head">
                      <div style={{display:"flex",alignItems:"center",gap:"0.75rem"}}>
                        <span className="qz-cnt">{currentQ + 1} / {quizData.length}</span>
                        <div className="qz-bar"><div className="qz-fill" style={{width:`${(currentQ / quizData.length) * 100}%`}} /></div>
                      </div>
                      <span className="qz-sc">{score.c}/{score.t} correct</span>
                    </div>
                    <div className="qz-body">
                      <p className="qz-q">{q.question}</p>
                      <div className="qz-opts">
                        {q.options.map((opt, i) => {
                          const letter  = ["A","B","C","D"][i];
                          const correct = letter === q.answer;
                          const chosen  = answered === i;
                          return (
                            <button key={i} onClick={() => answer(i)} disabled={answered !== null}
                              className={`qz-opt${answered !== null ? correct ? " qo-right" : chosen ? " qo-wrong" : " qo-dim" : ""}`}>
                              <span className="qo-l">{letter}</span>
                              <span className="qo-t">{opt.replace(/^[A-D]\)\s*/, "")}</span>
                              {answered !== null && correct && <span style={{marginLeft:"auto"}}>✓</span>}
                              {answered !== null && chosen && !correct && <span style={{marginLeft:"auto"}}>✗</span>}
                            </button>
                          );
                        })}
                      </div>
                      {answered !== null && (
                        <div className="qz-exp" style={{animation:"fadeUp 0.2s ease"}}>
                          <strong>Why: </strong>{q.explanation}
                        </div>
                      )}
                      {answered !== null && !done && (
                        <button className="qz-next" onClick={() => { setCurrentQ(c => c + 1); setAnswered(null); }}>
                          Next →
                        </button>
                      )}
                      {done && (
                        <div className="qz-final">
                          <div style={{fontSize:"2rem"}}>{score.c === quizData.length ? "🎉" : score.c >= quizData.length * 0.7 ? "👍" : "📚"}</div>
                          <div className="qf-sc">{score.c} / {quizData.length}</div>
                          <div className="qf-msg">{score.c === quizData.length ? "Perfect — you nailed it." : score.c >= quizData.length * 0.7 ? "Solid. A bit more review and you're there." : "More practice needed — keep going."}</div>
                          <button className="app-run" style={{marginTop:"1rem",maxWidth:"180px"}} onClick={run}>Retry →</button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* Text */}
              {resultMode !== "quiz" && result && (
                <div className="out-body">{renderMd(result)}</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── CSS ─────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
a{text-decoration:none;color:inherit;}
button{font-family:inherit;border:none;cursor:pointer;}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#D1CFC4;border-radius:2px}

/* ── Root ── */
.root{font-family:'DM Sans',sans-serif;background:#F8F7F2;color:#111110;min-height:100vh;}

/* ── Wordmark ── */
.wordmark{font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:1.4rem;letter-spacing:-0.05em;color:#111110;}

/* ── Buttons ── */
.btn-dark{background:#111110;color:#F8F7F2;border-radius:8px;padding:0.55rem 1.1rem;font-size:0.825rem;font-weight:600;border:1.5px solid #111110;transition:all 0.15s;letter-spacing:0.01em;}
.btn-dark:hover{background:#2D2C2A;transform:translateY(-1px);box-shadow:0 4px 14px rgba(17,17,16,.18);}
.btn-outline{background:transparent;color:#111110;border:1.5px solid #C8C6BC;border-radius:8px;padding:0.55rem 1.1rem;font-size:0.825rem;font-weight:500;transition:all 0.15s;}
.btn-outline:hover{border-color:#7D7B70;background:#F0EFE8;}
.btn-ghost{background:transparent;color:#7D7B70;border:none;font-size:0.825rem;font-weight:500;padding:0.55rem 0.9rem;border-radius:8px;transition:all 0.15s;}
.btn-ghost:hover{color:#111110;background:#EDECE6;}
.btn-lg{padding:0.78rem 1.5rem;font-size:0.9rem;border-radius:10px;}
.btn-lite{background:#F8F7F2;color:#111110;border-radius:8px;padding:0.65rem 1.25rem;font-size:0.875rem;font-weight:600;transition:all 0.15s;border:none;}
.btn-lite:hover{background:#FFFFFF;}

/* ── Nav ── */
.sitenav{display:flex;align-items:center;justify-content:space-between;padding:1.25rem 3rem;border-bottom:1px solid #E6E4DC;position:sticky;top:0;z-index:100;background:rgba(248,247,242,0.92);backdrop-filter:blur(12px);}
.nav-r{display:flex;align-items:center;gap:0.75rem;}
.navlink{font-size:0.85rem;color:#7D7B70;font-weight:500;transition:color 0.15s;}
.navlink:hover{color:#111110;}

/* ── Hero ── */
.hero{padding:5rem 3rem 4.5rem;background:radial-gradient(ellipse 55% 55% at 85% 45%,rgba(26,75,204,.055) 0%,transparent 70%),radial-gradient(ellipse 35% 45% at 15% 75%,rgba(26,75,204,.03) 0%,transparent 70%),#F8F7F2;}
.hero-inner{display:flex;align-items:center;gap:4rem;max-width:1200px;margin:0 auto;}
.hero-l{flex:1;animation:fadeUp 0.65s ease both;}
.hero-r{flex:0 0 440px;animation:fadeUp 0.65s 0.12s ease both;}
.hero-kicker{font-size:0.75rem;font-weight:600;color:#1A4BCC;letter-spacing:0.04em;margin-bottom:1.25rem;display:inline-flex;align-items:center;background:#EEF2FF;padding:0.35rem 0.9rem;border-radius:100px;}
.hero-h1{font-family:'Bricolage Grotesque',sans-serif;font-size:clamp(2.5rem,5vw,3.75rem);font-weight:800;line-height:1.1;letter-spacing:-0.04em;color:#111110;margin-bottom:1.25rem;}
.hero-em{color:#1A4BCC;font-style:italic;font-weight:300;}
.hero-p{font-size:1rem;color:#7D7B70;line-height:1.72;max-width:460px;margin-bottom:2rem;}
.hero-actions{display:flex;gap:0.75rem;flex-wrap:wrap;margin-bottom:1.25rem;}
.hero-fine{font-size:0.7rem;color:#B0AFA6;}

/* ── App Preview ── */
.app-preview{background:#FFF;border:1px solid #E6E4DC;border-radius:16px;overflow:hidden;box-shadow:0 8px 40px rgba(17,17,16,.08),0 2px 8px rgba(17,17,16,.04);}
.pv-tabs{display:flex;border-bottom:1px solid #F0EFE8;padding:0.75rem 1rem 0;}
.pv-tab{background:none;border:none;border-bottom:2px solid transparent;font-family:'DM Sans',sans-serif;font-size:0.78rem;font-weight:500;color:#B0AFA6;padding:0.4rem 0.7rem 0.65rem;cursor:pointer;transition:all 0.15s;}
.pv-tab:hover{color:#7D7B70;}
.pv-tab-a{color:#111110!important;border-bottom-color:#111110!important;font-weight:600;}
.pv-body{padding:1.25rem;min-height:195px;}
.pv-topic{font-family:'Bricolage Grotesque',sans-serif;font-weight:700;font-size:0.95rem;color:#111110;margin-bottom:0.875rem;letter-spacing:-0.02em;}
.pv-section{margin-bottom:0.875rem;}
.pv-h{font-size:0.68rem;font-weight:700;text-transform:uppercase;letter-spacing:0.07em;color:#B0AFA6;margin-bottom:0.45rem;}
.pv-item{font-size:0.78rem;color:#7D7B70;padding:0.18rem 0 0.18rem 0.75rem;position:relative;}
.pv-item::before{content:"·";position:absolute;left:0;color:#C8C6BC;}
.pv-q{font-size:0.85rem;font-weight:600;color:#111110;margin-bottom:0.875rem;line-height:1.5;}
.pv-opts{display:flex;flex-direction:column;gap:0.35rem;}
.pv-opt{font-size:0.76rem;color:#7D7B70;padding:0.45rem 0.75rem;border-radius:7px;border:1px solid #E6E4DC;display:flex;align-items:center;gap:0.5rem;}
.pv-opt-l{width:18px;height:18px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#F0EFE8;font-size:0.62rem;font-weight:700;color:#7D7B70;flex-shrink:0;}
.pv-correct{background:#F0FDF4;border-color:#86EFAC;color:#166534;}
.pv-correct .pv-opt-l{background:#BBF7D0;color:#166534;}
.pv-explain{font-size:0.8rem;color:#7D7B70;line-height:1.7;}
.pv-explain strong{color:#111110;}
.pv-foot{padding:0.7rem 1.25rem;border-top:1px solid #F0EFE8;display:flex;justify-content:space-between;align-items:center;}
.pv-brand{font-family:'Bricolage Grotesque',sans-serif;font-size:0.7rem;font-weight:800;color:#1A4BCC;letter-spacing:-0.02em;}
.pv-stat{font-size:0.68rem;color:#B0AFA6;}

/* ── Marquee ── */
.mq-wrap{overflow:hidden;border-top:1px solid #E6E4DC;border-bottom:1px solid #E6E4DC;background:#EDECE6;padding:0.85rem 0;}
.mq-track{display:flex;width:max-content;animation:marquee 30s linear infinite;}
.mq-item{font-size:0.7rem;font-weight:700;color:#7D7B70;white-space:nowrap;padding:0 1.5rem;letter-spacing:0.06em;text-transform:uppercase;}
.mq-dot{color:#B0AFA6;margin-left:1.5rem;}

/* ── Sections ── */
.sec-inner{max-width:1100px;margin:0 auto;padding:0 3rem;}
.sec-head{text-align:center;margin-bottom:3.5rem;}
.sec-label{font-size:0.68rem;font-weight:700;letter-spacing:0.1em;color:#B0AFA6;text-transform:uppercase;}
.sec-h2{font-family:'Bricolage Grotesque',sans-serif;font-size:clamp(1.75rem,3.5vw,2.5rem);font-weight:800;letter-spacing:-0.035em;color:#111110;margin-top:0.75rem;line-height:1.15;}
.sec-p{color:#7D7B70;font-size:0.9rem;max-width:460px;margin:0.75rem auto 0;line-height:1.72;}

/* ── Features ── */
.features{padding:5rem 0;}
.feat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#E6E4DC;border:1px solid #E6E4DC;border-radius:16px;overflow:hidden;}
.feat-card{background:#F8F7F2;padding:2rem;transition:background 0.2s;}
.feat-card:hover{background:#FFF;}
.feat-n{font-size:0.65rem;font-weight:700;color:#C8C6BC;letter-spacing:0.1em;margin-bottom:1rem;}
.feat-title{font-family:'Bricolage Grotesque',sans-serif;font-size:1rem;font-weight:700;color:#111110;margin-bottom:0.45rem;letter-spacing:-0.02em;}
.feat-desc{font-size:0.825rem;color:#7D7B70;line-height:1.65;}

/* ── How It Works ── */
.hiw{padding:5rem 0;background:#EDECE6;}
.hiw-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2.5rem;}
.hiw-card{padding:1.5rem;}
.hiw-n{font-family:'Bricolage Grotesque',sans-serif;font-size:3.5rem;font-weight:800;color:#DDDBD2;letter-spacing:-0.06em;margin-bottom:0.75rem;line-height:1;}
.hiw-title{font-family:'Bricolage Grotesque',sans-serif;font-size:1.05rem;font-weight:700;color:#111110;margin-bottom:0.5rem;letter-spacing:-0.02em;}
.hiw-desc{font-size:0.84rem;color:#7D7B70;line-height:1.65;}

/* ── Pricing ── */
.pricing{padding:5rem 0;}
.price-grid{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;max-width:760px;margin:0 auto;}
.price-card{background:#FFF;border:1px solid #E6E4DC;border-radius:16px;padding:2.25rem;position:relative;}
.price-pro{background:#111110;border-color:#111110;}
.pro-badge{font-size:0.62rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#F8F7F2;background:rgba(255,255,255,.15);padding:0.25rem 0.65rem;border-radius:100px;display:inline-block;margin-bottom:1rem;}
.plan-name{font-family:'Bricolage Grotesque',sans-serif;font-size:1rem;font-weight:700;color:#111110;margin-bottom:0.4rem;}
.plan-name-w{color:#F8F7F2;}
.plan-price{font-family:'Bricolage Grotesque',sans-serif;font-size:2.5rem;font-weight:800;color:#111110;letter-spacing:-0.045em;margin-bottom:0.25rem;line-height:1;}
.plan-price-w{color:#F8F7F2;}
.plan-per{font-size:0.9rem;font-weight:400;opacity:.5;letter-spacing:0;}
.plan-per-w{color:#F8F7F2;}
.plan-note{font-size:0.8rem;color:#7D7B70;margin-bottom:1.5rem;line-height:1.6;}
.plan-note-w{color:rgba(248,247,242,.55);}
.plan-list{list-style:none;margin-bottom:2rem;}
.plan-li{display:flex;align-items:flex-start;gap:0.6rem;font-size:0.8rem;color:#374151;padding:0.3rem 0;border-bottom:1px solid #F0EFE8;}
.plan-li-w{color:rgba(248,247,242,.75);border-bottom-color:rgba(255,255,255,.08);}
.plan-ck{color:#1A4BCC;font-weight:700;flex-shrink:0;font-size:0.75rem;}
.plan-ck-w{color:#60A5FA;}
.plan-btn{display:block;width:100%;padding:0.85rem;border-radius:10px;font-size:0.875rem;font-weight:600;transition:all 0.15s;text-align:center;cursor:pointer;margin-top:auto;}

/* ── Footer ── */
.footer{border-top:1px solid #E6E4DC;padding:3rem;background:#EDECE6;}
.footer-inner{max-width:1100px;margin:0 auto;text-align:center;}
.footer-p{font-size:0.8rem;color:#7D7B70;margin-top:0.65rem;}
.footer-copy{font-size:0.7rem;color:#B0AFA6;margin-top:0.35rem;}

/* ── APP ─────────────────────────── */
.app-root{font-family:'DM Sans',sans-serif;background:#F8F7F2;color:#111110;min-height:100vh;display:flex;flex-direction:column;}
.app-nav{display:flex;align-items:center;justify-content:space-between;padding:0.875rem 2rem;border-bottom:1px solid #E6E4DC;background:rgba(248,247,242,.95);backdrop-filter:blur(12px);position:sticky;top:0;z-index:50;}
.app-back{background:none;border:none;cursor:pointer;font-family:'Bricolage Grotesque',sans-serif;font-weight:800;font-size:1.2rem;letter-spacing:-0.045em;color:#111110;transition:opacity 0.15s;padding:0;}
.app-back:hover{opacity:0.55;}
.app-modetabs{display:flex;gap:0.3rem;background:#EDECE6;border-radius:10px;padding:0.28rem;}
.app-mt{background:none;border:none;border-radius:7px;padding:0.42rem 0.875rem;font-size:0.775rem;font-weight:500;color:#7D7B70;cursor:pointer;display:flex;align-items:center;gap:0.4rem;transition:all 0.15s;font-family:'DM Sans',sans-serif;}
.app-mt:hover{color:#111110;}
.amt-a{background:#FFF!important;color:#111110!important;font-weight:600!important;box-shadow:0 1px 3px rgba(17,17,16,.08);}
.amt-ico{font-size:0.6rem;opacity:0.65;}
.app-main{flex:1;padding:2rem;max-width:780px;margin:0 auto;width:100%;}
.app-col{display:flex;flex-direction:column;gap:1.25rem;}
.app-panel{background:#FFF;border:1px solid #E6E4DC;border-radius:14px;overflow:hidden;}
.app-itabs{display:flex;border-bottom:1px solid #F0EFE8;}
.app-itab{background:none;border:none;border-bottom:2px solid transparent;padding:0.875rem 1.25rem;font-size:0.775rem;font-weight:500;color:#B0AFA6;cursor:pointer;transition:all 0.15s;font-family:'DM Sans',sans-serif;}
.app-itab:hover{color:#7D7B70;}
.ait-a{color:#111110!important;border-bottom-color:#111110!important;font-weight:600!important;}
.app-pb{padding:1.25rem;}
.app-ta{width:100%;border:1.5px solid #E6E4DC;border-radius:10px;padding:0.875rem;font-size:0.875rem;font-family:'DM Sans',sans-serif;color:#111110;background:#F8F7F2;line-height:1.65;resize:none;transition:border-color 0.15s;}
.app-ta:focus{outline:none;border-color:#7D7B70;}
.app-hint{font-size:0.7rem;color:#B0AFA6;margin-top:0.45rem;line-height:1.5;}
.app-upload{border:1.5px dashed #C8C6BC;border-radius:10px;padding:2.5rem 1rem;cursor:pointer;transition:all 0.2s;margin-bottom:1rem;}
.app-upload:hover{border-color:#7D7B70;background:#F8F7F2;}
.app-utitle{font-size:0.875rem;font-weight:600;color:#374151;}
.app-fname{font-size:0.875rem;font-weight:600;color:#111110;margin-bottom:0.3rem;}
.app-run{width:100%;margin-top:1rem;background:#111110;color:#F8F7F2;border:none;border-radius:10px;padding:0.9rem;font-size:0.875rem;font-family:'DM Sans',sans-serif;font-weight:600;cursor:pointer;letter-spacing:0.01em;transition:all 0.18s;display:flex;align-items:center;justify-content:center;gap:0.5rem;}
.app-run:hover:not(.run-dis){background:#2D2C2A;transform:translateY(-1px);box-shadow:0 4px 14px rgba(17,17,16,.18);}
.run-dis{opacity:.35;cursor:not-allowed!important;}
.app-spin{animation:spin 0.8s linear infinite;display:inline-block;}
.app-err{padding:0.875rem 1rem;background:#FFF1F2;border:1px solid #FDA4AF;border-radius:10px;color:#9F1239;font-size:0.8rem;}
.app-out{}
.out-body{padding:1.75rem;line-height:1.75;}
.md-h2{font-family:'Bricolage Grotesque',sans-serif;font-size:1.1rem;font-weight:700;color:#111110;margin-bottom:0.45rem;margin-top:1rem;letter-spacing:-0.025em;}
.md-h3{font-family:'Bricolage Grotesque',sans-serif;font-size:0.95rem;font-weight:600;color:#374151;margin-bottom:0.3rem;margin-top:0.75rem;}
.md-p{font-size:0.875rem;color:#374151;line-height:1.75;margin-bottom:0.15rem;}
.md-ul{padding-left:1.25rem;margin-bottom:0.15rem;}
.md-li{font-size:0.875rem;color:#374151;line-height:1.75;margin-bottom:0.1rem;}

/* ── Quiz ── */
.qz-head{display:flex;justify-content:space-between;align-items:center;padding:1rem 1.5rem;border-bottom:1px solid #F0EFE8;}
.qz-cnt{font-size:0.7rem;font-weight:700;color:#B0AFA6;letter-spacing:0.06em;}
.qz-bar{width:80px;height:3px;background:#EDECE6;border-radius:2px;overflow:hidden;}
.qz-fill{height:100%;background:#1A4BCC;border-radius:2px;transition:width 0.35s ease;}
.qz-sc{font-size:0.7rem;font-weight:600;color:#7D7B70;background:#F8F7F2;border:1px solid #E6E4DC;padding:0.2rem 0.65rem;border-radius:100px;}
.qz-body{padding:1.5rem;}
.qz-q{font-family:'Bricolage Grotesque',sans-serif;font-size:1rem;font-weight:600;line-height:1.55;color:#111110;margin-bottom:1.25rem;letter-spacing:-0.015em;}
.qz-opts{display:flex;flex-direction:column;gap:0.5rem;}
.qz-opt{display:flex;align-items:center;gap:0.75rem;width:100%;text-align:left;border:1.5px solid #E6E4DC;border-radius:10px;padding:0.8rem 1rem;font-family:'DM Sans',sans-serif;cursor:pointer;background:#FFF;transition:all 0.15s;}
.qz-opt:hover:not(:disabled){border-color:#9CA3AF;background:#F8F7F2;}
.qz-opt:disabled{cursor:default;}
.qo-right{background:#F0FDF4!important;border-color:#86EFAC!important;}
.qo-wrong{background:#FFF1F2!important;border-color:#FDA4AF!important;}
.qo-dim{opacity:.4;}
.qo-l{width:24px;height:24px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#EDECE6;font-size:0.68rem;font-weight:700;color:#7D7B70;flex-shrink:0;}
.qo-t{font-size:0.875rem;color:#374151;}
.qz-exp{margin-top:1rem;padding:0.875rem 1rem;background:#F8F7F2;border-radius:8px;font-size:0.8rem;color:#7D7B70;line-height:1.6;border:1px solid #F0EFE8;}
.qz-next{margin-top:1rem;background:none;border:1.5px solid #E6E4DC;border-radius:9px;padding:0.6rem 1.25rem;font-size:0.8rem;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:500;color:#7D7B70;transition:all 0.15s;}
.qz-next:hover{border-color:#9CA3AF;color:#111110;background:#F8F7F2;}
.qz-final{margin-top:1.5rem;text-align:center;padding:2rem;background:#F8F7F2;border-radius:12px;border:1px solid #F0EFE8;display:flex;flex-direction:column;align-items:center;gap:0.35rem;}
.qf-sc{font-family:'Bricolage Grotesque',sans-serif;font-size:1.5rem;font-weight:800;letter-spacing:-0.035em;}
.qf-msg{font-size:0.82rem;color:#7D7B70;max-width:250px;line-height:1.55;}

/* ── Animations ── */
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-33.333%)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
`;

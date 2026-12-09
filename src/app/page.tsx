"use client";

import { useEffect, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Archive, ArrowRight, Check, Clipboard, Copy, Download, Eye, EyeOff, Fingerprint, Menu, Mountain, RotateCcw, ShieldCheck, X } from "lucide-react";
import { generateFlagHash } from "@/lib/hash";
import { validateFlag } from "@/lib/validation";

const chapters = [
  ["01", "THE MEADOW OF GOLD", "Sonamarg, where the Sind River winds through the broad valley, earned its name from the golden meadows that emerge beneath the Himalayan snow."],
  ["02", "THE CARTOGRAPHER", "An unnamed explorer carried old maps and bound journals through the passes, recording routes that official records had overlooked."],
  ["03", "THE WINTER STORM", "One severe winter buried the visible trails. Mountain paths vanished beneath deep snow, and the valley seemed to erase every trace."],
  ["04", "THE HIDDEN MARKINGS", "Beneath water stains and frost marks, the cartographer found another layer of information—coordinates concealed by the documents themselves."],
  ["05", "THE LOST ARCHIVE", "Across decades, pages and maps were scattered between private collections, forgotten offices and recovered expedition boxes."],
  ["06", "THE RECONSTRUCTION", "A modern researcher began comparing the surviving records, discovering that fragments once thought unrelated belonged to one story."],
  ["07", "THE PRESERVED TRUTH", "When landscapes disappear, information can remain. This archive now preserves each recovered identity as a permanent cryptographic record."],
];

function handleTilt(event: ReactPointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  event.currentTarget.style.setProperty("--tilt-x", `${y * -7}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${x * 9}deg`);
}

function resetTilt(event: ReactPointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--tilt-x", "0deg");
  event.currentTarget.style.setProperty("--tilt-y", "0deg");
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [input, setInput] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [output, setOutput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [processText, setProcessText] = useState("");
  const [copied, setCopied] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("revealed"));
    }, { threshold: 0.12 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  async function transformFlag() {
    const validationError = validateFlag(input);
    if (validationError) {
      setError(validationError);
      setOutput("");
      return;
    }
    setError("");
    setProcessing(true);
    setProcessText("DECODING EXPEDITION RECORD...");
    await new Promise((resolve) => setTimeout(resolve, 260));
    setProcessText("GENERATING CRYPTOGRAPHIC FINGERPRINT...");
    await new Promise((resolve) => setTimeout(resolve, 360));
    try {
      const generated = await generateFlagHash(input);
      setOutput(generated);
      setHistory((current) => [generated, ...current.filter((item) => item !== generated)].slice(0, 5));
      setProcessText("ARCHIVE RECORD PRESERVED.");
      await new Promise((resolve) => setTimeout(resolve, 180));
    } catch {
      setError("The archive could not process this record. Please try again.");
    } finally {
      setProcessing(false);
      setProcessText("");
    }
  }

  async function copyValue(value: string, successMessage: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(successMessage);
      setTimeout(() => setCopied(""), 2200);
    } catch {
      setError("Clipboard access was unavailable. Select the output and copy it manually.");
    }
  }

  function downloadOutput() {
    const file = new Blob([`${output}\n`], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "uni6ctf-transformed-flag.txt";
    link.hidden = true;
    document.body.append(link);
    link.click();
    setTimeout(() => {
      link.remove();
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function resetArchive() {
    setInput("");
    setOutput("");
    setHistory([]);
    setError("");
    setCopied("");
  }

  const navLinks = [
    ["HOME", "#home"],
    ["THE STORY", "#story"],
    ["TRANSFORM FLAG", "#transform"],
    ["HOW IT WORKS", "#how"],
    ["ABOUT UNI6CTF", "#about"],
  ];

  return (
    <main>
      <nav className="navbar" aria-label="Primary navigation">
        <a className="brand" href="#home" aria-label="UNI6CTF Expedition Archive home">
          <span className="brand-mark"><Mountain size={23} /></span>
          <span><strong>UNI6CTF</strong><small>EXPEDITION ARCHIVE</small></span>
        </a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#transform">OPEN ARCHIVE</a>
        </div>
      </nav>

      <header className="hero" id="home">
        <div className="snow" aria-hidden="true">{Array.from({ length: 18 }).map((_, i) => <i key={i} />)}</div>
        <div className="hero-fog" aria-hidden="true" />
        <div
          className="hero-scene depth-tilt"
          onPointerMove={handleTilt}
          onPointerLeave={resetTilt}
          aria-hidden="true"
        >
          <div className="scene-grid" />
          <div className="scene-ridge scene-ridge-back" />
          <div className="scene-ridge scene-ridge-mid" />
          <div className="scene-ridge scene-ridge-front" />
          <svg className="scene-contours" viewBox="0 0 640 520" fill="none">
            <path d="M56 346c61-42 105-42 151-7 54 41 96 24 141-21 45-46 95-42 137-3 42 39 85 43 118 18" />
            <path d="M80 373c59-35 94-35 137-4 55 39 103 29 154-20 41-40 81-39 121-4 44 38 78 39 107 21" />
            <path d="M117 404c44-25 73-25 111 2 50 35 108 33 162-19 35-33 67-35 103-8 39 29 68 33 95 19" />
            <path d="M213 277c39-18 70-12 104 15 31 25 62 25 91-1 27-25 51-26 79-7" />
            <path d="M272 228c28-12 49-6 69 11 22 18 42 18 61 2" />
          </svg>
          <div className="scene-marker"><span /></div>
          <div className="scene-readout"><small>FIELD SCAN / 07</small><strong>34°18&apos; N</strong><span>SONAMARG SECTOR</span></div>
          <div className="scene-caption">ELEVATION <b>2,730 M</b></div>
        </div>
        <div className="hero-content">
          <p className="eyebrow">IIT JAMMU × UNI6CTF // CLASSIFIED EXPEDITION ARCHIVE</p>
          <h1>THE FROZEN<br />COORDINATES</h1>
          <h2>A Forgotten Story of Sonamarg</h2>
          <p className="hero-description">Beyond the frozen valleys of Sonamarg lies a forgotten archive. Recover the original expedition records and preserve their cryptographic identity.</p>
          <div className="hero-actions">
            <a className="button primary" href="#transform">EXPLORE THE ARCHIVE <ArrowRight size={17} /></a>
            <a className="button secondary" href="#story">READ THE STORY</a>
          </div>
          <div className="hero-meta">
            <div><span>LOCATION</span><strong>SONAMARG, KASHMIR</strong></div>
            <div><span>ARCHIVE STATUS</span><strong>ACTIVE</strong></div>
            <div><span>OPERATION</span><strong>CRYPTOGRAPHIC PRESERVATION</strong></div>
          </div>
        </div>
      </header>

      <section className="story section" id="story">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">THE ARCHIVE RECORDS</p>
          <h2>THE FORGOTTEN EXPEDITION</h2>
          <p>Every mountain holds a memory. Every map hides a story.</p>
        </div>
        <div className="chapter-list">
          {chapters.map(([number, title, text], index) => (
            <article className={`chapter ${index % 2 ? "reverse" : ""}`} data-reveal key={number}>
              <div className={`chapter-image chapter-${index + 1} depth-tilt`} onPointerMove={handleTilt} onPointerLeave={resetTilt}>
                <div className="map-overlay" />
                <span>ARCHIVE PLATE · {number}</span>
              </div>
              <div className="chapter-copy">
                <span className="chapter-number">CHAPTER {number}</span>
                <h3>{title}</h3>
                <div className="gold-rule" />
                <p>{text}</p>
                {number === "04" && <blockquote>“The visible map ends where the mountain begins. Another record begins beneath.”</blockquote>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="transform-section section" id="transform">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">ARCHIVE PROCESSING TERMINAL // SHA-256</p>
          <h2>PRESERVE THE SIGNAL</h2>
          <p>Transform the recovered expedition flag into its cryptographic fingerprint.</p>
        </div>
        <div className="terminal" data-reveal>
          <div className="terminal-bar">
            <span><i /> ARCHIVE PROCESSING TERMINAL</span>
            <span>SHA-256 / LOCAL</span>
          </div>
          <div className="terminal-body">
            <label htmlFor="flag-input">ORIGINAL EXPEDITION FLAG</label>
            <div className="input-wrap">
              <input id="flag-input" type={showInput ? "text" : "password"} value={input} onChange={(event) => { setInput(event.target.value); setError(""); }} placeholder="UNI6CTF{enter_your_flag_here}" autoComplete="off" />
              <button className="visibility-input" onClick={() => setShowInput((visible) => !visible)} aria-label={showInput ? "Hide original flag" : "Show original flag"} aria-pressed={showInput}>
                {showInput ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
              {input && <button className="clear-input" onClick={() => setInput("")} aria-label="Clear flag"><X size={17} /></button>}
            </div>
            <div className="input-meta"><span>Enter your complete original flag using the UNI6CTF{} format.</span><span>{input.length} CHARACTERS</span></div>
            {error && <div className="error" role="alert">{error}</div>}
            <button className="button primary transform-button" onClick={transformFlag} disabled={processing || input.length === 0}>
              {processing ? <><span className="spinner" /> PROCESSING</> : <>SHOW FLAG <ArrowRight size={18} /></>}
            </button>
            {processing && <div className="processing" role="status"><span className="scan-line" />{processText}</div>}
            {output && (
              <div className="output-panel">
                <div className="output-heading"><span>GENERATED FLAG</span><span className="verified"><Check size={15} /> ARCHIVE RECORD VERIFIED</span></div>
                <div className="output-value">{output}</div>
                <div className="output-actions">
                  <button className="button copy-button" onClick={() => copyValue(output, "FLAG COPIED SUCCESSFULLY")}><Copy size={16} /> COPY FLAG</button>
                  <button className="text-button" onClick={() => copyValue(output.slice("UNI6CTF{".length, -1), "DIGEST COPIED")}><Fingerprint size={15} /> COPY DIGEST ONLY</button>
                  <button className="text-button" onClick={downloadOutput}><Download size={15} /> DOWNLOAD .TXT</button>
                  <button className="text-button" onClick={() => { setOutput(""); setCopied(""); }}>TRANSFORM ANOTHER FLAG</button>
                  <button className="text-button" onClick={resetArchive}><RotateCcw size={15} /> RESET ARCHIVE</button>
                </div>
                {copied && <div className="copy-success" role="status"><Check size={16} /> {copied}</div>}
                <div className="metadata-grid">
                  <div><span>ALGORITHM</span><strong>SHA-256</strong></div>
                  <div><span>DIGEST LENGTH</span><strong>256 BITS</strong></div>
                  <div><span>HEX CHARACTERS</span><strong>64</strong></div>
                  <div><span>OUTPUT FORMAT</span><strong>UNI6CTF&#123;&#125;</strong></div>
                  <div><span>PROCESSING</span><strong>CLIENT-SIDE</strong></div>
                </div>
                {history.length > 0 && (
                  <div className="history-panel">
                    <div className="history-heading"><span>RECENT SESSION OUTPUTS</span><button className="text-button" onClick={() => setHistory([])}>CLEAR</button></div>
                    <p>Generated hashes only; original inputs are not kept. This history clears when you reset or reload.</p>
                    <div className="history-list">
                      {history.map((item, index) => (
                        <button className="history-item" key={item} onClick={() => { setOutput(item); setCopied(""); }} aria-label={`Show recent generated flag ${index + 1}`}>
                          <span>{String(index + 1).padStart(2, "0")}</span><code>{item}</code>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="how section" id="how">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">RECOVERY METHOD</p>
          <h2>FROM HIDDEN RECORD TO CRYPTOGRAPHIC IDENTITY</h2>
        </div>
        <div className="cards">
          {[
            ["01", "RECOVER", "Enter the original expedition flag discovered in the recovered archive.", "document"],
            ["02", "TRANSFORM", "The SHA-256 algorithm generates a 256-bit digest represented by 64 hexadecimal characters.", "transform"],
            ["03", "PRESERVE", "The transformed flag is displayed in the UNI6CTF format and can be copied for the challenge workflow.", "archive"],
          ].map(([number, title, text, icon]) => (
            <article className="card depth-tilt" data-reveal key={number} onPointerMove={handleTilt} onPointerLeave={resetTilt}>
              <div className="card-icon">{icon === "document" ? <Archive /> : icon === "transform" ? <ShieldCheck /> : <Clipboard />}</div>
              <span>CARD {number}</span><h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="archive-data section" id="about">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">TECHNICAL RECORD</p><h2>INSIDE THE ARCHIVE</h2>
        </div>
        <div className="data-table" data-reveal>
          {[
            ["ALGORITHM", "SHA-256"], ["OUTPUT SIZE", "256 BITS"], ["REPRESENTATION", "64 HEXADECIMAL CHARACTERS"],
            ["CHARACTER SET", "0-9 AND a-f"], ["FLAG PREFIX", "UNI6CTF{"], ["FLAG SUFFIX", "}"], ["PROCESSING", "LOCAL BROWSER"],
          ].map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
        </div>
      </section>

      <footer>
        <div className="footer-brand"><span className="brand-mark"><Mountain size={24} /></span><div><strong>UNI6CTF</strong><p>IIT JAMMU × THE FROZEN COORDINATES</p></div></div>
        <p className="footer-tagline">“A forgotten expedition. A preserved truth.”</p>
        <div className="footer-links"><a href="#">UNI6CTF Website</a><a href="https://shikhar-ctf-iitjammu.uni6ctf.online/" target="_blank" rel="noreferrer">SHIKHAR CTF</a><a href="#about">About UNI6CTF</a><a href="mailto:info@uni6ctf.online">Contact</a><a href="/archive/samples">Specimen Room</a><a href="/field-notes">Field Notes</a></div>
        <div className="copyright">© 2026 UNI6CTF. All Rights Reserved.</div>
        <div className="mountain-silhouette" aria-hidden="true" />
      </footer>
    </main>
  );
}

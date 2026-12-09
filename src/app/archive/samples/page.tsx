"use client";

import { useState } from "react";
import { Check, Copy, FlaskConical, RotateCcw } from "lucide-react";
import { ArchiveSubpage } from "@/components/ArchiveSubpage";
import { generateFlagHash } from "@/lib/hash";

const specimens = [
  { id: "SP-001", title: "THE SNOWLINE", flag: "UNI6CTF{DEMO_ONLY_snowline_001}", note: "Synthetic fixture · not a contest flag" },
  { id: "SP-002", title: "THE OLD MAP", flag: "UNI6CTF{DEMO_ONLY_old_map_002}", note: "Synthetic fixture · not a contest flag" },
  { id: "SP-003", title: "THE FROZEN RIVER", flag: "UNI6CTF{DEMO_ONLY_frozen_river_003}", note: "Synthetic fixture · not a contest flag" },
];

export default function SampleRoom() {
  const [results, setResults] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function processSpecimen(id: string, flag: string) {
    setBusy(id);
    setMessage("");
    try {
      const generated = await generateFlagHash(flag);
      setResults((current) => ({ ...current, [id]: generated }));
    } catch {
      setMessage("The browser could not process this specimen. Please try again in a secure context (HTTPS or localhost).");
    } finally {
      setBusy(null);
    }
  }

  async function copyResult(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Demo result copied.");
    } catch {
      setMessage("Clipboard access is unavailable. Select the result and copy it manually.");
    }
  }

  return (
    <ArchiveSubpage
      kicker="OFFLINE LAB // SYNTHETIC FIXTURES"
      title="THE SPECIMEN ROOM"
      description="Explore the transformation with clearly marked demo-only values. These fixtures are invented for this page and are not challenge answers."
    >
      <div className="privacy-callout">
        <FlaskConical size={20} />
        <p><strong>DEMO DATA ONLY</strong><br />Every specimen below is synthetic. Hashing happens in this browser; no input or result is sent to a remote service.</p>
      </div>
      <div className="specimen-list">
        {specimens.map((specimen) => (
          <article className="specimen-card" key={specimen.id}>
            <div className="specimen-top"><span>{specimen.id} / SAMPLE</span><span className="demo-badge">NOT A REAL FLAG</span></div>
            <h2>{specimen.title}</h2>
            <p className="specimen-note">{specimen.note}</p>
            <code className="specimen-input">{specimen.flag}</code>
            <button className="button primary specimen-action" onClick={() => processSpecimen(specimen.id, specimen.flag)} disabled={busy !== null}>
              {busy === specimen.id ? "PROCESSING…" : results[specimen.id] ? "RECOMPUTE LOCALLY" : "HASH THIS DEMO"}
            </button>
            {results[specimen.id] && (
              <div className="specimen-result">
                <span>LOCAL SHA-256 RESULT</span>
                <code>{results[specimen.id]}</code>
                <button className="text-button" onClick={() => copyResult(results[specimen.id])}><Copy size={14} /> COPY DEMO RESULT</button>
              </div>
            )}
          </article>
        ))}
      </div>
      {message && <p className="subpage-message" role="status">{message}</p>}
      <button className="text-button clear-specimens" onClick={() => { setResults({}); setMessage(""); }}><RotateCcw size={14} /> CLEAR DEMO RESULTS</button>
      <div className="sample-warning"><Check size={17} /> Synthetic fixtures are for interface testing only; use the main archive for an authorized challenge workflow.</div>
    </ArchiveSubpage>
  );
}

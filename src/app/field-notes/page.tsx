import Link from "next/link";
import { ArchiveSubpage } from "@/components/ArchiveSubpage";
import { ArrowRight, Fingerprint, Globe2, ShieldCheck } from "lucide-react";

const notes = [
  {
    icon: <Fingerprint />,
    title: "THE TRANSFORMATION",
    body: "The complete UTF-8 input—including the UNI6CTF prefix and braces—is processed with SHA-256. The 256-bit result is formatted as 64 lowercase hexadecimal characters.",
  },
  {
    icon: <ShieldCheck />,
    title: "LOCAL BY DESIGN",
    body: "Flag hashing runs in the browser with the Web Crypto API. This archive does not submit entered flags, generated results, or demo specimens to a backend or third-party endpoint.",
  },
  {
    icon: <Globe2 />,
    title: "EXTERNAL LINKS",
    body: "Links to other sites are ordinary navigation links. Opening an external site may share normal connection metadata with that site, but this archive does not attach or forward flag values.",
  },
];

export default function FieldNotes() {
  return (
    <ArchiveSubpage
      kicker="RESEARCHER'S LOG // METHOD & PRIVACY"
      title="FIELD NOTES"
      description="A practical record of how this archive transforms flags, what it keeps, and what it never sends."
    >
      <div className="field-note-list">
        {notes.map((note) => (
          <article className="field-note-card" key={note.title}>
            <span className="field-note-icon">{note.icon}</span>
            <div><h2>{note.title}</h2><p>{note.body}</p></div>
          </article>
        ))}
      </div>
      <div className="field-note-callout">
        <span className="eyebrow">KEEP THE EXPERIMENT SAFE</span>
        <p>Use only flags and challenge material you are authorized to handle. Demo fixtures are deliberately labeled and must not be presented as real challenge answers.</p>
        <Link className="button primary" href="/archive/samples">OPEN THE SPECIMEN ROOM <ArrowRight size={16} /></Link>
      </div>
    </ArchiveSubpage>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, Mountain } from "lucide-react";

type ArchiveSubpageProps = {
  kicker: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function ArchiveSubpage({ kicker, title, description, children }: ArchiveSubpageProps) {
  return (
    <main className="subpage">
      <header className="subnav">
        <Link className="brand" href="/" aria-label="UNI6CTF archive home">
          <span className="brand-mark"><Mountain size={23} /></span>
          <span><strong>UNI6CTF</strong><small>EXPEDITION ARCHIVE</small></span>
        </Link>
        <Link className="subnav-back" href="/"><ArrowLeft size={15} /> RETURN TO ARCHIVE</Link>
      </header>
      <section className="subpage-content">
        <div className="subpage-heading">
          <p className="eyebrow">{kicker}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {children}
      </section>
      <footer className="subpage-footer">
        <Link href="/">IIT JAMMU × UNI6CTF · THE FROZEN COORDINATES</Link>
        <Link href="/archive/samples">SPECIMEN ROOM</Link>
        <Link href="/field-notes">FIELD NOTES</Link>
      </footer>
    </main>
  );
}

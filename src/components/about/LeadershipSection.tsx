"use client";

import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { AssetImage } from "@/components/ui/AssetImage";
import { leaders, type LeaderProfile } from "@/data/leaders";

function profileId(leader: LeaderProfile): string {
  return `leader-${leader.email.replace(/[^a-z0-9]+/gi, "-")}`;
}

export function LeadershipSection() {
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeProfile = useCallback(() => {
    if (!dialogRef.current?.open) {
      setSelectedLeader(null);
      return;
    }

    setIsClosing(true);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      dialogRef.current?.close();
      closeTimer.current = null;
      setSelectedLeader(null);
      setIsClosing(false);
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!selectedLeader || !dialog) return;

    if (!dialog.open) dialog.showModal();
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [selectedLeader]);

  useEffect(() => {
    if (!selectedLeader) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      closeProfile();
    };
    window.addEventListener("keydown", handleEscape, true);
    return () => window.removeEventListener("keydown", handleEscape, true);
  }, [closeProfile, selectedLeader]);

  return <section aria-labelledby="leadership-heading" className="section topline">
    <div className="shell">
      <div className="leadership-heading" id="leadership">
        <h2 className="section-title" id="leadership-heading">Meet the people behind Euro Forge</h2>
        <p className="body-copy">Company leadership brings together decades of hand tools manufacturing experience and a global outlook on sales and customer relationships.</p>
      </div>
      <div className="leadership-grid">
        {leaders.map((leader) => <article className="leader-card" key={leader.email}>
          <AssetImage alt={`Company photograph associated with ${leader.name}`} className="leader-photo" label={`${leader.name} portrait`} src={leader.image} />
          <div className="leader-card-content">
            <h3>{leader.name}</h3>
            <p className="leader-role">{leader.role}</p>
            <p className="leader-introduction">{leader.introduction}</p>
            <a className="leader-email" href={`mailto:${leader.email}`}>{leader.email}</a>
            <button aria-haspopup="dialog" aria-label={`View full profile for ${leader.name}`} className="leader-profile-button" onClick={() => {
              setIsClosing(false);
              setSelectedLeader(leader);
            }} type="button">
              View full profile
            </button>
          </div>
        </article>)}
      </div>
    </div>
    <dialog
      aria-labelledby={selectedLeader ? `${profileId(selectedLeader)}-name` : undefined}
      className="leadership-dialog"
      data-closing={isClosing}
      onCancel={(event) => {
        event.preventDefault();
        closeProfile();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeProfile();
      }}
      onClose={() => {
        setSelectedLeader(null);
        setIsClosing(false);
      }}
      ref={dialogRef}
    >
      {selectedLeader && <>
        <AssetImage alt={`Company photograph associated with ${selectedLeader.name}`} className="leadership-dialog-portrait" label={`${selectedLeader.name} portrait`} src={selectedLeader.image} />
        <div className="leadership-dialog-content">
          <header className="leadership-dialog-header">
            <div>
              <h2 id={`${profileId(selectedLeader)}-name`}>{selectedLeader.name}</h2>
              <p className="leader-role">{selectedLeader.role}</p>
              <div className="leadership-dialog-facts"><span>Age {selectedLeader.age}</span><a href={`mailto:${selectedLeader.email}`}>{selectedLeader.email}</a></div>
            </div>
            <button aria-label={`Close ${selectedLeader.name} profile`} className="leadership-dialog-close" onClick={closeProfile} ref={closeButtonRef} type="button"><X aria-hidden size={19} /></button>
          </header>
          <section aria-labelledby={`${profileId(selectedLeader)}-education`} className="leadership-detail-group">
            <h3 id={`${profileId(selectedLeader)}-education`}>Education</h3>
            <ul>{selectedLeader.education.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section aria-labelledby={`${profileId(selectedLeader)}-experience`} className="leadership-detail-group">
            <h3 id={`${profileId(selectedLeader)}-experience`}>Experience</h3>
            <ul>{selectedLeader.experience.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section aria-labelledby={`${profileId(selectedLeader)}-languages`} className="leadership-detail-group">
            <h3 id={`${profileId(selectedLeader)}-languages`}>Languages</h3>
            <p>{selectedLeader.languages}</p>
          </section>
        </div>
      </>}
    </dialog>
  </section>;
}

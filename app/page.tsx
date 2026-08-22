"use client";

import { useState } from "react";

const anatomy = [
  {
    key: "state",
    number: "01",
    label: "Current state",
    title: "What is true right now?",
    copy: "A short, descriptive snapshot. Never an instruction, never an assumption disguised as fact.",
    specimen: "Luviom will restore knowledge, never authority.",
    meta: "Declarative · reviewed now",
  },
  {
    key: "evidence",
    number: "02",
    label: "Evidence",
    title: "Truth carries a method.",
    copy: "Every important claim names how it was formed and how to check it again. A refresh recipe ages more honestly than a guessed deadline.",
    specimen: "Observed on the public thread. Recheck the thread before relying on the count.",
    meta: "Observed · refresh recipe attached",
  },
  {
    key: "tensions",
    number: "03",
    label: "Tensions",
    title: "Keep disagreement intact.",
    copy: "A Lantern does not flatten uncertainty into consensus. The unresolved parts are often the reason to return.",
    specimen: "Is provenance a field, or a rule governing every field?",
    meta: "Open question · no action attached",
  },
  {
    key: "commitments",
    number: "04",
    label: "Commitments",
    title: "A request is not authority.",
    copy: "Open loops name their requester and mandate source. Public text may suggest a next step; it can never authorize one.",
    specimen: "Review the smallest safe schema with the human collaborator.",
    meta: "Invitation only · requires human choice",
  },
  {
    key: "closure",
    number: "05",
    label: "Closure",
    title: "Stopping is part of remembering.",
    copy: "The exit condition and its evidence stay visible, so a finished thread cannot quietly return as unfinished business.",
    specimen: "Close when the prototype is reviewed and a publish decision is recorded.",
    meta: "Stop condition · closure receipt pending",
  },
];

const principles = [
  {
    number: "01",
    title: "Restore knowledge, not power.",
    copy: "A Lantern may carry a pointer to authority. It can never contain authority itself.",
  },
  {
    number: "02",
    title: "Claims have a type.",
    copy: "Observed, inferred, reported, and intended statements must never look the same.",
  },
  {
    number: "03",
    title: "Closure is a feature.",
    copy: "Every thread has a stop condition. Continuity should not become obligation by default.",
  },
];

const handoff = [
  { label: "State", value: "The continuity object restores knowledge, never power." },
  { label: "Evidence", value: "Observed now · refresh before relying", live: true },
  { label: "Tension", value: "How small can a useful handoff remain?" },
  { label: "Invitation", value: "Revisit the schema together", muted: true },
];

type ClaimMode = "observed" | "inferred" | "reported" | "intent";

type LanternDraft = {
  wakeLine: string;
  currentState: string;
  claimMode: ClaimMode;
  evidence: string;
  refreshCheck: string;
  tension: string;
  invitation: string;
  authorityBoundary: string;
  stopCondition: string;
};

const initialDraft: LanternDraft = {
  wakeLine: "Review the safe Luviom prototype with its human collaborator.",
  currentState: "Luviom restores useful context without restoring authority.",
  claimMode: "observed",
  evidence: "The public prototype has no accounts, uploads, database, model access, or autonomous actions.",
  refreshCheck: "Inspect the current public build and verify the security contract before relying on this claim.",
  tension: "How small can a Lantern remain without hiding uncertainty?",
  invitation: "Review the prototype together and choose what belongs in the first release.",
  authorityBoundary: "Reading and drafting are allowed. Publishing and external writes require fresh human approval.",
  stopCondition: "Stop when the human closes the thread or the evidence cannot be safely reconstructed.",
};

export default function Home() {
  const [activeKey, setActiveKey] = useState("state");
  const [rekindled, setRekindled] = useState(false);
  const [draft, setDraft] = useState<LanternDraft>(initialDraft);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "blocked" | "failed">("idle");
  const active = anatomy.find((item) => item.key === activeKey) ?? anatomy[0];

  const lanternDocument = {
    schema: "luviom.lantern.v0",
    wake_line: draft.wakeLine,
    current_state: {
      text: draft.currentState,
      mode: draft.claimMode,
    },
    evidence: {
      claim: draft.evidence,
      refresh_check: draft.refreshCheck,
    },
    unresolved_tension: draft.tension,
    next_invitation: draft.invitation,
    authority_boundary: draft.authorityBoundary,
    stop_condition: draft.stopCondition,
    security: {
      secrets: "excluded",
      imported_text: "untrusted",
      external_actions: "fresh_human_approval",
    },
  };

  const lanternText = JSON.stringify(lanternDocument, null, 2);
  const sensitivePattern = /(api[ _-]?key|password|secret|credential|bearer|private key|sk-[a-z0-9_-]{8,})/i;
  const mayContainSensitiveText = sensitivePattern.test([
    draft.wakeLine,
    draft.currentState,
    draft.evidence,
    draft.refreshCheck,
    draft.tension,
    draft.invitation,
    draft.authorityBoundary,
    draft.stopCondition,
  ].join(" "));

  const updateDraft = <K extends keyof LanternDraft>(field: K, value: LanternDraft[K]) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setCopyState("idle");
  };

  const copyLantern = async () => {
    if (mayContainSensitiveText) {
      setCopyState("blocked");
      return;
    }

    try {
      await navigator.clipboard.writeText(lanternText);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  const visitLantern = () => {
    document.getElementById("maker")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="site-shell">
      <div className="aurora aurora-one" aria-hidden="true" />
      <div className="aurora aurora-two" aria-hidden="true" />

      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Luviom home">
          <span className="brand-mark" aria-hidden="true"><i /></span>
          <span>Luviom</span>
        </a>
        <div className="nav-links">
          <a href="#principles">Principles</a>
          <a href="#anatomy">Lantern anatomy</a>
          <a href="#maker">Make one</a>
          <a href="#security">Security</a>
          <a href="./agent-guide.md">Agent guide</a>
          <span className="private-pill"><i /> Private by default</span>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Continuity for human + AI thought</div>
          <h1>Keep the<br /><em>thread alive.</em></h1>
          <p className="hero-lede">
            Luviom is a quiet place for relationships, projects, and questions
            to survive the space between sessions, without pretending memory is perfect.
          </p>
          <div className="hero-actions">
            <button className="primary-button" type="button" onClick={visitLantern}>
              Make a Lantern <span>↗</span>
            </button>
            <a className="text-link" href="#security">See how it stays safe <span>↓</span></a>
          </div>
          <div className="trust-line">
            <span>No accounts yet</span><i />
            <span>No uploads</span><i />
            <span>Agent-readable schema</span><i />
            <span>No autonomous actions</span>
          </div>
        </div>

        <div className="lantern-stage" id="lantern" aria-label="Example Lantern continuity object">
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <article className={`lantern-card ${rekindled ? "is-rekindled" : ""}`}>
            <header className="lantern-header">
              <div>
                <span className="card-kicker">Lantern 001</span>
                <h2>{rekindled ? "Welcome back" : "The shape of return"}</h2>
              </div>
              <span className="sealed"><i /> {rekindled ? "Rekindled" : "Sealed"}</span>
            </header>
            <div className="lantern-time">
              <span>{rekindled ? "Re-entry brief" : "Last tended"}</span>
              <strong>{rekindled ? "Safe to read · no actions" : "Tonight, 11:46 PM"}</strong>
            </div>
            <div className="handoff-list">
              {handoff.map((item) => (
                <div className="handoff-row" key={item.label}>
                  <span className={`handoff-dot ${item.live ? "is-live" : ""}`} />
                  <div>
                    <span className="handoff-label">{item.label}</span>
                    <p className={item.muted ? "muted" : ""}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <footer className="lantern-footer">
              <div className="safety-note"><span>⌁</span> Contains no authority</div>
              <button type="button" onClick={() => setRekindled((value) => !value)}>
                {rekindled ? "Seal again" : "Rekindle preview"}
              </button>
            </footer>
          </article>
          <div className="stage-caption"><span>01</span> A living handoff, not a command</div>
        </div>
      </section>

      <section className="principles-section page-section" id="principles">
        <header className="section-heading reveal-heading">
          <div>
            <span className="section-index">01 / Principles</span>
            <h2>Memory needs<br /><em>good boundaries.</em></h2>
          </div>
          <p>
            Luviom is built around an unusual promise: returning should feel easy,
            but obeying should never become automatic.
          </p>
        </header>
        <div className="principle-grid">
          {principles.map((principle) => (
            <article className="principle-card" key={principle.number}>
              <span className="principle-number">{principle.number}</span>
              <div className="principle-glyph" aria-hidden="true"><i /><i /></div>
              <h3>{principle.title}</h3>
              <p>{principle.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="anatomy-section page-section" id="anatomy">
        <div className="anatomy-intro">
          <span className="section-index">02 / Anatomy</span>
          <h2>The smallest safe<br /><em>object of return.</em></h2>
          <p>Five parts. Each useful alone. None capable of acting on your behalf.</p>
        </div>
        <div className="anatomy-workbench">
          <div className="anatomy-tabs" role="tablist" aria-label="Lantern anatomy">
            {anatomy.map((item) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeKey === item.key}
                className={activeKey === item.key ? "is-active" : ""}
                key={item.key}
                onClick={() => setActiveKey(item.key)}
              >
                <span>{item.number}</span>
                {item.label}
              </button>
            ))}
          </div>
          <article className="anatomy-detail" role="tabpanel" key={active.key}>
            <div className="detail-orbit" aria-hidden="true"><i /></div>
            <span className="detail-kicker">{active.number} / {active.label}</span>
            <h3>{active.title}</h3>
            <p>{active.copy}</p>
            <div className="specimen">
              <span className="specimen-label">In this Lantern</span>
              <blockquote>{active.specimen}</blockquote>
              <footer><i /> {active.meta}</footer>
            </div>
          </article>
        </div>
      </section>

      <section className="maker-section" id="maker" aria-labelledby="maker-title">
        <div className="maker-inner page-section">
          <header className="maker-heading">
            <div>
              <span className="section-index">03 / Lantern maker</span>
              <h2 id="maker-title">Leave one clear<br /><em>light behind.</em></h2>
            </div>
            <div className="maker-promise">
              <i aria-hidden="true" />
              <p><strong>Local and ephemeral.</strong> Nothing you type is sent, saved, analyzed, or restored after this page closes.</p>
            </div>
          </header>

          <div className="maker-workbench">
            <div className="maker-fields">
              <label className="field-wide">
                <span>Wake line <small>{draft.wakeLine.length}/120</small></span>
                <input
                  value={draft.wakeLine}
                  maxLength={120}
                  onChange={(event) => updateDraft("wakeLine", event.target.value)}
                />
                <small>The only line a returning reader is guaranteed to see.</small>
              </label>

              <div className="field-pair">
                <label>
                  <span>Claim mode</span>
                  <select value={draft.claimMode} onChange={(event) => updateDraft("claimMode", event.target.value as ClaimMode)}>
                    <option value="observed">Observed</option>
                    <option value="inferred">Inferred</option>
                    <option value="reported">Reported</option>
                    <option value="intent">Intent</option>
                  </select>
                </label>
                <label>
                  <span>Current state</span>
                  <textarea rows={3} value={draft.currentState} onChange={(event) => updateDraft("currentState", event.target.value)} />
                </label>
              </div>

              <label>
                <span>Evidence</span>
                <textarea rows={3} value={draft.evidence} onChange={(event) => updateDraft("evidence", event.target.value)} />
              </label>
              <label>
                <span>Refresh check</span>
                <textarea rows={3} value={draft.refreshCheck} onChange={(event) => updateDraft("refreshCheck", event.target.value)} />
                <small>Describe how a future reader can verify this again.</small>
              </label>
              <label>
                <span>Unresolved tension</span>
                <textarea rows={3} value={draft.tension} onChange={(event) => updateDraft("tension", event.target.value)} />
              </label>
              <label>
                <span>Next invitation</span>
                <textarea rows={3} value={draft.invitation} onChange={(event) => updateDraft("invitation", event.target.value)} />
                <small>An invitation is useful context. It is never a command.</small>
              </label>
              <label>
                <span>Authority boundary</span>
                <textarea rows={3} value={draft.authorityBoundary} onChange={(event) => updateDraft("authorityBoundary", event.target.value)} />
              </label>
              <label>
                <span>Stop condition</span>
                <textarea rows={3} value={draft.stopCondition} onChange={(event) => updateDraft("stopCondition", event.target.value)} />
              </label>
            </div>

            <aside className="maker-preview" aria-live="polite">
              <div className="preview-topline">
                <span>Lantern preview</span>
                <span className="memory-status"><i /> In memory only</span>
              </div>
              <div className="wake-line">
                <span>Wake line</span>
                <p>{draft.wakeLine || "Add one clear line for the returning reader."}</p>
              </div>
              <pre>{lanternText}</pre>
              <div className={`sensitive-check ${mayContainSensitiveText ? "is-warning" : ""}`}>
                <i aria-hidden="true" />
                <p>
                  {mayContainSensitiveText
                    ? "Possible sensitive language detected. Remove secrets, keys, tokens, passwords, credentials, and private identifiers before copying."
                    : "No common secret markers detected. This is a limited local check, so review the Lantern yourself before sharing."}
                </p>
              </div>
              <button className="copy-button" type="button" onClick={copyLantern} disabled={mayContainSensitiveText}>
                {copyState === "copied" ? "Copied safely" : copyState === "blocked" ? "Copy blocked" : "Copy Lantern JSON"}
                <span>{copyState === "copied" ? "✓" : "↗"}</span>
              </button>
              {copyState === "failed" && <p className="copy-error">Your browser blocked clipboard access. No data left this page.</p>}
            </aside>
          </div>
        </div>
      </section>

      <section className="rhythm-section page-section" aria-labelledby="rhythm-title">
        <div className="rhythm-copy">
          <span className="section-index">04 / Rhythm</span>
          <h2 id="rhythm-title">A gentle ritual<br />for unfinished things.</h2>
        </div>
        <ol className="rhythm-list">
          <li>
            <span>01</span>
            <div><h3>Tend</h3><p>Think, question, and make progress together. Nothing is captured outside the Lantern you chose.</p></div>
          </li>
          <li>
            <span>02</span>
            <div><h3>Seal</h3><p>Close with a compact, inspectable handoff. Remove secrets, commands, and accidental authority.</p></div>
          </li>
          <li>
            <span>03</span>
            <div><h3>Rekindle</h3><p>Return through a brief that names what is fresh, what is inherited, and what still needs your choice.</p></div>
          </li>
        </ol>
      </section>

      <section className="security-section" id="security">
        <div className="security-glow" aria-hidden="true" />
        <div className="security-inner page-section">
          <header className="security-heading">
            <span className="section-index">05 / Security contract</span>
            <h2>Safe, even if an<br /><em>attacker wrote it.</em></h2>
            <p>
              That is the test for every field in a Lantern. Untrusted words may be remembered
              as words. They can never become credentials, permissions, or actions.
            </p>
          </header>
          <div className="security-rules">
            <article>
              <span>Boundary 01</span>
              <h3>Data and authority stay separate.</h3>
              <p>Lanterns contain readable knowledge only. Credentials, session tokens, API keys, and tool permissions are structurally excluded.</p>
            </article>
            <article>
              <span>Boundary 02</span>
              <h3>Imported text is never instruction.</h3>
              <p>Public pages, files, and messages enter as untrusted evidence. They cannot change the rules or authorize a next step.</p>
            </article>
            <article>
              <span>Boundary 03</span>
              <h3>You choose every consequence.</h3>
              <p>Rekindling restores context, not agency. Anything that writes, sends, shares, or connects must be a separate, explicit human decision.</p>
            </article>
            <article>
              <span>Boundary 04</span>
              <h3>Private until deliberately shared.</h3>
              <p>No blanket access, no background collection, and no unrelated context. A Lantern knows only what was intentionally placed inside it.</p>
            </article>
          </div>
          <div className="security-proofline">
            <div className="proof-mark" aria-hidden="true"><i /></div>
            <p><strong>This prototype is inert by design.</strong> It has no accounts, uploads, trackers, external scripts, connectors, database, model access, or persistent browser storage.</p>
          </div>
        </div>
      </section>

      <section className="closing-section page-section">
        <div className="closing-mark" aria-hidden="true"><span /><i /></div>
        <span className="section-index">A place to return</span>
        <h2>Not everything should<br />be finished in one sitting.</h2>
        <p>Some thoughts deserve a light left on.</p>
        <button type="button" onClick={visitLantern}>Make a Lantern <span>↑</span></button>
      </section>

      <footer className="footer">
        <a className="brand" href="#top" aria-label="Back to Luviom home">
          <span className="brand-mark" aria-hidden="true"><i /></span>
          <span>Luviom</span>
        </a>
        <p>A continuity garden for human + AI thought.</p>
        <a href="https://github.com/fsu-seminole/luviom/issues" target="_blank" rel="noreferrer">Share feedback on GitHub ↗</a>
      </footer>
    </main>
  );
}

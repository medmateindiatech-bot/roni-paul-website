"use client";
// Interactive parts of the home page. Everything else on the page is rendered on the server as plain HTML,
// so phones can draw the hero (and its photo) without waiting for this JavaScript (PageSpeed, 29 Nov 2026).
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { NAV, num } from "./home-shared";
import { BANNER, PHOTOS, ROLES, TALKS, TICKER, youtubeId } from "./media";
import { fmt } from "./notes";
import { PLAYBOOK, PLAYBOOK_FOR, PLAYBOOK_SLUG, PLAYBOOK_SUB } from "./playbook";
import { CONTACT, LINKEDIN, PAGE_PATH } from "./site";

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rp-reveal"));
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className={"rp-copy" + (ok ? " is-ok" : "")}
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1600); } catch { /* ignore */ }
      }}
      aria-label={label}
    >
      {ok ? "Copied" : label}
    </button>
  );
}

/* Rotating descriptor in the hero kicker. */
export function RotatingRole() {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    const t = setInterval(() => {
      setOut(true);
      setTimeout(() => { setI(v => (v + 1) % ROLES.length); setOut(false); }, 320);
    }, 2400);
    return () => clearInterval(t);
  }, []);
  return <span className={"rp-role" + (out ? " is-out" : "")} aria-live="polite">{ROLES[i]}</span>;
}

/* Counts a stat up from zero the first time it scrolls into view. Keeps prefix/suffix (₹, Cr) and Indian grouping. */
export function StatNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [txt, setTxt] = useState(value);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const m = value.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!m) return;
    const [, pre, num, suf] = m;
    const target = parseInt(num.replace(/,/g, ""), 10);
    const grouped = num.includes(",");
    const fmt = (n: number) => (grouped ? n.toLocaleString("en-IN") : String(n));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(); const dur = 1400;
      const tick = (t: number) => {
        const k = Math.max(0, Math.min(1, (t - t0) / dur)); const e = 1 - Math.pow(1 - k, 3);
        setTxt(pre + fmt(Math.round(target * e)) + suf);
        if (k < 1) requestAnimationFrame(tick);
      };
      setTxt(pre + fmt(0) + suf);
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref} className="rp-stat-n">{txt}</span>;
}

/* 2-second behind-the-scenes loop over the banner photo. Muted, inline, no controls; hidden for reduced-motion users. */
export function BannerLoop() {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [wide, setWide] = useState(false);
  /* Phones get the photo only: no 0.9 MB loop, no poster download. */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setWide(mq.matches);
    sync(); mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const v = ref.current; if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tryPlay = () => v.play().then(() => setOn(true)).catch(() => {});
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) tryPlay(); else v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [wide]);
  const vid = BANNER.video!;
  if (!wide) return null;
  return (
    <video ref={ref} className={"rp-banner-video" + (on ? " is-on" : "")} muted loop playsInline preload="none" width={vid.w} height={vid.h} disablePictureInPicture>
      {vid.webm && <source src={vid.webm} type="video/webm" />}
      <source src={vid.mp4} type="video/mp4" />
    </video>
  );
}

/* Endless quote ticker. */
export function Ticker() {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="rp-ticker" aria-hidden="true">
      <div className="rp-ticker-track">
        {items.map((t, i) => (
          <span key={i} className="rp-ticker-item"><i className="rp-ticker-dot" />{t}</span>
        ))}
      </div>
    </div>
  );
}

/* Talks: featured click-to-play YouTube theatre + playlist. */
export function TalksSection() {
  const [active, setActive] = useState(() => Math.max(0, TALKS.findIndex(t => youtubeId(t.url))));
  const [playing, setPlaying] = useState(false);
  const talk = TALKS[active];
  const id = talk ? youtubeId(talk.url) : null;
  const pick = (i: number) => { setActive(i); setPlaying(false); };
  const liveCount = TALKS.filter(t => youtubeId(t.url)).length;

  return (
    <section id="talks" className="rp-sec rp-sec-dark rp-talks">
      <div className="rp-wrap">
        <div className="rp-sec-head rp-reveal">
          <p className="rp-eyebrow">{num("talks")} · On stage &amp; on camera</p>
          <h2 className="rp-h2">Watch Roni speak</h2>
          <p className="rp-sec-sub">Keynotes, panels, podcasts and the founder&apos;s own build-in-public series. Plain-spoken, from behind the counter.</p>
        </div>

        <div className="rp-theatre rp-reveal">
          <div className="rp-screen">
            {id && playing ? (
              <iframe
                className="rp-screen-frame"
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
                title={talk.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : id ? (
              <button type="button" className="rp-screen-poster" onClick={() => setPlaying(true)} aria-label={`Play: ${talk.title}`}>
                <img src={`https://img.youtube.com/vi/${id}/maxresdefault.jpg`} alt={`${talk.title}: video thumbnail`} onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`; }} />
                <span className="rp-play"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
                <span className="rp-screen-cap"><b>{talk.title}</b><span>{talk.venue}{talk.year ? ` · ${talk.year}` : ""}</span></span>
              </button>
            ) : (
              <div className="rp-screen-empty">
                <span className="rp-screen-empty-k">{talk ? talk.kind : "Talks"} · recording coming soon</span>
                <p className="rp-screen-empty-q">&ldquo;{talk ? talk.title : "Watch this space."}&rdquo;</p>
                <p className="rp-screen-empty-d">
                  {liveCount === 0
                    ? "The first recordings go live here as talks are published. Want Roni on your stage or podcast first?"
                    : "This one isn't online yet. Pick another from the list, or bring Roni to your stage."}
                </p>
                <a href={`mailto:${CONTACT.email}?subject=Speaking%20request%20for%20Roni%20Paul`} className="rp-btn rp-btn-gold">Invite Roni to speak</a>
              </div>
            )}
          </div>

          {talk?.transcript && (
            <details className="rp-transcript">
              <summary>Transcript</summary>
              <p>{talk.transcript}</p>
            </details>
          )}

          <ol className="rp-playlist" aria-label="Talks">
            {TALKS.map((t, i) => {
              const live = !!youtubeId(t.url);
              return (
                <li key={t.title}>
                  <button type="button" className={"rp-pl-item" + (i === active ? " is-active" : "") + (live ? "" : " is-soon")} onClick={() => pick(i)}>
                    <span className="rp-pl-icon" aria-hidden="true">
                      {live ? <svg viewBox="0 0 24 24" width="14" height="14"><path d="M8 5v14l11-7z" fill="currentColor" /></svg> : <span className="rp-pl-dot" />}
                    </span>
                    <span className="rp-pl-body">
                      <span className="rp-pl-k">{t.kind}{t.year ? ` · ${t.year}` : ""}</span>
                      <span className="rp-pl-t">{t.title}</span>
                      <span className="rp-pl-v">{t.venue}</span>
                    </span>
                    <span className={"rp-pl-tag" + (live ? " is-live" : "")}>{live ? "Watch" : "Soon"}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* Gallery with lightbox. */
export function GallerySection() {
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const nudge = (d: number) => strip.current?.scrollBy({ left: d * Math.min(640, strip.current.clientWidth * 0.8), behavior: "smooth" });
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen(v => (v === null ? v : (v + d + PHOTOS.length) % PHOTOS.length)), []);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, close, step]);

  return (
    <section id="gallery" className="rp-sec rp-gallery-sec">
      <div className="rp-wrap">
        <div className="rp-sec-head rp-reveal rp-gallery-head">
          <div className="rp-gallery-title">
            <div>
              <p className="rp-eyebrow">{num("gallery")} · In frame</p>
              <h2 className="rp-h2">Photos</h2>
            </div>
            <div className="rp-strip-nav">
              <button type="button" aria-label="Scroll photos left" onClick={() => nudge(-1)}>‹</button>
              <button type="button" aria-label="Scroll photos right" onClick={() => nudge(1)}>›</button>
            </div>
          </div>
          <p className="rp-sec-sub rp-gallery-sub">Press-usable photographs. Tap any image to view it large; download from the press kit.</p>
        </div>
      </div>
      <div className="rp-strip-wrap">
        <div className="rp-gallery" ref={strip}>
          {PHOTOS.map((ph, i) => (
            <button key={ph.src} type="button" className={`rp-tile is-${ph.ratio} rp-reveal`} style={{ transitionDelay: `${i * 50}ms`, ...(ph.ratio === "natural" ? { width: `calc(var(--tile-h) * ${(ph.w / ph.h).toFixed(4)})` } : {}) }} onClick={() => setOpen(i)} aria-label={`Open photo: ${ph.alt}`}>
              <Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes="(max-width: 768px) 70vw, 720px" />
              <span className="rp-tile-cap">{ph.cap}</span>
            </button>
          ))}
          <span className="rp-strip-end" aria-hidden="true" />
        </div>
      </div>

      {open !== null && (
        <div
          className="rp-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => { if (touchX.current === null) return; const dx = e.changedTouches[0].clientX - touchX.current; touchX.current = null; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); }}
        >
          <button type="button" className="rp-lb-close" aria-label="Close" onClick={close}>×</button>
          <button type="button" className="rp-lb-nav is-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <figure className="rp-lb-fig" onClick={(e) => e.stopPropagation()}>
            <img src={PHOTOS[open].src} alt={PHOTOS[open].alt} />
            <figcaption>
              <span className="rp-lb-title"><b>{PHOTOS[open].cap}</b><span>{open + 1} / {PHOTOS.length}</span></span>
              <span className="rp-lb-alt">{PHOTOS[open].alt}</span>
            </figcaption>
          </figure>
          <button type="button" className="rp-lb-nav is-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
          <span className="rp-lb-hint" aria-hidden="true">Swipe · ← →</span>
        </div>
      )}
    </section>
  );
}

/* "How to grow from scratch": seven rules, each tied to the chapter that taught it.
   Tabs on desktop, numbered steps on phones; every panel stays in the HTML so it is indexable. */
export function PlaybookSection() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchX = useRef<number | null>(null);
  const total = PLAYBOOK.length;
  const go = useCallback((n: number, focus = false) => {
    const k = (n + total) % total;
    setI(k);
    if (focus) tabs.current[k]?.focus();
    try { (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "playbook_rule", { rule: k + 1 }); } catch { /* ignore */ }
  }, [total]);
  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(i + 1, true); }
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(i - 1, true); }
    else if (e.key === "Home") { e.preventDefault(); go(0, true); }
    else if (e.key === "End") { e.preventDefault(); go(total - 1, true); }
  };
  const two = (n: number) => String(n).padStart(2, "0");

  return (
    <section id="scratch" className="rp-sec rp-sec-cream rp-pb">
      <div className="rp-wrap">
        <div className="rp-sec-head rp-reveal rp-pb-head">
          <div>
            <p className="rp-eyebrow">{num("scratch")} · On entrepreneurship</p>
            <h2 className="rp-h2">How to grow <em>from scratch</em></h2>
          </div>
          <div className="rp-pb-intro">
            <p className="rp-sec-sub">{PLAYBOOK_SUB}</p>
            <p className="rp-pb-tally"><b>7</b> years <i aria-hidden="true" /> <b>3</b> companies <i aria-hidden="true" /> <b>7</b> rules</p>
          </div>
        </div>

        <div className="rp-pb-grid rp-reveal">
          <div className="rp-pb-rail" role="tablist" aria-label="Seven rules for growing from scratch" onKeyDown={onKey}>
            {PLAYBOOK.map((r, k) => (
              <button
                key={r.rule} type="button" role="tab" id={`pb-tab-${k}`} ref={(el) => { tabs.current[k] = el; }}
                aria-selected={k === i} aria-controls={`pb-panel-${k}`} tabIndex={k === i ? 0 : -1}
                className={"rp-pb-tab" + (k === i ? " is-active" : "") + (k < i ? " is-done" : "")}
                onClick={() => go(k)}
              >
                <span className="rp-pb-n">{two(k + 1)}</span>
                <span className="rp-pb-tt"><b>{r.rule}</b><span>{r.chapter}</span></span>
              </button>
            ))}
          </div>

          <div
            className="rp-pb-stage"
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => { if (touchX.current === null) return; const dx = e.changedTouches[0].clientX - touchX.current; touchX.current = null; if (Math.abs(dx) > 56) go(dx < 0 ? i + 1 : i - 1); }}
          >
            {PLAYBOOK.map((r, k) => (
              <article key={r.rule} role="tabpanel" id={`pb-panel-${k}`} aria-labelledby={`pb-tab-${k}`} hidden={k !== i} className="rp-pb-panel">
                <span className="rp-pb-ghost" aria-hidden="true">{two(k + 1)}</span>
                <p className="rp-pb-chapter"><i aria-hidden="true" />{r.chapter}<span>{r.when}</span></p>
                <h3 className="rp-pb-rule">{r.rule}</h3>
                <p className="rp-pb-story">{r.story}</p>
                <blockquote className="rp-pb-quote">
                  <p>&ldquo;{r.lesson}&rdquo;</p>
                  <cite>Roni Paul</cite>
                </blockquote>
                <div className="rp-pb-try">
                  <span>Try this week</span>
                  <p>{r.tryIt}</p>
                </div>
              </article>
            ))}
            <div className="rp-pb-foot">
              <span className="rp-pb-pos" aria-live="polite">Rule {i + 1} of {total}</span>
              <span className="rp-pb-bar" aria-hidden="true"><i style={{ transform: `scaleX(${(i + 1) / total})` }} /></span>
              <span className="rp-pb-arrows">
                <button type="button" aria-label="Previous rule" onClick={() => go(i - 1)}>‹</button>
                <button type="button" aria-label="Next rule" onClick={() => go(i + 1)}>›</button>
              </span>
            </div>
          </div>
        </div>

        <div className="rp-pb-cta rp-reveal">
          <div className="rp-pb-for">
            <span>Made for</span>
            <ul>{PLAYBOOK_FOR.map(f => <li key={f}>{f}</li>)}</ul>
          </div>
          <div className="rp-pb-btns">
            <Link href={`${PAGE_PATH}/notes/${PLAYBOOK_SLUG}`} className="rp-btn rp-btn-gold">Read the full playbook →</Link>
            <Link href="/speaking" className="rp-btn rp-btn-ghost">Bring this talk to your stage</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Sticky nav: scroll shadow, reading progress, scroll-spy highlight and the mobile menu. */
export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-spy: highlight the nav link for the section nearest the top third of the viewport. */
  useEffect(() => {
    const ids = NAV.map(([h]) => h.slice(1));
    const els = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis.length) setActive("#" + vis[0].target.id);
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* ------------------------------------------------ NAV */}
      <header className={"rp-nav" + (scrolled ? " is-scrolled" : "")}>
        <div className="rp-wrap rp-nav-in">
          <a href="#top" className="rp-brand" aria-label="Roni Paul, home">
            <span className="rp-brand-mono"><img src="/roni-paul/favicon.svg" alt="Roni Paul monogram" width={36} height={36} /></span>
            <span className="rp-brand-name">Roni Paul</span>
          </a>
          <nav className={"rp-nav-links" + (menu ? " is-open" : "")} aria-label="Sections">
            {NAV.map(([h, l]) => (
              <a key={h} href={h} className={active === h ? "is-active" : undefined} aria-current={active === h ? "location" : undefined} onClick={() => setMenu(false)}>{l}</a>
            ))}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="rp-nav-cta" onClick={() => setMenu(false)}>
              LinkedIn ↗
            </a>
          </nav>
          <button type="button" className="rp-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(v => !v)}>
            <span /><span />
          </button>
        </div>
        <span className="rp-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      </header>
      {menu && <button type="button" className="rp-scrim" aria-label="Close menu" onClick={() => setMenu(false)} />}
    </>
  );
}

/** Adds the reveal-on-scroll class changes for every .rp-reveal element on the page. */
export function RevealOnScroll() {
  useReveal();
  return null;
}

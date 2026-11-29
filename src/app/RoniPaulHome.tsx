// Home page, rendered on the server. Interactive parts live in HomeIslands.tsx.

import Image from "next/image";
import Link from "next/link";
import { FAQ } from "./faq";
import { BannerLoop, CopyButton, GallerySection, PlaybookSection, RevealOnScroll, RotatingRole, SiteNav, StatNumber, TalksSection, Ticker } from "./HomeIslands";
import { NAV, SHOW_NEWS, SHOW_TALKS, num } from "./home-shared";
import { BANNER, NEWS, PHOTOS, PHOTO_LICENCE, ROLES, TALKS, TICKER, youtubeId } from "./media";
import { NOTES, fmt } from "./notes";
import { PLAYBOOK, PLAYBOOK_FOR, PLAYBOOK_SLUG, PLAYBOOK_SUB } from "./playbook";
import { CONTACT, IMG, INSTAGRAM, LINKEDIN, MEDMATE_URL, NAME_TITLE, PAGE_PATH, SOCIAL, UPDATED } from "./site";


const BIOS = {
  oneLine:
    "Roni Paul is a health-tech entrepreneur from Assam, based in Bengaluru, and the founder and CEO of MedMate, the platform where people buy medicine from their neighbourhood pharmacy, delivered in minutes. It is his third company since 2019.",
  short:
    "Roni Paul is a health-tech, med-tech and healthcare entrepreneur from Assam, based in Bengaluru, and the founder and CEO of MedMate, a platform where India's neighbourhood pharmacies sell medicine online and MedMate delivers it in minutes. Raised in a family that runs a pharmacy, a drug-distribution business and a diagnostic centre, he studied medicine abroad and left medical school to build companies. MedMate is his third since 2019.",
  long:
    "Roni Paul is a health-tech, med-tech and healthcare entrepreneur from Assam, based in Bengaluru, and the founder and CEO of MedMate, the platform where people buy medicine from their neighbourhood pharmacy and MedMate delivers it in minutes.\n\nHe grew up inside the medicine business. His father and uncle run a pharmacy, a drug-distribution operation and a diagnostic centre, and from childhood he watched how a chemist buys, stocks, prices and sells, and where the money leaks. He went abroad to study medicine and, around 2019, left medical school to build companies instead. His first was a hospitality business launched into Covid, an industry the pandemic then took apart twice. He moved to Bengaluru and joined a healthcare startup as Chief Operating Officer, working with hospitals and as a partner in the business, then founded a media agency that he continues to run.\n\nMedMate is his third company, and the one he has been preparing for his whole life. India's neighbourhood pharmacies are losing customers to apps that will never know their names. Not because the shops are worse, but because they have no software and no delivery. MedMate gives them both: pharmacy management software, doctor e-prescriptions, delivery and distribution, on one platform.\n\nHe writes and speaks on entrepreneurship and how to grow a company from scratch, drawing on his own experience, and on pharmacy retail, quick commerce, founder-market fit and building health-tech from Bengaluru for the rest of India.",
};

const STATS = [
  { n: "3", l: "companies founded", s: "since 2019" },
  { n: "7", l: "years as a founder", s: "one lifelong business" },
  { n: "Minutes", l: "delivery time", s: "from the chemist next door" },
  { n: "12 lakh+", l: "chemists in India", s: "the shops MedMate is built for" },
  { n: "1", l: "platform", s: "software · e-prescription · delivery · distribution" },
];

const JOURNEY = [
  {
    k: "The beginning",
    t: "Raised behind the counter, in Assam",
    d: "Grows up in Assam, in a family that runs a pharmacy, a drug-distribution business and a diagnostic centre, run by his father and uncle. The family business is the first classroom: how a chemist buys, stocks, prices and sells, and what a register that will not balance does to a household.",
  },
  {
    k: "Medical school",
    t: "Studies medicine abroad",
    d: "Learns clinical medicine and keeps noticing the same thing: what fails patients is rarely the medicine. It is everything around it, the access, the wait, the systems people fight through before care reaches them.",
  },
  {
    k: "2019",
    t: "Leaves medical school to build",
    d: "Chooses building over a degree. The decision that everything since has been built on.",
  },
  {
    k: "Company one",
    t: "A first company, launched into the pandemic",
    d: "Starts a hospitality business as Covid arrives. It grows fast in its first year; the second wave takes the industry apart and the company closes. The lessons stay.",
  },
  {
    k: "Bengaluru",
    t: "Chief Operating Officer, healthcare startup",
    d: "Moves to Bengaluru and joins a healthcare startup as COO, working with hospitals and as a partner in the business. Sees how technology companies actually ship, hire and earn trust at scale.",
  },
  {
    k: "Company two",
    t: "A media agency, built from scratch",
    d: "Founds a media and film agency and learns the other half of the craft: how to tell a story people act on. He still runs it.",
  },
  {
    k: "2026",
    t: "MedMate",
    d: "Incorporates Medmate India Technology Private Limited and starts the business he has known his whole life. The first months are spent listening: sitting with Bengaluru's chemists, including a conversation with the President of the Bangalore District Chemists & Druggists Association, to hear the ground reality before building.",
    now: true,
  },
];

const CAPABILITIES = [
  { k: "Software", t: "Pharmacy management software", d: "Billing, live stock and expiry, and an online store the shop owns. The chemist's whole counter, in one place." },
  { k: "Doctors", t: "Doctor e-prescription", d: "Digital prescriptions that flow straight from the clinic to the pharmacy, so the order is right before it is packed." },
  { k: "Delivery", t: "Delivery in minutes", d: "A customer orders from the chemist next door and a MedMate rider brings it home. The shop keeps the customer." },
  { k: "Distribution", t: "Distribution", d: "Stock moves from distributor to shop on the same platform, so the pharmacy is never the one left holding the gap." },
];

const BELIEFS = [
  {
    q: "The customer didn't leave the chemist. They moved.",
    d: "They still trust the shop that has known their family for twenty years. They just stopped walking to it. Give that shop an app and a rider, and the trust comes back to the counter.",
  },
  {
    q: "It's not a discipline problem. It's a tooling problem.",
    d: "Pharmacies lose margin to expiry, dead stock and guesswork ordering. Not because owners are careless, but because they are running today's volumes on yesterday's systems.",
  },
  {
    q: "Namma means ours.",
    d: "The neighbourhood pharmacy is infrastructure. Quick-commerce giants can buy attention; they cannot buy thirty years of trust. Our job is to make sure that trust has software behind it.",
  },
  {
    q: "Health-tech should be built from behind the counter.",
    d: "Most health-tech is built for the pharmacy from the outside. I grew up inside one. The best products in this space will come from people who have felt the register not balance.",
  },
];

const TOPICS = [
  "Entrepreneurship: how to grow from scratch, from his own experience",
  "Why India's pharmacies are losing to apps, and how they win back",
  "Quick commerce vs. the neighbourhood chemist",
  "Founder-market fit: building the business you grew up in",
  "Leaving medical school to build companies",
  "Health-tech from Bengaluru for the rest of India",
  "Digital prescriptions, e-pharmacy rules and the Indian clinic",
  "Building in public: a founder's first 100 days",
];


const FACTS: [string, string][] = [
  ["Name", "Roni Paul (spelled R-O-N-I)"],
  ["Official website", "ronipaul.com"],
  ["Title", "Founder & CEO, MedMate"],
  ["Company (legal)", "Medmate India Technology Private Limited"],
  ["From", "Assam, India"],
  ["Based in", CONTACT.location],
  ["Descriptor", "Health-tech entrepreneur (use this phrase; 'serial entrepreneur' only as a secondary)"],
  ["Background", "Pharmacy & distribution family · medical-school background · serial founder"],
  ["Companies", "Three founded since 2019; MedMate is the third"],
  ["Sectors", "Health-tech · pharmacy retail · quick commerce · healthcare SaaS"],
  ["Speaks on", "Entrepreneurship and growing from scratch · pharmacy retail · quick commerce · building in public"],
  ["Available for", "Podcasts · panels · guest columns · campus talks · press comment"],
];

export default function RoniPaulHome() {
  return (
    <>
      <SiteNav />
      <RevealOnScroll />

      <main id="top">
        {/* ------------------------------------------------ HERO */}
        <section className="rp-hero">
          <div className="rp-wrap rp-hero-grid">
            <div className="rp-hero-copy">
              <p className="rp-kicker"><RotatingRole /><span className="rp-kicker-sep">·</span>Bengaluru</p>
              <h1 className="rp-h1">Roni Paul</h1>
              <p className="rp-hero-lede">
                The platform where India buys medicine from <em>its neighbourhood pharmacy,</em> delivered in minutes.
              </p>
              <p className="rp-hero-sub">
                Raised in a pharmacy family. Studied medicine. Seven years and three companies later,
                building the business he has known his whole life.
              </p>
              <p className="rp-hero-summary">
                Roni Paul is a health-tech and healthcare entrepreneur from Assam, based in Bengaluru, and the founder &amp; CEO of MedMate.
              </p>
              <div className="rp-cta-row">
                <a href="#press" className="rp-btn rp-btn-dark">Press kit</a>
                {SHOW_TALKS
                  ? <a href="#talks" className="rp-btn rp-btn-ghost"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg> Watch Roni speak</a>
                  : <a href="#writing" className="rp-btn rp-btn-ghost">Read the essays</a>}
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="rp-btn rp-btn-text">LinkedIn ↗</a>
              </div>
              <div className="rp-hero-sig">
                <span className="rp-sig-mark" role="img" aria-label="Roni Paul's signature" style={{ backgroundImage: `url(${IMG.signature})` }} />
                <span>Founder, MedMate</span>
              </div>
            </div>

            <figure className="rp-hero-media">
              <div className="rp-photo">
                {/* Served at its plain URL (55 KB) so the on-page photo, the schema image and the search thumbnail are the same file. */}
                <Image src={IMG.headshot} alt="Roni Paul, Founder & CEO of MedMate, photographed in Bengaluru" width={820} height={880} priority fetchPriority="high" loading="eager" unoptimized />
              </div>
              <figcaption className="rp-photo-cap">
                <b>Roni Paul</b>
                <span>Bengaluru · 2026</span>
              </figcaption>
              <div className="rp-photo-badge">
                <span className="rp-badge-n">3rd</span>
                <span className="rp-badge-l">company</span>
              </div>
            </figure>
          </div>
        </section>

        <Ticker />

        {/* ------------------------------------------------ STATS */}
        <section className="rp-stats" aria-label="At a glance">
          <div className="rp-wrap">
            <ul className="rp-stats-row rp-reveal">
              {STATS.map(s => (
                <li key={s.l}>
                  <StatNumber value={s.n} />
                  <span className="rp-stat-l">{s.l}</span>
                  <span className="rp-stat-s">{s.s}</span>
                </li>
              ))}
            </ul>
            <p className="rp-stats-src">Sources: chemist count from the <a href="https://aiocd.org/" target="_blank" rel="noopener noreferrer">All India Organisation of Chemists &amp; Druggists</a> (12.40 lakh, March 2026); MedMate incorporated 14 July 2026, per the <a href="https://www.mca.gov.in/" target="_blank" rel="noopener noreferrer">Ministry of Corporate Affairs</a>. Every figure on this site is dated and sourced on the <Link href={`${PAGE_PATH}/facts`}>Facts page</Link>.</p>
          </div>
        </section>

        {/* ------------------------------------------------ ABOUT */}
        <section id="about" className="rp-sec">
          <div className="rp-wrap rp-about">
            <div className="rp-sec-head rp-reveal">
              <p className="rp-eyebrow">{num("about")} · About</p>
              <h2 className="rp-h2">The short version</h2>
            </div>
            <div className="rp-about-body rp-reveal">
              <p className="rp-lead">
                Roni Paul is a health-tech, med-tech and healthcare entrepreneur from Assam, now based in Bengaluru. He grew
                up inside the medicine business: his father and uncle run a pharmacy, a drug-distribution operation
                and a diagnostic centre, so he watched from childhood how a chemist buys, stocks, prices and sells,
                and where the money actually leaks.
              </p>
              <p>
                He went abroad to study medicine and left medical school to build companies instead. That was
                around 2019. His first was a hospitality business launched into Covid, an industry the pandemic then
                took apart twice. He moved to Bengaluru, joined a healthcare startup as Chief Operating Officer,
                working with hospitals and as a partner in the business, and then founded a media agency that he
                still runs.
              </p>
              <p>
                MedMate is his third company, and the one he has been preparing for his whole life. India&apos;s
                neighbourhood pharmacies are losing customers to apps that will never know their names. Not
                because the shops are worse, but because they have no software and no delivery. MedMate gives
                them both. He writes about it here: on{" "}
                <Link href={`${PAGE_PATH}/notes/the-money-that-dies-on-the-shelf`}>pharmacy expiry losses in India</Link>, on{" "}
                <Link href={`${PAGE_PATH}/notes/the-customer-who-moved`}>quick commerce versus the neighbourhood chemist</Link>, and on{" "}
                <Link href={`${PAGE_PATH}/notes/why-i-left-medical-school`}>leaving medical school to build companies</Link>.
              </p>
              <blockquote className="rp-quote">
                <p>&ldquo;Your shop has looked after this neighbourhood for years. Somebody should look after your shop now.&rdquo;</p>
                <cite>Roni Paul, to Bengaluru&apos;s chemists</cite>
              </blockquote>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ JOURNEY */}
        <section id="journey" className="rp-sec rp-sec-dark">
          <div className="rp-wrap rp-journey">
            <div className="rp-sec-head rp-reveal">
              <p className="rp-eyebrow">{num("journey")} · Journey</p>
              <h2 className="rp-h2">Seven years, three companies, one lifelong business</h2>
              <p className="rp-sec-sub">Every company taught something the next one needed. This is the record, in order.</p>
            </div>
            <ol className="rp-timeline">
              {JOURNEY.map((j, i) => (
                <li key={j.t} className={"rp-tl-item rp-reveal" + (j.now ? " is-now" : "")} style={{ transitionDelay: `${i * 40}ms` }}>
                  <span className="rp-tl-dot" aria-hidden="true" />
                  <span className="rp-tl-k">{j.k}</span>
                  <h3 className="rp-tl-t">{j.t}</h3>
                  <p className="rp-tl-d">{j.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <PlaybookSection />

        {/* ------------------------------------------------ BUILDING IN PUBLIC BANNER */}
        <section className="rp-banner" aria-label="Building in public">
          <div className="rp-banner-media" aria-hidden="true">
            <Image src={BANNER.src} alt={BANNER.alt} width={BANNER.w} height={BANNER.h} sizes="(max-width: 900px) 100vw, 55vw" className="rp-banner-img" />
            {BANNER.video?.mp4 && <BannerLoop />}
            <div className="rp-banner-shade" />
            <span className="rp-banner-live"><i />Behind the scenes</span>
          </div>
          <div className="rp-banner-in rp-reveal">
            <p className="rp-banner-k"><i />{BANNER.kicker}</p>
            <h2 className="rp-banner-h">{BANNER.line1}<br /><em>{BANNER.line2}</em></h2>
            <p className="rp-banner-sub">{BANNER.sub}</p>
            <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer" className="rp-btn rp-btn-gold rp-banner-cta">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>
              Follow {INSTAGRAM.handle}
            </a>
          </div>
        </section>

        {/* ------------------------------------------------ MEDMATE */}
        <section id="medmate" className="rp-sec">
          <div className="rp-wrap">
            <div className="rp-sec-head rp-reveal">
              <p className="rp-eyebrow">{num("medmate")} · What he is building</p>
              <h2 className="rp-h2">MedMate</h2>
              <p className="rp-sec-sub">
                A platform where people buy medicine from their neighbourhood pharmacy and MedMate delivers it in
                minutes. The shop keeps the customer. MedMate does everything else.
              </p>
            </div>
            <div className="rp-cards">
              {CAPABILITIES.map((c, i) => (
                <div key={c.t} className="rp-card is-static rp-reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="rp-card-k">{c.k}</span>
                  <h3 className="rp-card-t">{c.t}</h3>
                  <p className="rp-card-d">{c.d}</p>
                </div>
              ))}
            </div>
            <p className="rp-medmate-cta rp-reveal"><a href={MEDMATE_URL} className="rp-btn rp-btn-dark">Visit medmatepharmacy.com →</a></p>
          </div>
        </section>

        {SHOW_TALKS && <TalksSection />}
        <GallerySection />

        {/* ------------------------------------------------ POINT OF VIEW */}
        <section id="pov" className="rp-sec rp-sec-cream">
          <div className="rp-wrap">
            <div className="rp-sec-head rp-reveal">
              <p className="rp-eyebrow">{num("pov")} · Point of view</p>
              <h2 className="rp-h2">What he believes</h2>
              <p className="rp-sec-sub">Four positions he will defend on any stage. Quote freely.</p>
            </div>
            <div className="rp-beliefs">
              {BELIEFS.map((b, i) => (
                <article key={b.q} className="rp-belief rp-reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="rp-belief-n">0{i + 1}</span>
                  <h3 className="rp-belief-q">{b.q}</h3>
                  <p className="rp-belief-d">{b.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ SPEAKING & MEDIA */}
        <section id="speaking" className="rp-sec">
          <div className="rp-wrap rp-speak">
            <div className="rp-speak-left rp-reveal">
              <p className="rp-eyebrow">{num("speaking")} · Speaking &amp; media</p>
              <h2 className="rp-h2">Topics he speaks on</h2>
              <p className="rp-sec-sub">
                Plain-spoken, from behind the counter. Available for podcasts, panels, guest columns, campus talks
                and press comment on pharmacy retail and Indian health-tech.
              </p>
              <ul className="rp-topics">
                {TOPICS.map(t => <li key={t}>{t}</li>)}
              </ul>
              <Link href="/speaking" className="rp-btn rp-btn-dark">Invite Roni to speak →</Link>
            </div>
            <aside className="rp-facts rp-reveal" aria-label="Quick facts for journalists">
              <h3 className="rp-facts-h">Quick facts for journalists</h3>
              <dl>
                {FACTS.map(([k, v]) => (
                  <div key={k} className="rp-fact">
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        {/* ------------------------------------------------ WRITING */}
        <section id="writing" className="rp-sec rp-sec-cream">
          <div className="rp-wrap">
            <div className="rp-sec-head rp-reveal">
              <p className="rp-eyebrow">{num("writing")} · Writing</p>
              <h2 className="rp-h2">Notes from the build</h2>
              <p className="rp-sec-sub">What pharmacy owners actually say when you sit behind their counter, what it costs to put riders on the road, and the numbers as they come in. Published here first, then on LinkedIn.</p>
            </div>
            <div className="rp-writing">
              {[...NOTES].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3).map((w, i) => (
                <Link key={w.slug} href={`${PAGE_PATH}/notes/${w.slug}`} className="rp-post rp-reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="rp-post-k">{w.kind} · {w.readMins} min read</span>
                  <h3 className="rp-post-t">{w.title}</h3>
                  <p className="rp-post-d">{w.dek}</p>
                  <span className="rp-arrow">Read the essay →</span>
                </Link>
              ))}
            </div>
            <p className="rp-writing-more"><Link href={`${PAGE_PATH}/notes`}>All essays →</Link></p>
          </div>
        </section>

        {/* ------------------------------------------------ IN THE NEWS */}
        {SHOW_NEWS && <section id="news" className="rp-sec rp-news">
          <div className="rp-wrap rp-news-in">
            <div className="rp-sec-head rp-reveal">
              <p className="rp-eyebrow">{num("news")} · In the news</p>
              <h2 className="rp-h2">Mentions, podcasts and panels</h2>
              <p className="rp-sec-sub">Every appearance, dated. Journalists and hosts: add yours by emailing the address below.</p>
            </div>
            <ol className="rp-news-list rp-reveal">
              {[...NEWS].sort((a, b) => (a.date < b.date ? 1 : -1)).map(n => {
                const upcoming = !n.url;
                const Row = (upcoming ? "div" : "a") as "a";
                return (
                  <li key={n.date + n.title}>
                    <Row className={"rp-news-row" + (upcoming ? " is-upcoming" : "")} {...(!upcoming ? { href: n.url, target: "_blank", rel: "noopener noreferrer" } : {})}>
                      <time dateTime={n.date}>{fmt(n.date, "short")}</time>
                      <span className="rp-news-outlet">{n.outlet}</span>
                      <span className="rp-news-title">{n.title}</span>
                      <span className={"rp-tag" + (upcoming ? " is-soft" : "")}>{upcoming ? "Upcoming" : n.kind}</span>
                    </Row>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>}

        {/* ------------------------------------------------ PRESS KIT */}
        <section id="press" className="rp-sec rp-sec-dark">
          <div className="rp-wrap">
            <div className="rp-sec-head rp-reveal">
              <p className="rp-eyebrow">{num("press")} · Press kit</p>
              <h2 className="rp-h2">Everything you need to write about Roni</h2>
              <p className="rp-sec-sub">Approved bios in three lengths, a print-ready headshot and the MedMate logo. Copy, download, publish.</p>
            </div>

            <div className="rp-press">
              <div className="rp-bios rp-reveal">
                {([
                  ["One line", BIOS.oneLine],
                  ["50 words", BIOS.short],
                  ["Full bio", BIOS.long],
                ] as [string, string][]).map(([k, v]) => (
                  <div key={k} className="rp-bio">
                    <div className="rp-bio-head">
                      <span className="rp-bio-k">{k}</span>
                      <CopyButton text={v} />
                    </div>
                    {v.split("\n\n").map((para, i) => <p key={i}>{para}</p>)}
                  </div>
                ))}
              </div>

              <div className="rp-assets rp-reveal">
                <a className="rp-asset" href={IMG.headshot} download="Roni-Paul-Founder-MedMate-headshot.jpg">
                  <Image src={IMG.headshot} alt="Roni Paul, Founder & CEO of MedMate, press headshot" width={820} height={880} sizes="(max-width: 1024px) 90vw, 380px" />
                  <span className="rp-asset-meta"><b>Headshot</b><span>JPG · 820×880 · {PHOTO_LICENCE.creditText}</span></span>
                  <span className="rp-arrow">Download ↓</span>
                </a>
                <div className="rp-asset rp-asset-more">
                  <b>More photos <span className="rp-asset-count">{PHOTOS.length} photos · scroll</span></b>
                  <ul>
                    {PHOTOS.map((ph, i) => (
                      <li key={ph.src}><a href={ph.src} download={`Roni-Paul-${String(i + 1).padStart(2, "0")}.jpg`}>{ph.cap} <span>↓</span></a></li>
                    ))}
                  </ul>
                </div>
                <a className="rp-asset rp-asset-logo" href={IMG.logoLight} download="MedMate-logo.png">
                  <span className="rp-asset-logo-box"><Image src={IMG.logoLight} alt="MedMate logo" width={501} height={162} /></span>
                  <span className="rp-asset-meta"><b>MedMate logo</b><span>PNG · light background</span></span>
                  <span className="rp-arrow">Download ↓</span>
                </a>
                <div className="rp-asset rp-asset-rules">
                  <b>Style notes</b>
                  <ul>
                    <li>Write &ldquo;Roni Paul&rdquo;, first reference; &ldquo;Roni&rdquo; after.</li>
                    <li>Descriptor: &ldquo;health-tech entrepreneur&rdquo;. Title: Founder &amp; CEO, MedMate. Write &ldquo;MedMate&rdquo; with both capitals, one word.</li>
                    <li>Say &ldquo;studied medicine&rdquo; or &ldquo;left medical school&rdquo;, not a completed degree.</li>
                    <li>Lead with the track record: three companies since 2019. MedMate is the third.</li>
                    <li>Photos: free to use with credit &ldquo;{PHOTO_LICENCE.creditText}&rdquo;. No cropping into other people&apos;s branding.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ FAQ */}
        <section id="faq" className="rp-sec rp-sec-cream">
          <div className="rp-wrap rp-faq">
            <div className="rp-sec-head rp-reveal">
              <p className="rp-eyebrow">{num("faq")} · Questions people ask</p>
              <h2 className="rp-h2">Straight answers</h2>
              <p className="rp-sec-sub">The questions that come up in interviews, searches and DMs, answered once.</p>
            </div>
            <div className="rp-faq-list rp-reveal">
              {FAQ.map((f, i) => (
                <details key={f.q} className="rp-faq-item" open={i === 0}>
                  <summary><span>{f.q}</span><i aria-hidden="true" /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ CONTACT */}
        <section id="contact" className="rp-sec rp-contact">
          <div className="rp-wrap rp-contact-in rp-reveal">
            <p className="rp-eyebrow">{num("contact")} · Contact</p>
            <h2 className="rp-h2 rp-contact-h">
              Press, speaking, partnerships, <em>or a pharmacy that wants to talk.</em>
            </h2>
            <div className="rp-contact-links">
              <a href={`mailto:${CONTACT.email}`} className="rp-contact-link">
                <span className="rp-contact-k">Email</span>
                <span className="rp-contact-v is-long">{CONTACT.email}</span>
              </a>
              {SOCIAL.filter(x => x.url).map(x => (
                <a key={x.key} href={x.url} target="_blank" rel="noopener noreferrer me" className="rp-contact-link">
                  <span className="rp-contact-k">{x.label}</span>
                  <span className="rp-contact-v">{x.handle || x.label} ↗</span>
                </a>
              ))}
              <a href={CONTACT.companySite} className="rp-contact-link">
                <span className="rp-contact-k">Company</span>
                <span className="rp-contact-v">medmatepharmacy.com →</span>
              </a>
              <div className="rp-contact-link is-static">
                <span className="rp-contact-k">Based in</span>
                <span className="rp-contact-v">{CONTACT.location}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="rp-foot">
        <div className="rp-wrap rp-foot-grid">
          <div className="rp-foot-brand">
            <a href="#top" className="rp-brand" aria-label={`${NAME_TITLE}, back to top`}>
              <span className="rp-brand-mono"><img src="/roni-paul/favicon.svg" alt="Roni Paul monogram" width={36} height={36} /></span>
              <span className="rp-brand-name">Roni Paul</span>
            </a>
            <p className="rp-foot-tag">Built in Bengaluru, by a pharmacy family.</p>
            <p className="rp-foot-official">ronipaul.com is the official website of Roni Paul, founder &amp; CEO of MedMate.</p>
            <div className="rp-foot-social">
              {SOCIAL.filter(x => x.url).map(x => (
                <a key={x.key} href={x.url} target="_blank" rel="noopener noreferrer me">{x.label} ↗</a>
              ))}
            </div>
          </div>
          <nav className="rp-foot-col" aria-label="Sections">
            <h2>On this page</h2>
            {NAV.map(([h, l]) => <a key={h} href={h}>{l}</a>)}
            <a href="#speaking">Speaking</a>
            {SHOW_NEWS && <a href="#news">In the news</a>}
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>
          <nav className="rp-foot-col" aria-label="Essays">
            <h2>Essays</h2>
            {NOTES.map(n => <Link key={n.slug} href={`${PAGE_PATH}/notes/${n.slug}`}>{n.title}</Link>)}
            <Link href={`${PAGE_PATH}/notes`}>All essays →</Link>
            <Link href={`${PAGE_PATH}/facts`}>Facts &amp; sources</Link>
          </nav>
          <nav className="rp-foot-col" aria-label="MedMate">
            <h2>MedMate</h2>
            <a href={MEDMATE_URL}>medmatepharmacy.com</a>
            <a href={`${MEDMATE_URL}/about`}>About MedMate</a>
            <a href={`${MEDMATE_URL}/contact`}>Contact MedMate</a>
          </nav>
        </div>
        <div className="rp-wrap rp-foot-in">
          <span>© 2026 {NAME_TITLE} · Medmate India Technology Private Limited</span>
          <span className="rp-foot-trust">Written by Roni Paul. Figures carry their source and date on the <Link href={`${PAGE_PATH}/facts`}>Facts page</Link>; corrections to the email above.</span>
          <span className="rp-foot-meta"><a href="#press">Press kit &amp; photo licence</a> · <a href={`${PAGE_PATH}/llms.txt`}>llms.txt</a> · <a href={`${PAGE_PATH}/feed.xml`}>RSS</a> · Updated {UPDATED}</span>
        </div>
      </footer>
    </>
  );
}

// Home page, rendered on the server. Interactive parts live in HomeIslands.tsx.

import Image from "next/image";
import Link from "next/link";
import { FAQ } from "./faq";
import { GallerySection, PlaybookSection, RevealOnScroll, RotatingRole, SiteNav, StatNumber, TalksSection, Ticker } from "./HomeIslands";
import { NAV, SHOW_NEWS, SHOW_TALKS, num } from "./home-shared";
import { NEWS } from "./media";
import { NOTES, fmt } from "./notes";
import { CONTACT, IMG, LINKEDIN, MEDMATE_URL, NAME_TITLE, PAGE_PATH, SOCIAL, UPDATED } from "./site";


const STATS = [
  { n: "3", l: "companies founded", s: "since 2019" },
  { n: "7", l: "years as a founder", s: "one lifelong business" },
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
  { k: "Software", t: "Pharmacy management software", href: "/pharmacy-partner", d: "Billing, live stock and expiry, and an online store the shop owns. The chemist's whole counter, in one place." },
  { k: "Doctors", t: "Doctor e-prescription", href: "/clinic-software", d: "Digital prescriptions that flow straight from the clinic to the pharmacy, so the order is right before it is packed." },
  { k: "Delivery", t: "Delivery in minutes", href: "/medicine-home-delivery", d: "A customer orders from the chemist next door and a MedMate rider brings it home, with live tracking." },
  { k: "Distribution", t: "Distribution", href: "", d: "Stock moves from distributor to shop on the same platform, so the pharmacy is never the one left holding the gap." },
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
    q: "Health-tech should be built from behind the counter.",
    d: "Most health-tech is built for the pharmacy from the outside. I grew up inside one. The best products in this space will come from people who have felt the register not balance.",
  },
];

const TOPICS = [
  "Entrepreneurship: how to grow from scratch",
  "Why India's pharmacies are losing to apps, and how they win back",
  "Quick commerce vs. the neighbourhood chemist",
  "Leaving medical school to build companies",
  "Digital prescriptions and e-pharmacy rules",
]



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
                Building the platform where India buys medicine from <em>its neighbourhood pharmacy,</em> delivered in minutes.
              </p>
              <p className="rp-hero-sub rp-hero-summary">
                Roni Paul is a health-tech entrepreneur from Assam, based in Bengaluru, and the founder &amp; CEO of MedMate: his third company, and the business he grew up in.
              </p>
              <div className="rp-cta-row">
                <Link href={`${PAGE_PATH}/press`} className="rp-btn rp-btn-dark">Press kit</Link>
                {SHOW_TALKS
                  ? <a href="#talks" className="rp-btn rp-btn-ghost"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg> Watch Roni speak</a>
                  : <a href="#writing" className="rp-btn rp-btn-ghost">Read the essays</a>}
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="rp-btn rp-btn-text">LinkedIn ↗</a>
              </div>
              <p className="rp-hero-profiles">
                <span>Official profiles:</span>
                {SOCIAL.filter(x => x.url).map(x => (
                  <a key={x.key} href={x.url} target="_blank" rel="noopener noreferrer me">{x.label}</a>
                ))}
              </p>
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
            <p className="rp-stats-src">Sources: chemist count from the <a href="https://aiocd.org/" target="_blank" rel="noopener noreferrer">All India Organisation of Chemists &amp; Druggists</a> (12.40 lakh, March 2026); MedMate incorporated 14 July 2026, per its Ministry of Corporate Affairs certificate (CIN U86909KA2026PTC224040). Every figure on this site is dated and sourced on the <Link href={`${PAGE_PATH}/facts`}>Facts page</Link>.</p>
          </div>
        </section>

        {/* ------------------------------------------------ JOURNEY */}
        <section id="about" className="rp-sec rp-sec-dark">
          <div className="rp-wrap rp-journey">
            <div className="rp-sec-head rp-reveal">
              <p className="rp-eyebrow">{num("about")} · About</p>
              <h2 className="rp-h2">Seven years, three companies, one lifelong business</h2>
              <p className="rp-sec-sub">
                India&apos;s neighbourhood pharmacies are losing customers to apps, not because the shops are worse but because they have no
                software and no delivery. MedMate gives them both, and every chapter below led to it. He writes about it in{" "}
                <Link href={`${PAGE_PATH}/notes/the-money-that-dies-on-the-shelf`}>pharmacy expiry losses</Link>,{" "}
                <Link href={`${PAGE_PATH}/notes/the-customer-who-moved`}>quick commerce versus the chemist</Link> and{" "}
                <Link href={`${PAGE_PATH}/notes/why-i-left-medical-school`}>why he left medical school</Link>.
              </p>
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
            <blockquote className="rp-quote rp-journey-quote rp-reveal">
              <p>&ldquo;Your shop has looked after this neighbourhood for years. Somebody should look after your shop now.&rdquo;</p>
              <cite>Roni Paul, to Bengaluru&apos;s chemists</cite>
            </blockquote>
          </div>
        </section>

        <PlaybookSection />

        {/* ------------------------------------------------ MEDMATE */}
        <section id="medmate" className="rp-sec">
          <div className="rp-wrap">
            <div className="rp-sec-head rp-reveal">
              <p className="rp-eyebrow">{num("medmate")} · What he is building</p>
              <h2 className="rp-h2">MedMate</h2>
              <p className="rp-sec-sub">
                A platform where people buy medicine from their neighbourhood pharmacy, delivered in minutes. The shop
                keeps the customer; MedMate does everything else. Launching soon in Bengaluru.
              </p>
            </div>
            <div className="rp-cards">
              {CAPABILITIES.map((c, i) => (
                <div key={c.t} className="rp-card is-static rp-reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="rp-card-k">{c.k}</span>
                  <h3 className="rp-card-t">{c.href ? <a href={`${MEDMATE_URL}${c.href}`} className="rp-card-link">{c.t}</a> : c.t}</h3>
                  <p className="rp-card-d">{c.d}</p>
                </div>
              ))}
            </div>
            <p className="rp-medmate-cta rp-reveal"><a href={MEDMATE_URL} className="rp-btn rp-btn-dark">Visit MedMate Pharmacy →</a></p>
            <p className="rp-medmate-links rp-reveal">Also on the MedMate site: <a href={`${MEDMATE_URL}/bengaluru`}>online medicine delivery in Bangalore, area by area</a> · <a href={`${MEDMATE_URL}/medicines`}>medicines A to Z, with composition and MRP</a> · <a href={`${MEDMATE_URL}/about`}>about the company</a></p>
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
              <p className="rp-sec-sub">Three positions he will defend on any stage. Quote freely.</p>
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
                Plain-spoken, from behind the counter: podcasts, panels, campus talks and press comment.
              </p>
              <ul className="rp-topics">
                {TOPICS.map(t => <li key={t}>{t}</li>)}
              </ul>
              <p className="rp-speak-ctas"><Link href={`${PAGE_PATH}/speaking`} className="rp-btn rp-btn-dark">Invite Roni to speak →</Link> <Link href={`${PAGE_PATH}/press`} className="rp-btn rp-btn-ghost">Press kit: bios, facts, photos</Link></p>
            </div>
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
              <Link href={`${PAGE_PATH}/press`} className="rp-contact-link">
                <span className="rp-contact-k">Press kit</span>
                <span className="rp-contact-v">Bios, facts and photos →</span>
              </Link>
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
            <a href="#contact">Contact</a>
            <Link href={`${PAGE_PATH}/photos`}>Photos</Link>
            <Link href={`${PAGE_PATH}/press`}>Press kit</Link>
          </nav>
          <nav className="rp-foot-col" aria-label="Essays">
            <h2>Essays</h2>
            {NOTES.map(n => <Link key={n.slug} href={`${PAGE_PATH}/notes/${n.slug}`}>{n.title}</Link>)}
            <Link href={`${PAGE_PATH}/notes`}>All essays →</Link>
            <Link href={`${PAGE_PATH}/facts`}>Facts &amp; sources</Link>
          </nav>
          <nav className="rp-foot-col" aria-label="MedMate">
            <h2>MedMate</h2>
            <a href={MEDMATE_URL}>MedMate Pharmacy</a>
            <a href={`${MEDMATE_URL}/about`}>About MedMate</a>
            <a href={`${MEDMATE_URL}/contact`}>Contact MedMate</a>
          </nav>
        </div>
        <div className="rp-wrap rp-foot-in">
          <span>© 2026 {NAME_TITLE} · Medmate India Technology Private Limited</span>
          <span className="rp-foot-trust">Written by Roni Paul. Figures carry their source and date on the <Link href={`${PAGE_PATH}/facts`}>Facts page</Link>; corrections to the email above.</span>
          <span className="rp-foot-meta"><Link href={`${PAGE_PATH}/press`}>Press kit &amp; photo licence</Link> · <a href={`${PAGE_PATH}/llms.txt`}>llms.txt</a> · <a href={`${PAGE_PATH}/feed.xml`}>RSS</a> · Updated {UPDATED}</span>
        </div>
      </footer>
    </>
  );
}

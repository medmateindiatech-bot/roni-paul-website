import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CopyButton } from "../HomeIslands";
import { PHOTO_LICENCE } from "../media";
import NotesShell from "../notes/NotesShell";
import { PERSON_NODE } from "../schema";
import { CONTACT, IMG, NAME, PAGE_PATH, PAGE_URL, PERSON_ID, SITE_URL, UPDATED } from "../site";

/* Press kit: the one place for approved bios, quick facts, the headshot and the MedMate logo.
   The home page links here instead of repeating the bio. */
const DESC = "Roni Paul press kit: approved bios in three lengths, quick facts, a print-ready headshot and the MedMate logo, free to use with credit.";

export const metadata: Metadata = {
  title: { absolute: "Roni Paul press kit: bios, quick facts, photos and logo" },
  description: DESC,
  alternates: { canonical: `${PAGE_PATH}/press` },
  openGraph: { type: "website", url: `${PAGE_PATH}/press`, title: "Roni Paul press kit", description: DESC, images: [{ url: IMG.shareCard, width: 1200, height: 630 }] },
};

const BIOS: [string, string][] = [
  ["One line",
    "Roni Paul is a health-tech entrepreneur from Assam, based in Bengaluru, and the founder and CEO of MedMate, his third company since 2019."],
  ["50 words",
    "Roni Paul is a health-tech entrepreneur from Assam, based in Bengaluru, and the founder and CEO of MedMate, a platform that puts India's neighbourhood pharmacies online with software, e-prescriptions and delivery. Raised in a pharmacy and drug-distribution family, he studied medicine abroad and left medical school to build companies. MedMate is his third."],
  ["Full bio",
    "Roni Paul is a health-tech entrepreneur from Assam, based in Bengaluru, and the founder and CEO of MedMate, a platform where people buy medicine from their neighbourhood pharmacy, delivered in minutes. MedMate is launching in Bengaluru.\n\nHe grew up inside the medicine business: his father and uncle run a pharmacy, a drug-distribution operation and a diagnostic centre. He studied medicine abroad and, around 2019, left medical school to build companies. His first, a hospitality business launched into Covid, closed in the second wave. He then served as Chief Operating Officer of a Bengaluru healthcare startup and founded a media agency he still runs.\n\nMedMate, incorporated in 2026, gives neighbourhood chemists the pharmacy management software, doctor e-prescriptions, delivery and distribution they need to keep their customers. He writes and speaks on entrepreneurship and growing from scratch, pharmacy retail and quick commerce."],
];

const FACTS: [string, string][] = [
  ["Name", "Roni Paul (spelled R-O-N-I)"],
  ["Official website", "ronipaul.com"],
  ["Title", "Founder & CEO, MedMate"],
  ["Company (legal)", "Medmate India Technology Private Limited"],
  ["Company website", "medmatepharmacy.com"],
  ["From", "Assam, India"],
  ["Based in", CONTACT.location],
  ["Descriptor", "Health-tech entrepreneur ('serial entrepreneur' only as a secondary)"],
  ["Companies", "Three founded since 2019; MedMate is the third"],
  ["Sectors", "Health-tech · pharmacy retail · quick commerce · healthcare SaaS"],
  ["Available for", "Podcasts · panels · guest columns · campus talks · press comment"],
  ["Press contact", CONTACT.email],
];

/* Question-shaped answers (Veritas GEO check, 22 Dec 2026: assistants quote headings phrased as questions). */
const QA: [string, string][] = [
  ["Who is Roni Paul?", "Roni Paul is a health-tech entrepreneur from Assam, based in Bengaluru. He is the founder and CEO of MedMate, his third company since 2019."],
  ["What is MedMate?", "MedMate is a platform that puts India's neighbourhood pharmacies online with software, e-prescriptions and delivery. It is run by Medmate India Technology Private Limited, a Bengaluru company incorporated on 14 July 2026, and is launching in Bengaluru."],
  ["How do I spell and credit his name?", "Roni Paul, spelled R-O-N-I. Use “Founder & CEO, MedMate” as his title. Photos are free to use with the credit shown on each one."],
  ["How do I request an interview or comment?", `Email ${CONTACT.email}. For talks and panels, see the speaking page.`],
];

const STYLE = [
  "Write “Roni Paul” on first reference and “Roni” after.",
  "Title: Founder & CEO, MedMate. Write “MedMate” with both capitals, as one word.",
  "Say “studied medicine” or “left medical school”, not a completed degree.",
  `Photos are free to use with the credit “${PHOTO_LICENCE.creditText}”. Do not crop them into other people's branding.`,
];

export default function PressPage() {
  const url = `${PAGE_URL}/press`;
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      PERSON_NODE,
      {
        "@type": "WebPage", "@id": `${url}#page`, url, name: `${NAME} press kit`, description: DESC, inLanguage: "en-IN", dateModified: UPDATED,
        about: { "@id": PERSON_ID }, isPartOf: { "@id": `${SITE_URL}#website` },
        primaryImageOfPage: { "@type": "ImageObject", contentUrl: `${SITE_URL}${IMG.headshot}`, creditText: PHOTO_LICENCE.creditText },
      },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: NAME, item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Press kit", item: url }] },
    ],
  };
  return (
    <NotesShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <article className="rp-article rp-press-page">
        <nav className="rp-crumbs" aria-label="Breadcrumb"><Link href={PAGE_PATH || "/"}>{NAME}</Link><span>/</span><span>Press kit</span></nav>
        <header className="rp-article-head">
          <p className="rp-eyebrow">Press kit · {NAME}</p>
          <h1 className="rp-article-h1">Everything you need to write about Roni</h1>
          <p className="rp-article-dek">Approved bios in three lengths, quick facts, a print-ready headshot and the MedMate logo. Copy, download, publish. More photos are on the <Link href={`${PAGE_PATH}/photos`}>photos page</Link>, each with its own download.</p>
        </header>

        <div className="rp-press">
          <div className="rp-bios">
            {BIOS.map(([k, v]) => (
              <div key={k} className="rp-bio">
                <div className="rp-bio-head">
                  <span className="rp-bio-k">{k}</span>
                  <CopyButton text={v} />
                </div>
                {v.split("\n\n").map((para, i) => <p key={i}>{para}</p>)}
              </div>
            ))}
          </div>

          <div className="rp-assets">
            <a className="rp-asset" href={IMG.headshot} download="Roni-Paul-Founder-MedMate-headshot.jpg">
              <Image src={IMG.headshot} alt="Roni Paul, Founder & CEO of MedMate, press headshot" width={820} height={880} sizes="(max-width: 1024px) 90vw, 380px" />
              <span className="rp-asset-meta"><b>Headshot</b><span>JPG · 820×880 · {PHOTO_LICENCE.creditText}</span></span>
              <span className="rp-arrow">Download ↓</span>
            </a>
            <a className="rp-asset rp-asset-logo" href={IMG.logoLight} download="MedMate-logo.png">
              <span className="rp-asset-logo-box"><Image src={IMG.logoLight} alt="MedMate logo" width={501} height={162} /></span>
              <span className="rp-asset-meta"><b>MedMate logo</b><span>PNG · light background</span></span>
              <span className="rp-arrow">Download ↓</span>
            </a>
          </div>
        </div>

        <div className="rp-press-lower">
          <aside className="rp-facts" aria-label="Quick facts for journalists">
            <h2 className="rp-facts-h">Quick facts</h2>
            <dl>
              {FACTS.map(([k, v]) => (
                <div key={k} className="rp-fact"><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </aside>
          <div className="rp-asset rp-asset-rules">
            <b>Style notes</b>
            <ul>{STYLE.map(t => <li key={t}>{t}</li>)}</ul>
            <p className="rp-press-contact">Interviews and comment: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. Speaking requests: <Link href={`${PAGE_PATH}/speaking`}>speaking page</Link>.</p>
          </div>
        </div>

        <section className="rp-essay-faq" aria-labelledby="press-qa">
          <h2 id="press-qa">Questions journalists ask</h2>
          {QA.map(([q, a]) => (
            <div key={q} className="rp-press-qa"><h3>{q}</h3><p>{a}</p></div>
          ))}
        </section>
        <p className="rp-stats-src">Check the company details: <a href="https://services.gst.gov.in/services/searchtp" target="_blank" rel="noopener noreferrer">GST portal taxpayer search</a> (GSTIN 29AAVCM1995Q1Z2) and the Ministry of Corporate Affairs register (CIN U86909KA2026PTC224040). Market figures are dated and sourced on the <Link href={`${PAGE_PATH}/facts`}>Facts page</Link>.</p>
        <p className="rp-stats-src">Page updated <time dateTime={UPDATED}>{new Date(UPDATED).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time>.</p>
      </article>
    </NotesShell>
  );
}

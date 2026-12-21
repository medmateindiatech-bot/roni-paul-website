import type { Metadata } from "next";
import Link from "next/link";
import { PHOTOS, PHOTO_LICENCE, photoSlug } from "../media";
import NotesShell from "../notes/NotesShell";
import { PERSON_NODE } from "../schema";
import { IMG, NAME, PAGE_PATH, PAGE_URL, PERSON_ID, SITE_URL, UPDATED } from "../site";

/* Every photo of Roni on one page, at its plain file URL, each with a heading and a caption.
   Built for Google Images: the page, the file names, the alt text and the ImageObject schema all say "Roni Paul". */
const TITLE = "Roni Paul photos – founder of MedMate, Bengaluru, India";
const DESC = `Photos of Roni Paul, health-tech entrepreneur and founder of MedMate, in Bengaluru: portraits, talks and at work. ${PHOTOS.length} photos, free to use with credit.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${PAGE_PATH}/photos` },
  openGraph: { type: "website", url: `${PAGE_PATH}/photos`, title: TITLE, description: DESC, images: [{ url: "/roni-paul/og/photos.jpg", width: 1200, height: 630, alt: "Photos of Roni Paul, founder and CEO of MedMate" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/roni-paul/og/photos.jpg"] },
};

const abs = (p: string) => `${SITE_URL}${p}`;

/* Portraits first: the face Google already ties to the name leads the page and is its representative image. */
const LEAD = [IMG.headshot, "/roni-paul/gallery/roni-paul-medmate-founder-headshot-square.jpg"];
const ORDERED = [...LEAD.map(src => PHOTOS.find(p => p.src === src)!).filter(Boolean), ...PHOTOS.filter(p => !LEAD.includes(p.src))];

export default function PhotosPage() {
  const url = `${PAGE_URL}/photos`;
  const images = ORDERED.map((p, i) => ({
    "@type": "ImageObject",
    "@id": `${url}#${photoSlug(p)}`,
    name: `${NAME}: ${p.cap}`,
    caption: p.alt,
    contentUrl: abs(p.src),
    url: `${url}#${photoSlug(p)}`,
    width: p.w,
    height: p.h,
    encodingFormat: "image/jpeg",
    representativeOfPage: i === 0,
    creditText: PHOTO_LICENCE.creditText,
    license: PHOTO_LICENCE.license,
    acquireLicensePage: abs(PHOTO_LICENCE.acquireLicensePage),
    copyrightNotice: `© ${NAME}`,
    creator: { "@id": PERSON_ID },
    about: { "@id": PERSON_ID },
  }));
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      PERSON_NODE,
      {
        "@type": ["CollectionPage", "ImageGallery"], "@id": `${url}#page`, url, name: TITLE, description: DESC, inLanguage: "en-IN", dateModified: UPDATED,
        about: { "@id": PERSON_ID }, isPartOf: { "@id": `${SITE_URL}#website` },
        primaryImageOfPage: { "@id": images[0]["@id"] },
        associatedMedia: images,
      },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: NAME, item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Photos", item: url }] },
    ],
  };

  return (
    <NotesShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonld) }} />
      <article className="rp-article rp-photos-page">
        <nav className="rp-crumbs" aria-label="Breadcrumb"><Link href={PAGE_PATH || "/"}>{NAME}</Link><span>/</span><span>Photos</span></nav>
        <header className="rp-article-head">
          <p className="rp-eyebrow">Photos · {PHOTOS.length} pictures</p>
          <h1 className="rp-article-h1">Photos of Roni Paul</h1>
          <p className="rp-article-dek">
            Roni Paul, founder and CEO of MedMate, in Bengaluru: portraits, college talks, meetings and building the company.
            Every photo is free to use with the credit “{PHOTO_LICENCE.creditText}”. Bios and quick facts are in the <Link href={`${PAGE_PATH}/press`}>press kit</Link>.
          </p>
        </header>

        <div className="rp-photos">
          {ORDERED.map((p, i) => (
            <figure key={p.src} id={photoSlug(p)} className="rp-pic">
              <a href={p.src} className="rp-pic-img" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
                {/* Plain <img> at the file's own URL: that URL, its file name and this alt text are what Google Images indexes. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading={i < 2 ? "eager" : "lazy"} decoding="async" />
              </a>
              <figcaption>
                <h2 className="rp-pic-h">{NAME}: {p.cap}</h2>
                <p>{p.alt}.</p>
                <p className="rp-pic-meta">
                  <span>JPG · {p.w}×{p.h} · {PHOTO_LICENCE.creditText}</span>
                  <a href={p.src} download={`${photoSlug(p)}.jpg`}>Download ↓</a>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </article>
    </NotesShell>
  );
}

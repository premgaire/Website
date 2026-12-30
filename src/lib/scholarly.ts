import type { CollectionEntry } from 'astro:content';
import { doiUrl } from './utils';

type Pub = CollectionEntry<'publications'>['data'];

/** APA 7th reference, split into parts so the journal and volume can be italicised. */
export function apaParts(p: Pub) {
  const title = (p.titleApa ?? p.title).replace(/[.?!]?$/, (m) => m || '.');
  return {
    lead: `${p.authors} (${p.year}). ${title} `,
    venue: p.venue,
    volume: p.volume ?? '',
    rest: `${p.issue ? `(${p.issue})` : ''}${p.pages ? `, ${p.pages}` : ''}.`,
    url: doiUrl(p.doi) ?? p.url,
  };
}

/** "Gaire, P. N., Dawadi, M. P., & Libi, S. K." → ["Gaire, P. N.", "Dawadi, M. P.", "Libi, S. K."] */
const splitApaAuthors = (s: string) =>
  s.replace(/,?\s*&\s*/g, ', ').match(/[^,]+,\s*(?:[A-Z]\.\s*)+/g)?.map((a) => a.trim()) ?? [s];

/** schema.org ScholarlyArticle for one publication (also read by Google Scholar-style crawlers). */
export function scholarlyArticleLd(p: Pub) {
  const doi = doiUrl(p.doi);
  const periodical = { '@type': 'Periodical', name: p.venue };
  const volume = p.volume ? { '@type': 'PublicationVolume', volumeNumber: p.volume, isPartOf: periodical } : periodical;
  const isPartOf = p.issue
    ? { '@type': 'PublicationIssue', issueNumber: p.issue, ...(p.issueNote ? { name: p.issueNote } : {}), isPartOf: volume }
    : volume;
  return {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: p.title,
    name: p.title,
    author: (p.authorNames ?? splitApaAuthors(p.authors)).map((name) => ({ '@type': 'Person', name })),
    datePublished: p.date ?? String(p.year),
    isPartOf,
    ...(p.pages ? { pagination: p.pages } : {}),
    ...(p.abstract ? { abstract: p.abstract } : {}),
    ...(p.keywords.length ? { keywords: p.keywords.join(', ') } : {}),
    ...(doi ? { url: doi, sameAs: doi, identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: p.doi } } : p.url ? { url: p.url } : {}),
  };
}

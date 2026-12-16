#!/usr/bin/env node
/**
 * Syncs publications from OpenAlex using the verified ORCID / OpenAlex Author ID.
 * Outputs src/data/publications.openalex.json for static Astro builds and GitHub Actions.
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const ORCID = '0000-0002-0149-9697';
const FALLBACK_AUTHOR_ID = 'A5035521352';
const OUT_FILE = path.resolve(process.cwd(), 'src/data/publications.openalex.json');

const EXCLUDED_TYPES = new Set([
  'erratum',
  'paratext',
  'dataset',
  'dissertation',
  'retraction',
  'editorial',
  'letter',
]);

const headers = {
  Accept: 'application/json',
  'User-Agent': 'AndreaRausaPortfolio/1.0 (https://rois1995.github.io; mailto:andrea.rausa@polimi.it)',
};

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`OpenAlex request failed (${res.status}): ${url}`);
  }
  return res.json();
}

function normalizeTitle(title) {
  return String(title || '')
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/[^a-z0-9]+/g, '');
}

function cleanDoi(doi) {
  if (!doi) return undefined;
  return String(doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').trim() || undefined;
}

function formatAuthorName(displayName) {
  const parts = String(displayName || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return parts[0] || '';
  const last = parts[parts.length - 1];
  const initials = parts
    .slice(0, -1)
    .map((p) => (p.includes('-') ? p.split('-').map((s) => `${s[0].toUpperCase()}.`).join('-') : `${p[0].toUpperCase()}.`))
    .join(' ');
  return `${initials} ${last}`;
}

function formatAuthors(authorships = []) {
  const names = authorships
    .map((a) => formatAuthorName(a?.author?.display_name))
    .filter(Boolean);
  if (!names.length) return 'A. Rausa';
  if (names.length > 10) return `${names.slice(0, 6).join(', ')}, et al.`;
  return names.join(', ');
}

function classifyType(work, venue) {
  const v = String(venue || '').toLowerCase();
  const t = String(work?.type || '').toLowerCase();

  if (v.includes('sae technical paper')) return 'Technical report';
  if (
    t === 'conference-paper' ||
    t === 'conference-abstract' ||
    t === 'proceedings-article' ||
    v.includes('forum') ||
    v.includes('conference') ||
    v.includes('proceedings')
  ) {
    return 'Conference';
  }
  if (t === 'book-chapter') return 'Book chapter';
  if (t === 'report') return 'Technical report';
  return 'Journal';
}

function formatVenue(work) {
  const src =
    work?.primary_location?.source?.display_name ||
    work?.best_oa_location?.source?.display_name ||
    '';
  const bib = work?.biblio || {};
  let venue = src.trim();
  if (!venue) {
    const doi = cleanDoi(work?.doi) || '';
    if (doi.startsWith('10.2514/6.')) venue = 'AIAA Conference Paper';
    else if (doi.startsWith('10.4271/')) venue = 'SAE Technical Paper';
    else venue = 'Scientific Publication';
  }
  if (bib.volume) {
    const issue = bib.issue ? `(${bib.issue})` : '';
    const pages = bib.first_page && bib.last_page && bib.first_page !== bib.last_page
      ? `, ${bib.first_page}–${bib.last_page}`
      : bib.first_page
        ? `, ${bib.first_page}`
        : '';
    if (!venue.includes(bib.volume)) {
      venue = `${venue} · ${bib.volume}${issue}${pages}`;
    }
  }
  return venue;
}

async function main() {
  // 1. Resolve author profile by ORCID
  let author;
  try {
    author = await fetchJson(`https://api.openalex.org/authors/https://orcid.org/${ORCID}`);
  } catch {
    author = await fetchJson(`https://api.openalex.org/authors/${FALLBACK_AUTHOR_ID}`);
  }

  const authorId = String(author.id || '').split('/').pop() || FALLBACK_AUTHOR_ID;

  // 2. Fetch all works with pagination
  const allWorks = [];
  let page = 1;
  while (page <= 5) {
    const url = `https://api.openalex.org/works?filter=author.id:${authorId}&sort=publication_year:desc&per-page=100&page=${page}`;
    const data = await fetchJson(url);
    const results = Array.isArray(data.results) ? data.results : [];
    allWorks.push(...results);
    if (results.length < 100) break;
    page++;
  }

  // 3. Filter, normalize, and deduplicate
  const byKey = new Map();
  for (const w of allWorks) {
    if (!w || !w.display_name || !w.publication_year) continue;
    const rawType = String(w.type || '').toLowerCase();
    if (EXCLUDED_TYPES.has(rawType)) continue;
    if (/^correction:/i.test(w.display_name.trim())) continue;

    const title = w.display_name.replace(/\s+/g, ' ').trim();
    const venue = formatVenue(w);
    const type = classifyType(w, venue);
    const doi = cleanDoi(w.doi);
    const entry = {
      title,
      authors: formatAuthors(w.authorships),
      venue,
      year: Number(w.publication_year),
      type,
      ...(doi ? { doi } : {}),
      ...(typeof w.cited_by_count === 'number' ? { citations: w.cited_by_count } : {}),
      openAlexId: String(w.id || '').split('/').pop() || undefined,
    };

    const key = normalizeTitle(title);
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, entry);
    } else {
      // Prefer entry with DOI, more citations, or non-generic venue
      const score = (e) => (e.doi ? 4 : 0) + (e.venue.includes('·') ? 2 : 0) + (e.citations || 0) * 0.01;
      if (score(entry) > score(existing)) {
        byKey.set(key, entry);
      }
    }
  }

  const publications = Array.from(byKey.values()).sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return a.title.localeCompare(b.title);
  });

  const payload = {
    syncedAt: new Date().toISOString(),
    authorId,
    orcid: ORCID,
    citedByCount: author.cited_by_count ?? 0,
    worksCount: publications.length,
    publications,
  };

  await fs.writeFile(OUT_FILE, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`Synced ${publications.length} publications from OpenAlex (${authorId}, ORCID ${ORCID}) -> ${OUT_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

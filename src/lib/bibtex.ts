import type { Publication } from '../data/publications';

/** Stable in-page anchor for a publication row on /publications/. */
export const pubAnchorId = (title: string) =>
  `pub-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`;

/** Normalised title used to match free-text related-publication labels to entries. */
export const normPubTitle = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '');

/** Build a BibTeX entry for a publication (shared by /publications and research pages). */
export function toBibtex(pub: Publication): string {
  const entryType =
    pub.type === 'Journal'
      ? 'article'
      : pub.type === 'Conference'
        ? 'inproceedings'
        : pub.type === 'Book chapter'
          ? 'incollection'
          : 'techreport';

  const venueField = pub.type === 'Journal' ? 'journal' : pub.type === 'Technical report' ? 'institution' : 'booktitle';
  const firstWord = (pub.title.match(/[A-Za-z0-9]+/) || ['paper'])[0].toLowerCase();
  const firstAuthor = (pub.authors.split(',')[0].trim().split(/\s+/).pop() || 'rausa').toLowerCase().replace(/[^a-z]/g, '');
  const citeKey = `${firstAuthor}${pub.year}${firstWord}`;

  return [
    `@${entryType}{${citeKey},`,
    `  author = {${pub.authors.replace(/,\s*/g, ' and ')}},`,
    `  title = {{${pub.title}}},`,
    `  ${venueField} = {${pub.venue}},`,
    `  year = {${pub.year}}${pub.doi ? ',' : ''}`,
    ...(pub.doi ? [`  doi = {${pub.doi}}`] : []),
    `}`,
  ].join('\n');
}

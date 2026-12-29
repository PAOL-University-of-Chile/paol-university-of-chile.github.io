import { getCollection, type CollectionEntry } from 'astro:content';

type Publication = CollectionEntry<'publications'>;

/** Published entries, most recent first. */
export async function getPublications(): Promise<Publication[]> {
  return (await getCollection('publications', ({ data }) => !data.draft && data.locale === 'en'))
    .sort((a, b) => b.data.year - a.data.year || (b.data.month ?? 0) - (a.data.month ?? 0) || a.data.title.localeCompare(b.data.title));
}

/** Lab members as written in author lists: "Heraldo Rozas" becomes "H. Rozas". */
export async function getMemberNames(): Promise<Set<string>> {
  const people = await getCollection('people', ({ data }) => !data.draft && data.locale === 'en');
  return new Set(people.map(({ data }) => {
    const [first = '', surname = ''] = data.name.split(' ');
    return `${first[0]}. ${surname}`;
  }));
}

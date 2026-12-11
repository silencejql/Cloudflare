// Content-collection helpers. Theme colour resolution lives in `~/theme`
// so that `Layout.astro` does not drag the content data layer into the
// server bundle — see the note at the top of src/theme.ts.
import { type Collation, type CollationGroup } from '~/types'
import { getCollection, type CollectionEntry } from 'astro:content'
import { slug } from 'github-slugger'

export { pick, resolveThemeColorStyles } from '~/theme'

export function dateString(date: Date) {
  return date.toISOString().split('T')[0]
}


export async function getSortedPosts() {
  const allPosts = await getCollection('posts', ({ data }) => {
    return import.meta.env.PROD ? data.draft !== true : true
  })
  const sortedPosts = allPosts.sort((a, b) => {
    return a.data.published < b.data.published ? -1 : 1
  })
  return sortedPosts
}

abstract class PostsCollationGroup implements CollationGroup<'posts'> {
  title: string
  url: string
  collations: Collation<'posts'>[]

  constructor(title: string, url: string, collations: Collation<'posts'>[]) {
    this.title = title
    this.url = url
    this.collations = collations
  }

  sortCollationsAlpha(): Collation<'posts'>[] {
    this.collations.sort((a, b) => a.title.localeCompare(b.title))
    return this.collations
  }

  sortCollationsLargest(): Collation<'posts'>[] {
    this.collations.sort((a, b) => b.entries.length - a.entries.length)
    return this.collations
  }

  sortCollationsMostRecent(): Collation<'posts'>[] {
    this.collations.sort((a, b) => {
      const aDate = a.entries[a.entries.length - 1].data.published
      const bDate = b.entries[b.entries.length - 1].data.published
      return aDate < bDate ? 1 : -1
    })
    return this.collations
  }

  add(item: CollectionEntry<'posts'>, collationTitle: string): void {
    const collationTitleSlug = slug(collationTitle.trim())
    const existing = this.collations.find((i) => i.titleSlug === collationTitleSlug)
    if (existing) {
      const alreadyHasThisPost = existing.entries.find((e) => e.id === item.id)
      if (!alreadyHasThisPost) {
        existing.entries.push(item)
      }
    } else {
      this.collations.push({
        title: collationTitle,
        titleSlug: collationTitleSlug,
        url: `${this.url}/${encodeURIComponent(collationTitleSlug)}`,
        entries: [item],
      })
    }
  }

  match(rawKey: string): Collation<'posts'> | undefined {
    return this.collations.find((entry) => entry.title === rawKey)
  }

  matchMany(rawKeys: string[]): Collation<'posts'>[] {
    return this.collations.filter((entry) => rawKeys.includes(entry.title))
  }
}

export class SeriesGroup extends PostsCollationGroup {
  // Private constructor to enforce the use of the static build method
  private constructor(title: string, url: string, items: Collation<'posts'>[]) {
    super(title, url, items)
  }
  // Factory method to create a SeriesGroup instance with async data fetching
  static async build(posts?: CollectionEntry<'posts'>[]): Promise<SeriesGroup> {
    const sortedPosts = posts || (await getSortedPosts())
    const seriesGroup = new SeriesGroup('Series', '/series', [])
    sortedPosts.forEach((post) => {
      const frontmatterSeries = post.data.series
      if (frontmatterSeries) {
        seriesGroup.add(post, frontmatterSeries)
      }
    })
    return seriesGroup
  }
}

export class TagsGroup extends PostsCollationGroup {
  // Private constructor to enforce the use of the static build method
  private constructor(title: string, url: string, items: Collation<'posts'>[]) {
    super(title, url, items)
  }

  // Factory method to create a SeriesGroup instance with async data fetching
  static async build(posts?: CollectionEntry<'posts'>[]): Promise<SeriesGroup> {
    const sortedPosts = posts || (await getSortedPosts())
    const tagsGroup = new TagsGroup('Tags', '/tags', [])
    sortedPosts.forEach((post) => {
      const frontmatterTags = post.data.tags || []
      frontmatterTags.forEach((tag) => {
        tagsGroup.add(post, tag)
      })
    })
    return tagsGroup
  }
}

export function getPostSequenceContext(
  post: CollectionEntry<'posts'>,
  posts: CollectionEntry<'posts'>[],
) {
  const index = posts.findIndex((p) => p.id === post.id)
  const prev = index > 0 ? posts[index - 1] : undefined
  const next = index < posts.length - 1 ? posts[index + 1] : undefined
  return { index, prev, next }
}

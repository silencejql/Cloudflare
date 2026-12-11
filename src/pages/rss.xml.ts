import type { APIRoute } from 'astro'
import rss from '@astrojs/rss'
import MarkdownIt from 'markdown-it'
import sanitizeHtml from 'sanitize-html'
import siteConfig from '~/site.config'
import { getSortedPosts } from '~/utils'

const parser = new MarkdownIt()

export const GET: APIRoute = async (context) => {
  if (!siteConfig.site) {
    console.warn('Site URL is required for RSS feed generation. Check site.config.ts.')
    return new Response('RSS feed requires a site URL', { status: 500 })
  }

  const posts = (await getSortedPosts()).reverse()

  return rss({
    stylesheet: '/rss.xsl',
    title: siteConfig.title,
    description: siteConfig.description,
    site: context.site ?? siteConfig.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.published,
      description: post.data.description,
      author: post.data.author || siteConfig.author,
      link: `/posts/${post.id}`,
      content: sanitizeHtml(parser.render(post.body || ''), {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
      }),
    })),
    trailingSlash: false,
  })
}

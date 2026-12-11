import { visit } from 'unist-util-visit'
import type { Root, Element } from 'hast'

/**
 * Hexo-era posts store image paths percent-encoded, e.g.
 * `/images/2023%2F03%2FPost%2Fa.jpg`. Servers treat `%2F` as a literal encoded
 * slash rather than a path separator, so those requests 404. Decode each path
 * segment so the URLs point at the real files under `public/images/**`.
 */
function decodePath(value: string): string {
  if (!value.includes('%')) return value

  // Leave absolute URLs (http:, https:, data:, //) untouched apart from their path.
  const match = value.match(/^(?:([a-z][a-z0-9+.-]*:)?\/\/[^/]+)?([^?#]*)(.*)$/i)
  if (!match) return value

  const [, origin, pathname, rest] = match
  if (!pathname.includes('%')) return value

  let decoded: string
  try {
    decoded = pathname
      .split('/')
      .map((segment) => {
        try {
          return decodeURIComponent(segment)
        } catch {
          return segment
        }
      })
      .join('/')
  } catch {
    return value
  }

  return `${origin ?? ''}${decoded}${rest ?? ''}`
}

export default function rehypeDecodeImageSrc() {
  return (tree: Root) => {
    visit(tree, 'element', (node: Element) => {
      if (node.tagName === 'img' && typeof node.properties?.src === 'string') {
        node.properties.src = decodePath(node.properties.src)
      }
      if (node.tagName === 'a' && typeof node.properties?.href === 'string') {
        const href = node.properties.href as string
        // Only rewrite links that point at local image files.
        if (/\/images\//i.test(href) || href.includes('%2F')) {
          node.properties.href = decodePath(href)
        }
      }
    })
  }
}

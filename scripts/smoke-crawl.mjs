// Crawl every internal link on a few pages and report non-2xx/3xx responses.
// Runs inside the page, so fetch uses the same origin (and ignores the local
// self-signed certificate automatically).
export default async function ({ evaluate, sleep }) {
  const seeds = ['/', '/posts', '/tags', '/search', '/stats', '/about'];
  const urls = new Set(seeds);

  for (const seed of seeds) {
    await evaluate(`location.href = ${JSON.stringify(seed)}; true`);
    await sleep(1200);
    const found = await evaluate(`
      Array.from(document.querySelectorAll('a[href]'))
        .map(a => a.getAttribute('href'))
        .filter(h => h && h.startsWith('/') && !h.startsWith('//'))
    `);
    for (const h of found ?? []) urls.add(h.split('#')[0]);
  }

  const list = Array.from(urls).filter(Boolean);
  return await evaluate(`
    (async () => {
      const list = ${JSON.stringify(list)};
      const failures = [];
      const counts = {};
      for (const path of list) {
        try {
          const res = await fetch(path, { redirect: 'follow' });
          counts[res.status] = (counts[res.status] || 0) + 1;
          if (res.status >= 400) failures.push({ path, status: res.status, final: res.url });
        } catch (e) {
          failures.push({ path, status: 'ERR ' + e.message });
        }
      }
      return { checked: list.length, statusCounts: counts, failureCount: failures.length, failures: failures.slice(0, 40) };
    })()
  `);
}

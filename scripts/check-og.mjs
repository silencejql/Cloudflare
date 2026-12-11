// Check meta tags and social-card image availability for a few URLs.
const paths = process.argv.slice(2);
if (!paths.length) paths.push('/posts/2023/03/DoIP%E5%8D%8F%E8%AE%AE%E8%A7%A3%E8%AF%BB');
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const base = 'https://localhost:4400';

for (const path of paths) {
  const res = await fetch(base + path);
  const html = await res.text();
  const tags = [...html.matchAll(/<meta (?:property|name)="(og:image|twitter:image|og:title)" content="([^"]+)"/g)].map(
    (m) => `${m[1]} = ${m[2]}`,
  );
  console.log(`\n${path} -> ${res.status}`);
  for (const t of tags) console.log('  ' + t);
  for (const m of html.matchAll(/content="([^"]*social-cards[^"]*)"/g)) {
    const url = m[1];
    const img = await fetch(url);
    console.log(`  card ${img.status} ${img.headers.get('content-type')} ${url}`);
  }
}

// Post page behaviour: TOC active heading, password gate, comment form wiring.
export default async function ({ evaluate, sleep }) {
  const out = {};

  out.hasToc = await evaluate("!!document.querySelector('details.toc')");
  out.tocLinks = await evaluate("document.querySelectorAll('details.toc nav a').length");
  out.headings = await evaluate("document.querySelectorAll('article .prose h2[id], article .prose h3[id]').length");

  // Scroll to the middle and see whether an active heading gets marked.
  await evaluate('window.scrollTo(0, document.body.scrollHeight * 0.45); true');
  await sleep(900);
  out.activeHeading = await evaluate(
    "document.querySelector('details.toc .active-heading a')?.textContent?.trim() ?? null",
  );

  // Back-to-top button appears after scrolling.
  out.scrollBtnVisible = await evaluate(`
    (() => {
      const btn = document.querySelector('.scroll-up');
      if (!btn) return false;
      return !btn.hidden;
    })()
  `);

  // Password gate (only present on locked posts).
  out.hasGate = await evaluate("!!document.querySelector('[data-password-gate]')");
  if (out.hasGate) {
    out.contentHiddenBefore = await evaluate("document.querySelector('[data-encrypted-content]')?.hidden");
    await evaluate(`
      (() => {
        const input = document.querySelector('[data-password-form] input[name="password"]');
        input.value = 'wrong-password';
        document.querySelector('[data-password-form]').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        return true;
      })()
    `);
    await sleep(300);
    out.errorShown = await evaluate("!document.querySelector('[data-password-error]')?.hidden");
    out.stillHidden = await evaluate("document.querySelector('[data-encrypted-content]')?.hidden");
  }

  // Comments: the form must exist and the list must have loaded something.
  out.hasComments = await evaluate("!!document.querySelector('[data-comment-form]')");
  if (out.hasComments) {
    out.commentCount = await evaluate(
      "document.querySelector('[data-comments-count]')?.textContent?.trim()",
    );
    out.commentItems = await evaluate("document.querySelectorAll('.comment-item').length");
    out.honeypot = await evaluate("!!document.querySelector('.comment-honeypot')");
  }

  // Stats badge should have painted real numbers from the API.
  out.statsTotal = await evaluate(
    "document.querySelector('[data-stat-total]')?.textContent?.trim() ?? null",
  );
  out.statsVisitors = await evaluate(
    "document.querySelector('[data-stat-visitors]')?.textContent?.trim() ?? null",
  );

  // Prev/next navigation links.
  out.prevNext = await evaluate(
    "document.querySelectorAll('nav[aria-label=\"Post navigation\"] a').length",
  );

  return out;
}

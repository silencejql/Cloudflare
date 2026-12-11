// Comment submission (real POST to /api/comments) and mobile nav toggle.
export default async function ({ evaluate, sleep, width }) {
  const out = { width };

  // --- mobile nav ----------------------------------------------------------
  out.mobileButton = await evaluate("!!document.querySelector('#nav-mobile-button')");
  if (out.mobileButton) {
    out.listHiddenBefore = await evaluate(
      "document.querySelector('#nav-mobile-list')?.classList.contains('invisible')",
    );
    await evaluate("document.querySelector('#nav-mobile-button').click(); true");
    await sleep(300);
    out.listHiddenAfter = await evaluate(
      "document.querySelector('#nav-mobile-list')?.classList.contains('invisible')",
    );
    out.ariaExpanded = await evaluate(
      "document.querySelector('#nav-mobile-button')?.getAttribute('aria-expanded')",
    );
    await evaluate("document.querySelector('#nav-mobile-button').click(); true");
    await sleep(300);
    out.listHiddenAgain = await evaluate(
      "document.querySelector('#nav-mobile-list')?.classList.contains('invisible')",
    );
  }

  // --- comment form --------------------------------------------------------
  out.hasForm = await evaluate("!!document.querySelector('[data-comment-form]')");
  if (out.hasForm) {
    const before = await evaluate(
      "document.querySelector('[data-comments-count]')?.textContent?.trim()",
    );
    out.countBefore = before;

    const stamp = '自动化测试 ' + new Date().toISOString().slice(11, 19);
    await evaluate(`
      (() => {
        const form = document.querySelector('[data-comment-form]');
        form.querySelector('input[name="author"]').value = 'smoke-test';
        form.querySelector('textarea[name="content"]').value = ${JSON.stringify(stamp)};
        form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        return true;
      })()
    `);
    await sleep(1800);

    out.countAfter = await evaluate(
      "document.querySelector('[data-comments-count]')?.textContent?.trim()",
    );
    out.items = await evaluate("document.querySelectorAll('.comment-item').length");
    out.lastItemText = await evaluate(
      "document.querySelector('.comment-item:last-child .comment-body')?.textContent?.trim() ?? null",
    );
    out.hint = await evaluate(
      "document.querySelector('[data-comment-hint]')?.textContent?.trim() ?? null",
    );
    out.formCleared = await evaluate(
      "document.querySelector('[data-comment-form] textarea[name=\"content\"]')?.value === ''",
    );

    // Honeypot must be rejected silently: fill it and expect no new item.
    const itemsBefore = await evaluate("document.querySelectorAll('.comment-item').length");
    await evaluate(`
      (() => {
        const form = document.querySelector('[data-comment-form]');
        form.querySelector('input[name="author"]').value = 'bot';
        form.querySelector('textarea[name="content"]').value = 'honeypot attempt';
        form.querySelector('input[name="website"]').value = 'http://spam.example';
        form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        return true;
      })()
    `);
    await sleep(1500);
    out.honeypotBlocked =
      (await evaluate("document.querySelectorAll('.comment-item').length")) === itemsBefore;
  }

  return out;
}

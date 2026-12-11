// Verify the password gate unlocks with the right password and that the
// scroll-up button appears while scrolling through a long article.
export default async function ({ evaluate, sleep }) {
  const out = {};

  // --- password gate -------------------------------------------------------
  out.hasGate = await evaluate("!!document.querySelector('[data-password-gate]')");
  if (out.hasGate) {
    const pwd = process.env.BLOG_TEST_PASSWORD || 'jql';
    await evaluate(`
      (() => {
        const input = document.querySelector('[data-password-form] input[name="password"]');
        input.value = ${JSON.stringify(pwd)};
        document.querySelector('[data-password-form]').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        return true;
      })()
    `);
    await sleep(400);
    out.unlocked = await evaluate("!document.querySelector('[data-encrypted-content]')?.hidden");
    out.gateHidden = await evaluate("document.querySelector('[data-password-gate]')?.hidden");
    out.sessionFlag = await evaluate("Object.keys(sessionStorage).filter(k => k.startsWith('blog-pw-')).length");

    // Reload: the session flag should keep it unlocked.
    await evaluate('location.reload(); true');
    await sleep(2500);
    out.unlockedAfterReload = await evaluate(
      "!document.querySelector('[data-encrypted-content]')?.hidden",
    );
  }

  // --- scroll-up button ----------------------------------------------------
  const samples = [];
  for (const frac of [0, 0.1, 0.25, 0.5, 0.9]) {
    await evaluate(`window.scrollTo(0, document.body.scrollHeight * ${frac}); true`);
    await sleep(600);
    samples.push({
      frac,
      hidden: await evaluate("document.querySelector('.scroll-up')?.hidden ?? null"),
      active: await evaluate("document.querySelector('.scroll-up')?.classList.contains('active') ?? null"),
    });
  }
  out.scrollButton = samples;

  return out;
}

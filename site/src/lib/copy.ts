/**
 * Copying to the clipboard: the async clipboard, else a hidden textarea
 * and execCommand (an insecure page, an embedded browser that refuses the
 * clipboard, or never answers it: after CLIPBOARD_WAIT_MS the copy goes the
 * other way while the click still counts). Reports whether the text got
 * there, so nothing says "Copied" when it didn't, and never throws.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    const wrote = navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => false);
    const late = new Promise<false>((done) => setTimeout(() => done(false), CLIPBOARD_WAIT_MS));
    if (await Promise.race([wrote, late])) return true;
  } catch {
    /* no async clipboard here: the selection-based copy */
  }
  return copyBySelection(text);
}

/** How long the async clipboard gets to answer before the selection-based copy takes over. */
const CLIPBOARD_WAIT_MS = 600;

/**
 * The selection-based copy: a hidden textarea where focus is (inside an
 * open dialog, so its focus rules leave it alone), selected and copied,
 * then focus goes back to what had it.
 */
function copyBySelection(text: string): boolean {
  const had = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const ta = document.createElement('textarea');
  try {
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.setAttribute('aria-hidden', 'true');
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '0';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    (had?.closest('[role="dialog"]') ?? document.body).appendChild(ta);
    ta.focus({ preventScroll: true });
    ta.select();
    ta.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    ta.remove();
    had?.focus({ preventScroll: true });
  }
}

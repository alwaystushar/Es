/**
 * Paste-friendly: returns visible English leftovers when locale is ar.
 * Used via browser CDP after setting localStorage.
 */
export function collectEnglishLeftovers() {
  const visible = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const t = (node.textContent || "").replace(/\s+/g, " ").trim();
    if (t.length < 4) continue;
    if (!/[A-Za-z]{3,}/.test(t)) continue;
    const el = node.parentElement;
    if (!el) continue;
    if (el.closest(".loc-en")) continue;
    if (el.closest('[aria-hidden="true"]')) continue;
    if (el.closest("script,style,noscript")) continue;
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") continue;
    if (
      /@|\.com|http|Next\.js|Dev Tools|Agent prompt|Upgrade|webpack|hydration|Call Stack|See more|Open issues|Collapse/i.test(
        t,
      )
    )
      continue;
    if (/INIFAC|IAF|Tregear|Grove|DETECON|Leadership Strategies|ISO|IQNET|BPMN|EPC|PDxel|CBPP|BPT|HRDF/i.test(t))
      continue;
    if (t === "EN" || t === "AR") continue;
    visible.push(t.slice(0, 140));
  }
  return [...new Set(visible)];
}

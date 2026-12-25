// Adds the few things CSS cannot do alone. Reads only what the page shows; sends nothing anywhere.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const set = (el, name, value) => { if (el && el.getAttribute(name) !== value) el.setAttribute(name, value); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const percent = text => { const m = text.replace(/,/g, "").match(/(\d+)\s*\/\s*(\d+)/); return m && +m[2] ? Math.min(100, m[1] / m[2] * 100) + "%" : "0%"; };
  const COLOURS = { Hubs: "#ffb400", Scripts: "#a8a8a8", Obfuscations: "#c73dc6" };
  let limits = [], seen = "", busy = false, timer = 0;

  function paint() {
    const shell = $(".lp-shell");
    document.body.classList.toggle("v3", !!shell);
    if (!shell) return;
    const page = $(".lp-work,.lp-keys");
    if (!page) return;
    const title = $(".lp-top h1", page)?.textContent.trim() || "", parent = $(".lp-parent", page)?.textContent.trim();
    set(page, "data-v3-crumb", "LuaProt  ›  " + (parent ? parent + "  › " : ""));
    set(page, "data-v3-title", title);
    const plan = $(".lp-profile small")?.textContent.trim();
    if (plan) set(page, "data-v3-plan", plan);

    const cards = $$(".lp-metrics > div");
    if (cards.length > 2) {
      const keys = $("strong", cards[1])?.textContent || "", cap = keys.match(/\/\s*([\d,]+)/);
      set($("small", cards[1]), "data-v3-note", `Plan allows ${cap && !$("svg", cards[1]) ? cap[1] : "∞"} keys.`);
      // The first span is the plain number; the others are the rolling digits.
      cards[2].style.setProperty("--p", percent($("strong > span", cards[2])?.textContent || ""));
    }
    for (const cell of $$(".lp-hub tbody td:nth-child(6)")) if (!cell.children.length) set(cell, "data-v3", cell.textContent.trim());
    if (page.dataset.page === "hubs") hubs(page);
    else { seen = ""; clearTimeout(timer); $$(".v3-stats").forEach(el => el.remove()); } // the site reuses the page element
  }

  // Plan limits on the Hubs page, read from the site's own "Hub statistics" window.
  function hubs(page) {
    draw(page);
    if (!$(".lp-hub", page) && !$('[aria-label="Hub statistics"]', page)) return;
    const now = $$(".lp-hub", page).length + ":" + $$(".lp-hub tbody tr", page).length;
    if (now === seen || busy) return;
    clearTimeout(timer);
    timer = setTimeout(() => peek(now), 700);
  }

  async function peek(now) {
    const button = $('[aria-label="Hub statistics"]');
    if (busy || !button) return;
    if ($("[role=dialog],[role=menu],[role=listbox]") || document.activeElement?.matches("input,textarea")) { timer = setTimeout(() => peek(now), 1500); return; }
    busy = true;
    const focused = document.activeElement;
    document.body.classList.add("v3-peek");
    try {
      button.click();
      let found = [];
      for (let i = 0; i < 40 && found.length < 3; i++) { await wait(75); found = $$(".lp-stats[role=dialog] h2:not([data-slot])").map(read).filter(Boolean); }
      if (found.length) limits = found;
      seen = now;
      $("[role=dialog] [data-slot=dialog-close]")?.click();
      for (let i = 0; i < 20 && $("[role=dialog]"); i++) await wait(50);
    } finally {
      document.body.classList.remove("v3-peek");
      busy = false;
      document.activeElement?.blur();
      if (focused && focused !== document.body) focused.focus({ preventScroll: true });
      paint();
    }
  }

  function read(heading) {
    let card = heading.parentElement;
    while (card && !$("p", card)) card = card.parentElement;
    const value = card && $$("div", card).find(d => !d.children.length && /^[\d,]+\s*\/\s*\S+$/.test(d.textContent.trim()));
    return value ? { name: heading.textContent.trim(), value: value.textContent.trim(), text: $("p", card).textContent.trim() } : null;
  }

  function draw(page) {
    if (!limits.length) return;
    const key = JSON.stringify(limits), old = $(".v3-stats", page), body = $(".lp-page", page);
    if (!body || old?.dataset.key === key) return;
    const box = document.createElement("div");
    box.className = "v3-stats"; box.dataset.key = key;
    for (const { name, value, text } of limits) {
      const card = document.createElement("div"); card.dataset.name = name;
      card.style.setProperty("--c", COLOURS[name] || "#a8a8a8"); card.style.setProperty("--p", percent(value));
      for (const [tag, content] of [["span", name], ["strong", value], ["p", text], ["hr", ""], ["i", ""]]) { const el = document.createElement(tag); el.textContent = content; card.append(el); }
      box.append(card);
    }
    old?.remove();
    body.prepend(box);
  }

  let queued = false;
  new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; paint(); }); })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
  paint();
})();

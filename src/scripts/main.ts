const root = document.documentElement;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const stackQuery = window.matchMedia("(min-width: 960px) and (min-height: 720px)");
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T & Element>(sel)) as T[];

/* ---------- Reveal on scroll ---------- */
const revealIO = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      el.classList.add("is-in");
      if (el.hasAttribute("data-card")) {
        window.setTimeout(() => el.classList.add("is-settled"), 1000);
      }
      if (el.querySelector("[data-count]")) countUp(el);
      revealIO.unobserve(el);
    }
  },
  { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
);
$$("[data-reveal], [data-card]").forEach((el) => revealIO.observe(el));

/* ---------- Count-up numbers ---------- */
function countUp(scope: Element) {
  scope.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    if (reduced || !target) return;
    const start = performance.now();
    const dur = 1400;
    const tick = (now: number) => {
      const t = clamp((now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = String(Math.round(target * eased)).padStart(String(target).length, "0");
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ---------- Scroll-linked effects ---------- */
const progressEls = {
  words: document.querySelector<HTMLElement>("[data-words]"),
  timeline: document.querySelector<HTMLElement>("[data-timeline]"),
  portrait: document.querySelector<HTMLElement>("[data-parallax]"),
};
const wordSpans = progressEls.words ? Array.from(progressEls.words.querySelectorAll<HTMLElement>(".w")) : [];
const cards = $$<HTMLElement>("[data-card]");
const nav = document.querySelector<HTMLElement>("[data-nav]");
let lastY = window.scrollY;

if (reduced) wordSpans.forEach((w) => w.classList.add("on"));

function onScroll() {
  const y = window.scrollY;
  const vh = window.innerHeight;
  const max = root.scrollHeight - vh;
  root.style.setProperty("--progress", String(max > 0 ? y / max : 0));

  // Nav hides on scroll down, returns on scroll up
  if (nav && !nav.classList.contains("is-open")) {
    nav.classList.toggle("is-hidden", y > lastY && y > 500);
  }
  lastY = y;

  if (reduced) return;

  // Statement lights up word by word
  if (progressEls.words && wordSpans.length) {
    const r = progressEls.words.getBoundingClientRect();
    const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3));
    const lit = Math.round(p * wordSpans.length);
    wordSpans.forEach((w, i) => w.classList.toggle("on", i < lit));
  }

  // Timeline line draws as you scroll
  if (progressEls.timeline) {
    const r = progressEls.timeline.getBoundingClientRect();
    progressEls.timeline.style.setProperty("--fill", String(clamp((vh * 0.65 - r.top) / r.height)));
  }

  // Gentle portrait parallax
  if (progressEls.portrait && y < vh * 1.2) {
    progressEls.portrait.style.translate = `0 ${y * 0.12}px`;
  }

  // Stacking project cards: shrink + dim the card being covered
  if (stackQuery.matches) {
    for (let i = 0; i < cards.length; i++) {
      const next = cards[i + 1];
      if (!next) {
        cards[i].style.setProperty("--p", "0");
        continue;
      }
      const r = cards[i].getBoundingClientRect();
      const nr = next.getBoundingClientRect();
      const p = clamp((r.bottom - nr.top) / r.height);
      cards[i].style.setProperty("--p", p.toFixed(3));
    }
  } else {
    cards.forEach((c) => c.style.setProperty("--p", "0"));
  }
}

let ticking = false;
const requestTick = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    onScroll();
    ticking = false;
  });
};
window.addEventListener("scroll", requestTick, { passive: true });
window.addEventListener("resize", requestTick);
onScroll();

/* ---------- Active nav link ---------- */
const navLinks = $$<HTMLAnchorElement>("[data-navlink]");
const sectionIO = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.id;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
    }
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
$$("main section[id]").forEach((s) => sectionIO.observe(s));

/* ---------- Mobile menu ---------- */
const burger = document.querySelector<HTMLButtonElement>("[data-burger]");
const setMenu = (open: boolean) => {
  nav?.classList.toggle("is-open", open);
  burger?.setAttribute("aria-expanded", String(open));
  burger?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};
burger?.addEventListener("click", () => setMenu(!nav?.classList.contains("is-open")));
document.querySelectorAll("[data-mobile] a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

/* ---------- Copy email ---------- */
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((btn) => {
  const label = btn.querySelector<HTMLElement>("[data-copy-label]");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? "");
      btn.classList.add("is-copied");
      if (label) label.textContent = "Copied!";
      window.setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = "Copy";
      }, 2000);
    } catch {
      window.location.href = `mailto:${btn.dataset.copy}`;
    }
  });
});

/* ---------- Pointer effects (desktop only) ---------- */
if (finePointer && !reduced) {
  // Cursor dot + soft glow that trails behind
  let mx = -999, my = -999, gx = -999, gy = -999;
  window.addEventListener(
    "pointermove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      root.style.setProperty("--cx", `${mx}px`);
      root.style.setProperty("--cy", `${my}px`);
    },
    { passive: true },
  );
  const glowLoop = () => {
    gx += (mx - gx) * 0.12;
    gy += (my - gy) * 0.12;
    root.style.setProperty("--gx", `${gx.toFixed(1)}px`);
    root.style.setProperty("--gy", `${gy.toFixed(1)}px`);
    requestAnimationFrame(glowLoop);
  };
  requestAnimationFrame(glowLoop);

  document.addEventListener("pointerover", (e) => {
    const interactive = (e.target as Element).closest("a, button");
    root.style.setProperty("--cs", interactive ? "3.2" : "1");
  });

  // Spotlight that follows the cursor on project cards
  $$<HTMLElement>("[data-spot]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Magnetic buttons
  $$<HTMLElement>("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.35;
      el.style.translate = `${x}px ${y}px`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transition = "translate 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.translate = "0 0";
      window.setTimeout(() => (el.style.transition = ""), 600);
    });
  });
}

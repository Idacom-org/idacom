const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Header: shadow once scrolled */
const header = $("#siteHeader");
const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Mobile menu */
const toggle = $<HTMLButtonElement>("#navToggle");
const setMenu = (open: boolean) => {
  document.body.classList.toggle("menu-open", open);
  document.body.classList.toggle("no-scroll", open);
  toggle?.setAttribute("aria-expanded", String(open));
  toggle?.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
};
toggle?.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
$$("#navMenu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
window.addEventListener("resize", () => window.innerWidth > 1024 && setMenu(false));

/* Dropdowns (click/keyboard; hover handled in CSS on desktop) */
const items = $$(".nav__item");
const closeAll = (except?: Element) =>
  items.forEach((i) => {
    if (i === except) return;
    i.classList.remove("is-open");
    $(".nav__trigger", i)?.setAttribute("aria-expanded", "false");
  });
items.forEach((item) => {
  const trigger = $<HTMLButtonElement>(".nav__trigger", item)!;
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = !item.classList.contains("is-open");
    closeAll(item);
    item.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
  });
});
document.addEventListener("click", (e) => {
  if (!(e.target as Element).closest(".nav__item")) closeAll();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeAll();
    setMenu(false);
  }
});

/* Reveal on scroll */
const reveals = $$(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  reveals.forEach((el) => io.observe(el));
} else reveals.forEach((el) => el.classList.add("is-in"));

/* Hero slideshow */
const slides = $$(".hero__slide");
const dots = $$(".hero__dot");
if (slides.length > 1 && !reducedMotion) {
  let i = 0;
  const show = (n: number) => {
    slides[i].classList.remove("is-active");
    dots[i]?.classList.remove("is-active");
    i = n % slides.length;
    slides[i].classList.add("is-active");
    // restart progress animation
    if (dots[i]) {
      void (dots[i] as HTMLElement).offsetWidth;
      dots[i].classList.add("is-active");
    }
  };
  let timer = window.setInterval(() => show(i + 1), 6000);
  dots.forEach((d, n) =>
    d.addEventListener("click", () => {
      clearInterval(timer);
      show(n);
      timer = window.setInterval(() => show(i + 1), 6000);
    })
  );
}

/* Animated counters */
const counters = $$("[data-count]");
if (counters.length && "IntersectionObserver" in window && !reducedMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target as HTMLElement;
      const target = Number(el.dataset.count);
      const from = el.dataset.from ? Number(el.dataset.from) : 0;
      const start = performance.now();
      const dur = 1600;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(from + (target - from) * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => io.observe(c));
}

/* YouTube facades: load the iframe only on click */
$$<HTMLButtonElement>(".video-embed[data-youtube]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.youtube!;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    iframe.title = btn.getAttribute("aria-label") || "Video";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    const wrap = document.createElement("div");
    wrap.className = "video-embed";
    wrap.appendChild(iframe);
    btn.replaceWith(wrap);
  });
});

/* Lightbox for any [data-lightbox] group */
const groups = new Map<string, HTMLElement[]>();
$$("[data-lightbox]").forEach((el) => {
  const g = el.dataset.lightbox!;
  if (!groups.has(g)) groups.set(g, []);
  groups.get(g)!.push(el);
});
if (groups.size) {
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Visor de imágenes");
  lb.innerHTML = `
    <img alt="" />
    <div class="lightbox__caption"><span></span><small></small></div>
    <button class="lightbox__btn lightbox__close" aria-label="Cerrar"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    <button class="lightbox__btn lightbox__prev" aria-label="Anterior"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button>
    <button class="lightbox__btn lightbox__next" aria-label="Siguiente"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>`;
  document.body.appendChild(lb);
  const img = $<HTMLImageElement>("img", lb)!;
  const cap = $("span", lb)!;
  const count = $("small", lb)!;
  let list: HTMLElement[] = [];
  let idx = 0;
  let lastFocus: HTMLElement | null = null;

  const render = () => {
    const el = list[idx];
    img.src = el.dataset.full || $<HTMLImageElement>("img", el)?.src || "";
    img.alt = el.dataset.caption || "";
    cap.textContent = el.dataset.caption || "";
    count.textContent = list.length > 1 ? `${idx + 1} / ${list.length}` : "";
    $$(".lightbox__prev, .lightbox__next", lb).forEach((b) => ((b as HTMLElement).hidden = list.length < 2));
  };
  const open = (g: string, el: HTMLElement) => {
    list = groups.get(g)!;
    idx = list.indexOf(el);
    lastFocus = el;
    render();
    lb.classList.add("is-open");
    document.body.classList.add("no-scroll");
    $<HTMLButtonElement>(".lightbox__close", lb)!.focus();
  };
  const close = () => {
    lb.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    lastFocus?.focus();
  };
  const step = (d: number) => {
    idx = (idx + d + list.length) % list.length;
    render();
  };
  groups.forEach((els, g) => els.forEach((el) => el.addEventListener("click", () => open(g, el))));
  $(".lightbox__close", lb)!.addEventListener("click", close);
  $(".lightbox__prev", lb)!.addEventListener("click", () => step(-1));
  $(".lightbox__next", lb)!.addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => e.target === lb && close());
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
}

/* Contact form → opens the visitor's email client with the message pre-filled */
const form = $<HTMLFormElement>("#contactForm");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = `${data.get("nombre")} ${data.get("apellido")}`.trim();
  const lines = [`Nombre: ${name}`, `Email: ${data.get("email")}`];
  if (data.get("telefono")) lines.push(`Teléfono: ${data.get("telefono")}`);
  lines.push("", String(data.get("mensaje") || ""));
  const body = lines.join("\n");
  const to = form.dataset.to!;
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(`Consulta desde la web — ${name}`)}&body=${encodeURIComponent(body)}`;
  $("#formStatus")?.classList.add("is-visible");
});

/* News search */
const search = $<HTMLInputElement>("#newsSearch");
if (search) {
  const cards = $$("[data-search]");
  const empty = $("#newsEmpty");
  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  search.addEventListener("input", () => {
    const q = norm(search.value.trim());
    let shown = 0;
    cards.forEach((c) => {
      const hit = !q || norm(c.dataset.search || "").includes(q);
      (c as HTMLElement).hidden = !hit;
      if (hit) shown++;
    });
    empty?.classList.toggle("is-visible", shown === 0);
  });
}

/* Share: copy link */
$$<HTMLButtonElement>("[data-copy-link]").forEach((b) =>
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      b.setAttribute("aria-label", "Enlace copiado");
      b.classList.add("is-copied");
    } catch {}
  })
);
$$<HTMLAnchorElement>("[data-share]").forEach((a) => {
  const url = encodeURIComponent(location.href);
  const text = encodeURIComponent(document.title);
  const map: Record<string, string> = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    x: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
  };
  a.href = map[a.dataset.share!] || "#";
});

/* Gallery chip-nav: highlight current album */
const chips = $$<HTMLAnchorElement>(".chip-nav a");
if (chips.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        chips.forEach((c) => c.classList.toggle("is-active", c.hash === `#${en.target.id}`));
        const active = chips.find((c) => c.hash === `#${en.target.id}`);
        active?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      }),
    { rootMargin: "-40% 0px -55% 0px" }
  );
  $$(".album").forEach((a) => io.observe(a));
}

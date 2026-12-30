(function () {
  "use strict";

  const C = window.SITE_CONTENT;
  const $ = (id) => document.getElementById(id);

  /* ---------- Settings: change these to calm down or strengthen effects ----------
     Speeds, colours and opacities are at the top of css/styles.css. Set a value
     to 0 here to switch that effect off. */
  const EFFECTS = {
    magnet: 0.18, // how far buttons follow the cursor (share of the distance)
    parallax: 14, // hero card movement, in px
    tilt: 7, // portrait tilt, in degrees
    spotlight: 0.12 // how quickly the cursor glow catches up (0–1)
  };

  // Extra interface text. Adding the same key to "ui" in content.js overrides it.
  const UI = {
    badge: "Open for HR Internship",
    comingSoon: "Coming soon",
    backToTop: "Back to top",
    ...C.ui
  };

  // Words in the About heading that get an animated underline.
  const HIGHLIGHTS = ["Organized", "communicative", "people operations"];

  const motionOk = matchMedia("(prefers-reduced-motion: no-preference)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- DOM helper ---------- */

  // el("p", { class: "x" }, "text", childNode, ...). Text is always inserted
  // as text nodes, so content.js can hold characters like & and < safely.
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value !== undefined && value !== null) node.setAttribute(key, value);
    }
    node.append(...children.filter((child) => child !== null && child !== undefined));
    return node;
  }

  // Only ever called with the fixed markup below, never with content.js text.
  function svg(className, viewBox, markup) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    node.setAttribute("class", className);
    node.setAttribute("viewBox", viewBox);
    node.setAttribute("aria-hidden", "true");
    node.innerHTML = markup;
    return node;
  }

  // Skill icons are picked by keyword; the first match wins.
  const ICONS = [
    [/document|archiv/i, '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M8 13h8"/>'],
    [/data|verif/i, '<path d="M4 6.5l1.5 1.5L8 5.5M4 12.5L5.5 14 8 11.5M4 18.5L5.5 20 8 17.5M12 7h8M12 13h8M12 19h8"/>'],
    [/office|excel/i, '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M9.5 9.5v10M9.5 14.5h11"/>'],
    [/google|workspace/i, '<path d="M7 18.5a4 4 0 0 1-.5-7.97 5.5 5.5 0 0 1 10.6-1.2A4.6 4.6 0 0 1 17 18.5z"/>'],
    [/canva|design/i, '<path d="M4 20l1-4.5L16 4.5a1.8 1.8 0 0 1 2.5 0l1 1a1.8 1.8 0 0 1 0 2.5L8.5 19z"/><path d="M14 6.5l3.5 3.5"/>'],
    [/communicat|coordinat/i, '<path d="M4 5h11a1.5 1.5 0 0 1 1.5 1.5V12a1.5 1.5 0 0 1-1.5 1.5H9L5.5 16.5v-3H4A1.5 1.5 0 0 1 2.5 12V6.5A1.5 1.5 0 0 1 4 5z"/><path d="M19.5 9.5A1.5 1.5 0 0 1 21.5 11v5a1.5 1.5 0 0 1-1.5 1.5h-1v2.5L16 17.5h-4"/>'],
    [/time|detail/i, '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>'],
    [/problem|solv/i, '<path d="M9 17.5h6M10 20.5h4M8.7 14.5a6 6 0 1 1 6.6 0c-.5.4-.8 1-.8 1.6V17h-5v-.9c0-.6-.3-1.2-.8-1.6z"/>'],
    [/./, '<path d="M12 4l2.2 5.8L20 12l-5.8 2.2L12 20l-2.2-5.8L4 12l5.8-2.2z"/>']
  ];
  const skillIcon = (name) =>
    svg("tile__icon", "0 0 24 24", ICONS.find(([pattern]) => pattern.test(name))[1]);

  // Wraps the HIGHLIGHTS words that occur in the text.
  function highlight(text) {
    const parts = text.split(new RegExp("(" + HIGHLIGHTS.join("|") + ")"));
    return parts.map((part, i) =>
      i % 2 ? el("span", { class: "mark", style: "--i:" + (i - 1) / 2 }, part) : part
    );
  }

  function externalLink(className, text, url) {
    return el(
      "a",
      { class: className, href: url, target: "_blank", rel: "noopener noreferrer" },
      text,
      el("span", { class: "visually-hidden" }, " " + C.ui.newTab)
    );
  }

  /* ---------- Rendering ---------- */

  // Sections that only have a label use that label as their heading.
  function sectionHead(id, data) {
    const head = el("div", { class: "section__head reveal" });
    if (data.heading) head.append(el("p", { class: "label" }, data.label));
    head.append(el("h2", { id: id + "-title" }, ...highlight(data.heading || data.label)));
    $(id).setAttribute("aria-labelledby", id + "-title");
    return head;
  }

  function mount(id, className, ...children) {
    $(id).append(el("div", { class: "wrap " + className }, ...children));
  }

  function renderHeader() {
    $("to-top").setAttribute("aria-label", UI.backToTop);
    $("skip-link").textContent = C.ui.skipLink;
    $("wordmark").textContent = C.name;
    $("site-nav-drawer").setAttribute("aria-label", C.ui.navLabel);
    $("nav-list").append(
      ...C.nav.map((item, i) =>
        el(
          "li",
          { style: "--i:" + i },
          el("a", { class: "drawer__link", href: "#" + item.id }, el("span", {}, item.label))
        )
      )
    );
  }

  function renderHome() {
    const d = C.home;
    mount(
      "home",
      "hero__inner",
      el(
        "div",
        { class: "hero__text" },
        el("p", { class: "label hero__eyebrow" }, d.eyebrow),
        el("h1", { id: "home-title" }, C.name),
        el("p", { class: "hero__value" }, d.valueProposition),
        el(
          "div",
          { class: "button-row" },
          el("a", { class: "button button--primary", href: "#contact" }, d.primaryButton),
          externalLink("button button--outline", d.secondaryButton, C.contact.linkedin.url)
        )
      ),
      crest(d.eyebrow)
    );
    $("home").setAttribute("aria-labelledby", "home-title");
  }

  // The hero's right side: a monogram card, a turning seal and the status badge.
  function crest(sealText) {
    const seal = svg(
      "crest__seal",
      "0 0 200 200",
      '<defs><path id="seal-path" d="M100 12a88 88 0 1 1-.01 0"/></defs>' +
        '<g class="crest__turn"><text textLength="545"><textPath href="#seal-path"></textPath></text></g>' +
        '<circle cx="100" cy="100" r="76"/><circle cx="100" cy="100" r="71"/>'
    );
    const phrase = sealText + " · ";
    const repeats = Math.max(1, Math.round(58 / phrase.length));
    seal.querySelector("textPath").textContent = phrase.repeat(repeats).trimEnd();

    const initials = C.name.split(/\s+/).map((word) => word[0]).join("");
    return el(
      "div",
      { class: "crest", id: "crest" },
      el("div", { class: "crest__sheet", "aria-hidden": "true" }),
      el(
        "div",
        { class: "crest__card", "aria-hidden": "true" },
        el("div", { class: "crest__emblem" }, seal, el("span", { class: "crest__initials" }, initials)),
        el("p", { class: "crest__foot label" }, C.contact.location.text)
      ),
      el(
        "p",
        { class: "crest__badge" },
        el("span", {}, el("i", { class: "pulse", "aria-hidden": "true" }), UI.badge)
      )
    );
  }

  function portrait(photo) {
    const figure = el("div", { class: "portrait" });
    const img = el("img", { alt: photo.alt, width: 600, height: 600, decoding: "async" });
    img.addEventListener("error", () => {
      const icon = el("span", { class: "portrait__icon", "aria-hidden": "true" });
      figure.classList.add("portrait--empty");
      figure.replaceChildren(icon, el("span", {}, photo.placeholder));
    });
    img.src = photo.src;
    figure.append(img);
    return el("div", { class: "portrait-frame reveal", id: "portrait" }, figure);
  }

  function renderAbout() {
    const d = C.about;
    const text = el("div", { class: "about__text" }, sectionHead("about", d));
    text.append(
      el("div", { class: "prose reveal" }, ...d.paragraphs.map((p) => el("p", {}, p)))
    );
    mount("about", "about", text, portrait(d.photo));
  }

  function renderExperience() {
    const d = C.experience;
    const list = el("ol", { class: "entries", id: "timeline" });
    for (const item of d.items) {
      const details = el("dl", { class: "entry__details" });
      for (const key of ["context", "action", "outcome"]) {
        if (!item[key]) continue;
        details.append(
          el("div", {}, el("dt", { class: "label" }, C.ui[key]), el("dd", {}, item[key]))
        );
      }
      list.append(
        el(
          "li",
          { class: "entry" },
          el(
            "div",
            { class: "entry__card card reveal" },
            el(
              "div",
              { class: "entry__side" },
              el("p", { class: "meta" }, item.period),
              el("h3", {}, item.role)
            ),
            el(
              "div",
              { class: "entry__main" },
              el("p", { class: "entry__org" }, item.organization),
              details
            )
          )
        )
      );
    }
    mount("experience", "", sectionHead("experience", d), list);
  }

  function renderSkills() {
    const d = C.skills;
    const groups = d.groups.map((group) =>
      el(
        "div",
        {},
        el("h3", { class: "reveal" }, group.title),
        el(
          "ul",
          { class: "tiles" },
          ...group.items.map((skill) =>
            el("li", { class: "tile card reveal" }, skillIcon(skill), el("span", {}, skill))
          )
        )
      )
    );
    mount("skills", "split", sectionHead("skills", d), el("div", { class: "skills" }, ...groups));
  }

  // Education, projects, certifications and insights share one row format.
  function renderRows(id) {
    const d = C[id];
    let body;
    if (d.items.length) {
      body = el("ul", { class: "rows" });
      for (const item of d.items) {
        const meta = [item.period, item.location].filter(Boolean);
        body.append(
          el(
            "li",
            { class: "row card reveal" },
            el(
              "div",
              {},
              el("h3", {}, item.title),
              item.organization ? el("p", {}, item.organization) : null,
              item.description ? el("p", { class: "row__text" }, item.description) : null,
              item.link ? externalLink("text-link", item.link.label, item.link.url) : null
            ),
            meta.length
              ? el("div", { class: "row__meta meta" }, ...meta.map((m) => el("p", {}, m)))
              : null
          )
        );
      }
    } else {
      body = el(
        "div",
        { class: "slot reveal" },
        el("p", { class: "slot__value" }, d.placeholder),
        el("p", { class: "slot__label label" }, UI.comingSoon)
      );
    }
    mount(id, "split", sectionHead(id, d), body);
  }

  function renderContact() {
    const d = C.contact;

    const copyButton = el("button", { class: "copy", type: "button" }, C.ui.copyEmail);
    const emailLink = el(
      "a",
      { class: "text-link", href: "mailto:" + d.email.address },
      d.email.address
    );
    setupCopy(copyButton, emailLink, d.email.address);

    const row = (label, ...value) =>
      el("div", {}, el("dt", { class: "label" }, label), el("dd", {}, ...value));

    const cvLink = el(
      "a",
      { class: "button button--primary", href: d.cv.file, download: "" },
      d.cv.button
    );
    const cv = el("div", { class: "contact__cv" }, cvLink);
    checkCv(cv, cvLink, d.cv);

    const head = sectionHead("contact", d);
    head.append(el("p", { class: "contact__intro" }, d.intro));

    head.classList.remove("reveal");
    const card = el(
      "div",
      { class: "contact__card reveal" },
      head,
      el(
        "div",
        { class: "contact__body" },
        el(
          "dl",
          { class: "contact__list" },
          row(d.email.label, emailLink, copyButton),
          row(d.linkedin.label, externalLink("text-link", d.linkedin.text, d.linkedin.url)),
          row(d.location.label, d.location.text)
        ),
        cv
      )
    );
    mount("contact", "", card);

    $("footer").append(
      el(
        "div",
        { class: "wrap footer__inner" },
        el("p", {}, C.footer.copyright),
        el("p", {}, C.footer.location)
      )
    );
  }

  /* ---------- Contact behaviour ---------- */

  // Until the PDF is uploaded, replace the button with a note instead of
  // sending recruiters to a 404. Browsers block this check on file://, so
  // there the button simply stays.
  function checkCv(container, link, cv) {
    if (!location.protocol.startsWith("http")) return;
    fetch(cv.file, { method: "HEAD" })
      .then((res) => {
        if (res.status !== 404) return;
        const disabled = el(
          "span",
          { class: "button button--disabled", role: "link", "aria-disabled": "true" },
          cv.button
        );
        link.replaceWith(disabled);
        container.append(el("p", { class: "meta" }, cv.missingNote));
      })
      .catch(() => {});
  }

  let toastTimer;
  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 3200);
  }

  function setupCopy(button, emailLink, address) {
    function selectAddress() {
      const range = document.createRange();
      range.selectNodeContents(emailLink);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }

    async function copy() {
      try {
        await navigator.clipboard.writeText(address);
        return true;
      } catch {
        // Clipboard API unavailable or blocked: use the selection instead, and
        // leave the address selected if that fails too.
        selectAddress();
        const done = document.execCommand("copy");
        if (done) getSelection().removeAllRanges();
        return done;
      }
    }

    button.addEventListener("click", async () => {
      showToast((await copy()) ? C.ui.copied + ": " + address : C.ui.copyFailed);
    });
  }

  /* ---------- Navigation drawer ---------- */

  function setupMenu() {
    const root = document.documentElement;
    const toggle = $("menu-toggle");
    const drawer = $("site-nav-drawer");
    const outside = [$("skip-link"), $("header-bar"), $("main"), $("footer"), $("to-top")];
    const isOpen = () => root.classList.contains("menu-open");

    function setOpen(open) {
      if (open) {
        // Reserve the scrollbar's width so the page does not shift when locked.
        root.style.setProperty("--scrollbar", innerWidth - root.clientWidth + "px");
      }
      root.classList.toggle("menu-open", open);
      drawer.inert = !open;
      outside.forEach((node) => (node.inert = open));
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? C.ui.closeMenu : C.ui.openMenu);
      $("menu-toggle-text").textContent = open ? C.ui.close : C.ui.menu;
    }

    function close() {
      if (!isOpen()) return;
      setOpen(false);
      toggle.focus({ preventScroll: true });
    }

    setOpen(false);

    toggle.addEventListener("click", () => {
      if (isOpen()) return close();
      setOpen(true);
      drawer.querySelector("a").focus({ preventScroll: true });
    });

    // The page is unlocked here before the browser follows the #anchor.
    drawer.addEventListener("click", (event) => {
      if (event.target.closest("a")) close();
    });
    $("backdrop").addEventListener("click", close);

    document.addEventListener("keydown", (event) => {
      if (!isOpen()) return;
      if (event.key === "Escape") return close();
      if (event.key !== "Tab") return;

      // Focus trap: the toggle (now the close button) plus the drawer links.
      const stops = [toggle, ...drawer.querySelectorAll("a")];
      const edge = event.shiftKey ? stops[0] : stops[stops.length - 1];
      if (document.activeElement === edge || !stops.includes(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
      }
    });
  }

  /* ---------- Scroll behaviour ---------- */

  function setupActiveNav() {
    const links = new Map(
      [...document.querySelectorAll(".drawer__link")].map((a) => [a.hash.slice(1), a])
    );
    const visible = new Set();
    let atBottom = false;

    function update() {
      const ids = C.nav.map((item) => item.id);
      const current = atBottom ? ids[ids.length - 1] : ids.find((id) => visible.has(id));
      if (!current) return;
      links.forEach((link, id) => {
        if (id === current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }

    // A section is "current" while it crosses a thin line 25% down the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible[e.isIntersecting ? "add" : "delete"](e.target.id));
        update();
      },
      { rootMargin: "-25% 0px -74% 0px" }
    );
    links.forEach((_, id) => observer.observe($(id)));

    // On tall screens the last section may never reach that line.
    new IntersectionObserver(
      ([entry]) => {
        atBottom = entry.isIntersecting;
        update();
      },
      { threshold: 0.9 }
    ).observe($("footer"));
  }

  function setupReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((node) => {
      // Siblings arrive one after another.
      const siblings = [...node.parentElement.children].filter((n) => n.matches(".reveal"));
      node.style.setProperty("--i", Math.min(siblings.indexOf(node), 5));
      observer.observe(node);
    });
  }

  // Everything tied to the scroll position, updated at most once per frame.
  function setupScrollEffects() {
    const root = document.documentElement;
    const timeline = $("timeline");
    const entries = [...timeline.children];
    let queued = false;

    function update() {
      queued = false;
      const max = root.scrollHeight - innerHeight;
      const page = max > 0 ? Math.min(scrollY / max, 1) : 0;
      root.style.setProperty("--page", page.toFixed(4));
      $("header-bar").classList.toggle("is-scrolled", scrollY > 8);
      $("to-top").classList.toggle("is-shown", scrollY > innerHeight * 0.9);

      // The line is drawn down to a point 65% of the way down the screen.
      const pen = innerHeight * 0.65;
      const box = timeline.getBoundingClientRect();
      const drawn = Math.min(Math.max((pen - box.top) / box.height, 0), 1);
      timeline.style.setProperty("--drawn", drawn.toFixed(4));
      entries.forEach((entry) =>
        entry.classList.toggle("is-lit", entry.getBoundingClientRect().top + 40 < pen)
      );
    }
    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }

    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    update();
  }

  /* ---------- Pointer effects (mouse only, off with reduced motion) ---------- */

  function setupPointerEffects() {
    if (!finePointer || !motionOk) return;

    // Cursor position inside an element, from -0.5 to 0.5 on each axis.
    const within = (node, event) => {
      const box = node.getBoundingClientRect();
      return [
        (event.clientX - box.left) / box.width - 0.5,
        (event.clientY - box.top) / box.height - 0.5
      ];
    };
    const setVars = (node, names, values) =>
      names.forEach((name, i) => node.style.setProperty(name, values[i]));

    if (EFFECTS.magnet) {
      document.querySelectorAll(".button, .copy").forEach((button) => {
        button.addEventListener("pointermove", (event) => {
          setVars(button, ["--mx", "--my"], [
            event.offsetX * EFFECTS.magnet - (button.offsetWidth / 2) * EFFECTS.magnet + "px",
            event.offsetY * EFFECTS.magnet - (button.offsetHeight / 2) * EFFECTS.magnet + "px"
          ]);
        });
        button.addEventListener("pointerleave", () =>
          setVars(button, ["--mx", "--my"], ["0px", "0px"])
        );
      });
    }

    if (EFFECTS.parallax) {
      const hero = $("home");
      const reset = () => setVars($("crest"), ["--px", "--py"], ["0px", "0px"]);
      hero.addEventListener("pointermove", (event) => {
        const move = within(hero, event).map((v) => (v * 2 * EFFECTS.parallax).toFixed(1) + "px");
        setVars($("crest"), ["--px", "--py"], move);
      });
      hero.addEventListener("pointerleave", reset);
    }

    if (EFFECTS.tilt) {
      const frame = $("portrait");
      frame.addEventListener("pointermove", (event) => {
        const [x, y] = within(frame, event);
        setVars(frame, ["--rx", "--ry"], [
          (-y * 2 * EFFECTS.tilt).toFixed(1) + "deg",
          (x * 2 * EFFECTS.tilt).toFixed(1) + "deg"
        ]);
      });
      frame.addEventListener("pointerleave", () =>
        setVars(frame, ["--rx", "--ry"], ["0deg", "0deg"])
      );
    }

    if (EFFECTS.spotlight) {
      const glow = $("spotlight");
      let target = null;
      let at = null;
      let running = false;

      // Runs only while the glow is still catching up with the cursor.
      function follow() {
        at = at.map((v, i) => v + (target[i] - v) * EFFECTS.spotlight);
        glow.style.transform = "translate(" + at[0].toFixed(1) + "px," + at[1].toFixed(1) + "px)";
        running = at.some((v, i) => Math.abs(target[i] - v) > 0.5);
        if (running) requestAnimationFrame(follow);
      }
      addEventListener("pointermove", (event) => {
        target = [event.clientX, event.clientY];
        at = at || target;
        glow.classList.add("is-on");
        if (!running) {
          running = true;
          requestAnimationFrame(follow);
        }
      }, { passive: true });
      document.documentElement.addEventListener("pointerleave", () => glow.classList.remove("is-on"));
    }
  }

  /* ---------- Start ---------- */

  renderHeader();
  renderHome();
  renderAbout();
  renderExperience();
  renderSkills();
  ["education", "projects", "certifications", "insights"].forEach(renderRows);
  renderContact();

  setupMenu();
  setupScrollEffects();
  setupActiveNav();
  setupReveal();
  setupPointerEffects();
})();

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { About, Education, Embed, Experience, Hero, Highlights, Now, References, Skills, Writing } from "./ContentSections.jsx";
import { Certificates, Contact, Projects } from "./WorkSections.jsx";
import CommandPalette from "./CommandPalette.jsx";
import PageSpotlight from "./PageSpotlight.jsx";
import { copyText, externalLinkProps, Icon, SocialLinks } from "./shared.jsx";

const modes = ["light", "dark"];
const palettes = ["slate", "forest", "sunset", "violet", "rose", "ocean", "mono"];
const layouts = { soft: "Soft (rounded)", flat: "Flat (editorial)" };
const sectionBodies = {
  about: About, now: Now, stats: Highlights, experience: Experience, education: Education,
  skills: Skills, projects: Projects, certificates: Certificates, writing: Writing, testimonials: References,
  contact: Contact,
};

function readPreference(key) {
  try { return localStorage.getItem(key); }
  catch { return null; }
}

function savePreference(key, value) {
  try { localStorage.setItem(key, value); }
  catch { /* Preferences still apply for the current visit. */ }
}

function firstSupported(key, configured, supported, fallback) {
  return [readPreference(key), configured].find((option) => supported.includes(option)) ?? fallback;
}

function capitalize(value) {
  return value[0].toUpperCase() + value.slice(1);
}

function focusSection(target) {
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

function scrollToTop() {
  window.scrollTo({ top: 0 });
}

function usePageScroll(main, progress) {
  const [scroll, setScroll] = useState({ stuck: false, pastHero: false, active: null });

  useEffect(() => {
    const content = main.current;
    const sections = [...content.querySelectorAll(".section[id]")];
    const reveals = [...content.querySelectorAll(".reveal")];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let observer;
    if (reducedMotion || !window.IntersectionObserver) {
      reveals.forEach((element) => element.classList.add("is-visible"));
    } else {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      reveals.forEach((element) => observer.observe(element));
    }

    let frame = 0;
    function updateScroll() {
      const y = window.scrollY;
      const root = document.documentElement;
      const distance = root.scrollHeight - root.clientHeight;
      const completion = distance > 0 ? Math.max(0, Math.min(1, y / distance)) : 0;
      const middle = window.innerHeight * 0.48;
      const active = sections.find((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top <= middle && rect.bottom > middle;
      })?.id ?? (completion >= 0.999 ? sections.at(-1)?.id : null);

      progress.current.style.transform = "scaleX(" + completion + ")";
      setScroll((previous) => {
        const stuck = y > 8;
        const pastHero = y > 600;
        return previous.stuck === stuck && previous.pastHero === pastHero && previous.active === active
          ? previous : { stuck, pastHero, active };
      });
      frame = 0;
    }
    function queueUpdate() {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    }

    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
    const resizeObserver = window.ResizeObserver ? new ResizeObserver(queueUpdate) : null;
    resizeObserver?.observe(content);
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    updateScroll();

    return () => {
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
      cancelAnimationFrame(frame);
    };
  }, [main, progress]);

  return scroll;
}

function Section({ section, site, onNotice }) {
  const { id, nav } = section;
  const data = site[id];
  const Body = Object.hasOwn(sectionBodies, id) ? sectionBodies[id] : Embed;

  return (
    <section className="section" id={id} aria-labelledby={id + "-title"}>
      <div className="container">
        <header className="section__head reveal">
          <div className="section__divider">
            <span className="em-dash" aria-hidden="true">—</span>
            <h2 className="section__title" id={id + "-title"}>{nav}</h2>
          </div>
          {data.intro && <p className="section__intro">{data.intro}</p>}
        </header>
        <Body site={site} data={data} onNotice={onNotice} />
      </div>
    </section>
  );
}

function SetupGuide({ community, palette, layout, onPalette, onLayout, onDismiss }) {
  return (
    <div className="container">
      <aside className="guide" id="start-guide" aria-labelledby="guide-title">
        <button className="guide__close" type="button" aria-label="Hide this getting-started note" onClick={onDismiss}>
          <Icon name="close" />
        </button>
        <h2 className="guide__title" id="guide-title">Make this portfolio yours</h2>
        <ol className="guide__steps">
          <li>Open <code>src/config.js</code> in VS Code.</li>
          <li>Edit your name, tagline, photo, projects, and email.</li>
          <li>Save to preview your changes.</li>
        </ol>
        <div className="guide__colours">
          <span className="guide__colours-label">Accent colour</span>
          <div className="guide__swatches">
            {palettes.map((choice) => (
              <button key={choice} type="button" aria-pressed={choice === palette}
                className={"guide__swatch" + (choice === palette ? " is-active" : "")}
                onClick={() => onPalette(choice)}>
                <span className={"guide__swatch-dot guide__swatch-dot--" + choice} />
                {capitalize(choice)}
              </button>
            ))}
          </div>
        </div>
        <div className="guide__colours">
          <span className="guide__colours-label">Layout style</span>
          <div className="guide__swatches">
            {Object.keys(layouts).map((choice) => (
              <button key={choice} type="button" aria-pressed={choice === layout}
                className={"guide__swatch" + (choice === layout ? " is-active" : "")}
                onClick={() => onLayout(choice)}>{capitalize(choice)}</button>
            ))}
          </div>
        </div>
        <p className="guide__hint">
          To keep a look for all visitors, set <code>theme.palette</code> and <code>theme.style</code> in <code>src/config.js</code>.
        </p>
        {community?.show !== false && community?.url && (
          <a className="guide__community" href={community.url} {...externalLinkProps(community.url)}>
            {community.label ?? "Portfolio community"} <Icon name="arrow-right" />
          </a>
        )}
        <p className="guide__foot">Set <code>guide.show</code> to <code>false</code> when your portfolio is ready.</p>
      </aside>
    </div>
  );
}

function Footer({ site }) {
  const { tagline, repo, showCredit } = site.footer ?? {};
  const email = site.contact?.email;

  return (
    <footer id="site-footer" className="footer">
      <div className="container footer__inner">
        {tagline && <p className="footer__tagline">{tagline}</p>}
        {email && <a className="btn btn--ghost btn--small" href={"mailto:" + email}><Icon name="mail" />{email}</a>}
        <div className="footer__social"><SocialLinks site={site} /></div>
        {repo?.url && (
          <a className="footer__repo" href={repo.url} {...externalLinkProps(repo.url)}>
            <Icon name="github" />{repo.label || "GitHub"}
          </a>
        )}
        {showCredit !== false && (
          <p className="footer__credit">
            Built with the <a href="https://github.com/Christian-Y-Wu/portfolio-starter-kit" target="_blank" rel="noopener noreferrer">Starter</a> portfolio template.
          </p>
        )}
      </div>
    </footer>
  );
}

function buildActions(site, sections, { jumpTo, toggleTheme, choosePalette, chooseLayout, notify }) {
  const actions = sections.map(({ id, nav }) => ({
    group: "Go to", label: nav, icon: "arrow-right", keywords: id + " jump section", run: () => jumpTo(id),
  }));
  actions.push(
    { group: "Go to", label: "Top of page", icon: "arrow-up", keywords: "home hero", run: scrollToTop },
    { group: "Theme", label: "Toggle light / dark mode", icon: "moon", keywords: "night day", run: toggleTheme },
    ...palettes.map((choice) => ({
      group: "Theme", label: "Accent colour · " + capitalize(choice), icon: "palette", keywords: "color palette",
      run() { choosePalette(choice); notify("Accent colour: " + capitalize(choice)); },
    })),
    ...Object.entries(layouts).map(([choice, label]) => ({
      group: "Theme", label: "Layout style · " + label, icon: "palette", keywords: "view look layout",
      run() { chooseLayout(choice); notify("Layout style: " + label); },
    })),
  );

  const cv = site.hero?.cv;
  if (cv?.show && cv.file) {
    actions.push({
      group: "Actions", label: cv.label || "Download CV", icon: "download", keywords: "resume pdf",
      run() {
        const link = document.createElement("a");
        link.href = cv.file;
        link.download = "";
        link.click();
      },
    });
  }

  const email = site.contact?.email;
  if (email) {
    actions.push(
      {
        group: "Actions", label: "Copy email address", icon: "copy", keywords: email,
        async run() {
          try {
            await copyText(email);
            notify("Email address copied");
          } catch {
            notify(email);
          }
        },
      },
      {
        group: "Actions", label: "Send an email", icon: "mail", keywords: "contact " + email,
        run() { window.location.href = "mailto:" + email; },
      },
    );
  }

  for (const link of site.social ?? []) {
    if (/^https?:\/\//i.test(link.url)) {
      actions.push({
        group: "Links", label: "Open " + (link.label || link.icon), icon: link.icon, keywords: "social",
        run() { window.open(link.url, "_blank", "noopener,noreferrer"); },
      });
    }
  }
  return actions;
}

export default function App({ site }) {
  const { nav, theme } = site;
  const media = "(prefers-color-scheme: dark)";
  const [mode, setMode] = useState(() => firstSupported(
    "theme", theme?.defaultMode, modes, window.matchMedia(media).matches ? "dark" : "light",
  ));
  const [palette, setPalette] = useState(() => firstSupported("palette", theme?.palette, palettes, "slate"));
  const [layout, setLayout] = useState(() => firstSupported("style", theme?.style, Object.keys(layouts), "soft"));
  const [dismissed, setDismissed] = useState(() => Boolean(readPreference("guideDismissed")));
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const timeout = useRef(0);
  const main = useRef(null);
  const progress = useRef(null);
  const scroll = usePageScroll(main, progress);

  const sections = (site.sections ?? []).filter(({ id, show }) =>
    show && site[id] && (Object.hasOwn(sectionBodies, id) || typeof site[id].html === "string"),
  );

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.dataset.palette = palette;
    root.dataset.style = layout;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mode === "dark" ? "#0b1120" : "#ffffff");
  }, [mode, palette, layout]);

  useEffect(() => {
    const setting = window.matchMedia(media);
    function update(event) {
      if (!modes.includes(readPreference("theme")) && !modes.includes(theme?.defaultMode)) {
        setMode(event.matches ? "dark" : "light");
      }
    }
    setting.addEventListener("change", update);
    return () => {
      setting.removeEventListener("change", update);
      clearTimeout(timeout.current);
    };
  }, [theme?.defaultMode]);

  function toggleTheme() {
    const next = mode === "light" ? "dark" : "light";
    setMode(next);
    savePreference("theme", next);
  }

  function choosePalette(choice) {
    setPalette(choice);
    savePreference("palette", choice);
  }

  function chooseLayout(choice) {
    setLayout(choice);
    savePreference("style", choice);
  }

  function jumpTo(id) {
    const destination = document.getElementById(id);
    if (!destination) return;
    setMenuOpen(false);
    destination.scrollIntoView({ block: "start" });
    if (window.location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
    focusSection(destination);
  }

  function navigatePage(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('a[href^="#"]');
    const id = link?.getAttribute("href").slice(1);
    if (!id || !document.getElementById(id)) return;
    event.preventDefault();
    jumpTo(id);
  }

  function notify(message) {
    clearTimeout(timeout.current);
    setToast(message);
    timeout.current = setTimeout(() => setToast(""), 2400);
  }

  const actions = buildActions(site, sections, { jumpTo, toggleTheme, choosePalette, chooseLayout, notify });
  const dark = mode === "dark";

  return (
    <div onClick={navigatePage}>
      <PageSpotlight />
      <a className="skip-link" href="#content">Skip to content</a>
      <div className="scroll-progress" id="scroll-progress" ref={progress} aria-hidden="true" />
      <header id="navbar" className={"navbar" + (scroll.stuck ? " is-stuck" : "")} aria-label="Primary">
        <div className="navbar__inner">
          <a className="navbar__brand" href="#top">{nav?.brand || site.hero?.name}</a>
          <nav aria-label="Sections">
            <ul className={"navbar__links" + (menuOpen ? " is-open" : "")} id="nav-links">
              {sections.map(({ id, nav: label }) => (
                <li key={id}>
                  <a href={"#" + id} className={"navbar__link" + (scroll.active === id ? " is-active" : "")}
                    aria-current={scroll.active === id ? "location" : undefined}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="navbar__actions">
            {nav?.commandPalette !== false && <CommandPalette actions={actions} />}
            <button className="icon-btn nav-toggle" id="nav-toggle" type="button"
              aria-controls="nav-links" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(!menuOpen)}>
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
            {nav?.showThemeToggle !== false && (
              <button className="icon-btn theme-toggle" id="theme-toggle" type="button"
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme}>
                <Icon name={dark ? "sun" : "moon"} />
              </button>
            )}
          </div>
        </div>
      </header>
      {nav?.showDotRail && (
        <nav className="dot-rail" id="dot-rail" aria-label="Section navigation">
          {sections.map(({ id, nav: label }) => (
            <a key={id} href={"#" + id} aria-label={label}
              className={scroll.active === id ? "is-active" : undefined}
              aria-current={scroll.active === id ? "location" : undefined}>
              <span className="dot-rail__label">{label}</span>
            </a>
          ))}
        </nav>
      )}
      <main id="content" ref={main}>
        {site.guide && site.guide.show !== false && !dismissed && (
          <SetupGuide community={site.community} palette={palette} layout={layout}
            onPalette={choosePalette} onLayout={chooseLayout}
            onDismiss={() => { setDismissed(true); savePreference("guideDismissed", "1"); }} />
        )}
        <Hero site={site} />
        {sections.map((section) => <Section key={section.id} section={section} site={site} onNotice={notify} />)}
      </main>
      <Footer site={site} />
      <button id="back-to-top" className={"back-to-top" + (scroll.pastHero ? " is-visible" : "")}
        type="button" aria-label="Back to top" tabIndex={scroll.pastHero ? 0 : -1} onClick={scrollToTop}>
        <Icon name="arrow-up" />
      </button>
      <div className={"toast" + (toast ? " is-visible" : "")} role="status" aria-live="polite">
        {toast && <><Icon name="check" /><span>{toast}</span></>}
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { copyText, externalLinkProps, Icon, SocialLinks } from "./shared.jsx";

function tagKey(tag) {
  return String(tag).toLowerCase();
}

function ProjectCard({ project, visible, animate }) {
  const { image } = project;
  const tags = project.tags ?? [];
  const links = (project.links ?? []).filter((link) => link.url);
  const classes = ["project"];
  if (project.featured) classes.push("project--featured");
  if (animate && visible) classes.push("filter-in");

  return (
    <article className={classes.join(" ")} hidden={!visible}>
      {image && (
        <div className="project__media">
          <img src={image} alt={project.title + " preview"} loading="lazy" />
        </div>
      )}
      <div className="project__body">
        <h3 className="project__title">{project.title}</h3>
        <p className="project__desc">{project.description}</p>
        {tags.length > 0 && (
          <div className="project__tags">
            {tags.map((tag, index) => <span className="tag" key={index}>{tag}</span>)}
          </div>
        )}
        {links.length > 0 && (
          <div className="project__links">
            {links.map((link, index) => (
              <a
                className="btn btn--ghost btn--small"
                href={link.url}
                key={index}
                {...externalLinkProps(link.url)}
              >
                {link.label}
                <Icon name={link.type === "source" ? "github" : "external-link"} />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects({ site }) {
  const [filter, setFilter] = useState(null);
  const [hasFiltered, setHasFiltered] = useState(false);
  const projects = site.projects;
  if (!projects) return null;

  const items = projects.items ?? [];
  const tags = new Map();
  for (const project of items) {
    for (const tag of project.tags ?? []) {
      const key = tagKey(tag);
      if (!tags.has(key)) tags.set(key, tag);
    }
  }

  const showFilters = projects.filters !== false && tags.size > 1;
  const activeFilter = showFilters && tags.has(filter) ? filter : null;

  function selectFilter(key) {
    setHasFiltered(true);
    setFilter(key);
  }

  return (
    <>
      {showFilters && (
        <div className="projects__filters reveal" role="group" aria-label="Filter projects by tag">
          {[[null, "All"], ...tags].map(([key, label]) => (
            <button
              className={key === activeFilter ? "filter-btn is-active" : "filter-btn"}
              type="button"
              key={key === null ? "all-projects" : "tag-" + key}
              aria-pressed={key === activeFilter}
              onClick={() => selectFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="projects__grid reveal">
        {items.map((project, index) => (
          <ProjectCard
            key={index}
            project={project}
            animate={hasFiltered}
            visible={activeFilter === null || (project.tags ?? []).some((tag) => tagKey(tag) === activeFilter)}
          />
        ))}
      </div>
    </>
  );
}

export function Certificates({ site }) {
  const items = site.certificates?.items ?? [];
  return (
    <ul className="certificates__grid reveal" role="list">
      {items.map(({ title, issuer, date, description, url }, index) => (
        <li className="certificate" key={index}>
          <span className="certificate__icon"><Icon name="graduation" /></span>
          <div className="certificate__body">
            <h3 className="certificate__title">{title}</h3>
            {(issuer || date) && (
              <p className="certificate__meta">
                {issuer && <span>{issuer}</span>}
                {date && <span>{date}</span>}
              </p>
            )}
            {description && <p className="certificate__description">{description}</p>}
            {url && (
              <a className="certificate__link" href={url} {...externalLinkProps(url)}
                aria-label={"View credential for " + title}>
                View credential <Icon name="external-link" />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function ContactForm({ action }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const submitting = useRef(false);

  async function submit(event) {
    // Let the browser submit normally for endpoints without AJAX support.
    if (!/^https?:\/\//i.test(action) || action.includes("your-id")) return;
    event.preventDefault();
    if (submitting.current) return;

    const fields = new FormData(event.currentTarget);
    if (fields.get("_gotcha")) {
      setStatus("sent");
      return;
    }

    submitting.current = true;
    setStatus("sending");
    setError("");

    try {
      const response = await fetch(action, { method: "POST", body: fields, headers: { Accept: "application/json" } });
      if (response.ok) {
        setStatus("sent");
        return;
      }

      const data = await response.json().catch(() => null);
      const errors = Array.isArray(data?.errors) ? data.errors.map((item) => item.message).filter(Boolean) : [];
      setError(errors.join(", ") || "Something went wrong. Please try again or email me directly.");
    } catch {
      setError("Please check your connection and try again, or email me directly.");
    } finally {
      submitting.current = false;
    }
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div className="contact-form">
        <div className="contact-form__done" role="status">
          <span className="contact-form__done-icon"><Icon name="check" /></span>
          <p><strong>Thank you!</strong> Your message is on its way.</p>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form reveal" action={action} method="POST" onSubmit={submit}>
      <div>
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div>
        <label htmlFor="cf-email">Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div>
        <label htmlFor="cf-msg">Message</label>
        <textarea id="cf-msg" name="message" required />
      </div>
      <div className="hp" aria-hidden="true">
        <label>Leave this field empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button className="btn btn--primary contact-form__submit" type="submit" disabled={status === "sending"}>
        <Icon name="send" />
        <span>{status === "sending" ? "Sending…" : "Send message"}</span>
      </button>
      <p className="contact-form__status is-error" role="status" hidden={!error}>{error}</p>
    </form>
  );
}

export function Contact({ site, onNotice }) {
  const [copyLabel, setCopyLabel] = useState("Copy email");
  const copyTimeout = useRef(null);
  useEffect(() => () => window.clearTimeout(copyTimeout.current), []);

  const contact = site.contact;
  if (!contact) return null;

  async function copyEmail() {
    let label = "Copied!";
    try {
      await copyText(contact.email);
      onNotice?.("Email address copied");
    } catch {
      onNotice?.(contact.email);
      label = onNotice ? "Copy email" : contact.email;
    }
    setCopyLabel(label);
    window.clearTimeout(copyTimeout.current);
    copyTimeout.current = window.setTimeout(() => setCopyLabel("Copy email"), 1400);
  }

  return (
    <div className="contact__card reveal">
      {contact.heading && <h3 className="contact__heading">{contact.heading}</h3>}
      {contact.text && <p className="contact__text">{contact.text}</p>}
      {contact.email && (
        <div className="contact__actions">
          <a className="btn btn--primary" href={"mailto:" + contact.email}>
            <Icon name="mail" />
            {contact.emailButtonLabel || "Send me an email"}
          </a>
          <button className="btn btn--ghost" type="button" onClick={copyEmail} aria-label="Copy email address to clipboard">
            <Icon name="copy" />
            <span aria-live="polite">{copyLabel}</span>
          </button>
        </div>
      )}
      <div className="contact__social"><SocialLinks site={site} /></div>
      {contact.form && contact.formAction && <ContactForm action={contact.formAction} />}
    </div>
  );
}

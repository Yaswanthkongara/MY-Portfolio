import { useEffect, useRef, useState } from 'react';
import { Icon, SocialLinks } from './shared.jsx';

function HighlightedName({ name, highlight }) {
  const start = highlight ? name.indexOf(highlight) : -1;
  if (start === -1) return name;

  return (
    <>
      {name.slice(0, start)}
      <span className="hl">{highlight}</span>
      {name.slice(start + highlight.length)}
    </>
  );
}

function HeroName({ name, highlight, animate }) {
  const [typed, setTyped] = useState(null);

  useEffect(() => {
    if (!animate || !name || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let length = 0;
    setTyped('');
    const timer = window.setInterval(() => {
      length += 1;
      setTyped(name.slice(0, length));
      if (length >= name.length) window.clearInterval(timer);
    }, 65);

    return () => window.clearInterval(timer);
  }, [animate, name]);

  return (
    <h1 className="hero__name" aria-label={name}>
      <HighlightedName name={animate ? typed ?? name : name} highlight={highlight} />
    </h1>
  );
}

export function Hero({ site }) {
  const hero = site.hero ?? {};

  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__intro reveal">
          <span className="pill">
            <span className={hero.statusOpen ? 'pill__dot pill__dot--open' : 'pill__dot'} />
            {hero.statusText}
          </span>
          <p className="hero__eyebrow">{hero.eyebrow}</p>
          <HeroName name={hero.name ?? ''} highlight={hero.nameHighlight} animate={hero.typewriter} />
          <p className="hero__tagline">{hero.tagline}</p>
          <div className="hero__cta">
            {hero.primaryCta?.href && (
              <a className="btn btn--primary" href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <Icon name="arrow-right" />
              </a>
            )}
            {hero.secondaryCta?.href && (
              <a className="btn btn--ghost" href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </a>
            )}
            {hero.cv?.show && hero.cv.file && (
              <a className="btn btn--ghost" href={hero.cv.file} download>
                <Icon name="download" />
                {hero.cv.label}
              </a>
            )}
          </div>
          <div className="hero__social"><SocialLinks site={site} /></div>
        </div>
        <div className="hero__aside reveal">
          <div className="glance">
            <p className="glance__title">{hero.glanceTitle}</p>
            {(hero.glance ?? []).map((item) => (
              <a className="glance__row" href={item.href} key={item.label}>
                <span className="glance__icon"><Icon name={item.icon} /></span>
                <span className="glance__text">
                  <span className="glance__label">{item.label}</span>
                  <span className="glance__value">{item.value}</span>
                </span>
                <span className="glance__chev"><Icon name="chevron-right" /></span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container">
        <div className="scroll-hint">Scroll<Icon name="arrow-down" /></div>
      </div>
    </section>
  );
}

function Chips({ items }) {
  return (items ?? []).map((item, index) => <span className="chip" key={index}>{item}</span>);
}

export function About({ site }) {
  const { photo, photoAlt, paragraphs = [], interests = [], quickFacts = [] } = site.about;

  return (
    <div className="about__grid reveal">
      {photo && (
        <div className="about__portrait">
          <img className="about__photo" src={photo} alt={photoAlt ?? ''} loading="lazy" width="600" height="600" />
        </div>
      )}
      <div className="about__bio">
        {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        {interests.length > 0 && (
          <div className="about__interests"><Chips items={interests} /></div>
        )}
        {quickFacts.length > 0 && (
          <ul className="about__facts">
            {quickFacts.map((fact) => (
              <li key={fact.label}>
                <span className="fact-label">{fact.label}</span>
                <span className="fact-value">{fact.value}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function Now({ site }) {
  return (
    <ul className="now__list reveal">
      {(site.now.items ?? []).map((item, index) => (
        <li className="now__item" key={index}>
          <span className="now__icon"><Icon name={item.icon} /></span>
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

function Timeline({ items = [] }) {
  return (
    <ul className="timeline reveal">
      {items.map((item, index) => (
        <li className="timeline__item" key={index}>
          <div className="timeline__head">
            {item.logo && <img className="timeline__logo" src={item.logo} alt="" />}
            <span className="timeline__title">{item.title}</span>
            <span className="timeline__org">{item.org}</span>
            <span className="timeline__dates">{item.dates}</span>
          </div>
          {item.bullets?.length > 0 && (
            <ul className="timeline__bullets">
              {item.bullets.map((bullet, bulletIndex) => <li key={bulletIndex}>{bullet}</li>)}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Experience({ site }) {
  return <Timeline items={site.experience.items} />;
}

export function Education({ site }) {
  return <Timeline items={site.education.items} />;
}

export function Skills({ site }) {
  return (
    <div className="skills__grid reveal">
      {(site.skills.groups ?? []).map((group, index) => (
        <div className="skills__group" key={index}>
          <h3>{group.name}</h3>
          <div className="skills__tags"><Chips items={group.items} /></div>
        </div>
      ))}
    </div>
  );
}

function StatValue({ value }) {
  const element = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const number = String(value).match(/^(\D*)(\d[\d,]*)(.*)$/);
    if (!number || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const [, prefix, digits, suffix] = number;
    const total = Number(digits.replaceAll(',', ''));
    let frame = 0;
    setDisplay(prefix + '0' + suffix);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      const start = performance.now();
      function tick(now) {
        const progress = Math.min(1, (now - start) / 1100);
        if (progress === 1) {
          setDisplay(value);
          return;
        }

        const eased = 1 - (1 - progress) ** 3;
        setDisplay(prefix + Math.round(total * eased).toLocaleString() + suffix);
        frame = requestAnimationFrame(tick);
      }

      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });

    observer.observe(element.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <div className="stat__value" data-value={value} ref={element}>{display}</div>;
}

export function Highlights({ site }) {
  return (
    <div className="stats__grid reveal">
      {(site.stats.items ?? []).map((item, index) => (
        <div className="stat" key={index}>
          <StatValue value={item.value} />
          <div className="stat__label">{item.label}</div>
        </div>
      ))}
    </div>
  );
}

function formatDate(value) {
  if (!value) return '';
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(value) ? value + 'T00:00:00' : value;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function Writing({ site }) {
  return (
    <div className="writing__grid reveal">
      {(site.writing.items ?? []).map((post, index) => {
        const external = /^https?:\/\//i.test(post.url);
        return (
          <a
            className="post"
            href={post.url}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            key={index}
          >
            <span className="post__date">{formatDate(post.date)}</span>
            <span className="post__title">{post.title}</span>
            <span className="post__blurb">{post.blurb}</span>
            <span className="post__more">Read more<Icon name="arrow-right" /></span>
          </a>
        );
      })}
    </div>
  );
}

export function References({ site }) {
  return (
    <div className="quotes__grid reveal">
      {(site.testimonials.items ?? []).map((reference, index) => (
        <figure className="quote" key={index}>
          <span className="quote__mark"><Icon name="quote" /></span>
          <blockquote className="quote__text">{reference.quote}</blockquote>
          <figcaption className="quote__who">
            <span className="quote__name">{reference.name}</span>
            <span className="quote__role">{reference.role}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Embed({ data }) {
  if (typeof data?.html !== 'string') return null;

  // Custom sections can contain trusted HTML authored in the site's source config.
  return <div className="embed reveal" dangerouslySetInnerHTML={{ __html: data.html }} />;
}


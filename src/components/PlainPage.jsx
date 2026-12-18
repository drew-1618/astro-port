import { ExternalLink, FileText, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import AstroMedia from './ui/AstroMedia';
import TransmissionTerminal from './TransmissionTerminal';

const range = ({ start, end }) => (!end || end === start ? start : `${start} to ${end}`);

function Block({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="border-b border-line/20 pb-2 text-2xl font-semibold text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }) {
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5 text-ink/90 marker:text-accent">
      {items.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

function Project({ p }) {
  return (
    <article className="mt-6">
      <h4 className="text-lg font-semibold text-ink">{p.title}</h4>
      <p className="text-sm text-muted">
        {p.context} · {range(p.timeline)}
      </p>
      <p className="mt-2">{p.summary}</p>
      <Bullets items={p.architecture} />
      <p className="mt-2 text-sm text-muted">Stack: {p.stack.join(', ')}</p>
      {p.note && <p className="mt-2 text-sm text-warn">{p.note}</p>}
      {(p.repo || p.demo) && (
        <p className="mt-3 flex flex-wrap gap-2">
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer" className="hud-btn">
              <Github size={13} aria-hidden /> Repository<span className="sr-only"> for {p.title}</span>
            </a>
          )}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="hud-btn">
              <ExternalLink size={13} aria-hidden /> Live demo<span className="sr-only"> of {p.title}</span>
            </a>
          )}
        </p>
      )}
    </article>
  );
}

/*
 * The whole portfolio as an ordinary scrolling page, from the same data as the
 * starmap. Shown when WebGL is missing or fails, and at #text.
 */
export default function PlainPage({ data, canShowSky }) {
  const { profile, projects, experience, skills, education, astrophotos } = data;
  return (
    <main className="fixed inset-0 overflow-y-auto leading-relaxed text-ink/90">
      <div className="mx-auto max-w-3xl px-5 pb-20 pt-10">
        <header>
          <h1 className="text-3xl font-semibold text-ink">{profile.name}</h1>
          <p className="mt-1 text-muted">
            {profile.title} · {profile.location}
          </p>
          <p className="mt-4">{profile.summary}</p>
          <p className="mt-4 flex flex-wrap gap-2">
            <a href={profile.resume} target="_blank" rel="noreferrer" className="hud-btn">
              <FileText size={13} aria-hidden /> Resume
            </a>
            <a href={`mailto:${profile.email}`} className="hud-btn">
              <Mail size={13} aria-hidden /> {profile.email}
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="hud-btn">
              <Github size={13} aria-hidden /> GitHub
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="hud-btn">
              <Linkedin size={13} aria-hidden /> LinkedIn
            </a>
            {canShowSky && (
              <a href="#sky" className="hud-btn">
                <Sparkles size={13} aria-hidden /> Open the starmap
              </a>
            )}
          </p>
          {!canShowSky && (
            <p className="mt-4 text-sm text-muted">
              This portfolio is normally an interactive 3D starmap. Your browser couldn’t start it, so here is everything as text.
            </p>
          )}
        </header>

        <Block id="plain-projects" title="Projects">
          <h3 className="sr-only">Main projects</h3>
          {projects.filter((p) => p.featured).map((p) => <Project key={p.id} p={p} />)}
          <h3 className="mt-10 text-xl font-semibold text-ink">More projects</h3>
          {projects.filter((p) => !p.featured).map((p) => <Project key={p.id} p={p} />)}
        </Block>

        <Block id="plain-experience" title="Experience">
          {experience.map((x) => (
            <article key={x.id} className="mt-6">
              <h3 className="text-lg font-semibold text-ink">
                {x.role}, {x.org}
              </h3>
              <p className="text-sm text-muted">
                {x.location} · {range(x)}
              </p>
              <Bullets items={x.impact} />
            </article>
          ))}
        </Block>

        <Block id="plain-skills" title="Skills">
          <dl className="mt-4 space-y-3">
            {skills.map((g) => (
              <div key={g.id}>
                <dt className="font-semibold text-ink">{g.group}</dt>
                <dd>{g.items.map((i) => (i.note ? `${i.name} (${i.note})` : i.name)).join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block id="plain-education" title="Education">
          {education.map((e) => (
            <article key={e.id} className="mt-6">
              <h3 className="text-lg font-semibold text-ink">{e.school}</h3>
              <p>{[e.degree, e.concentration].filter(Boolean).join(', ')}</p>
              <p className="text-sm text-muted">
                {e.location} · {e.end} · GPA {e.gpa}
              </p>
              <Bullets items={[...e.honors, ...e.milestones.map((m) => `${m.label}, ${m.date}`)]} />
            </article>
          ))}
        </Block>

        <Block id="plain-astro" title="Astrophotography">
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {astrophotos.map((a) => (
              <figure key={a.id}>
                <AstroMedia photo={a} className="aspect-square" />
                <figcaption className="mt-1 text-sm text-muted">{a.target}</figcaption>
              </figure>
            ))}
          </div>
        </Block>

        <Block id="plain-contact" title="Contact">
          <div className="mt-6">
            <TransmissionTerminal profile={profile} />
          </div>
        </Block>
      </div>
    </main>
  );
}

import { ArrowUpRight, Crosshair } from 'lucide-react';
import SpectralBadge from '../ui/SpectralBadge';
import StarChip from '../ui/StarChip';

function formatTimeline({ start, end }) {
  if (!end || end === start) return start;
  return `${start} → ${end}`;
}

function ProjectCard({ p, highlighted, onOpen, as: Title = 'h3' }) {
  return (
    <button
      id={`item-${p.id}`}
      type="button"
      onClick={() => onOpen('project', p)}
      className={`glass reticle focus-ring group block w-full rounded-sm p-4 text-left transition-colors hover:border-accent/50 ${
        highlighted ? 'border-accent/70' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-accent">
          <Crosshair size={12} aria-hidden /> Target {p.targetId}
        </span>
        <span className="font-mono text-xs uppercase tracking-widest text-muted">{formatTimeline(p.timeline)}</span>
      </div>
      <StarChip itemId={p.id} className="mt-1" />
      <Title className="mt-1.5 text-lg font-semibold text-ink">{p.title}</Title>
      <p className="font-mono text-xs uppercase tracking-widest text-muted">
        {p.context} · CLASS {p.classification.join(' / ')}
      </p>
      <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{p.summary}</p>
      {p.note && <p className="mt-2 text-[13px] text-warn">{p.note}</p>}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {p.stack.map((t) => (
          <SpectralBadge key={t} label={t} size="xs" />
        ))}
      </div>
      <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-accent">
        Open observation log <ArrowUpRight size={12} aria-hidden />
      </span>
    </button>
  );
}

/*
 * Sector Alpha: each project rendered as an "Observation Target" card, the
 * featured ones first and the rest under "More projects".
 */
export default function ProjectsSection({ projects, highlightId, onOpen }) {
  const more = projects.filter((p) => !p.featured);
  return (
    <div className="grid gap-4">
      {projects.filter((p) => p.featured).map((p) => (
        <ProjectCard key={p.id} p={p} highlighted={highlightId === p.id} onOpen={onOpen} />
      ))}
      {more.length > 0 && <h3 className="mt-3 font-mono text-[13px] uppercase tracking-[0.18em] text-accent">More projects</h3>}
      {more.map((p) => (
        <ProjectCard key={p.id} p={p} highlighted={highlightId === p.id} onOpen={onOpen} as="h4" />
      ))}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { projects, type Project, type ProjectScreen } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';
import { EASE, Magnetic } from './fx';
import { ProjectArt } from './Poster';

const block = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
};

export default function ProjectModal({
  project,
  onClose,
  onSwitch,
}: {
  project: Project;
  onClose: () => void;
  onSwitch: (p: Project) => void;
}) {
  useScrollLock(true);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const more = projects.filter((p) => p.id !== project.id);

  return (
    <motion.div className="fixed inset-0 z-[140]" role="dialog" aria-modal="true" aria-labelledby={`title-${project.id}-modal`}>
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <div ref={scroller} data-lenis-prevent className="absolute inset-0 overflow-y-auto overscroll-contain" onClick={onClose}>
        <motion.div
          className="relative mx-auto min-h-full max-w-5xl bg-ink-2 shadow-2xl sm:my-10 sm:min-h-0 sm:rounded-2xl"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 30, transition: { duration: 0.3 } }}
        >
          {/* billboard */}
          <div className="relative h-[52vh] min-h-[340px] overflow-hidden sm:rounded-t-2xl">
            <motion.div layoutId={`art-${project.id}`} className="absolute inset-0" transition={{ duration: 0.7, ease: EASE }}>
              <ProjectArt project={project} />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink-2 via-ink-2/35 to-transparent" />
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              data-cursor="close"
              aria-label="Close project"
              className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-lg text-bone backdrop-blur transition hover:bg-black"
            >
              ✕
            </button>
            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-10">
              <motion.p
                className="mb-2 flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-[0.34em] text-bone/80"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <span className="font-display text-xl tracking-normal text-crimson-2">R</span> ORIGINAL
                {project.parentPlatform && (
                  <span className="rounded-full border border-white/20 bg-black/45 px-3 py-0.5 text-[10px] font-medium tracking-normal text-mist">
                    {project.parentPlatform}
                  </span>
                )}
              </motion.p>
              <motion.h2
                id={`title-${project.id}-modal`}
                layoutId={`title-${project.id}`}
                className="font-display text-[clamp(2.4rem,6.8vw,5.2rem)] leading-[0.86] tracking-wide text-bone"
                transition={{ duration: 0.7, ease: EASE }}
              >
                {project.title}
              </motion.h2>
            </div>
          </div>

          <motion.div
            className="px-5 pb-12 sm:px-10"
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.08, delayChildren: 0.25 }}
          >
            <motion.div variants={block} className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mist">
              <span className="font-semibold text-[#46e3a8]">{project.year}</span>
              <span className="h-1 w-1 rounded-full bg-smoke" />
              <span>{project.category}</span>
              <span className="h-1 w-1 rounded-full bg-smoke" />
              <span>{project.genre}</span>
            </motion.div>

            <motion.p variants={block} className="mt-4 max-w-3xl text-lg leading-relaxed text-bone sm:text-xl">
              {project.detailedDescription}
            </motion.p>

            <motion.div variants={block} className="mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  className="flex min-h-12 items-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white"
                >
                  GitHub Source ↗
                </a>
              </Magnetic>
              {project.liveDemo && (
                <Magnetic>
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    className="flex min-h-12 items-center gap-2 rounded-md bg-crimson px-6 text-[15px] font-bold text-white transition hover:bg-crimson-2"
                  >
                    ▶ Live Deployment ↗
                  </a>
                </Magnetic>
              )}
              {project.additionalRepos?.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  className="glass flex min-h-12 items-center gap-2 rounded-md px-5 text-sm font-semibold text-bone transition hover:bg-white/15"
                >
                  {r.label} ↗
                </a>
              ))}
            </motion.div>

            {/* verified scope & architecture highlights */}
            <motion.section variants={block} className="mt-10">
              <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Engineering Scope</h3>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-4">
                {project.highlights.map((h, i) => (
                  <motion.div
                    key={h.label}
                    className="bg-ink p-4 sm:p-5"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.45 + i * 0.06, duration: 0.5, ease: EASE }}
                  >
                    <p
                      className="font-display text-3xl leading-none text-bone sm:text-4xl"
                      style={{ color: i === 0 ? project.palette.accent : undefined }}
                    >
                      {h.value}
                    </p>
                    <p className="mt-2 text-xs leading-snug text-mist">{h.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* optional product / architecture screenshots */}
            {(project.gallery?.length || project.previewImage) && (
              <ProjectGallery
                key={project.id}
                title={project.title}
                screens={
                  project.gallery?.length
                    ? project.gallery
                    : [{ src: project.previewImage!, label: 'Platform Overview' }]
                }
              />
            )}

            {/* optional verified subscription plan quota table */}
            {project.planTiers && project.planTiers.length > 0 && (
              <motion.section variants={block} className="mt-10">
                <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">
                  Subscription Tiers &amp; Monthly Quotas
                </h3>
                <div className="overflow-x-auto rounded-xl border border-white/10 bg-ink">
                  <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-[11px] uppercase tracking-[0.18em] text-smoke">
                        <th className="px-4 py-3 font-semibold">Plan</th>
                        <th className="px-4 py-3 font-semibold">30-Day Price</th>
                        <th className="px-4 py-3 text-right font-semibold">Resume Limit</th>
                        <th className="px-4 py-3 text-right font-semibold">Interview Limit</th>
                        <th className="px-4 py-3 text-right font-semibold">Agent / Job Matches</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {project.planTiers.map((tier) => (
                        <tr key={tier.code} className="text-bone/90">
                          <td className="px-4 py-3 font-semibold text-bone">
                            {tier.plan} <span className="ml-1.5 text-xs font-normal text-smoke">({tier.code})</span>
                          </td>
                          <td className="px-4 py-3 text-mist">{tier.priceInr}</td>
                          <td className="px-4 py-3 text-right font-semibold tabular-nums">{tier.resumeLimit}</td>
                          <td className="px-4 py-3 text-right font-semibold tabular-nums">{tier.interviewLimit}</td>
                          <td className="px-4 py-3 text-right text-mist tabular-nums">
                            {tier.agentMessages.toLocaleString()} / {tier.jobMatches}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.section>
            )}

            <div className="mt-12 grid gap-10 lg:grid-cols-[3fr_2fr]">
              <div className="space-y-10">
                <motion.section variants={block}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Architecture & Flow</h3>
                  <ul className="space-y-3.5">
                    {project.architecture.map((a) => (
                      <li key={a} className="flex gap-3 text-[15px] leading-relaxed text-bone/85">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.palette.accent }} />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>

                <motion.section variants={block}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Implementation Highlights</h3>
                  <ul className="space-y-3.5">
                    {project.build.map((b) => (
                      <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-bone/85">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/40" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>

                {project.challenges.length > 0 && (
                  <motion.section variants={block}>
                    <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Challenges & Solutions</h3>
                    <div className="space-y-3">
                      {project.challenges.map((c) => (
                        <div key={c.problem} className="rounded-xl border border-white/10 bg-ink p-4">
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-smoke">Challenge</p>
                          <p className="mt-1 text-sm text-bone/90">{c.problem}</p>
                          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#46e3a8]">Solution</p>
                          <p className="mt-1 text-sm text-mist">{c.solution}</p>
                        </div>
                      ))}
                    </div>
                  </motion.section>
                )}
              </div>

              <div className="space-y-10">
                <motion.section variants={block}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((t) => (
                      <span key={t} className="glass rounded-full px-3 py-1.5 text-xs font-medium text-bone">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.section>
                <motion.section variants={block}>
                  <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Key Features</h3>
                  <ul className="space-y-2.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-bone/85">
                        <span className="text-crimson-2">✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>
              </div>
            </div>

            {/* more like this */}
            <motion.section variants={block} className="mt-14 border-t border-white/10 pt-8">
              <h3 className="mb-4 font-sans text-lg font-semibold text-bone">More Originals</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {more.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    data-cursor="view"
                    onClick={() => onSwitch(p)}
                    className="group relative aspect-video overflow-hidden rounded-xl text-left ring-1 ring-white/10 transition hover:ring-white/30"
                  >
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                      <ProjectArt project={p} />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-mist">{p.category}</p>
                      <p className="font-display text-2xl leading-none tracking-wide text-bone">{p.title}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.section>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function ProjectGallery({ screens, title }: { screens: ProjectScreen[]; title: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = screens[activeIndex] ?? screens[0];

  return (
    <motion.section variants={block} className="mt-10">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">
          Platform Showcase{screens.length > 1 ? ` · ${activeIndex + 1} / ${screens.length}` : ''}
        </h3>
        {screens.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            {screens.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                  idx === activeIndex
                    ? 'border-white/30 bg-white/15 text-bone'
                    : 'border-white/10 bg-ink text-mist hover:border-white/20 hover:text-bone'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="overflow-hidden rounded-xl border border-white/10 bg-ink">
        <img src={current.src} alt={`${title} — ${current.label}`} loading="lazy" className="w-full object-cover" />
        {(current.caption || screens.length > 1) && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 text-xs">
            <span className="font-medium text-bone">{current.label}</span>
            {current.caption && <span className="text-mist">{current.caption}</span>}
          </div>
        )}
      </div>
    </motion.section>
  );
}

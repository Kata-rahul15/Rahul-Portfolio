import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { ProjectArt } from './Poster';

export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const visibleStack = project.stack.slice(0, 5);
  const extraCount = project.stack.length - visibleStack.length;

  return (
    <motion.article
      className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[46vw] xl:w-[42vw]"
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px -10% 0px 0px' }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: EASE }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <div
          role="button"
          tabIndex={0}
          data-cursor="view"
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label={`Open ${project.title}`}
          className="focus-ring relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/25 sm:aspect-[16/12] lg:aspect-auto lg:h-[66vh]"
        >
          <motion.div layoutId={`art-${project.id}`} className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.07]">
              <ProjectArt project={project} />
            </div>
          </motion.div>

          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%] bg-gradient-to-t from-black/85 via-black/45 to-transparent" />

          <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 [transform:translateZ(40px)]">
            <motion.h3 layoutId={`title-${project.id}`} className="font-display text-[clamp(2rem,4vw,3.6rem)] leading-[0.9] tracking-wide text-bone">
              {project.title}
            </motion.h3>
            <p className="mt-3.5 line-clamp-3 max-w-lg text-sm leading-relaxed text-bone/80 sm:text-[15px]">{project.logline}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {visibleStack.map((t) => (
                <span key={t} className="rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-bone/90 backdrop-blur">
                  {t}
                </span>
              ))}
              {extraCount > 0 && (
                <span className="rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-mist backdrop-blur">
                  +{extraCount}
                </span>
              )}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="flex min-h-11 items-center gap-2 rounded-md bg-bone px-5 text-sm font-bold text-ink transition group-hover:bg-white">
                ▶ View Project
              </span>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                onClick={(e) => e.stopPropagation()}
                className="flex min-h-11 items-center gap-2 rounded-md border border-white/25 bg-black/30 px-4 text-sm font-semibold text-bone backdrop-blur transition hover:border-bone"
              >
                GitHub ↗
              </a>
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-11 items-center gap-2 rounded-md border border-crimson-2/50 bg-crimson/20 px-4 text-sm font-semibold text-bone backdrop-blur transition hover:bg-crimson/35"
                >
                  Live ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}

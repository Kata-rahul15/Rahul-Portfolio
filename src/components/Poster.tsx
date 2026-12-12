import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated "key art" for thumbnails — layered gradients, light falloff, and domain motif.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]"
      />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
    </div>
  );
}

/** Motif illustrations for each Original, built from the project's own architecture. */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.55" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="115" r="130" fill={`url(#g-${project.id})`} />

        {project.motif === 'rag' && (
          <g transform="translate(212 36)" fill="none" stroke={a}>
            <rect x="0" y="0" width="96" height="126" rx="10" strokeWidth="2" strokeOpacity="0.85" />
            <line x1="18" x2="78" y1="28" y2="28" strokeWidth="3" strokeOpacity="0.7" strokeLinecap="round" />
            <line x1="18" x2="64" y1="46" y2="46" strokeWidth="2.5" strokeOpacity="0.45" strokeLinecap="round" />
            <line x1="18" x2="74" y1="64" y2="64" strokeWidth="2.5" strokeOpacity="0.45" strokeLinecap="round" />
            <circle cx="118" cy="48" r="24" strokeWidth="2" strokeOpacity="0.8" fill={a} fillOpacity="0.14" />
            <circle cx="118" cy="48" r="9" fill={a} fillOpacity="0.7" stroke="none" />
            <path d="M96 48 h-12 M118 72 v32 l-28 18" strokeWidth="1.8" strokeOpacity="0.6" strokeDasharray="5 4" />
            <circle cx="90" cy="122" r="7" fill={a} fillOpacity="0.8" stroke="none" />
          </g>
        )}

        {project.motif === 'interview' && (
          <g transform="translate(198 44)" fill="none" stroke={a}>
            <rect x="16" y="8" width="132" height="88" rx="12" strokeWidth="2" strokeOpacity="0.85" />
            <path d="M52 38 L40 52 L52 66 M112 38 L124 52 L112 66 M88 34 L76 70" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const h = 14 + ((i * 19) % 28);
              return (
                <line
                  key={i}
                  x1={32 + i * 16}
                  x2={32 + i * 16}
                  y1={134 - h / 2}
                  y2={134 + h / 2}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeOpacity={0.4 + (i % 3) * 0.25}
                />
              );
            })}
          </g>
        )}

        {project.motif === 'auth' && (
          <g transform="translate(232 38)" fill="none" stroke={a} strokeOpacity="0.88">
            <path d="M58 0 L116 22 V78 C116 120 90 146 58 160 C26 146 0 120 0 78 V22 Z" strokeWidth="2" />
            <path d="M58 16 L102 33 V78 C102 111 82 132 58 144 C34 132 14 111 14 78 V33 Z" strokeWidth="1" strokeOpacity="0.4" />
            <circle cx="58" cy="68" r="14" strokeWidth="2" />
            <path d="M58 82 v22" strokeWidth="3" strokeLinecap="round" />
            <path d="M36 126 l14 12 l30 -28" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {project.motif === 'jobs' && (
          <g transform="translate(200 42)" fill="none" stroke={a}>
            <circle cx="72" cy="64" r="42" strokeWidth="2" strokeOpacity="0.85" />
            <circle cx="72" cy="64" r="24" strokeWidth="1.2" strokeOpacity="0.45" strokeDasharray="6 4" />
            <line x1="102" y1="94" x2="142" y2="134" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.85" />
            <circle cx="72" cy="64" r="7" fill={a} fillOpacity="0.85" stroke="none" />
            <rect x="14" y="132" width="66" height="14" rx="7" strokeWidth="1.6" strokeOpacity="0.65" />
            <rect x="90" y="132" width="52" height="14" rx="7" strokeWidth="1.6" strokeOpacity="0.4" />
          </g>
        )}

        {project.motif === 'ledger' && (
          <g fill="none" stroke={a}>
            <rect x="200" y="52" width="150" height="92" rx="12" strokeWidth="2" strokeOpacity="0.85" />
            <rect x="216" y="68" width="28" height="20" rx="4" strokeOpacity="0.7" />
            <line x1="216" x2="332" y1="120" y2="120" strokeWidth="3" strokeOpacity="0.45" strokeDasharray="18 8" />
            <g transform="translate(178 188)">
              <circle cx="16" cy="16" r="15" strokeWidth="2" />
              <path d="M32 16 h46" strokeWidth="2" />
              <circle cx="94" cy="16" r="15" strokeWidth="2" strokeOpacity="0.8" />
              <path d="M110 8 l38 -20 M110 24 l38 20" strokeWidth="2" strokeOpacity="0.65" />
              <circle cx="162" cy="-16" r="9" fill={a} fillOpacity="0.85" stroke="none" />
              <circle cx="162" cy="48" r="9" strokeWidth="2" strokeOpacity="0.55" />
            </g>
          </g>
        )}

        {project.motif === 'verify' && (
          <g transform="translate(210 42)" fill="none" stroke={a}>
            <rect x="12" y="10" width="128" height="148" rx="12" strokeWidth="2" strokeOpacity="0.75" />
            <line x1="32" x2="118" y1="42" y2="42" strokeWidth="3" strokeOpacity="0.6" strokeLinecap="round" />
            <line x1="32" x2="96" y1="62" y2="62" strokeWidth="2.5" strokeOpacity="0.4" strokeLinecap="round" />
            <circle cx="76" cy="112" r="26" strokeWidth="2.2" fill={a} fillOpacity="0.14" />
            <path d="M64 112 l9 9 l18 -20" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {project.motif === 'platform' && (
          <g transform="translate(188 40)" fill="none" stroke={a}>
            <rect x="46" y="6" width="96" height="32" rx="8" strokeWidth="2" strokeOpacity="0.9" fill={a} fillOpacity="0.14" />
            <path d="M94 38 v26 M94 52 H34 v14 M94 52 H154 v14" strokeWidth="1.8" strokeOpacity="0.75" />
            <rect x="8" y="66" width="52" height="38" rx="8" strokeWidth="1.8" strokeOpacity="0.8" />
            <rect x="68" y="66" width="52" height="38" rx="8" strokeWidth="1.8" strokeOpacity="0.8" />
            <rect x="128" y="66" width="52" height="38" rx="8" strokeWidth="1.8" strokeOpacity="0.8" />
            <path d="M34 104 v22 M94 104 v22 M154 104 v22" strokeWidth="1.4" strokeOpacity="0.45" strokeDasharray="4 4" />
            <rect x="18" y="128" width="152" height="28" rx="8" strokeWidth="1.6" strokeOpacity="0.6" />
          </g>
        )}

        {project.motif === 'billing' && (
          <g transform="translate(194 42)" fill="none" stroke={a}>
            <rect x="8" y="14" width="136" height="84" rx="11" strokeWidth="2" strokeOpacity="0.85" fill={a} fillOpacity="0.08" />
            <line x1="8" x2="144" y1="38" y2="38" strokeWidth="2" strokeOpacity="0.65" />
            <rect x="24" y="54" width="38" height="22" rx="4" strokeWidth="1.8" strokeOpacity="0.85" />
            <line x1="76" x2="128" y1="60" y2="60" strokeWidth="2.4" strokeOpacity="0.7" strokeLinecap="round" />
            <line x1="76" x2="112" y1="73" y2="73" strokeWidth="2" strokeOpacity="0.45" strokeLinecap="round" />
            <rect x="22" y="114" width="32" height="36" rx="5" strokeWidth="1.6" strokeOpacity="0.55" />
            <rect x="62" y="106" width="32" height="44" rx="5" strokeWidth="1.8" strokeOpacity="0.75" fill={a} fillOpacity="0.12" />
            <rect x="102" y="96" width="32" height="54" rx="5" strokeWidth="2" strokeOpacity="0.9" fill={a} fillOpacity="0.18" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small fictional platform mark used in the nav and on cards (original RK-series monogram). */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 28 32" className="h-[1.08em] w-auto" aria-hidden>
        <path
          d="M5 27V5h11.5c4.8 0 8 2.8 8 7.1 0 3.3-2 5.8-5.3 6.7L25 27h-5.6l-5.5-8.6H10V27H5Zm5-12.7h5.8c2.2 0 3.5-1.1 3.5-3s-1.3-3-3.5-3H10v6Z"
          fill="#e5132b"
        />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}

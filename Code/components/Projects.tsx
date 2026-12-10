"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import type { Dict, Lang } from "@/lib/i18n";
import { PROJECTS, TECH_EVENT, TECH_USE, matchFilter, techKey, usesTech, type Project, type ProjectFilter } from "@/lib/projects";
import { useI18n } from "./i18n";
import { Icon, type IconName } from "./Icons";
import { Kicker, SectionTitle, Texture, delay } from "./ui";

/* ─────────────────────────────────────────────────────────────────────────────
   Projects — the heart of the portfolio. A dark spotlight presents the lead
   project of the current filter; the rest sit in a staggered two-column gallery
   of shaped frames. Filter by platform, by AI, or by any technology (from a
   stack chip here or a skill chip in the Skills section). Every project opens a
   case-study dialog with the overview, key features and full stack.
   ───────────────────────────────────────────────────────────────────────────── */

const FILTERS: { id: ProjectFilter; icon: IconName }[] = [
  { id: "all", icon: "grid" },
  { id: "web", icon: "web" },
  { id: "mobile", icon: "phone" },
  { id: "ai", icon: "brain" },
];

/** Shaped frames: one oversized corner per card, rotating through the gallery. */
const SHAPES = [
  ["rounded-[30px] rounded-tr-[96px]", "rounded-[22px] rounded-tr-[88px]"],
  ["rounded-[30px] rounded-tl-[96px]", "rounded-[22px] rounded-tl-[88px]"],
  ["rounded-[30px] rounded-br-[96px]", "rounded-[22px] rounded-br-[88px]"],
  ["rounded-[30px] rounded-bl-[96px]", "rounded-[22px] rounded-bl-[88px]"],
] as const;

const PREVIEW = 8;
const pad = (n: number) => String(n).padStart(2, "0");
const indexOf = (p: Project) => PROJECTS.indexOf(p) + 1;
const accentVars = (p: Project) => ({ "--accent": p.accent }) as CSSProperties;

/** Pointer-follow glare on a frame (event delegation from the gallery). */
function trackGlare(e: ReactPointerEvent<HTMLElement>) {
  const el = (e.target as HTMLElement).closest<HTMLElement>("[data-glare]");
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/* ---------- Small pieces ---------- */

function Meta({ p, t, className = "" }: { p: Project; t: Dict; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-extrabold uppercase tracking-[.18em] ${className}`}>
      <span aria-hidden className="size-2.5 rounded-full" style={{ background: p.accent }} />
      <span>{t.projects.kinds[p.kind]}</span>
      <span aria-hidden className="opacity-40">·</span>
      <span>{t.projects.industries[p.industry]}</span>
      {p.ai && (
        <span className="ai-badge ml-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 tracking-[.12em]">
          <Icon name="spark" className="size-3" strokeWidth={3} />
          {t.projects.ai}
        </span>
      )}
    </p>
  );
}

function StackChips({ p, active, onTech, dark = false, limit }: { p: Project; active: string | null; onTech: (s: string) => void; dark?: boolean; limit?: number }) {
  const list = limit ? p.stack.slice(0, limit) : p.stack;
  const more = p.stack.length - list.length;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {list.map((s) => {
        const on = active !== null && techKey(s) === techKey(active);
        const linkable = (TECH_USE[techKey(s)] ?? 0) > 1;
        const base = dark ? "bg-paper/10 text-paper/85 ring-paper/15" : "bg-paper text-ink/75 ring-line";
        return (
          <li key={s}>
            {linkable ? (
              <button
                type="button"
                onClick={() => onTech(s)}
                aria-pressed={on}
                className={`chip rounded-full px-3 py-1 text-[13px] font-bold ring-1 transition ${on ? "bg-sol text-ink ring-sol" : `${base} hover:bg-sol hover:text-ink hover:ring-sol`}`}
              >
                {s}
              </button>
            ) : (
              <span className={`inline-block rounded-full px-3 py-1 text-[13px] font-bold ring-1 ${base}`}>{s}</span>
            )}
          </li>
        );
      })}
      {more > 0 && <li className={`rounded-full px-2.5 py-1 text-[13px] font-extrabold ${dark ? "text-paper/60" : "text-muted"}`}>+{more}</li>}
    </ul>
  );
}

/* ---------- Filter bar with a sliding indicator ---------- */

function Filters({ value, onChange, counts }: { value: ProjectFilter; onChange: (f: ProjectFilter) => void; counts: Record<ProjectFilter, number> }) {
  const { t, lang } = useI18n();
  const refs = useRef<Partial<Record<ProjectFilter, HTMLButtonElement | null>>>({});
  const [ind, setInd] = useState({ left: 0, width: 0 });

  const measure = useCallback(() => {
    const el = refs.current[value];
    if (el) setInd({ left: el.offsetLeft, width: el.offsetWidth });
  }, [value]);
  useLayoutEffect(() => measure(), [measure, lang]);
  useEffect(() => {
    addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => removeEventListener("resize", measure);
  }, [measure]);

  return (
    <div className="scroll-x -mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
      <div role="tablist" aria-label={t.projects.title} className="relative inline-flex gap-1 rounded-full bg-paper p-1.5 shadow-soft ring-1 ring-line">
        <span aria-hidden className="absolute bottom-1.5 top-1.5 rounded-full bg-ink transition-all duration-500 ease-[cubic-bezier(.2,.7,.2,1)]" style={{ left: ind.left, width: ind.width }} />
        {FILTERS.map((f) => {
          const on = value === f.id;
          return (
            <button
              key={f.id}
              ref={(el) => {
                refs.current[f.id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onChange(f.id)}
              className={`relative z-10 flex items-center gap-2 whitespace-nowrap rounded-full py-2.5 pl-3.5 pr-3 text-[15px] font-extrabold transition-colors duration-300 ${on ? "text-paper" : "text-ink/70 hover:text-ink"}`}
              style={{ "--icon-accent": on ? "rgb(255 194 61 / .55)" : undefined } as CSSProperties}
            >
              <Icon name={f.icon} className="size-6" />
              {t.projects.filters[f.id]}
              <span className={`rounded-full px-2 py-0.5 text-[11px] ${on ? "bg-paper/20 text-paper" : "bg-sand text-muted"}`}>{counts[f.id]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Spotlight (lead project of the current view) ---------- */

function Spotlight({ p, t, lang, tech, onOpen, onTech }: { p: Project; t: Dict; lang: Lang; tech: string | null; onOpen: () => void; onTech: (s: string) => void }) {
  return (
    <article key={p.id} className="spotlight relative isolate overflow-hidden rounded-[40px] bg-[#0f2620] p-3 text-paper shadow-lift sm:p-4 lg:rounded-[48px]" style={accentVars(p)}>
      <div aria-hidden className="spotlight-glow pointer-events-none absolute -z-10" />
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
        <button type="button" onClick={onOpen} aria-label={`${t.projects.view}: ${p.name}`} data-glare onPointerMove={trackGlare} className="group relative block overflow-hidden rounded-[28px] rounded-tr-[64px] text-left sm:rounded-tr-[110px] lg:col-span-8 lg:rounded-[36px] lg:rounded-tr-[150px]">
          <div className="relative aspect-[16/9]">
            <Image src={p.src} alt={`${p.name} — ${p.tagline[lang]}`} fill priority={false} quality={85} sizes="(min-width:1480px) 920px, (min-width:1024px) 62vw, 96vw" className="object-cover transition duration-[1.4s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]" />
            <span aria-hidden className="glare absolute inset-0" />
          </div>
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-ink/80 p-1.5 text-[13px] sm:bottom-4 sm:left-4 sm:pr-4 font-extrabold text-paper backdrop-blur transition group-hover:bg-sol group-hover:text-ink">
            <span className="grid size-8 place-items-center rounded-full bg-sol text-ink">
              <Icon name="expand" className="size-4" strokeWidth={3.2} />
            </span>
            <span className="hidden sm:inline">{t.projects.view}</span>
          </span>
        </button>

        <div className="px-3 pb-5 sm:px-5 lg:col-span-4 lg:px-0 lg:py-6 lg:pr-8">
          <p className="flex items-center gap-3 text-xs font-extrabold uppercase tracking-[.22em] text-sol">
            <span className="h-[2px] w-8 rounded-full bg-sol" />
            {t.projects.featured}
            <span className="ml-auto font-mono text-sm tracking-normal text-paper/50">Nº {pad(indexOf(p))}</span>
          </p>
          <h3 className="mt-4 font-display text-[clamp(2.4rem,4.4vw,4.2rem)] font-extrabold leading-[.95] tracking-[-0.04em]">{p.name}</h3>
          <p className="mt-2 font-serif text-[clamp(1.3rem,1.8vw,1.7rem)] italic leading-tight text-paper/80">{p.tagline[lang]}</p>
          <Meta p={p} t={t} className="mt-5 text-paper/60" />
          <p className="mt-4 text-[17px] leading-relaxed text-paper/75">{p.desc[lang]}</p>
          <ul className="mt-5 space-y-2">
            {p.features.map((f) => (
              <li key={f.en} className="flex items-start gap-2.5 text-[15px] font-bold text-paper/90">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full" style={{ background: p.accent }}>
                  <Icon name="check" className="size-3.5 text-paper" strokeWidth={4.5} />
                </span>
                {f[lang]}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <StackChips p={p} active={tech} onTech={onTech} dark />
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- Gallery card ---------- */

function Card({ p, i, t, lang, tech, onOpen, onTech }: { p: Project; i: number; t: Dict; lang: Lang; tech: string | null; onOpen: () => void; onTech: (s: string) => void }) {
  const [outer, inner] = SHAPES[i % SHAPES.length];
  return (
    <article data-reveal style={{ ...delay((i % 2) * 120), ...accentVars(p) }} className="proj-card group relative">
      <button type="button" onClick={onOpen} aria-label={`${t.projects.view}: ${p.name}`} className="block w-full text-left">
        <div data-glare className={`relative bg-paper p-2 shadow-soft ring-1 ring-line transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-lift ${outer}`}>
          <div className={`relative aspect-[16/9] overflow-hidden bg-sand ${inner}`}>
            <Image src={p.src} alt={`${p.name} — ${p.tagline[lang]}`} fill sizes="(min-width:1480px) 680px, (min-width:768px) 46vw, 94vw" className="object-cover transition duration-[1.4s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.045]" />
            <span aria-hidden className="glare absolute inset-0" />
          </div>
          <span aria-hidden className="proj-accent absolute -bottom-px left-10 right-10 h-[3px] origin-center scale-x-0 rounded-full transition-transform duration-500 group-hover:scale-x-100" style={{ background: p.accent }} />
          <span className="absolute -top-3 left-7 rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-bold text-paper shadow-soft">Nº {pad(indexOf(p))}</span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4 px-1">
          <div className="min-w-0">
            <Meta p={p} t={t} className="text-muted" />
            <h3 className="mt-2 font-display text-[clamp(1.55rem,2.2vw,2.1rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">{p.name}</h3>
            <p className="mt-1 text-[16px] font-medium leading-snug text-muted">{p.tagline[lang]}</p>
          </div>
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper text-ink ring-1 ring-line transition duration-500 group-hover:rotate-45 group-hover:bg-sol">
            <Icon name="arrowUpRight" className="size-5" strokeWidth={3} />
          </span>
        </div>
      </button>
      <div className="mt-4 px-1">
        <StackChips p={p} active={tech} onTech={onTech} limit={5} />
      </div>
    </article>
  );
}

/* ---------- Case-study dialog ---------- */

function Dialog({ list, index, onClose, onMove, onTech }: { list: Project[]; index: number; onClose: () => void; onMove: (i: number) => void; onTech: (s: string) => void }) {
  const { t, lang } = useI18n();
  const closeRef = useRef<HTMLButtonElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const p = list[index];
  const go = useCallback((d: number) => onMove((index + d + list.length) % list.length), [index, list.length, onMove]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      prevFocus?.focus();
    };
  }, []);
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [index]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const nextP = list[(index + 1) % list.length];

  return (
    <div role="dialog" aria-modal="true" aria-label={p.name} className="lightbox fixed inset-0 z-[100]" style={accentVars(p)}>
      <div aria-hidden className="absolute inset-0 bg-[#0b1c17]/92 backdrop-blur-md" onClick={onClose} />
      <div aria-hidden className="dialog-glow pointer-events-none absolute inset-0" />
      <div ref={scroller} className="relative h-full overflow-y-auto overscroll-contain" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="lightbox-panel mx-auto grid max-w-[1360px] items-start gap-6 px-4 pb-10 pt-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-10 lg:pt-24" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <div className="min-w-0">
            <div key={p.id} className="lightbox-img overflow-hidden rounded-[30px] bg-paper p-2 shadow-lift">
              <Image src={p.src} alt={`${p.name} — ${p.tagline[lang]}`} width={p.w} height={p.h} quality={85} sizes="(min-width:1024px) 900px, 94vw" className="h-auto w-full rounded-[22px]" priority />
            </div>
            <div className="mt-5 flex items-center justify-between gap-4 text-paper">
              <p className="font-serif text-2xl italic text-paper/70">
                {pad(index + 1)} <span className="text-paper/30">/</span> {pad(list.length)}
              </p>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => go(-1)} aria-label={t.projects.prev} className="round-btn">
                  <Icon name="chevronLeft" className="size-6" strokeWidth={3} />
                </button>
                <button type="button" onClick={() => go(1)} className="group flex items-center gap-3 rounded-full bg-paper py-1.5 pl-1.5 pr-5 text-ink shadow-soft transition hover:bg-sol" aria-label={`${t.projects.next}: ${nextP.name}`}>
                  <span className="relative block h-11 w-[78px] overflow-hidden rounded-full">
                    <Image src={nextP.src} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <span className="hidden text-left sm:block">
                    <span className="block text-[10px] font-extrabold uppercase tracking-[.18em] text-muted">{t.projects.next}</span>
                    <span className="block font-display text-[15px] font-extrabold leading-tight">{nextP.name}</span>
                  </span>
                  <Icon name="chevronRight" className="size-5" strokeWidth={3} />
                </button>
              </div>
            </div>
          </div>

          <aside key={`${p.id}-info`} className="lightbox-img rounded-[32px] bg-paper p-6 text-ink shadow-lift sm:p-8 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-sm font-bold text-muted">Nº {pad(indexOf(p))}</span>
              <span className="h-1.5 w-16 rounded-full" style={{ background: p.accent }} />
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,3.4vw,3.2rem)] font-extrabold leading-[.95] tracking-[-0.04em]">{p.name}</h2>
            <p className="mt-2 font-serif text-[1.45rem] italic leading-tight text-muted">{p.tagline[lang]}</p>

            <dl className="mt-6 grid grid-cols-2 gap-3">
              {(
                [
                  [t.projects.industry, t.projects.industries[p.industry]],
                  [t.projects.platforms, p.platforms.join(" · ")],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-sand px-4 py-3 ring-1 ring-line">
                  <dt className="text-[10.5px] font-extrabold uppercase tracking-[.18em] text-muted">{k}</dt>
                  <dd className="mt-0.5 text-[15px] font-extrabold leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            {p.ai && (
              <p className="ai-badge mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-extrabold uppercase tracking-[.14em]">
                <Icon name="spark" className="size-3.5" strokeWidth={3} />
                {t.projects.ai}
              </p>
            )}

            <h3 className="mt-7 text-xs font-extrabold uppercase tracking-[.2em] text-coral">{t.projects.overview}</h3>
            <p className="mt-2 text-[16.5px] leading-relaxed text-ink/80">{p.desc[lang]}</p>

            <h3 className="mt-7 text-xs font-extrabold uppercase tracking-[.2em] text-coral">{t.projects.features}</h3>
            <ul className="mt-3 space-y-2.5">
              {p.features.map((f) => (
                <li key={f.en} className="flex items-start gap-3 text-[15.5px] font-bold">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full" style={{ background: p.accent }}>
                    <Icon name="check" className="size-4 text-paper" strokeWidth={4.5} />
                  </span>
                  {f[lang]}
                </li>
              ))}
            </ul>

            <h3 className="mt-7 text-xs font-extrabold uppercase tracking-[.2em] text-coral">{t.projects.stack}</h3>
            <div className="mt-3">
              <StackChips p={p} active={null} onTech={onTech} />
            </div>
            <p className="mt-3 text-[13px] font-semibold text-muted">{t.projects.stackHint}</p>
          </aside>
        </div>
      </div>
      <button ref={closeRef} type="button" onClick={onClose} aria-label={t.projects.close} className="round-btn absolute right-4 top-4 z-10 bg-ink text-paper ring-2 ring-paper/20 hover:bg-coral sm:right-8 sm:top-6">
        <Icon name="close" className="size-6" strokeWidth={3} />
      </button>
    </div>
  );
}

/* ---------- Section ---------- */

export default function Projects() {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [tech, setTech] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [box, setBox] = useState<{ list: Project[]; index: number } | null>(null);

  const list = useMemo(() => PROJECTS.filter((p) => matchFilter(p, filter) && (!tech || usesTech(p, tech))), [filter, tech]);
  const counts = useMemo(() => {
    const base = tech ? PROJECTS.filter((p) => usesTech(p, tech)) : PROJECTS;
    return Object.fromEntries(FILTERS.map((f) => [f.id, base.filter((p) => matchFilter(p, f.id)).length])) as Record<ProjectFilter, number>;
  }, [tech]);

  const lead = list[0];
  const rest = list.slice(1);
  const shown = expanded || rest.length <= PREVIEW ? rest : rest.slice(0, PREVIEW);

  const applyTech = useCallback((s: string) => {
    setTech((cur) => (cur && techKey(cur) === techKey(s) ? null : s));
    setFilter("all");
    setExpanded(false);
  }, []);

  // Skill chips elsewhere on the page ask for a technology through a window event.
  useEffect(() => {
    const on = (e: Event) => {
      const s = (e as CustomEvent<string>).detail;
      setTech(s);
      setFilter("all");
      setExpanded(false);
    };
    addEventListener(TECH_EVENT, on);
    return () => removeEventListener(TECH_EVENT, on);
  }, []);

  const open = (p: Project) => setBox({ list, index: list.indexOf(p) });
  const techFromDialog = (s: string) => {
    setBox(null);
    applyTech(s);
    requestAnimationFrame(() => document.getElementById("projects-gallery")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <section id="projects" className="relative overflow-x-clip bg-sand pb-28 pt-28 lg:pb-36 lg:pt-36">
      <Texture src="/textures/plaster.jpg" size={460} opacity={0.5} />
      <div aria-hidden className="absolute -left-40 top-40 size-[420px] rounded-full border-[48px] border-mata/10" />
      <div aria-hidden className="absolute -right-24 top-[38%] size-[300px] rounded-full bg-sol/25 blur-2xl" />

      <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div data-reveal>
              <Kicker icon="rocket">{t.projects.kicker}</Kicker>
            </div>
            <SectionTitle className="mt-6">
              <span data-reveal style={delay(80)} className="block text-balance">
                {t.projects.title}
                <span className="text-sol">.</span>
              </span>
            </SectionTitle>
          </div>
          <p data-reveal style={delay(160)} className="max-w-[46ch] text-xl font-medium leading-relaxed text-muted lg:col-span-4 lg:pb-3">
            {t.projects.intro}
          </p>
        </div>

        <div id="projects-gallery" data-reveal style={delay(200)} className="mt-12 flex scroll-mt-28 flex-wrap items-center gap-4">
          <Filters
            value={filter}
            onChange={(f) => {
              setFilter(f);
              setExpanded(false);
            }}
            counts={counts}
          />
          {tech && (
            <p className="flex items-center gap-2 rounded-full bg-sol py-1.5 pl-4 pr-1.5 text-[15px] font-extrabold shadow-soft">
              <span className="text-ink/70">{t.projects.builtWith}</span>
              <span>{tech}</span>
              <span className="rounded-full bg-ink/10 px-2 py-0.5 text-[12px]">{list.length}</span>
              <button type="button" onClick={() => setTech(null)} aria-label={t.projects.clear} className="grid size-8 place-items-center rounded-full bg-ink text-paper transition hover:bg-coral">
                <Icon name="close" className="size-4" strokeWidth={3.4} />
              </button>
            </p>
          )}
        </div>

        {lead && (
          <div data-reveal="scale" className="mt-10">
            <Spotlight p={lead} t={t} lang={lang} tech={tech} onOpen={() => open(lead)} onTech={applyTech} />
          </div>
        )}

        {shown.length > 0 && (
          <div key={`${filter}-${tech}`} onPointerMove={trackGlare} className="mt-20 grid gap-x-10 gap-y-16 md:grid-cols-2 md:pb-24 lg:gap-x-14">
            {shown.map((p, i) => (
              <div key={p.id} className={i % 2 ? "md:translate-y-24" : ""}>
                <Card p={p} i={i} t={t} lang={lang} tech={tech} onOpen={() => open(p)} onTech={applyTech} />
              </div>
            ))}
          </div>
        )}

        {rest.length > PREVIEW && (
          <div className="relative mt-16 flex items-center justify-center gap-6">
            <span aria-hidden className="h-px flex-1 bg-line" />
            <button
              type="button"
              onClick={() => {
                if (expanded) document.getElementById("projects-gallery")?.scrollIntoView({ behavior: "smooth", block: "start" });
                setExpanded((e) => !e);
              }}
              aria-expanded={expanded}
              className="btn-primary group"
            >
              {expanded ? t.projects.less : `${t.projects.more} · ${list.length}`}
              <span className="btn-primary-icon">
                <Icon name={expanded ? "arrowUp" : "arrowRight"} className={`size-5 ${expanded ? "" : "rotate-90"}`} strokeWidth={3} />
              </span>
            </button>
            <span aria-hidden className="h-px flex-1 bg-line" />
          </div>
        )}
      </div>

      {box && <Dialog list={box.list} index={box.index} onClose={() => setBox(null)} onMove={(i) => setBox((b) => (b ? { ...b, index: i } : b))} onTech={techFromDialog} />}
    </section>
  );
}

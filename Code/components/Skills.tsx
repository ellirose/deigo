"use client";

import type { CSSProperties, ReactNode } from "react";
import { TECH_USE, showProjectsWith, techKey } from "@/lib/projects";
import { SKILLS, SKILL_COUNT, groupItems, type SkillGroup, type SkillGroupId } from "@/lib/skills";
import NeuralMesh from "./canvas/NeuralMesh";
import { useI18n } from "./i18n";
import { Icon } from "./Icons";
import { Kicker, SectionTitle, Texture, delay } from "./ui";

/* ─────────────────────────────────────────────────────────────────────────────
   Skills — ten groups across code, design and video on a bento of shaped cards.
   Every technology that ships in the showcase is highlighted with a sun dot and a
   project count; selecting it filters the Projects section to the work built with
   it. The design and video cards link to the Design lab and the AI Studio.
   ───────────────────────────────────────────────────────────────────────────── */

type Shape = "tab" | "arch" | "rise" | "leaf" | "film" | "swatch" | "plain";
type Look = { shape: Shape; span: string; tone: string; dark?: boolean; file?: string; link?: { href: string; key: "designLink" | "videoLink" } };

const LOOK: Record<SkillGroupId, Look> = {
  web: { shape: "tab", span: "lg:col-span-4", tone: "bg-coral text-paper", file: "index.html" },
  frontend: { shape: "arch", span: "lg:col-span-4", tone: "bg-mar text-paper" },
  backend: { shape: "rise", span: "lg:col-span-4", tone: "bg-azul text-paper" },
  design: { shape: "swatch", span: "lg:col-span-6", tone: "bg-coral text-paper", link: { href: "#work", key: "designLink" } },
  video: { shape: "film", span: "lg:col-span-6", tone: "bg-ink text-paper", link: { href: "#studio", key: "videoLink" } },
  ai: { shape: "plain", span: "lg:col-span-7", tone: "bg-sol text-ink", dark: true },
  data: { shape: "leaf", span: "lg:col-span-5", tone: "bg-mata text-paper" },
  mobile: { shape: "tab", span: "lg:col-span-6", tone: "bg-azul text-paper", file: "App.swift" },
  chat: { shape: "arch", span: "md:col-span-1 lg:col-span-3", tone: "bg-coral text-paper" },
  tools: { shape: "rise", span: "md:col-span-1 lg:col-span-3", tone: "bg-mata text-paper" },
};

const RADIUS: Record<Shape, string> = {
  tab: "28px",
  arch: "220px 220px 28px 28px / 120px 120px 28px 28px",
  rise: "28px 120px 28px 28px",
  leaf: "110px 28px 110px 28px",
  film: "22px",
  swatch: "28px 28px 120px 28px",
  plain: "36px",
};

function Chip({ name, dark }: { name: string; dark?: boolean }) {
  const { t } = useI18n();
  const n = TECH_USE[techKey(name)] ?? 0;
  if (!n)
    return (
      <li className={`rounded-full px-3.5 py-1.5 text-[14px] font-bold ring-1 ${dark ? "bg-paper/8 text-paper/80 ring-paper/15" : "bg-sand text-ink/80 ring-line"}`}>{name}</li>
    );
  return (
    <li>
      <button
        type="button"
        onClick={() => showProjectsWith(name)}
        title={`${t.skills.show} ${name}`}
        aria-label={`${t.skills.show} ${name} (${n})`}
        className={`skill-chip group/chip flex items-center gap-2 rounded-full py-1.5 pl-3 pr-1.5 text-[14px] font-extrabold ring-1 transition duration-300 hover:-translate-y-0.5 ${
          dark ? "bg-paper/12 text-paper ring-sol/50 hover:bg-sol hover:text-ink" : "bg-paper text-ink ring-ink/15 shadow-[0_6px_14px_-10px_rgb(28_43_39_/_.5)] hover:bg-sol hover:ring-sol"
        }`}
      >
        <span aria-hidden className="size-2 rounded-full bg-sol ring-2 ring-sol/30 group-hover/chip:bg-ink" />
        {name}
        <span className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none ${dark ? "bg-paper/15" : "bg-sand"} group-hover/chip:bg-ink/10`}>{n}</span>
      </button>
    </li>
  );
}

function Perforations() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-6 flex justify-between">
      {Array.from({ length: 16 }, (_, i) => (
        <span key={i} className="h-2.5 w-4 rounded-[3px] bg-sand ring-1 ring-line" />
      ))}
    </div>
  );
}

function Card({ g, i, children }: { g: SkillGroup; i: number; children: ReactNode }) {
  const { t } = useI18n();
  const look = LOOK[g.id];
  const count = groupItems(g).length;
  return (
    <div data-reveal style={delay((i % 3) * 110)} className={`drop-soft ${look.span} ${look.shape === "tab" ? "pt-10" : ""}`}>
      <article
        className={`relative flex h-full flex-col overflow-hidden p-7 sm:p-9 ${look.dark ? "bg-[#0f2620] text-paper" : "bg-paper ring-1 ring-line"} ${look.shape === "arch" ? "pt-14 sm:pt-16" : ""} ${look.shape === "film" ? "py-12 sm:py-14" : ""} ${look.shape === "swatch" ? "pt-12 sm:pt-14" : ""}`}
        style={{ borderRadius: RADIUS[look.shape], borderTopLeftRadius: look.shape === "tab" ? 0 : undefined, overflow: look.shape === "tab" ? "visible" : undefined }}
      >
        {look.shape === "tab" && (
          <div aria-hidden className="absolute -top-10 left-[-1px] flex h-10 w-[min(240px,62%)] items-center gap-2 rounded-t-[22px] border border-b-0 border-line bg-paper px-5">
            <span className="size-2.5 rounded-full bg-coral" />
            <span className="size-2.5 rounded-full bg-sol" />
            <span className="size-2.5 rounded-full bg-mata" />
            <span className="ml-2 font-mono text-xs font-semibold text-muted">{look.file}</span>
          </div>
        )}
        {look.shape === "film" && (
          <>
            <div className="absolute inset-x-0 top-4">
              <Perforations />
            </div>
            <div className="absolute inset-x-0 bottom-4">
              <Perforations />
            </div>
          </>
        )}
        {look.shape === "swatch" && (
          // Brazilian palette strip, like the top of a colour swatch card
          <div aria-hidden className="absolute inset-x-0 top-0 flex h-3.5">
            {["bg-mata", "bg-sol", "bg-coral", "bg-mar", "bg-azul", "bg-ink"].map((c) => (
              <span key={c} className={`flex-1 ${c}`} />
            ))}
          </div>
        )}
        {look.dark && (
          <>
            <NeuralMesh className="absolute inset-0 h-full w-full opacity-70" />
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-[340px] rounded-full bg-sol/20 blur-3xl" />
          </>
        )}

        <div className="relative flex items-start justify-between gap-4">
          <span className={`grid size-[clamp(64px,5.4vw,80px)] place-items-center rounded-[24px] ${look.tone} shadow-[0_18px_30px_-14px_rgb(28_43_39_/_.45)]`} style={{ "--icon-accent": look.tone.includes("text-ink") ? "rgb(255 255 255 / .6)" : "rgb(255 255 255 / .22)" } as CSSProperties}>
            <Icon name={g.icon} className="size-[60%]" strokeWidth={2.4} />
          </span>
          <div className={`text-right ${look.shape === "rise" ? "mr-10 mt-6" : ""}`}>
            <span className={`block font-serif text-5xl italic leading-none ${look.dark ? "text-paper/25" : "text-line"}`}>{String(i + 1).padStart(2, "0")}</span>
            <span className={`mt-1 block whitespace-nowrap text-[11px] font-extrabold uppercase tracking-[.18em] ${look.dark ? "text-paper/60" : "text-muted"}`}>
              {count} {t.skills.techs}
            </span>
          </div>
        </div>
        <h3 className="relative mt-6 font-display text-[clamp(1.55rem,2vw,2.1rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">{t.skills.groups[g.id]}</h3>
        <div className="relative mt-auto pt-6">{children}</div>
        {look.link && (
          <a href={look.link.href} className="link-sweep relative mt-6 inline-flex items-center gap-2 self-start text-[15px] font-extrabold">
            {t.skills[look.link.key]}
            <Icon name="arrowRight" className="size-4" strokeWidth={3} />
          </a>
        )}
      </article>
    </div>
  );
}

export default function Skills() {
  const { t } = useI18n();
  return (
    <section id="skills" className="relative overflow-hidden bg-sand pb-28 pt-28 lg:pb-36 lg:pt-36">
      <Texture src="/textures/linen.jpg" size={520} opacity={0.32} />
      <div aria-hidden className="absolute -right-40 top-24 size-[520px] rounded-full border-[56px] border-mar/10" />

      <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div data-reveal>
              <Kicker icon="spark" tone="azul">
                {t.skills.kicker}
              </Kicker>
            </div>
            <SectionTitle className="mt-6">
              <span data-reveal style={delay(80)} className="block text-balance">
                {t.skills.title}
              </span>
            </SectionTitle>
          </div>
          <div className="lg:col-span-5 lg:pb-3">
            <p data-reveal style={delay(160)} className="max-w-[46ch] text-xl font-medium leading-relaxed text-muted">
              {t.skills.intro}
            </p>
            <div data-reveal style={delay(220)} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="flex items-baseline gap-2">
                <span className="font-display text-5xl font-extrabold tracking-[-0.04em] text-azul">{SKILL_COUNT}</span>
                <span className="max-w-[14ch] text-sm font-bold leading-tight text-muted">{t.skills.total}</span>
              </p>
              <p className="flex items-center gap-2 text-sm font-bold text-ink/80">
                <span aria-hidden className="size-2.5 rounded-full bg-sol ring-4 ring-sol/30" />
                {t.skills.legend}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-12 lg:gap-7">
          {SKILLS.map((g, i) => (
            <Card key={g.id} g={g} i={i}>
              {g.rows ? (
                <div className="space-y-4">
                  {g.rows.map((r) => (
                    <div key={r.label} className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:gap-4">
                      <span className="w-[8.5rem] shrink-0 pt-1.5 text-[12px] font-extrabold uppercase tracking-[.18em] text-coral">{t.skills.rows[r.label]}</span>
                      <ul className="flex flex-wrap gap-2">
                        {r.items.map((s) => (
                          <Chip key={s} name={s} />
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {g.items!.map((s) => (
                    <Chip key={s} name={s} dark={LOOK[g.id].dark} />
                  ))}
                </ul>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

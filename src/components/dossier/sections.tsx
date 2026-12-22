'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Globe,
  Mail,
  Send,
  X,
} from 'lucide-react';
import {
  EXPERIENCES,
  IDENTITY,
  PROJECTS,
  PUBLICATIONS,
  SKILL_GROUPS,
  UI_COPY,
  WEB_SHOWCASE,
  type Locale,
  type NodeId,
  type ProjectDomain,
  type ProjectItem,
  type WebsiteShowcaseItem,
} from '@/data/portfolio';
import {
  P5Heading,
  P5PortraitFrame,
  P5RibbonButton,
  P5StarIcon,
  P5Tag,
} from '@/components/ui/P5Primitives';
import { p5Sfx } from '@/lib/sfx';

export function ProfileDossier({
  locale,
  onNavigateNode,
}: {
  locale: Locale;
  onNavigateNode?: (nodeId: NodeId) => void;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
        {/* Anonymous P5 monochrome default -> clean bright real B&W face on hover/toggle */}
        <div className="md:col-span-5 flex flex-col items-center md:items-start gap-3">
          <P5PortraitFrame
            revealed={revealed}
            alt={IDENTITY.fullName}
            onToggle={() => setRevealed((v) => !v)}
          />

          <P5RibbonButton
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setRevealed((v) => !v)}
          >
            {revealed ? UI_COPY.profile.viewInk[locale] : UI_COPY.profile.viewReal[locale]}
          </P5RibbonButton>
        </div>

        {/* Bio & Identity */}
        <div className="md:col-span-7 space-y-5">
          <P5Heading
            title={UI_COPY.profile.heading[locale]}
            subtitle={UI_COPY.profile.sub[locale]}
            highlightIndex={1}
          />

          <div className="space-y-1.5">
            <h3 className="font-display text-2xl sm:text-3xl tracking-[0.03em] text-white uppercase">
              {IDENTITY.fullName}
            </h3>
            <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.08em] text-neutral-300 uppercase">
              {IDENTITY.roles[locale]}
            </p>
            <p className="text-xs sm:text-sm text-neutral-400">
              {IDENTITY.institution[locale]}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 bg-white text-black px-3 py-1 p5-skew-box border border-black font-mono text-[11px] font-black uppercase tracking-[0.08em]">
            <P5StarIcon className="w-3.5 h-3.5 text-black" />
            <span>{IDENTITY.availability[locale]}</span>
          </div>

          <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed text-neutral-200 border-l-4 border-white pl-4">
            {IDENTITY.bio[locale].map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {onNavigateNode && (
            <div className="flex flex-wrap gap-3 pt-2">
              <P5RibbonButton
                type="button"
                variant="white"
                withShard
                onClick={() => onNavigateNode('projects')}
              >
                {UI_COPY.profile.exploreProjects[locale]}
              </P5RibbonButton>
              <P5RibbonButton
                type="button"
                variant="black"
                onClick={() => onNavigateNode('contact')}
              >
                {UI_COPY.profile.contactNow[locale]}
              </P5RibbonButton>
            </div>
          )}
        </div>
      </div>

      {/* Core Disciplines */}
      <div className="space-y-3 pt-2">
        <div className="font-mono text-xs font-black tracking-[0.14em] text-neutral-400 uppercase">
          {'// '}
          {UI_COPY.profile.pillarsHeading[locale]}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {IDENTITY.focusPillars.map((pillar) => (
            <div
              key={pillar.code}
              className="relative bg-[#111111] border-2 border-white p-4 shadow-[5px_5px_0_#ffffff] -skew-x-[2deg]"
            >
              <div className="skew-x-[2deg] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black bg-white text-black px-2 py-0.5">
                    {pillar.code}
                  </span>
                </div>
                <h4 className="font-display text-xl uppercase tracking-wide text-white">
                  {pillar.title[locale]}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  {pillar.desc[locale]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExperienceDossier({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-7">
      <P5Heading
        title={UI_COPY.experience.heading[locale]}
        subtitle={UI_COPY.experience.sub[locale]}
        highlightIndex={0}
      />

      <div className="space-y-5 relative before:hidden sm:before:block before:content-[''] before:absolute before:left-4 before:top-3 before:bottom-3 before:w-[3px] before:bg-white/80">
        {EXPERIENCES.map((item) => (
          <article
            key={item.id}
            className="relative sm:pl-12"
          >
            {/* Diamond timeline marker */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute left-[9px] top-6 w-3.5 h-3.5 bg-white border-2 border-black rotate-45"
            />
            <div className="bg-[#101010] border-2 border-white p-5 shadow-[6px_6px_0_#ffffff] transition-transform duration-150 hover:-translate-y-0.5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <P5Tag inverted>{item.code}</P5Tag>
                  <P5Tag>{item.kind.toUpperCase()}</P5Tag>
                </div>
                <span className="font-mono text-xs font-bold text-neutral-300 uppercase">
                  {item.period[locale]}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-white uppercase leading-tight">
                {item.title[locale]}
              </h3>
              <p className="font-mono text-xs sm:text-sm font-bold text-white/90 mt-1">
                {item.organization}
              </p>
              {item.subdivision && (
                <p className="font-mono text-xs text-neutral-400 mt-0.5">
                  {item.subdivision[locale]} · {item.location}
                </p>
              )}

              <p className="text-sm text-neutral-200 mt-3 leading-relaxed">
                {item.summary[locale]}
              </p>

              <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-neutral-300">
                {item.bullets[locale].map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0 rotate-45" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] font-bold px-2 py-0.5 border border-neutral-600 text-neutral-300 uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const DOMAIN_FILTERS: ProjectDomain[] = ['all', 'quant', 'data-science', 'software'];

function CaseStudyView({
  project,
  locale,
  onBack,
}: {
  project: ProjectItem;
  locale: Locale;
  onBack: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <P5RibbonButton type="button" variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{UI_COPY.projects.backToList[locale]}</span>
        </P5RibbonButton>
        <div className="flex items-center gap-2">
          <P5Tag inverted>{project.caseCode}</P5Tag>
          <P5Tag>{project.year}</P5Tag>
        </div>
      </div>

      <div className="bg-white text-black p-5 sm:p-6 border-2 border-black shadow-[7px_7px_0_#ffffff] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 p5-halftone-light opacity-25 pointer-events-none"
        />
        <div className="relative space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-black text-white px-2.5 py-0.5 font-mono text-[10px] font-black tracking-widest uppercase">
              {project.badgeLabel[locale]}
            </span>
            <span className="font-mono text-[10px] font-black tracking-widest uppercase text-neutral-700">
              {project.primaryLanguage}
            </span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-wide uppercase leading-none">
            {project.title}
          </h3>
          <p className="font-mono text-xs sm:text-sm font-bold text-neutral-800">
            {project.subtitle[locale]}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="bg-[#101010] border-2 border-white p-5 space-y-2.5">
          <h4 className="font-mono text-xs font-black tracking-[0.12em] uppercase bg-white text-black inline-block px-2 py-0.5">
            {UI_COPY.projects.problem[locale]}
          </h4>
          <p className="text-sm text-neutral-200 leading-relaxed">
            {project.problem[locale]}
          </p>
        </section>

        <section className="bg-[#101010] border-2 border-white p-5 space-y-2.5">
          <h4 className="font-mono text-xs font-black tracking-[0.12em] uppercase bg-white text-black inline-block px-2 py-0.5">
            {UI_COPY.projects.highlights[locale]}
          </h4>
          <ul className="space-y-2 text-sm text-neutral-200">
            {project.highlights[locale].map((h, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <P5StarIcon className="w-3.5 h-3.5 text-white shrink-0 mt-1" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-[#101010] border-2 border-white p-5 space-y-3">
        <h4 className="font-mono text-xs font-black tracking-[0.12em] uppercase bg-white text-black inline-block px-2 py-0.5">
          {UI_COPY.projects.architecture[locale]}
        </h4>
        <ul className="space-y-2.5 text-sm text-neutral-200 leading-relaxed">
          {project.architecture[locale].map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="font-mono text-xs font-black bg-white text-black px-1.5 py-0.5 shrink-0">
                0{i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <P5Tag key={tech}>{tech}</P5Tag>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => p5Sfx.playHover()}
              onClick={() => p5Sfx.playClick()}
              className="inline-flex items-center gap-2 bg-black text-white border-2 border-white px-5 py-2.5 p5-skew-box shadow-[4px_4px_0_#ffffff] font-mono text-xs font-black uppercase tracking-[0.1em] hover:bg-white hover:text-black transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{UI_COPY.projects.liveSite[locale]}</span>
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => p5Sfx.playHover()}
            onClick={() => p5Sfx.playClick()}
            className="inline-flex items-center gap-2 bg-white text-black border-2 border-black px-5 py-2.5 p5-skew-box shadow-[4px_4px_0_#ffffff] font-mono text-xs font-black uppercase tracking-[0.1em] hover:bg-black hover:text-white hover:border-white transition-colors"
          >
            <span>{UI_COPY.projects.viewRepo[locale]}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ProjectsDossier({
  locale,
  selectedSlug,
  onSelectCase,
}: {
  locale: Locale;
  selectedSlug: string | null;
  onSelectCase: (slug: string | null) => void;
}) {
  const [domain, setDomain] = useState<ProjectDomain>('all');
  const [previewItem, setPreviewItem] = useState<WebsiteShowcaseItem | null>(null);

  const selectedProject = useMemo(
    () => (selectedSlug ? PROJECTS.find((p) => p.slug === selectedSlug) ?? null : null),
    [selectedSlug]
  );

  const filtered = useMemo(() => {
    if (domain === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.domains.includes(domain));
  }, [domain]);

  if (selectedProject) {
    return (
      <CaseStudyView
        project={selectedProject}
        locale={locale}
        onBack={() => onSelectCase(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <P5Heading
        title={UI_COPY.projects.heading[locale]}
        subtitle={UI_COPY.projects.sub[locale]}
        highlightIndex={1}
      />

      {/* Domain Filters */}
      <div className="flex flex-wrap gap-2.5">
        {DOMAIN_FILTERS.map((d) => {
          const count =
            d === 'all'
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.domains.includes(d)).length;
          return (
            <P5RibbonButton
              key={d}
              type="button"
              size="sm"
              active={domain === d}
              variant={domain === d ? 'white' : 'black'}
              onClick={() => setDomain(d)}
            >
              {UI_COPY.projects.filters[d][locale]} [{count}]
            </P5RibbonButton>
          );
        })}
      </div>

      {/* Case File Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((project) => (
          <article
            key={project.slug}
            onClick={() => {
              p5Sfx.playSlash();
              onSelectCase(project.slug);
            }}
            onMouseEnter={() => p5Sfx.playHover()}
            className={`group relative cursor-pointer border-2 p-5 transition-all duration-150 hover:-translate-y-1 flex flex-col gap-3 ${
              project.featured
                ? 'bg-white text-black border-black shadow-[6px_6px_0_#ffffff] hover:shadow-[8px_8px_0_#ffffff]'
                : 'bg-[#101010] text-white border-white shadow-[5px_5px_0_#ffffff] hover:bg-[#191919]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-mono text-[10px] font-black tracking-[0.12em] uppercase px-2 py-0.5 p5-skew-box ${
                  project.featured ? 'bg-black text-white' : 'bg-white text-black'
                }`}
              >
                {project.badgeLabel[locale]}
              </span>
              <span
                className={`font-mono text-[10px] font-bold tracking-[0.08em] ${
                  project.featured ? 'text-neutral-700' : 'text-neutral-400'
                }`}
              >
                {project.caseCode} · {project.primaryLanguage}
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl sm:text-[26px] uppercase tracking-wide leading-tight break-words">
                {project.title}
              </h3>
              <p
                className={`font-mono text-[11px] font-bold mt-1 ${
                  project.featured ? 'text-neutral-800' : 'text-neutral-300'
                }`}
              >
                {project.subtitle[locale]}
              </p>
            </div>

            <p
              className={`text-xs sm:text-sm leading-relaxed line-clamp-3 ${
                project.featured ? 'text-neutral-800' : 'text-neutral-300'
              }`}
            >
              {project.summary[locale]}
            </p>

            <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
              {project.stack.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className={`font-mono text-[10px] font-bold px-2 py-0.5 border uppercase ${
                    project.featured
                      ? 'border-black text-black'
                      : 'border-neutral-600 text-neutral-300'
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-current/20 gap-2">
              <span className="font-mono text-[11px] font-black tracking-[0.1em] uppercase group-hover:translate-x-1 transition-transform">
                {UI_COPY.projects.inspectCase[locale]}
              </span>
              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`font-mono text-[10px] font-black uppercase px-2 py-0.5 p5-skew-box transition-colors ${
                      project.featured
                        ? 'bg-black text-white hover:bg-neutral-800'
                        : 'bg-white text-black hover:bg-neutral-200'
                    }`}
                  >
                    {UI_COPY.projects.liveSite[locale]}
                  </a>
                )}
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`font-mono text-[10px] font-bold uppercase underline underline-offset-4 ${
                    project.featured
                      ? 'text-black hover:text-neutral-600'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Deployed Website Screenshot Showcase */}
      {WEB_SHOWCASE.length > 0 && (
        <section className="space-y-4 pt-4">
          <div className="font-mono text-xs font-black tracking-[0.14em] text-neutral-400 uppercase">
            {'// '}
            {UI_COPY.projects.showcaseHeading[locale]}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WEB_SHOWCASE.map((site) => (
              <article
                key={site.id}
                className="bg-[#101010] border-2 border-white shadow-[5px_5px_0_#ffffff] flex flex-col overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => {
                    p5Sfx.playClick();
                    setPreviewItem(site);
                  }}
                  className="group relative aspect-[16/10] w-full bg-black overflow-hidden border-b-2 border-white cursor-pointer text-left"
                >
                  <img
                    src={site.screenshotSrc}
                    alt={site.title}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 bg-black/90 text-white border border-white px-2 py-0.5 font-mono text-[10px] font-black uppercase tracking-wider">
                    ZOOM ↗
                  </span>
                </button>
                <div className="p-4 flex flex-col gap-3 flex-1">
                  <div>
                    <h4 className="font-display text-xl uppercase tracking-wide text-white leading-tight">
                      {site.title}
                    </h4>
                    <p className="text-xs text-neutral-300 mt-1 leading-relaxed">
                      {site.subtitle[locale]}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {site.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] font-bold px-2 py-0.5 border border-neutral-600 text-neutral-300 uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/20 gap-2">
                    <a
                      href={site.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => p5Sfx.playHover()}
                      onClick={() => p5Sfx.playClick()}
                      className="inline-flex items-center gap-1.5 bg-white text-black px-3 py-1 p5-skew-box font-mono text-[11px] font-black uppercase hover:bg-neutral-200 transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>{UI_COPY.projects.liveSite[locale]}</span>
                    </a>
                    {site.repoUrl && (
                      <a
                        href={site.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10px] font-bold uppercase text-neutral-300 hover:text-white underline underline-offset-4"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal for Website Showcase Screenshots */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#101010] border-2 border-white shadow-[8px_8px_0_#ffffff] overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b-2 border-white bg-black">
              <span className="font-display text-lg uppercase tracking-wide text-white">
                {previewItem.title}
              </span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="bg-white text-black p-1 cursor-pointer hover:bg-neutral-200"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src={previewItem.screenshotSrc}
              alt={previewItem.title}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export function ResearchDossier({
  locale,
  onOpenProject,
}: {
  locale: Locale;
  onOpenProject?: (slug: string) => void;
}) {
  return (
    <div className="space-y-8">
      <P5Heading
        title={UI_COPY.research.heading[locale]}
        subtitle={UI_COPY.research.sub[locale]}
        highlightIndex={0}
      />

      {/* Peer-reviewed 2026 Publications */}
      <section className="space-y-4">
        <div className="font-mono text-xs font-black tracking-[0.14em] text-neutral-400 uppercase">
          {'// '}
          {UI_COPY.research.papersHeading[locale]}
        </div>
        <div className="grid grid-cols-1 gap-4">
          {PUBLICATIONS.map((pub) => (
            <article
              key={pub.id}
              className="bg-white text-black border-2 border-black p-5 shadow-[6px_6px_0_#ffffff] relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 p5-halftone-light opacity-20 pointer-events-none"
              />
              <div className="relative space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-black text-white px-2.5 py-0.5 p5-skew-box font-mono text-[10px] font-black tracking-[0.1em]">
                    {pub.code} · {pub.venue}
                  </span>
                  <span className="font-mono text-[11px] font-black uppercase">
                    {pub.roleNote[locale]}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide leading-snug">
                  {pub.title}
                </h3>
                <p className="text-sm text-neutral-800 leading-relaxed">
                  {pub.summary[locale]}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {pub.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[10px] font-bold border border-black px-2 py-0.5 uppercase"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {pub.doiUrl && (
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => p5Sfx.playHover()}
                        onClick={() => p5Sfx.playClick()}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-black uppercase border-2 border-black bg-white text-black px-3 py-1 p5-skew-box hover:bg-black hover:text-white transition-colors"
                      >
                        <span>{UI_COPY.research.openDoi[locale]}</span>
                      </a>
                    )}
                    {pub.pdfUrl && (
                      <a
                        href={pub.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        onMouseEnter={() => p5Sfx.playHover()}
                        onClick={() => p5Sfx.playClick()}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-black uppercase bg-black text-white px-3 py-1 p5-skew-box hover:bg-neutral-800 transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{UI_COPY.research.downloadPdf[locale]}</span>
                      </a>
                    )}
                    {pub.relatedProjectSlug && onOpenProject && (
                      <button
                        type="button"
                        onClick={() => {
                          p5Sfx.playSlash();
                          onOpenProject(pub.relatedProjectSlug!);
                        }}
                        className="font-mono text-[11px] font-black uppercase bg-black text-white px-3 py-1 p5-skew-box cursor-pointer hover:bg-neutral-800 transition-colors"
                      >
                        {UI_COPY.research.openRelated[locale]}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Technical Arsenal */}
      <section className="space-y-4">
        <div className="font-mono text-xs font-black tracking-[0.14em] text-neutral-400 uppercase">
          {'// '}
          {UI_COPY.research.arsenalHeading[locale]}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="bg-[#101010] border-2 border-white p-4 shadow-[5px_5px_0_#ffffff] space-y-3"
            >
              <div className="flex items-center justify-between border-b border-white/25 pb-2">
                <h4 className="font-display text-xl uppercase tracking-wide text-white">
                  {group.title[locale]}
                </h4>
                <span className="font-mono text-[10px] font-black bg-white text-black px-1.5 py-0.5">
                  {group.code}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <P5Tag key={skill}>{skill}</P5Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Competitive Programming */}
      <section className="bg-[#101010] border-2 border-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[6px_6px_0_#ffffff]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <P5Tag inverted>{UI_COPY.research.cpHeading[locale]}</P5Tag>
            <span className="font-mono text-xs font-bold text-neutral-300">
              @{IDENTITY.codeforcesHandle}
            </span>
          </div>
          <p className="text-sm text-neutral-200 max-w-xl">
            {UI_COPY.research.cpBody[locale]}
          </p>
        </div>
        <a
          href={IDENTITY.codeforcesUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => p5Sfx.playHover()}
          onClick={() => p5Sfx.playClick()}
          className="shrink-0 inline-flex items-center gap-2 bg-white text-black px-4 py-2.5 p5-skew-box font-mono text-xs font-black uppercase tracking-[0.1em] hover:bg-black hover:text-white border-2 border-white transition-colors"
        >
          <span>{UI_COPY.research.cpCta[locale]}</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </section>
    </div>
  );
}

export function ContactDossier({ locale }: { locale: Locale }) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<'recruiter' | 'project' | 'general'>('recruiter');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'mailto' | 'api' | 'error' | 'fallback'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      p5Sfx.playClick();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const launchMailto = () => {
    const subject = encodeURIComponent(
      `[Portfolio · ${topic.toUpperCase()}] Message from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${IDENTITY.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 4) {
      setStatus('error');
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    if (endpoint) {
      setStatus('sending');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, topic, message }),
        });
        if (res.ok) {
          p5Sfx.playSlash();
          setStatus('api');
          setName('');
          setEmail('');
          setMessage('');
          return;
        }
        launchMailto();
        setStatus('fallback');
      } catch {
        launchMailto();
        setStatus('fallback');
      }
      return;
    }

    p5Sfx.playSlash();
    launchMailto();
    setStatus('mailto');
  };

  const directChannels = [
    { label: 'LINKEDIN', value: '/in/alidzaki', href: IDENTITY.linkedinUrl },
    { label: 'GITHUB', value: 'nemo414', href: IDENTITY.githubUrl },
    { label: 'CODEFORCES', value: 'alidzakrd', href: IDENTITY.codeforcesUrl },
    ...(IDENTITY.kaggleUrl
      ? [{ label: 'KAGGLE', value: IDENTITY.kaggleHandle || 'kaggle', href: IDENTITY.kaggleUrl }]
      : []),
  ];

  return (
    <div className="space-y-7">
      <P5Heading
        title={UI_COPY.contact.heading[locale]}
        subtitle={UI_COPY.contact.sub[locale]}
        highlightIndex={1}
      />

      <p className="text-sm sm:text-[15px] text-neutral-200 max-w-2xl leading-relaxed border-l-4 border-white pl-4">
        {UI_COPY.contact.intro[locale]}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-[#101010] border-2 border-white p-5 sm:p-6 shadow-[6px_6px_0_#ffffff] space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="font-mono text-[10px] font-black tracking-[0.12em] text-neutral-300 uppercase">
                {UI_COPY.contact.formName[locale]}
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Jane Recruiter"
                className="w-full bg-black border-2 border-neutral-600 focus:border-white px-3 py-2 text-sm text-white placeholder:text-neutral-600 outline-none font-sans"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="font-mono text-[10px] font-black tracking-[0.12em] text-neutral-300 uppercase">
                {UI_COPY.contact.formEmail[locale]}
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@company.com"
                className="w-full bg-black border-2 border-neutral-600 focus:border-white px-3 py-2 text-sm text-white placeholder:text-neutral-600 outline-none font-sans"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="font-mono text-[10px] font-black tracking-[0.12em] text-neutral-300 uppercase">
              {UI_COPY.contact.formTopic[locale]}
            </span>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value as 'recruiter' | 'project' | 'general')}
              className="w-full bg-black border-2 border-neutral-600 focus:border-white px-3 py-2 text-sm text-white outline-none font-mono"
            >
              <option value="recruiter">{UI_COPY.contact.topicOptions.recruiter[locale]}</option>
              <option value="project">{UI_COPY.contact.topicOptions.project[locale]}</option>
              <option value="general">{UI_COPY.contact.topicOptions.general[locale]}</option>
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="font-mono text-[10px] font-black tracking-[0.12em] text-neutral-300 uppercase">
              {UI_COPY.contact.formMessage[locale]}
            </span>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder={
                locale === 'en'
                  ? 'Tell me about the role, team, or project...'
                  : 'Ceritakan posisi, tim, atau proyek yang ingin didiskusikan...'
              }
              className="w-full bg-black border-2 border-neutral-600 focus:border-white px-3 py-2 text-sm text-white placeholder:text-neutral-600 outline-none font-sans resize-y"
            />
          </label>

          {status === 'error' && (
            <div className="border-2 border-white bg-black text-white px-3 py-2 font-mono text-xs">
              {UI_COPY.contact.errorMsg[locale]}
            </div>
          )}

          {(status === 'mailto' || status === 'api' || status === 'fallback') && (
            <div className="border-2 border-black bg-white text-black px-4 py-3 space-y-1">
              <div className="font-mono text-xs font-black tracking-[0.1em] uppercase">
                {UI_COPY.contact.sentTitle[locale]}
              </div>
              <p className="text-xs leading-relaxed">
                {status === 'api'
                  ? UI_COPY.contact.sentApi[locale]
                  : status === 'fallback'
                    ? UI_COPY.contact.networkFallback[locale]
                    : UI_COPY.contact.sentMailto[locale]}
              </p>
            </div>
          )}

          <div className="pt-1">
            <P5RibbonButton
              type="submit"
              variant="white"
              size="lg"
              withShard
              disabled={status === 'sending'}
            >
              <Send className="w-4 h-4" />
              <span>
                {status === 'sending'
                  ? UI_COPY.contact.sending[locale]
                  : UI_COPY.contact.submit[locale]}
              </span>
            </P5RibbonButton>
          </div>
        </form>

        {/* Direct Email Copy & Social Channels */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white text-black border-2 border-black p-5 shadow-[6px_6px_0_#ffffff] space-y-3">
            <div className="flex items-center gap-2 font-mono text-[10px] font-black tracking-[0.12em] uppercase">
              <Mail className="w-4 h-4" />
              <span>EMAIL</span>
            </div>
            <div className="font-mono text-sm sm:text-base font-black break-all">
              {IDENTITY.email}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={() => p5Sfx.playHover()}
                className="inline-flex items-center gap-1.5 bg-black text-white px-3.5 py-1.5 p5-skew-box font-mono text-[11px] font-black uppercase tracking-[0.08em] cursor-pointer hover:bg-neutral-800 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>
                  {copied
                    ? UI_COPY.contact.copied[locale]
                    : UI_COPY.contact.copyEmail[locale]}
                </span>
              </button>
              <a
                href={`mailto:${IDENTITY.email}`}
                className="inline-flex items-center gap-1 border-2 border-black px-3 py-1 p5-skew-box font-mono text-[11px] font-black uppercase hover:bg-black hover:text-white transition-colors"
              >
                <span>MAILTO ↗</span>
              </a>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono text-xs font-black tracking-[0.14em] text-neutral-400 uppercase">
              {'// '}
              {UI_COPY.contact.channels[locale]}
            </div>
            {directChannels.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => p5Sfx.playHover()}
                onClick={() => p5Sfx.playClick()}
                className="group flex items-center justify-between bg-[#101010] border-2 border-white px-4 py-3 p5-skew-box shadow-[4px_4px_0_#ffffff] hover:bg-white hover:text-black transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] font-black tracking-[0.12em] uppercase opacity-75">
                    {ch.label}
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-bold">
                    {ch.value}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

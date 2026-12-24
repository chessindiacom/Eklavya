import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteData';
import { buildWhatsAppUrl, filterProjects } from '../utils/siteLogic';
import { MiniChessBoard } from './MiniChessBoard';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
  onGoToServices: () => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'chess', label: 'Chess & Games' },
  { id: 'commerce', label: 'Education & Commerce' },
  { id: 'demos', label: 'Service Demos' },
];

export function ProjectsSection({ onOpenProject, onGoToServices }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const visibleProjects = filterProjects(PROJECTS, filter);

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-6 py-12 lg:py-16 space-y-14 animate-panel-enter">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E2DE]">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-medium text-[#52555A]">Selected Work &amp; Platforms</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111315]">
            Built for real people, fast on every device.
          </h1>
          <p className="text-[15px] leading-relaxed text-[#45484E]">
            Explore my live web platforms including YuktiChess and Krishna Commerce, plus custom animated showcases available for your own brand or project.
          </p>
        </div>

        {/* Interactive segmented filter control */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#EAEAE5] rounded-xl w-fit shrink-0"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = filter === option.id;
            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(option.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#111315] shadow-xs'
                    : 'text-[#52555A] hover:text-[#111315]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div key={filter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project, idx) => {
          const isExternal = project.url.startsWith('http');
          return (
            <Reveal key={project.id} delayMs={idx * 70}>
              <SpotlightCard maxTilt={3.5} className="h-full rounded-2xl">
                <article className="group h-full rounded-2xl bg-white border border-[#E2E2DE] overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-lg">
                  <div className="aspect-[4/3] bg-[#ECECE8] overflow-hidden">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="p-6 flex flex-col justify-between gap-5 flex-1">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5E65]">
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.kind}</span>
                      </div>
                      <h2 className="font-display text-2xl font-bold tracking-tight text-[#111315]">
                        {project.title}
                      </h2>
                      <p className="font-mono text-xs text-[#1D4ED8]">{project.domain}</p>
                      <p className="text-sm leading-relaxed text-[#45484E]">
                        {project.shortSummary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#ECECE8] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      {isExternal ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.title} at ${project.domain}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#52555A] hover:text-[#111315] transition-colors"
                        >
                          Visit
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={onGoToServices}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#52555A] hover:text-[#111315] transition-colors cursor-pointer"
                        >
                          View Pricing
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      {/* Interactive YuktiChess Demo */}
      <Reveal>
        <div className="space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
              YuktiChess Tactics Preview
            </h2>
            <p className="text-sm text-[#52555A]">
              Solve quick chess puzzles right here before jumping into the full platform.
            </p>
          </div>
          <MiniChessBoard />
        </div>
      </Reveal>

      {/* Bottom Project Help Banner */}
      <Reveal>
        <div className="pt-10 border-t border-[#E2E2DE] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111315]">
              Want help with a project or need a site like these?
            </h2>
            <p className="text-sm text-[#52555A]">
              Message me directly on WhatsApp — happy to explain any project or plan yours within ₹2,000 to ₹10,000.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onGoToServices}
              className="btn-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#111315] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              Price Estimator
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={buildWhatsAppUrl(
                'Hi Eklavya, I would like to learn about your projects or ask for help on a web project.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#DCDCD7] bg-white text-[#111315] text-sm font-semibold hover:bg-[#F6F6F4] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp Help
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

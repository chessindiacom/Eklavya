import { ArrowRight, ArrowUpRight, Heart, MessageCircle, Play } from 'lucide-react';
import {
  MARQUEE_ITEMS,
  OWNER,
  PROJECTS,
  type ProjectItem,
  type TabId,
} from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/siteLogic';
import { SafeImage } from './SafeImage';

interface OverviewSectionProps {
  onSelectTab: (tab: TabId) => void;
  onOpenProject: (project: ProjectItem) => void;
}

const KEY_FACTS = [
  { value: '₹2k–₹10k', label: 'Transparent Website Pricing' },
  { value: '2 Live', label: 'YuktiChess & Krishna Commerce' },
  { value: 'Smooth', label: 'Custom Animated Experiences' },
  { value: 'Direct', label: 'WhatsApp Help & Support' },
];

export function OverviewSection({ onSelectTab, onOpenProject }: OverviewSectionProps) {
  const startWhatsapp = buildWhatsAppUrl(
    'Hi Eklavya, I would like to build a website/app with you. Can we discuss my idea and budget?'
  );

  return (
    <div className="animate-panel-enter">
      {/* Split-Screen Editorial Hero */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-10 lg:pt-14 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
            <div className="space-y-5">
              <p className="text-sm font-medium text-[#52555A]">
                {OWNER.role}
                <span aria-hidden="true" className="mx-2 text-[#B8BBC2]">
                  ·
                </span>
                {OWNER.location}
              </p>

              <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111315]">
                Animated websites &amp; apps built for real budgets.
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.65] text-[#45484E] max-w-[54ch]">
                I am Eklavya Choudhary — creator of{' '}
                <a
                  href="https://yuktichess.pages.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111315] font-medium underline decoration-[#1D4ED8]/50 underline-offset-4 hover:text-[#1D4ED8] transition-colors"
                >
                  YuktiChess
                </a>{' '}
                and{' '}
                <a
                  href="https://krishnacommerce.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111315] font-medium underline decoration-[#1D4ED8]/50 underline-offset-4 hover:text-[#1D4ED8] transition-colors"
                >
                  Krishna Commerce
                </a>
                . I build custom animated websites and web apps from ₹2,000 to ₹10,000 so anyone can launch online cleanly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={startWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Start on WhatsApp
              </a>

              <button
                type="button"
                onClick={() => onSelectTab('services')}
                className="inline-flex items-center gap-1.5 px-0 sm:px-3 py-3 text-sm font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Calculate Website Price
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden bg-[#E7E7E2] border border-[#E2E2DE]">
              <SafeImage
                src="/src/assets/images/hero_developer_workspace_1798088697399.jpg"
                alt="Sunlit minimalist developer desk with laptop, chess knight, and cobalt notebook"
                fallbackTitle="Eklavya Choudhary Studio"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Key Facts Strip Below Split */}
        <div className="mt-10 pt-8 border-t border-[#E2E2DE] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {KEY_FACTS.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#111315] tabular-nums">
                {fact.value}
              </p>
              <p className="text-xs sm:text-[13px] text-[#5A5E65]">{fact.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Subtle Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="border-y border-[#E2E2DE] bg-white py-3.5 overflow-hidden select-none"
      >
        <div className="animate-marquee text-sm font-medium text-[#52555A] tracking-normal">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center whitespace-nowrap">
              <span className="px-7">{item}</span>
              <span className="text-[#1D4ED8]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Featured Works Bento Preview */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]">
              Featured Projects
            </h2>
            <p className="text-[15px] text-[#52555A] max-w-xl">
              Live platforms and motion showcases designed for speed, clarity, and real users.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('projects')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {PROJECTS.map((project, index) => {
            const isWide = index === 0;
            return (
              <article
                key={project.id}
                className={`group rounded-2xl bg-white border border-[#E2E2DE] overflow-hidden transition-transform duration-200 hover:-translate-y-1 flex flex-col ${
                  isWide ? 'lg:col-span-7' : index === 1 ? 'lg:col-span-5' : 'lg:col-span-12 lg:grid lg:grid-cols-12'
                }`}
              >
                <div
                  className={`relative bg-[#ECECE8] overflow-hidden ${
                    isWide
                      ? 'aspect-[16/10]'
                      : index === 1
                        ? 'aspect-[4/3]'
                        : 'lg:col-span-5 aspect-[16/10] lg:aspect-auto'
                  }`}
                >
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div
                  className={`p-6 sm:p-7 flex flex-col justify-between gap-5 flex-1 ${
                    index === 2 ? 'lg:col-span-7 lg:p-9' : ''
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5E65]">
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{project.domain}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#111315]">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#45484E]">
                      {project.shortSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      Project Details
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    {project.url.startsWith('http') && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#52555A] hover:text-[#111315] transition-colors"
                      >
                        Open Site
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* High-Contrast Dark Band: Affordable Website Studio */}
      <section className="bg-[#111315] text-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm font-medium text-[#A1A6AE]">
              Custom Development Services
              <span aria-hidden="true" className="mx-2 text-[#52555A]">
                ·
              </span>
              ₹2,000 to ₹10,000
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
              Get your own animated website or app at the most affordable price.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#C4C8CF] max-w-xl">
              From portfolios and coaching pages to online catalogs and interactive web apps — every build includes clean animations, mobile responsiveness, and direct WhatsApp guidance.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button
              type="button"
              onClick={() => onSelectTab('services')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors w-full sm:w-auto lg:w-72 cursor-pointer"
            >
              Open Price Estimator
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={buildWhatsAppUrl('Hi Eklavya, I want to book a website between ₹2,000 and ₹10,000.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 text-white text-sm font-semibold hover:bg-white/10 transition-colors w-full sm:w-auto lg:w-72"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Message {OWNER.whatsappNumber}
            </a>
          </div>
        </div>
      </section>

      {/* Connect & Support Mission Split */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-4 pb-8 md:pb-0 md:pr-8 border-b md:border-b-0 md:border-r border-[#E2E2DE]">
            <p className="text-xs font-medium text-[#5A5E65]">Channels &amp; Chess Profiles</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
              Watch, connect, or play a game of chess.
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#45484E]">
              Follow tutorials on YouTube ({OWNER.youtubeLabel}) or connect with me directly on Chess.com, Lichess, and WhatsApp.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={OWNER.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                YouTube
              </a>
              <span aria-hidden="true" className="text-[#C8CBD0]">
                ·
              </span>
              <a
                href={OWNER.chessComUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors"
              >
                Chess.com
              </a>
              <span aria-hidden="true" className="text-[#C8CBD0]">
                ·
              </span>
              <a
                href={OWNER.lichessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors"
              >
                Lichess
              </a>
              <span aria-hidden="true" className="text-[#C8CBD0]">
                ·
              </span>
              <button
                type="button"
                onClick={() => onSelectTab('connect')}
                className="text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer"
              >
                All Links
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-medium text-[#5A5E65]">
              Support Us on Mission
              <span aria-hidden="true" className="mx-2 text-[#B8BBC2]">
                ·
              </span>
              <span className="font-mono">{OWNER.upiId}</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
              Help keep independent projects free and growing.
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#45484E]">
              Every UPI contribution helps cover hosting, domain renewals, and new free features across YuktiChess and educational web tools.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectTab('mission')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#DCDCD7] bg-white text-sm font-semibold text-[#111315] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                Support via UPI
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

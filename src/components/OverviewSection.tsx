import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Heart, MessageCircle, Play } from 'lucide-react';
import {
  MARQUEE_ITEMS,
  OWNER,
  PROJECTS,
  type ProjectItem,
  type TabId,
} from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/siteLogic';
import { HeroMotionCanvas } from './HeroMotionCanvas';
import { MiniChessBoard } from './MiniChessBoard';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';
import { SpotlightCard } from './SpotlightCard';

interface OverviewSectionProps {
  onSelectTab: (tab: TabId) => void;
  onOpenProject: (project: ProjectItem) => void;
}

const KEY_FACTS = [
  { value: '₹2k–₹10k', label: 'Transparent Website Pricing' },
  { value: '2 Live', label: 'YuktiChess & Krishna Commerce' },
  { value: '60fps', label: 'GPU-Smooth Motion Craft' },
  { value: 'Direct', label: 'WhatsApp Help & Support' },
];

const HERO_WORDS = ['websites', 'web apps', 'chess portals', 'storefronts', 'portfolios'];

export function OverviewSection({ onSelectTab, onOpenProject }: OverviewSectionProps) {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_WORDS.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, []);

  const startWhatsapp = buildWhatsAppUrl(
    'Hi Eklavya, I would like to build a website/app with you. Can we discuss my idea and budget?'
  );

  return (
    <div className="animate-panel-enter">
      {/* Split-Screen Editorial Hero with Interactive Lattice Canvas */}
      <section className="relative overflow-hidden border-b border-[#E2E2DE]">
        <HeroMotionCanvas />

        {/* Soft ambient architectural cobalt wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 w-[440px] h-[440px] rounded-full bg-[#1D4ED8]/7 blur-3xl animate-orb-drift"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pt-10 pb-12 lg:pt-14 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
              <div className="space-y-5">
                <p className="animate-hero-1 text-sm font-medium text-[#52555A]">
                  {OWNER.role}
                  <span aria-hidden="true" className="mx-2 text-[#B8BBC2]">
                    ·
                  </span>
                  {OWNER.location}
                </p>

                <h1 className="animate-hero-2 font-display text-[clamp(2.4rem,4.6vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111315]">
                  Animated{' '}
                  <span className="inline-block overflow-hidden align-bottom text-[#1D4ED8]">
                    <span key={wordIndex} className="animate-hero-word">
                      {HERO_WORDS[wordIndex]}
                    </span>
                  </span>{' '}
                  built for real budgets.
                </h1>

                <p className="animate-hero-3 text-base sm:text-[17px] leading-[1.65] text-[#45484E] max-w-[54ch]">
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

              <div className="animate-hero-4 flex flex-wrap items-center gap-4">
                <a
                  href={startWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Start on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => onSelectTab('services')}
                  className="group inline-flex items-center gap-1.5 px-0 sm:px-3 py-3 text-sm font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Calculate Website Price
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 animate-hero-media">
              <SpotlightCard
                maxTilt={3.5}
                spotlightColor="rgba(29, 78, 216, 0.14)"
                className="h-full rounded-2xl animate-float-slow"
              >
                <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden bg-[#E7E7E2] border border-[#DCDCD7] shadow-xl">
                  <SafeImage
                    src="/src/assets/images/hero_developer_workspace_1798088697399.jpg"
                    alt="Sunlit minimalist developer desk with laptop, chess knight, and cobalt notebook"
                    fallbackTitle="Eklavya Choudhary Studio"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* Full-Width 4-Column Key Facts Strip Below Split */}
          <div className="mt-12 pt-8 border-t border-[#DCDCD7] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {KEY_FACTS.map((fact, idx) => (
              <Reveal key={fact.label} delayMs={idx * 70} direction="up">
                <div className="space-y-1">
                  <p className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#111315] tabular-nums">
                    {fact.value}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#5A5E65]">{fact.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Subtle Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="border-b border-[#E2E2DE] bg-white py-3.5 overflow-hidden select-none"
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
        <Reveal>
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
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All Projects
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {PROJECTS.map((project, index) => {
            const isWide = index === 0;
            return (
              <Reveal
                key={project.id}
                delayMs={index * 90}
                direction="up"
                className={
                  isWide ? 'lg:col-span-7' : index === 1 ? 'lg:col-span-5' : 'lg:col-span-12'
                }
              >
                <SpotlightCard
                  maxTilt={isWide ? 2.5 : index === 1 ? 3.5 : 1.5}
                  className="h-full rounded-2xl"
                >
                  <article
                    className={`group h-full rounded-2xl bg-white border border-[#E2E2DE] overflow-hidden transition-shadow duration-300 hover:shadow-lg flex flex-col ${
                      index === 2 ? 'lg:grid lg:grid-cols-12' : ''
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
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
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
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Interactive YuktiChess Live Tactics Challenge */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 pb-16 lg:pb-20">
        <Reveal>
          <div className="space-y-2 mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111315]">
              Try a Live Chess Puzzle
            </h2>
            <p className="text-[15px] text-[#52555A] max-w-xl">
              Inspired by YuktiChess — test your tactics directly on this interactive board right inside the site.
            </p>
          </div>
          <MiniChessBoard />
        </Reveal>
      </section>

      {/* High-Contrast Dark Band: Affordable Website Studio */}
      <section className="relative overflow-hidden bg-[#111315] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 w-[400px] h-[400px] rounded-full bg-[#1D4ED8]/22 blur-3xl animate-orb-drift"
        />
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal direction="right" className="lg:col-span-7 space-y-5">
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
          </Reveal>

          <Reveal direction="left" delayMs={100} className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button
              type="button"
              onClick={() => onSelectTab('services')}
              className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors w-full sm:w-auto lg:w-72 cursor-pointer"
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
          </Reveal>
        </div>
      </section>

      {/* Connect & Support Mission Split */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <Reveal direction="up" className="space-y-4 pb-8 md:pb-0 md:pr-8 border-b md:border-b-0 md:border-r border-[#E2E2DE]">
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
          </Reveal>

          <Reveal direction="up" delayMs={100} className="space-y-4">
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
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#DCDCD7] bg-white text-sm font-semibold text-[#111315] hover:border-[#1D4ED8] hover:text-[#1D4ED8] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Heart className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                Support via UPI
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

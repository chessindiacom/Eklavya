import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { OWNER, type TabId } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/siteLogic';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'connect', label: 'Connect' },
  { id: 'mission', label: 'Mission' },
];

export function Header({ activeTab, onSelectTab }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const measureIndicator = () => {
    const activeBtn = buttonRefs.current[activeTab];
    const navEl = navRef.current;
    if (!activeBtn || !navEl) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    measureIndicator();
  }, [activeTab]);

  useEffect(() => {
    const onResize = () => measureIndicator();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeTab]);

  const handleNav = (tab: TabId) => {
    onSelectTab(tab);
    setMenuOpen(false);
  };

  const whatsappHref = buildWhatsAppUrl(
    'Hi Eklavya, I visited your website and would like to connect or discuss a project.'
  );

  return (
    <header className="sticky top-0 z-40 bg-[#F6F6F4]/88 backdrop-blur-lg border-b border-[#E2E2DE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('overview')}
          className="font-display text-lg font-bold tracking-tight text-[#111315] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {OWNER.name}
        </button>

        {/* Zone 2: 5 concise single-line text nav links with sliding indicator */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="relative hidden md:flex items-center gap-7 text-sm font-medium h-full"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  buttonRefs.current[item.id] = el;
                }}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNav(item.id)}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#111315] font-semibold'
                    : 'text-[#52555A] hover:text-[#111315]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <span
            aria-hidden="true"
            className="absolute bottom-0 h-[2.5px] bg-[#1D4ED8] rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
            style={{
              left: indicator.left,
              width: indicator.width,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#111315] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            WhatsApp
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCDCD7] bg-white text-[#111315] cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E2E2DE] bg-white px-5 py-4 space-y-1 animate-panel-enter"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                    : 'text-[#3F4247] hover:bg-[#F6F6F4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#111315] rounded-lg"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Chat on WhatsApp ({OWNER.whatsappNumber})
          </a>
        </nav>
      )}
    </header>
  );
}

import { OWNER, type TabId } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/siteLogic';

interface FooterProps {
  onSelectTab: (tab: TabId) => void;
}

export function Footer({ onSelectTab }: FooterProps) {
  return (
    <footer className="border-t border-[#E2E2DE] bg-[#F6F6F4]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display font-semibold text-base text-[#111315]">{OWNER.name}</p>
          <p className="text-sm text-[#5A5E65]">
            Independent Developer
            <span aria-hidden="true" className="mx-2 text-[#B8BBC2]">
              ·
            </span>
            Websites &amp; Apps ₹2,000–₹10,000
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#52555A]">
          <button
            type="button"
            onClick={() => onSelectTab('projects')}
            className="hover:text-[#111315] transition-colors cursor-pointer"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('services')}
            className="hover:text-[#111315] transition-colors cursor-pointer"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('mission')}
            className="hover:text-[#111315] transition-colors cursor-pointer"
          >
            Support Mission
          </button>
          <a
            href={buildWhatsAppUrl('Hi Eklavya, reaching out from your website footer.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1D4ED8] transition-colors font-mono tabular-nums text-[13px]"
          >
            WA: {OWNER.whatsappNumber}
          </a>
          <button
            type="button"
            onClick={() => onSelectTab('mission')}
            className="hover:text-[#1D4ED8] transition-colors font-mono tabular-nums text-[13px] cursor-pointer"
          >
            UPI: {OWNER.upiId}
          </button>
        </div>
      </div>
    </footer>
  );
}

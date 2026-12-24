import { useEffect } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { type ProjectItem } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/siteLogic';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onGoToServices: () => void;
}

export function ProjectModal({ project, onClose, onGoToServices }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const isExternal = project.url.startsWith('http');
  const inquiryHref = buildWhatsAppUrl(
    `Hi Eklavya, I saw ${project.title} (${project.domain}) on your website and would like to know more or build something similar.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111315]/70 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#E2E2DE] shadow-2xl animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-[#ECECE8] overflow-hidden">
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/95 text-[#111315] hover:bg-[#111315] hover:text-white transition-colors shadow-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5E65]">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.kind}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{project.domain}</span>
            </div>
            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]"
            >
              {project.title}
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-[#3F4247]">{project.description}</p>

          <div className="border-t border-[#ECECE8] pt-5 space-y-3">
            <h3 className="text-sm font-semibold text-[#111315]">Key Highlights</h3>
            <ul className="space-y-2 text-sm text-[#3F4247]">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-[#1D4ED8] font-semibold mt-[1px]">
                    —
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#ECECE8] pt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5A5E65]">
            <span className="font-medium text-[#111315]">Focus:</span>
            {project.stack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#B8BBC2]">
                    ·
                  </span>
                )}
                <span>{tech}</span>
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {isExternal ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors"
              >
                Visit {project.domain}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToServices();
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Estimate Your Website
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <a
              href={inquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#DCDCD7] bg-white text-[#111315] text-sm font-semibold hover:bg-[#F6F6F4] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  Play,
  Send,
  Swords,
  Trophy,
} from 'lucide-react';
import { OWNER } from '../data/siteData';
import { buildWhatsAppUrl, validateContactForm } from '../utils/siteLogic';
import { copyTextToClipboard } from '../utils/clipboard';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

interface ChannelCard {
  id: string;
  platform: string;
  handle: string;
  description: string;
  url: string;
  cta: string;
  icon: typeof Play;
}

const CHANNELS: ChannelCard[] = [
  {
    id: 'youtube',
    platform: 'YouTube',
    handle: OWNER.youtubeLabel,
    description: 'Watch coding builds, website showcases, project walkthroughs, and chess content.',
    url: OWNER.youtubeUrl,
    cta: 'Open Channel',
    icon: Play,
  },
  {
    id: 'chesscom',
    platform: 'Chess.com',
    handle: OWNER.chessComUsername,
    description: 'Connect with me on Chess.com to follow games, practice together, or send a challenge.',
    url: OWNER.chessComUrl,
    cta: 'View Profile',
    icon: Trophy,
  },
  {
    id: 'lichess',
    platform: 'Lichess',
    handle: OWNER.lichessUsername,
    description: 'Find me on Lichess for open, fast games, puzzles, and friendly matches anytime.',
    url: OWNER.lichessUrl,
    cta: 'View Profile',
    icon: Swords,
  },
  {
    id: 'whatsapp',
    platform: 'WhatsApp',
    handle: `+91 ${OWNER.whatsappNumber}`,
    description: 'Best way to ask for help, discuss a website (₹2,000–₹10,000), or reach out directly.',
    url: buildWhatsAppUrl('Hi Eklavya, I would like to connect with you!'),
    cta: 'Start Chat',
    icon: MessageCircle,
  },
];

const TOPICS = [
  'Build a Website / App',
  'Help With a Project',
  'Challenge in Chess',
  'YouTube / Collaboration',
];

export function ConnectSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({ name, topic, message });
    setErrors(validation.errors);
    if (!validation.valid) {
      setPreparedUrl(null);
      return;
    }

    const fullMsg = [
      `Hi Eklavya, my name is ${name.trim()}.`,
      `Topic: ${topic}`,
      '',
      message.trim(),
    ].join('\n');

    setPreparedUrl(buildWhatsAppUrl(fullMsg));
  };

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-6 py-12 lg:py-16 space-y-14 animate-panel-enter">
      <div className="space-y-3 max-w-2xl">
        <p className="text-sm font-medium text-[#52555A]">Connect &amp; Community</p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111315]">
          Find me on YouTube, Chess platforms, and WhatsApp.
        </h1>
        <p className="text-[15px] leading-relaxed text-[#45484E]">
          Whether you want help with a project, a friendly chess match, or your own custom website, every link below takes you straight to me.
        </p>
      </div>

      {/* 4 Channel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CHANNELS.map((channel, idx) => {
          const Icon = channel.icon;
          const isCopied = copiedId === channel.id;
          return (
            <Reveal key={channel.id} delayMs={idx * 70}>
              <SpotlightCard maxTilt={3} className="h-full rounded-2xl">
                <article className="h-full rounded-2xl bg-white border border-[#E2E2DE] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-shadow duration-200 hover:shadow-md">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5 text-[#111315]">
                    <span className="w-9 h-9 rounded-lg bg-[#F6F6F4] border border-[#E2E2DE] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                    </span>
                    <h2 className="font-display text-xl font-bold tracking-tight">
                      {channel.platform}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(channel.id, channel.handle)}
                    aria-label={`Copy ${channel.platform} handle ${channel.handle}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#52555A] hover:text-[#111315] hover:bg-[#F6F6F4] transition-colors cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                        <span className="text-[#15803D]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="font-mono text-sm font-medium text-[#1D4ED8]">{channel.handle}</p>
                <p className="text-sm leading-relaxed text-[#45484E]">{channel.description}</p>
              </div>

              <div>
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111315] hover:text-[#1D4ED8] transition-colors"
                >
                  {channel.cta}
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
                </article>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      {/* Quick Help & Message Builder */}
      <div className="rounded-2xl bg-white border border-[#E2E2DE] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
            Send a direct message for help.
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#45484E]">
            Write your question or project requirement here. It prepares a clean, ready-to-send WhatsApp message straight to{' '}
            <span className="font-mono text-[#111315]">{OWNER.whatsappNumber}</span>.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#111315]">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Enter your name"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D4CE] bg-[#FAFAF8] text-sm text-[#111315] focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
              />
              {errors.name && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-topic" className="block text-sm font-medium text-[#111315]">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D4CE] bg-[#FAFAF8] text-sm text-[#111315] focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
              >
                {TOPICS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#111315]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder="Tell me about the website you want, the help you need, or your chess ID..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D4CE] bg-[#FAFAF8] text-sm text-[#111315] focus:bg-white focus:border-[#1D4ED8] focus:outline-none resize-y"
            />
            {errors.message && (
              <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#111315] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              Prepare WhatsApp Message
            </button>

            {preparedUrl && (
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors animate-panel-enter"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Send Now on WhatsApp
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
          {preparedUrl && (
            <p className="text-xs font-medium text-[#15803D]">
              Your message is ready. Click &ldquo;Send Now on WhatsApp&rdquo; to open the chat with {OWNER.whatsappNumber}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { ArrowUpRight, Check, Copy, Heart, MessageCircle } from 'lucide-react';
import { DONATION_AMOUNTS, MISSION_PILLARS, OWNER } from '../data/siteData';
import { buildUpiPaymentUri, buildWhatsAppUrl, formatINR } from '../utils/siteLogic';
import { copyTextToClipboard } from '../utils/clipboard';
import { AnimatedNumber } from './AnimatedNumber';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function MissionSection() {
  const [amountInput, setAmountInput] = useState<string>('101');
  const [note, setNote] = useState<string>('Support YuktiChess & Mission');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [qrFailed, setQrFailed] = useState(false);

  const upiResult = useMemo(
    () => buildUpiPaymentUri(amountInput, note),
    [amountInput, note]
  );

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(upiResult.uri, {
      width: 240,
      margin: 2,
      color: {
        dark: '#111315',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((dataUrl) => {
        if (active) {
          setQrDataUrl(dataUrl);
          setQrFailed(false);
        }
      })
      .catch(() => {
        if (active) {
          setQrFailed(true);
        }
      });

    return () => {
      active = false;
    };
  }, [upiResult.uri]);

  const handleCopyUpi = async () => {
    const ok = await copyTextToClipboard(OWNER.upiId);
    if (ok) {
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2200);
    }
  };

  const whatsappHelpHref = buildWhatsAppUrl(
    `Hi Eklavya, I would like to support your mission${
      upiResult.amount ? ` with ${formatINR(upiResult.amount)}` : ''
    } or ask a question about UPI (${OWNER.upiId}).`
  );

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-6 py-12 lg:py-16 space-y-14 animate-panel-enter">
      {/* Mission Hero Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <p className="text-sm font-medium text-[#52555A]">
            Support Us on Mission
            <span aria-hidden="true" className="mx-2 text-[#B8BBC2]">
              ·
            </span>
            <span className="font-mono text-[#1D4ED8]">{OWNER.upiId}</span>
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-[#111315]">
            Back independent tools built to stay accessible.
          </h1>
          <p className="text-[15px] leading-relaxed text-[#45484E]">
            Your donation directly supports hosting, domains, and new free features for{' '}
            <a
              href="https://yuktichess.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#111315] underline decoration-[#1D4ED8]/50 underline-offset-4 hover:text-[#1D4ED8]"
            >
              YuktiChess
            </a>
            , educational projects like{' '}
            <a
              href="https://krishnacommerce.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#111315] underline decoration-[#1D4ED8]/50 underline-offset-4 hover:text-[#1D4ED8]"
            >
              Krishna Commerce
            </a>
            , and free tutorials on YouTube.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-[#E2E2DE] bg-[#E7E7E2]">
            <SafeImage
              src="/src/assets/images/mission_support_banner_1798088699914.jpg"
              alt="Quiet morning workspace with laptop, sketchbook, and wooden chess king piece"
              fallbackTitle="Support the Mission"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Live UPI Donation Panel */}
      <div className="rounded-2xl bg-white border border-[#E2E2DE] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
              Donate via UPI
            </h2>
            <p className="text-sm text-[#52555A]">
              Works with PhonePe, Google Pay, Paytm, BHIM, and every Indian UPI app.
            </p>
          </div>

          {/* Preset Amounts */}
          <div className="space-y-2.5">
            <span className="block text-sm font-medium text-[#111315]">Choose an Amount</span>
            <div className="flex flex-wrap gap-2">
              {DONATION_AMOUNTS.map((amt) => {
                const selected = Number(amountInput) === amt && !upiResult.error;
                return (
                  <button
                    key={amt}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setAmountInput(String(amt))}
                    className={`px-4 py-2.5 rounded-lg text-sm font-mono font-medium tabular-nums border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#FAFAF8] text-[#111315] border-[#DCDCD7] hover:border-[#1D4ED8]'
                    }`}
                  >
                    {formatINR(amt)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Amount & Note */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="donation-amount" className="block text-sm font-medium text-[#111315]">
                Custom Amount (₹)
              </label>
              <input
                id="donation-amount"
                type="number"
                min={1}
                max={100000}
                step={1}
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                placeholder="Any amount"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D4CE] bg-[#FAFAF8] font-mono text-sm tabular-nums text-[#111315] focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
              />
              {upiResult.error && (
                <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                  {upiResult.error}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="donation-note" className="block text-sm font-medium text-[#111315]">
                Message / Note
              </label>
              <input
                id="donation-note"
                type="text"
                maxLength={60}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Keep building!"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4D4CE] bg-[#FAFAF8] text-sm text-[#111315] focus:bg-white focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>
          </div>

          {/* Direct UPI ID Row */}
          <div className="pt-2 border-t border-[#ECECE8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#5A5E65]">UPI ID</p>
              <p className="font-mono text-base font-medium text-[#111315]">{OWNER.upiId}</p>
            </div>
            <button
              type="button"
              onClick={handleCopyUpi}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCDCD7] bg-white text-sm font-semibold text-[#111315] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedUpi ? (
                <>
                  <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  <span className="text-[#15803D]">Copied UPI ID</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy UPI ID
                </>
              )}
            </button>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              data-testid="upi-pay-link"
              href={upiResult.uri}
              className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors"
            >
              <Heart className="w-4 h-4" aria-hidden="true" />
              {upiResult.amount ? (
                <span>
                  Donate <AnimatedNumber value={upiResult.amount} formatter={formatINR} /> via UPI
                </span>
              ) : (
                'Open UPI App'
              )}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={whatsappHelpHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-[#DCDCD7] bg-white text-[#111315] text-sm font-semibold hover:bg-[#F6F6F4] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Share / Need Help
            </a>
          </div>
        </div>

        {/* Scannable QR Code Column */}
        <div className="lg:col-span-5 flex flex-col items-center text-center bg-[#F6F6F4] rounded-2xl border border-[#E2E2DE] p-6 sm:p-8 space-y-4">
          <div className="w-56 h-56 rounded-xl bg-white border border-[#E2E2DE] flex items-center justify-center p-3 overflow-hidden">
            {qrDataUrl && !qrFailed ? (
              <img
                src={qrDataUrl}
                alt={`Scannable UPI QR code to pay ${OWNER.upiPayeeName} at ${OWNER.upiId}${
                  upiResult.amount ? ` for ${formatINR(upiResult.amount)}` : ''
                }`}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="text-xs text-[#5A5E65] px-4">
                {qrFailed ? `Scan via UPI app using ${OWNER.upiId}` : 'Generating QR code...'}
              </div>
            )}
          </div>
          <div className="space-y-1">
            <p className="font-display font-bold text-base text-[#111315]">
              {OWNER.upiPayeeName}
            </p>
            <p className="font-mono text-xs text-[#52555A]">{OWNER.upiId}</p>
            {upiResult.amount && !upiResult.error && (
              <p className="text-xs font-medium text-[#1D4ED8] tabular-nums pt-1">
                Ready for {formatINR(upiResult.amount)}
              </p>
            )}
          </div>
          <p className="text-xs text-[#5A5E65] leading-relaxed max-w-xs">
            Scan this code directly from PhonePe, GPay, Paytm, or any UPI app on your phone.
          </p>
        </div>
      </div>

      {/* Where Support Goes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 border-t border-[#E2E2DE]">
        {MISSION_PILLARS.map((pillar, idx) => (
          <Reveal key={pillar.index} delayMs={idx * 80}>
            <div className="space-y-2.5 pt-4">
              <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                {pillar.index}
              </p>
              <h3 className="font-display text-xl font-bold tracking-tight text-[#111315]">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#45484E]">{pillar.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

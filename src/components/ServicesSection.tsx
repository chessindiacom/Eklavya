import { useMemo, useState } from 'react';
import { Check, MessageCircle, Play } from 'lucide-react';
import {
  ADD_ONS,
  ANIMATION_TIERS,
  OWNER,
  PRICING_TIERS,
  WEBSITE_TYPES,
} from '../data/siteData';
import {
  buildQuoteWhatsAppMessage,
  buildWhatsAppUrl,
  calculateProjectEstimate,
  formatINR,
} from '../utils/siteLogic';
import { AnimatedNumber } from './AnimatedNumber';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

type MotionMode = 'rise' | 'slide' | 'tilt';

const MOTION_MODES: { id: MotionMode; label: string; note: string }[] = [
  {
    id: 'rise',
    label: 'Kinetic Reveal',
    note: 'Crisp entrance timing that directs eye flow without delaying content.',
  },
  {
    id: 'slide',
    label: 'Horizontal Flow',
    note: 'Directional card choreography suited for galleries and timelines.',
  },
  {
    id: 'tilt',
    label: 'Tactile Lift',
    note: 'Hover to experience smooth GPU-accelerated lift and shadow depth.',
  },
];

export function ServicesSection() {
  const [typeId, setTypeId] = useState<string>('portfolio');
  const [animationId, setAnimationId] = useState<string>('scroll');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['whatsapp']);
  const [clientName, setClientName] = useState<string>('');
  const [motionMode, setMotionMode] = useState<MotionMode>('rise');
  const [replayKey, setReplayKey] = useState<number>(0);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(
    () =>
      calculateProjectEstimate({
        typeId,
        animationId,
        addOnIds: selectedAddOns,
      }),
    [typeId, animationId, selectedAddOns]
  );

  const quoteHref = useMemo(
    () => buildWhatsAppUrl(buildQuoteWhatsAppMessage(estimate, clientName)),
    [estimate, clientName]
  );

  const activeMotionMeta = MOTION_MODES.find((m) => m.id === motionMode) ?? MOTION_MODES[0];

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-6 py-12 lg:py-16 space-y-16 animate-panel-enter">
      {/* Header */}
      <div className="space-y-3 max-w-2xl">
        <p className="text-sm font-medium text-[#52555A]">
          Custom Websites &amp; Apps
          <span aria-hidden="true" className="mx-2 text-[#B8BBC2]">
            ·
          </span>
          ₹2,000 to ₹10,000
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111315]">
          Launch your own animated website at the lowest price.
        </h1>
        <p className="text-[15px] leading-relaxed text-[#45484E]">
          Use the estimator below to customize your website or web app. Every project is cleanly coded, mobile-ready, and booked directly with me on WhatsApp ({OWNER.whatsappNumber}).
        </p>
      </div>

      {/* Interactive Price & Scope Estimator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E2E2DE] p-6 sm:p-8 space-y-8">
          {/* Step 1: Website Type */}
          <div className="space-y-3.5">
            <h2 className="font-display text-lg font-bold text-[#111315]">
              01. Choose Website or App Type
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WEBSITE_TYPES.map((option, index) => {
                const active = typeId === option.id;
                const isLastOdd = index === WEBSITE_TYPES.length - 1 && WEBSITE_TYPES.length % 2 === 1;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTypeId(option.id)}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      isLastOdd ? 'sm:col-span-2' : ''
                    } ${
                      active
                        ? 'border-[#1D4ED8] bg-[#EFF6FF]'
                        : 'border-[#E2E2DE] bg-[#FAFAF8] hover:border-[#B8BBC2]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-sm text-[#111315]">
                        {option.label}
                      </span>
                      <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums shrink-0">
                        {formatINR(option.basePrice)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52555A]">
                      {option.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Animation Style */}
          <div className="space-y-3.5 border-t border-[#ECECE8] pt-7">
            <h2 className="font-display text-lg font-bold text-[#111315]">
              02. Pick Animation Style
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ANIMATION_TIERS.map((tier) => {
                const active = animationId === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAnimationId(tier.id)}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1D4ED8] bg-[#EFF6FF]'
                        : 'border-[#E2E2DE] bg-[#FAFAF8] hover:border-[#B8BBC2]'
                    }`}
                  >
                    <div className="flex flex-col gap-1">
                      <span className="font-semibold text-sm text-[#111315]">
                        {tier.label}
                      </span>
                      <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                        {tier.addPrice === 0 ? 'Included' : `+${formatINR(tier.addPrice)}`}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#52555A]">
                      {tier.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Add-ons */}
          <div className="space-y-3.5 border-t border-[#ECECE8] pt-7">
            <h2 className="font-display text-lg font-bold text-[#111315]">
              03. Optional Add-Ons
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ADD_ONS.map((addOn) => {
                const checked = selectedAddOns.includes(addOn.id);
                return (
                  <button
                    key={addOn.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleAddOn(addOn.id)}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      checked
                        ? 'border-[#1D4ED8] bg-[#EFF6FF]'
                        : 'border-[#E2E2DE] bg-[#FAFAF8] hover:border-[#B8BBC2]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium text-[#111315]">
                      <span
                        className={`w-4.5 h-4.5 rounded flex items-center justify-center border shrink-0 ${
                          checked
                            ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                            : 'bg-white border-[#B8BBC2]'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                      </span>
                      <span>{addOn.label}</span>
                    </span>
                    <span className="font-mono text-xs text-[#52555A] tabular-nums shrink-0">
                      +{formatINR(addOn.addPrice)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Summary Panel */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-[#111315] text-white rounded-2xl p-6 sm:p-7 space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#A1A6AE]">Estimated Budget</p>
            <p className="font-display text-4xl font-bold tracking-tight text-white tabular-nums">
              <AnimatedNumber
                value={estimate.totalPrice}
                formatter={formatINR}
                testId="estimate-total"
              />
            </p>
            <p className="text-xs text-[#A1A6AE] tabular-nums">
              Approx. delivery in {estimate.estimatedDays} days
              {estimate.wasCapped && ' · Capped at ₹10,000 package max'}
            </p>
          </div>

          <div className="border-t border-white/12 pt-5 space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#A1A6AE]">Project</span>
              <span className="font-medium text-white text-right">{estimate.typeLabel}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#A1A6AE]">Motion</span>
              <span className="font-medium text-white text-right">{estimate.animationLabel}</span>
            </div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[#A1A6AE]">Add-ons</span>
              <span className="font-medium text-white text-right">
                {estimate.selectedAddOnLabels.length > 0
                  ? `${estimate.selectedAddOnLabels.length} selected`
                  : 'None'}
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="quote-name" className="block text-xs font-medium text-[#C4C8CF]">
              Your Name (optional)
            </label>
            <input
              id="quote-name"
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="e.g. Rohan Sharma"
              className="w-full px-3.5 py-2.5 rounded-lg bg-white/8 border border-white/18 text-sm text-white placeholder:text-[#8E939C] focus:border-[#60A5FA] focus:outline-none"
            />
          </div>

          <a
            data-testid="quote-whatsapp-link"
            href={quoteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Book on WhatsApp
          </a>
          <p className="text-xs text-[#9EA3AC] leading-relaxed">
            Clicking opens WhatsApp with your exact package summary ready to send to {OWNER.whatsappNumber}.
          </p>
        </aside>
      </div>

      {/* Interactive Motion Sampler */}
      <div className="rounded-2xl bg-white border border-[#E2E2DE] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#111315]">
              Preview Animation Styles
            </h2>
            <p className="text-sm text-[#52555A]">{activeMotionMeta.note}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-[#EAEAE5] rounded-lg">
              {MOTION_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setMotionMode(mode.id);
                    setReplayKey((k) => k + 1);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    motionMode === mode.id
                      ? 'bg-white text-[#111315] shadow-xs'
                      : 'text-[#52555A] hover:text-[#111315]'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              Replay
            </button>
          </div>
        </div>

        <div
          key={`${motionMode}-${replayKey}`}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            { num: '01', title: 'Fast Load', copy: 'Lightweight animations built to feel snappy even on budget phones.' },
            { num: '02', title: 'Sharp Type', copy: 'Editorial hierarchy that makes every business or creator stand out.' },
            { num: '03', title: 'Easy Contact', copy: 'Direct WhatsApp and UPI flows wired straight into the interface.' },
          ].map((card, i) => (
            <div
              key={card.num}
              style={{ animationDelay: `${i * 80}ms` }}
              className={`rounded-xl bg-[#F6F6F4] border border-[#E2E2DE] p-5 space-y-2 transition-transform duration-200 ${
                motionMode === 'rise'
                  ? 'animate-demo-rise'
                  : motionMode === 'slide'
                    ? 'animate-demo-slide'
                    : 'hover:-translate-y-2 hover:shadow-lg cursor-default'
              }`}
            >
              <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">{card.num}</p>
              <h3 className="font-display text-lg font-bold text-[#111315]">{card.title}</h3>
              <p className="text-xs leading-relaxed text-[#52555A]">{card.copy}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3-Column Pricing Tiers */}
      <div className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111315]">
            Simple Package Guide
          </h2>
          <p className="text-sm text-[#52555A]">
            Every package can be adjusted to fit your exact idea and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRICING_TIERS.map((tier, idx) => (
            <Reveal key={tier.name} delayMs={idx * 80}>
              <SpotlightCard
                maxTilt={3}
                spotlightColor={
                  tier.highlighted ? 'rgba(96, 165, 250, 0.16)' : 'rgba(29, 78, 216, 0.08)'
                }
                className="h-full rounded-2xl"
              >
                <div
                  className={`h-full rounded-2xl p-6 sm:p-7 border flex flex-col justify-between gap-6 ${
                    tier.highlighted
                      ? 'bg-[#111315] text-white border-[#111315]'
                      : 'bg-white text-[#111315] border-[#E2E2DE]'
                  }`}
                >
              <div className="space-y-4">
                <div className="space-y-1">
                  <p
                    className={`text-xs font-medium ${
                      tier.highlighted ? 'text-[#93C5FD]' : 'text-[#5A5E65]'
                    }`}
                  >
                    {tier.name}
                    <span aria-hidden="true" className="mx-2 opacity-60">
                      ·
                    </span>
                    {tier.delivery}
                  </p>
                  <p className="font-display text-2xl font-bold tracking-tight tabular-nums">
                    {tier.range}
                  </p>
                </div>

                <p
                  className={`text-sm leading-relaxed ${
                    tier.highlighted ? 'text-[#C4C8CF]' : 'text-[#45484E]'
                  }`}
                >
                  {tier.summary}
                </p>

                <ul className="space-y-2.5 text-sm pt-2">
                  {tier.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          tier.highlighted ? 'text-[#60A5FA]' : 'text-[#1D4ED8]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={tier.highlighted ? 'text-[#E5E7EB]' : 'text-[#3F4247]'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Hi Eklavya, I am interested in the ${tier.name} package (${tier.range}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-shimmer w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                  tier.highlighted
                    ? 'bg-[#1D4ED8] text-white hover:bg-[#2563EB]'
                    : 'bg-[#F6F6F4] text-[#111315] hover:bg-[#111315] hover:text-white'
                }`}
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Ask About {tier.name}
              </a>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

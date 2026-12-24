import {
  ADD_ONS,
  ANIMATION_TIERS,
  OWNER,
  WEBSITE_TYPES,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteData';

export interface EstimateInput {
  typeId: string;
  animationId: string;
  addOnIds: string[];
}

export interface EstimateResult {
  totalPrice: number;
  estimatedDays: number;
  typeLabel: string;
  animationLabel: string;
  selectedAddOnLabels: string[];
  wasCapped: boolean;
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function calculateProjectEstimate(input: EstimateInput): EstimateResult {
  const siteType = WEBSITE_TYPES.find((item) => item.id === input.typeId) ?? WEBSITE_TYPES[0];
  const animation =
    ANIMATION_TIERS.find((item) => item.id === input.animationId) ?? ANIMATION_TIERS[0];
  const activeAddOns = ADD_ONS.filter((item) => input.addOnIds.includes(item.id));

  const rawPrice =
    siteType.basePrice +
    animation.addPrice +
    activeAddOns.reduce((sum, item) => sum + item.addPrice, 0);

  const totalPrice = Math.min(OWNER.priceMax, Math.max(OWNER.priceMin, rawPrice));
  const estimatedDays =
    siteType.baseDays +
    animation.addDays +
    activeAddOns.reduce((sum, item) => sum + item.addDays, 0);

  return {
    totalPrice,
    estimatedDays,
    typeLabel: siteType.label,
    animationLabel: animation.label,
    selectedAddOnLabels: activeAddOns.map((item) => item.label),
    wasCapped: rawPrice > OWNER.priceMax,
  };
}

export function buildWhatsAppUrl(message: string): string {
  const trimmed = message.trim();
  const base = `https://wa.me/${OWNER.whatsappInternational}`;
  if (!trimmed) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(trimmed)}`;
}

export function buildQuoteWhatsAppMessage(estimate: EstimateResult, clientName?: string): string {
  const greeting = clientName?.trim()
    ? `Hi Eklavya, my name is ${clientName.trim()}.`
    : 'Hi Eklavya,';
  const addOnsLine =
    estimate.selectedAddOnLabels.length > 0
      ? estimate.selectedAddOnLabels.join(', ')
      : 'None selected';

  return [
    `${greeting} I would like to build a website/app with you.`,
    `Project Type: ${estimate.typeLabel}`,
    `Animation Style: ${estimate.animationLabel}`,
    `Add-ons: ${addOnsLine}`,
    `Estimated Budget: ${formatINR(estimate.totalPrice)} (approx. ${estimate.estimatedDays} days)`,
    'Please share the next steps.',
  ].join('\n');
}

export interface UpiLinkResult {
  uri: string;
  amount: number | null;
  error: string | null;
}

export function buildUpiPaymentUri(rawAmount: string | number, note?: string): UpiLinkResult {
  const cleanNote = (note ?? 'Support Eklavya Choudhary mission').trim().slice(0, 60);
  const amountStr = String(rawAmount).trim();

  if (!amountStr) {
    return {
      uri: `upi://pay?pa=${encodeURIComponent(OWNER.upiId)}&pn=${encodeURIComponent(
        OWNER.upiPayeeName
      )}&cu=INR&tn=${encodeURIComponent(cleanNote)}`,
      amount: null,
      error: null,
    };
  }

  const parsed = Number(amountStr);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return {
      uri: `upi://pay?pa=${encodeURIComponent(OWNER.upiId)}&pn=${encodeURIComponent(
        OWNER.upiPayeeName
      )}&cu=INR&tn=${encodeURIComponent(cleanNote)}`,
      amount: null,
      error: 'Enter an amount of at least ₹1.',
    };
  }

  if (parsed > 100000) {
    return {
      uri: `upi://pay?pa=${encodeURIComponent(OWNER.upiId)}&pn=${encodeURIComponent(
        OWNER.upiPayeeName
      )}&cu=INR&tn=${encodeURIComponent(cleanNote)}`,
      amount: null,
      error: 'For UPI support above ₹1,00,000, please message on WhatsApp first.',
    };
  }

  const rounded = Math.round(parsed);
  const uri = `upi://pay?pa=${encodeURIComponent(OWNER.upiId)}&pn=${encodeURIComponent(
    OWNER.upiPayeeName
  )}&am=${rounded}&cu=INR&tn=${encodeURIComponent(cleanNote)}`;

  return {
    uri,
    amount: rounded,
    error: null,
  };
}

export function filterProjects(items: ProjectItem[], category: ProjectCategory): ProjectItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export interface ContactFormInput {
  name: string;
  topic: string;
  message: string;
}

export interface ContactFormValidation {
  valid: boolean;
  errors: {
    name?: string;
    message?: string;
  };
}

export function validateContactForm(input: ContactFormInput): ContactFormValidation {
  const errors: { name?: string; message?: string } = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (input.message.trim().length < 8) {
    errors.message = 'Please share a short message (at least 8 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

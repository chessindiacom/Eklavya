import assert from 'node:assert/strict';
import test from 'node:test';
import { OWNER, PROJECTS } from '../data/siteData';
import {
  buildQuoteWhatsAppMessage,
  buildUpiPaymentUri,
  buildWhatsAppUrl,
  calculateProjectEstimate,
  filterProjects,
  formatINR,
  validateContactForm,
} from './siteLogic';

test('calculateProjectEstimate respects minimum ₹2,000 and computes base options', () => {
  const result = calculateProjectEstimate({
    typeId: 'landing',
    animationId: 'clean',
    addOnIds: [],
  });
  assert.equal(result.totalPrice, 2000);
  assert.equal(result.estimatedDays, 2);
  assert.equal(result.wasCapped, false);
});

test('calculateProjectEstimate adds animation and add-ons and caps at ₹10,000', () => {
  const mid = calculateProjectEstimate({
    typeId: 'business',
    animationId: 'scroll',
    addOnIds: ['whatsapp', 'domain'],
  });
  assert.equal(mid.totalPrice, 5900);
  assert.equal(mid.estimatedDays, 6);
  assert.equal(mid.wasCapped, false);

  const high = calculateProjectEstimate({
    typeId: 'webapp',
    animationId: 'cinematic',
    addOnIds: ['whatsapp', 'domain', 'upi', 'extra-pages'],
  });
  assert.equal(high.totalPrice, 10000);
  assert.equal(high.wasCapped, true);
});

test('buildUpiPaymentUri encodes owner UPI ID and validates amounts', () => {
  const valid = buildUpiPaymentUri('251', 'For YuktiChess');
  assert.equal(valid.error, null);
  assert.equal(valid.amount, 251);
  assert.ok(valid.uri.startsWith('upi://pay?pa=9931466948%40ybl'));
  assert.ok(valid.uri.includes('am=251'));
  assert.ok(valid.uri.includes('For%20YuktiChess'));

  const invalid = buildUpiPaymentUri('0');
  assert.ok(invalid.error !== null);
  assert.equal(invalid.amount, null);

  const tooHigh = buildUpiPaymentUri('250000');
  assert.ok(tooHigh.error !== null);

  const blank = buildUpiPaymentUri('');
  assert.equal(blank.error, null);
  assert.equal(blank.amount, null);
  assert.ok(blank.uri.includes('pa=9931466948%40ybl'));
});

test('buildWhatsAppUrl uses owner phone number and encodes text', () => {
  const estimate = calculateProjectEstimate({
    typeId: 'ecommerce',
    animationId: 'scroll',
    addOnIds: ['whatsapp'],
  });
  const message = buildQuoteWhatsAppMessage(estimate, 'Aarav');
  const url = buildWhatsAppUrl(message);

  assert.ok(url.startsWith(`https://wa.me/${OWNER.whatsappInternational}?text=`));
  assert.ok(url.includes(encodeURIComponent('Store / E-Commerce')));
  assert.ok(url.includes(encodeURIComponent(formatINR(estimate.totalPrice))));
});

test('filterProjects accurately filters by category', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, PROJECTS.length);
  const chess = filterProjects(PROJECTS, 'chess');
  assert.equal(chess.length, 1);
  assert.equal(chess[0].id, 'yuktichess');

  const commerce = filterProjects(PROJECTS, 'commerce');
  assert.equal(commerce.length, 1);
  assert.equal(commerce[0].id, 'krishnacommerce');
});

test('validateContactForm rejects empty inputs and accepts valid details', () => {
  const bad = validateContactForm({ name: '  ', topic: 'Help', message: 'hi' });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.message);

  const ok = validateContactForm({
    name: 'Riya',
    topic: 'Build a Website',
    message: 'I need a coaching site under 5000 rupees.',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

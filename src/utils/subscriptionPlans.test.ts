import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OFFICIAL_PAYMENT_CHANNEL,
  PAYMENT_CHANNELS,
  SUBSCRIPTION_PLANS,
  buildSubscriptionWhatsAppUrl,
  calculateSubscriptionQuote,
} from './subscriptionPlans';

test('trial plan grants 1 free month at Rp 0', () => {
  const quote = calculateSubscriptionQuote('trial', 'monthly');
  assert.equal(quote.finalPayableAmount, 0);
  assert.equal(quote.effectiveMonthlyPrice, 0);
  assert.equal(quote.strikethroughTotal, 149000);
});

test('monthly promo prices match Basic 149k, Pro 349k, Ultimate 599k', () => {
  assert.equal(calculateSubscriptionQuote('basic', 'monthly').finalPayableAmount, 149000);
  assert.equal(calculateSubscriptionQuote('pro', 'monthly').finalPayableAmount, 349000);
  assert.equal(calculateSubscriptionQuote('ultimate', 'monthly').finalPayableAmount, 599000);
});

test('quarterly billing applies 5% discount over 3 months', () => {
  const basicQ = calculateSubscriptionQuote('basic', 'quarterly');
  assert.equal(basicQ.baseTotalBeforeDiscount, 447000);
  assert.equal(basicQ.finalPayableAmount, 424650);
  assert.equal(basicQ.months, 3);

  const proQ = calculateSubscriptionQuote('pro', 'quarterly');
  assert.equal(proQ.finalPayableAmount, 994650);
});

test('annual billing applies 10% discount over 12 months', () => {
  const proA = calculateSubscriptionQuote('pro', 'annual');
  assert.equal(proA.baseTotalBeforeDiscount, 4188000);
  assert.equal(proA.finalPayableAmount, 3769200);
  assert.equal(proA.effectiveMonthlyPrice, 314100);

  const ultA = calculateSubscriptionQuote('ultimate', 'annual');
  assert.equal(ultA.finalPayableAmount, 6469200);
});

test('payment channel uses single official Bank Neo Commerce VA under PT Aksa Karya Profesional', () => {
  assert.equal(PAYMENT_CHANNELS.length, 1);
  assert.equal(OFFICIAL_PAYMENT_CHANNEL.bankName, 'Bank Neo Commerce');
  assert.equal(OFFICIAL_PAYMENT_CHANNEL.accountLabel, '9010008431717703109');
  assert.equal(OFFICIAL_PAYMENT_CHANNEL.accountHolder, 'PT Aksa Karya Profesional');
});

test('buildSubscriptionWhatsAppUrl contains estimate and BNC VA without frontend invoice numbering', () => {
  const waUrl = buildSubscriptionWhatsAppUrl({
    planId: 'pro',
    billingCycle: 'annual',
    customerName: 'Koperasi Sejahtera',
    customerEmail: 'admin@koperasi.id',
  });
  assert.equal(waUrl.startsWith('https://wa.me/6285195522551?text='), true);
  const decoded = decodeURIComponent(waUrl);
  assert.equal(decoded.includes('Koperasi Sejahtera'), true);
  assert.equal(decoded.includes('Pro'), true);
  assert.equal(decoded.includes('9010008431717703109'), true);
  assert.equal(decoded.includes('Bank Neo Commerce'), true);
  assert.equal(decoded.includes('PT Aksa Karya Profesional'), true);
  assert.equal(/AKPRO-[A-Z]+-\d+/.test(decoded), false);
});

test('subscription plans never mention ERP', () => {
  assert.equal(/\berp\b/i.test(JSON.stringify(SUBSCRIPTION_PLANS)), false);
});

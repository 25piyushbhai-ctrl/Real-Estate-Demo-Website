import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFilterQueryString,
  buildPropertyWhatsAppMessage,
  buildShortlistWhatsAppMessage,
  buildWhatsAppUrl,
  filterAndSortProperties,
  formatIndianCurrency,
  getSearchSuggestions,
  sanitizeSafeUrl,
  serializeJsonLd,
  validateEnquiryInput,
  validateNewsletterEmail,
} from './property-utils';
import { SEED_PROPERTIES } from './seed-data';

test('formatIndianCurrency formats crores, lakhs, and monthly rentals accurately', () => {
  assert.equal(formatIndianCurrency(21500000, 'Buy'), '₹2.15 Cr');
  assert.equal(formatIndianCurrency(9200000, 'Buy'), '₹92 Lakh');
  assert.equal(formatIndianCurrency(48000, 'Rent'), '₹48,000 / mo');
  assert.equal(formatIndianCurrency(0, 'Buy'), 'Price on Request');
});

test('filterAndSortProperties filters by purpose, locality, category, budget, bedrooms, and sorts correctly', () => {
  const buyResults = filterAndSortProperties(SEED_PROPERTIES, { purpose: 'Buy' });
  assert.ok(buyResults.length > 0);
  assert.ok(buyResults.every((p) => p.purpose === 'Buy'));

  const vaishaliResults = filterAndSortProperties(SEED_PROPERTIES, {
    locality: 'Vaishali Nagar',
  });
  assert.equal(vaishaliResults.length, 2);
  assert.ok(vaishaliResults.every((p) => p.locality === 'Vaishali Nagar'));

  const budgetSorted = filterAndSortProperties(SEED_PROPERTIES, {
    purpose: 'Buy',
    minBudget: 15000000,
    maxBudget: 35000000,
    sortBy: 'price-asc',
  });
  assert.ok(budgetSorted.length >= 2);
  for (let i = 1; i < budgetSorted.length; i++) {
    assert.ok(budgetSorted[i].price >= budgetSorted[i - 1].price);
  }

  const bedroomFiltered = filterAndSortProperties(SEED_PROPERTIES, {
    bedrooms: 5,
  });
  assert.equal(bedroomFiltered.length, 1);
  assert.equal(bedroomFiltered[0].locality, 'Vaishali Nagar');

  const emptyResults = filterAndSortProperties(SEED_PROPERTIES, {
    query: 'nonexistent-locality-xyz',
  });
  assert.equal(emptyResults.length, 0);
});

test('getSearchSuggestions returns relevant locality and category matches', () => {
  const suggestions = getSearchSuggestions(SEED_PROPERTIES, 'vaish');
  assert.ok(suggestions.some((s) => s.label === 'Vaishali Nagar' && s.type === 'Locality'));

  const catSuggestions = getSearchSuggestions(SEED_PROPERTIES, 'villa');
  assert.ok(catSuggestions.some((s) => s.type === 'Category'));
});

test('WhatsApp helpers encode property reference ID and verified phone digits', () => {
  const msg = buildPropertyWhatsAppMessage({
    title: 'Dholpur Courtyard Signature Villa',
    referenceId: 'PJ-SAMPLE-102',
    locality: 'Vaishali Nagar',
    purpose: 'Buy',
  });
  assert.ok(msg.includes('PJ-SAMPLE-102'));
  assert.ok(msg.includes('Vaishali Nagar'));

  const url = buildWhatsAppUrl('+91 93525 21379', msg);
  assert.ok(url.startsWith('https://wa.me/919352521379?text='));
  assert.ok(url.includes('PJ-SAMPLE-102'));
});

test('validateEnquiryInput rejects incomplete/invalid input and accepts valid Indian leads', () => {
  const invalid = validateEnquiryInput({
    name: 'A',
    phone: '1234',
    email: 'not-an-email',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateEnquiryInput({
    name: 'Aarav Mehta',
    phone: '+91 98290 11223',
    email: 'aarav@example.com',
    message: 'Interested in 4 BHK residences in Malviya Nagar.',
    type: 'Buy Property',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateNewsletterEmail validates email format', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('bad-email').valid, false);
  assert.equal(validateNewsletterEmail('client@jaipur.in').valid, true);
});

test('sanitizeSafeUrl blocks javascript and data schemes while allowing https and relative paths', () => {
  assert.equal(sanitizeSafeUrl('javascript:alert(1)', '/'), '/');
  assert.equal(sanitizeSafeUrl('data:text/html,<script>', '/'), '/');
  assert.equal(sanitizeSafeUrl('/properties/test'), '/properties/test');
  assert.equal(
    sanitizeSafeUrl('https://www.instagram.com/propertyjunctionjaipurx100/'),
    'https://www.instagram.com/propertyjunctionjaipurx100/'
  );
});

test('serializeJsonLd escapes script closing characters', () => {
  const output = serializeJsonLd({ name: '</script><script>alert(1)</script>' });
  assert.ok(!output.includes('</script>'));
  assert.ok(output.includes('\\u003c/script>'));
});

test('buildFilterQueryString serializes active non-default filters cleanly and respects lockedPurpose', () => {
  const qs = buildFilterQueryString({
    purpose: 'Buy',
    locality: 'Vaishali Nagar',
    category: 'Residential Villas',
    minBudget: 15000000,
    bedrooms: 4,
    sortBy: 'price-asc',
  });
  assert.ok(qs.includes('purpose=Buy'));
  assert.ok(qs.includes('locality=Vaishali+Nagar'));
  assert.ok(qs.includes('category=Residential+Villas'));
  assert.ok(qs.includes('minBudget=15000000'));
  assert.ok(qs.includes('bedrooms=4'));
  assert.ok(qs.includes('sort=price-asc'));

  const lockedQs = buildFilterQueryString({ purpose: 'Buy', locality: 'All', sortBy: 'newest' }, 'Buy');
  assert.equal(lockedQs, '');
});

test('buildShortlistWhatsAppMessage lists saved property reference IDs and localities', () => {
  const msg = buildShortlistWhatsAppMessage([
    { title: 'The Sandstone Terrace Residence', referenceId: 'PJ-SAMPLE-101', locality: 'Malviya Nagar' },
    { title: 'Dholpur Courtyard Signature Villa', referenceId: 'PJ-SAMPLE-102', locality: 'Vaishali Nagar' },
  ]);
  assert.ok(msg.includes('PJ-SAMPLE-101'));
  assert.ok(msg.includes('PJ-SAMPLE-102'));
  assert.ok(msg.includes('Malviya Nagar'));
  assert.ok(msg.includes('Vaishali Nagar'));
});


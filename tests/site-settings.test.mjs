import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultSiteSettings, normalizeSiteSettings, phoneHref, phoneNumbers, safeWebUrl, whatsappNumber } from '../lib/siteSettings.mjs';

test('public contact settings preserve defaults and normalize links', () => {
  const site = normalizeSiteSettings({ phone: '+91 (123) 456-7890', whatsapp: '+91 1234567890', email: 'hello@example.com' });
  assert.equal(phoneHref(site.phone), 'tel:+911234567890');
  assert.equal(whatsappNumber(site.whatsapp), '911234567890');
  assert.equal(site.email, 'hello@example.com');
  assert.equal(site.logo, '/logo.png');
});

test('second phone number is available everywhere phone numbers are collected', () => {
  const site = normalizeSiteSettings({ phone2: '+91 9403143224' });
  assert.equal(site.phone2, '+91 9403143224');
  assert.equal(phoneHref(site.phone2), 'tel:+919403143224');
  assert.deepEqual(phoneNumbers(site), [site.phone, site.phone2]);
  assert.equal(defaultSiteSettings.phone2, '+91 9403143224');
});

test('unsafe links and invalid contact values fall back', () => {
  const site = normalizeSiteSettings({ logo: 'javascript:alert(1)', facebook: '//evil.example', phone: 'bad', phone2: 'bad', email: 'bad' });
  assert.equal(site.logo, defaultSiteSettings.logo);
  assert.equal(site.facebook, '');
  assert.equal(site.phone, defaultSiteSettings.phone);
  assert.equal(site.phone2, defaultSiteSettings.phone2);
  assert.equal(site.email, defaultSiteSettings.email);
  assert.equal(safeWebUrl('/image.png'), '/image.png');
  assert.equal(safeWebUrl('/\\evil.example/path'), '');
});

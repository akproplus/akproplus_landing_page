import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TOP_NAV_ROUTES,
  getRouteMeta,
  resolveRouteFromPathname,
} from './navigation';

test('resolveRouteFromPathname resolves all menu pages and falls back to beranda', () => {
  assert.equal(resolveRouteFromPathname('/'), 'beranda');
  assert.equal(resolveRouteFromPathname('/keunggulan'), 'keunggulan');
  assert.equal(resolveRouteFromPathname('/katalog/'), 'katalog');
  assert.equal(resolveRouteFromPathname('/alur-kerja'), 'alur-kerja');
  assert.equal(resolveRouteFromPathname('/harga'), 'harga');
  assert.equal(resolveRouteFromPathname('/kontak'), 'kontak');
  assert.equal(resolveRouteFromPathname('/tidak-dikenal'), 'beranda');
});

test('top navigation contains exactly 5 dedicated menu routes including Harga', () => {
  assert.deepEqual(
    TOP_NAV_ROUTES.map((r) => r.navLabel),
    ['Keunggulan', 'Katalog', 'Alur Kerja', 'Harga', 'Kontak']
  );
  assert.equal(getRouteMeta('harga').path, '/harga');
});

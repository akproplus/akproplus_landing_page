import test from 'node:test';
import assert from 'node:assert/strict';
import { OPERATIONAL_MODULES, SHOWCASE_MOCKUPS } from '../data/modules';
import {
  buildWhatsAppInquiryUrl,
  filterOperationalModules,
  normalizeIndonesianPhone,
  toggleModuleSelection,
  validateInquiryForm,
} from './catalog';

test('catalog contains all 14 operational modules and never mentions ERP', () => {
  assert.equal(OPERATIONAL_MODULES.length, 14);
  const expectedIds = [
    'accounting',
    'cash_bank',
    'sales',
    'purchasing',
    'pos',
    'inventory',
    'fixed_assets',
    'supplies',
    'hrm',
    'tax',
    'manufacturing',
    'budgeting',
    'investment',
    'audit',
  ];
  assert.deepEqual(
    OPERATIONAL_MODULES.map((m) => m.id),
    expectedIds
  );

  const uniqueImages = new Set(OPERATIONAL_MODULES.map((m) => m.mockupImage));
  assert.equal(uniqueImages.size, 14);

  const serializedCatalog = JSON.stringify({ OPERATIONAL_MODULES, SHOWCASE_MOCKUPS });
  assert.equal(/\berp\b/i.test(serializedCatalog), false);
});

test('filterOperationalModules filters accurately by category and Indonesian keyword', () => {
  const financeOnly = filterOperationalModules(OPERATIONAL_MODULES, 'keuangan', '');
  assert.deepEqual(
    financeOnly.map((m) => m.id),
    ['accounting', 'cash_bank', 'tax', 'budgeting']
  );

  const kasirSearch = filterOperationalModules(OPERATIONAL_MODULES, 'semua', 'kasir');
  assert.equal(kasirSearch.length >= 1, true);
  assert.equal(kasirSearch.some((m) => m.id === 'pos'), true);

  const auditSearch = filterOperationalModules(OPERATIONAL_MODULES, 'tata_kelola', 'audit');
  assert.deepEqual(
    auditSearch.map((m) => m.id),
    ['audit']
  );
});

test('toggleModuleSelection adds and removes module IDs cleanly', () => {
  const afterAdd = toggleModuleSelection(['accounting'], 'pos');
  assert.deepEqual(afterAdd, ['accounting', 'pos']);

  const afterRemove = toggleModuleSelection(afterAdd, 'accounting');
  assert.deepEqual(afterRemove, ['pos']);
});

test('validateInquiryForm catches missing or invalid Indonesian inputs', () => {
  const invalidErrors = validateInquiryForm({
    cooperativeName: 'AB',
    picName: '',
    whatsapp: '123',
    email: 'bukan-email',
    cooperativeType: 'Koperasi Konsumen / Ritel',
    selectedModuleIds: [],
    notes: '',
  });

  assert.ok(invalidErrors.cooperativeName);
  assert.ok(invalidErrors.picName);
  assert.ok(invalidErrors.whatsapp);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.selectedModuleIds);

  const validErrors = validateInquiryForm({
    cooperativeName: 'Koperasi Maju Bersama',
    picName: 'Bapak Hendra',
    whatsapp: '085195522551',
    email: 'hendra@majubersama.coop',
    cooperativeType: 'Koperasi Konsumen / Ritel',
    selectedModuleIds: ['accounting', 'pos'],
    notes: 'Ingin migrasi pembukuan bulan depan.',
  });

  assert.deepEqual(validErrors, {});
});

test('normalizeIndonesianPhone and buildWhatsAppInquiryUrl format correctly', () => {
  assert.equal(normalizeIndonesianPhone('0851-9552-2551'), '6285195522551');
  assert.equal(normalizeIndonesianPhone('+62 851 9552 2551'), '6285195522551');

  const url = buildWhatsAppInquiryUrl({
    cooperativeName: 'Koperasi Sejahtera',
    picName: 'Ibu Sari',
    whatsapp: '081234567890',
    email: 'sari@sejahtera.id',
    cooperativeType: 'Koperasi Serba Usaha',
    selectedModuleIds: ['accounting', 'audit'],
    notes: '',
  });

  assert.equal(url.startsWith('https://wa.me/6285195522551?text='), true);
  assert.equal(decodeURIComponent(url).includes('Koperasi Sejahtera'), true);
  assert.equal(decodeURIComponent(url).includes('Akuntansi & Laporan Keuangan'), true);
  assert.equal(decodeURIComponent(url).includes('Audit & Jejak Aktivitas'), true);
});

import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { Payriff } from '../src';

describe('client', () => {
  test('secretKey is required', () => {
    for (const options of [{ secretKey: '' }, { secretKey: '  ' }, {}, { appKey: '' }, undefined as never]) {
      assert.throws(() => new Payriff(options), { name: 'TypeError', message: 'secretKey is required' });
    }
  });

  test('deprecated appKey still works', () => {
    assert.ok(new Payriff({ appKey: 'k' }).orders);
  });

  test('timeout must be positive', () => {
    assert.throws(() => new Payriff({ secretKey: 'k', timeout: 0 }), RangeError);
  });

  test('exposes all API groups', () => {
    const payriff = new Payriff({ secretKey: 'k' });

    for (const group of ['orders', 'payments', 'cards', 'transactions', 'payouts', 'invoices'] as const) {
      assert.ok(payriff[group], group);
    }
  });
});
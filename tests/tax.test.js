const test = require('node:test');
const assert = require('node:assert/strict');
const { getPreTaxPrice, getTaxAmount, getSalesTotals, parseTaxPercent, formatTaxPercent } = require('../tax.js');

test('splits a tax-inclusive price', () => {
    assert.equal(getPreTaxPrice(110.2, 0.102).toFixed(2), '100.00');
    assert.equal(getTaxAmount(110.2, 0.102).toFixed(2), '10.20');
    assert.equal(getTaxAmount(50, 0), 0);
});

test('totals use quantities and the rate stored on each sale', () => {
    const totals = getSalesTotals([
        { price: 55.1, quantity: 2, taxRate: 0.102 },
        { price: 105, quantity: 1, taxRate: 0.05 },
        { price: 20, taxRate: 0 },
    ]);
    assert.equal(totals.total.toFixed(2), '235.20');
    assert.equal(totals.preTax.toFixed(2), '220.00');
    assert.equal(totals.tax.toFixed(2), '15.20');
});

test('sales without a stored rate use 10.2%', () => {
    assert.equal(getSalesTotals([{ price: 110.2 }]).tax.toFixed(2), '10.20');
});

test('no sales', () => {
    assert.deepEqual(getSalesTotals([]), { total: 0, preTax: 0, tax: 0 });
});

test('reads and writes percentages', () => {
    assert.equal(formatTaxPercent(parseTaxPercent(' 10.2 ')), '10.2');
    assert.equal(formatTaxPercent(parseTaxPercent('8.875')), '8.875');
    assert.equal(parseTaxPercent('0'), 0);
    for (const bad of ['', 'abc', '-1', '101', '10%']) assert.equal(parseTaxPercent(bad), null, bad);
});

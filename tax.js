// Tax maths. Prices include tax. Loaded as a plain script, and by the tests in Node.

// Used until a rate is saved in Settings, and for sales recorded before rates were stored.
const DEFAULT_TAX_RATE = 0.102;

function getPreTaxPrice(inclusivePrice, rate) {
    return inclusivePrice / (1 + rate);
}

function getTaxAmount(inclusivePrice, rate) {
    return inclusivePrice - getPreTaxPrice(inclusivePrice, rate);
}

// Each sale keeps the rate it was made at, so changing the rate never rewrites past sales.
function getSaleTaxRate(sale) {
    return typeof sale.taxRate === 'number' ? sale.taxRate : DEFAULT_TAX_RATE;
}

function getSalesTotals(sales) {
    let total = 0;
    let preTax = 0;
    sales.forEach(sale => {
        const amount = sale.price * (sale.quantity || 1);
        total += amount;
        preTax += getPreTaxPrice(amount, getSaleTaxRate(sale));
    });
    return { total, preTax, tax: total - preTax };
}

// "10.2" to 0.102. Returns null unless it is a number from 0 to 100.
function parseTaxPercent(text) {
    const value = String(text).trim();
    const percent = Number(value);
    if (value === '' || !(percent >= 0 && percent <= 100)) return null;
    return percent / 100;
}

// 0.102 to "10.2"
function formatTaxPercent(rate) {
    return String(parseFloat((rate * 100).toFixed(4)));
}

if (typeof module !== 'undefined') {
    module.exports = { DEFAULT_TAX_RATE, getPreTaxPrice, getTaxAmount, getSaleTaxRate, getSalesTotals, parseTaxPercent, formatTaxPercent };
}

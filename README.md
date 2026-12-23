# Holiday Market Manager

A browser-based inventory and point-of-sale tool for a craft market stall. Data lives in your browser's `localStorage`, so there is no backend.

**Live site: https://kartikanand.github.io/market-manager/**

## Features

- **Inventory:** add products with a price and starting stock, edit or delete them, and create combo items from existing products
- **Sell:** build a cart, quick-add new items, and create combo sales
- **Sales:** total revenue and sales history
- **Tax:** prices are tax-inclusive. Set the rate in **Settings**; each sale keeps the rate it was made at
- **Your stall:** change the page title and the business name on invoices in **Settings**
- **Invoices:** generate an invoice and email it to a customer through [EmailJS](https://www.emailjs.com/)
- **Backup:** export and import inventory (JSON) and export sales

## Usage

No build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
```

To email invoices, open **Settings** and enter your EmailJS keys.

## Test

```sh
node --test
```

## Built with

Vanilla JavaScript, [Pico CSS](https://picocss.com/) and [EmailJS](https://www.emailjs.com/), all loaded from CDNs.

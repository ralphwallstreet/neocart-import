# NeoCart Import website

A responsive, animated product catalogue and WhatsApp pre-order website.

## Preview locally

Open `index.html` in a browser. For best results, use VS Code Live Server.

## Deploy

This is a static website. Upload the folder to Netlify, Vercel, or any static hosting provider. No build command is required; publish the project root.

## Edit demo prices and products

Open `products.js`. Each product has a `price` value in Nigerian naira (plain number, no commas). Example:

```js
price: 2450000
```

Change that number to the actual price. The website formats it as ₦2,450,000 automatically. Product options and colour swatches are also configured in this file. Keep options accurate for the exact model and variant Neocart can source.

## WhatsApp

The WhatsApp destination is configured in `app.js` as `2349167807489` (international format, without the `+`). Update `phone` if the business number changes. The pre-order button sends the selected product, colour, storage, size, quantity and estimated total in a pre-filled WhatsApp message.

## Important before going live

- Replace all demo prices in `products.js` with confirmed prices.
- Confirm exact model names, colour availability, storage options, sizes and stock with the supplier.
- Replace any product photography that does not exactly match the supplied device/colour variant.
- Confirm delivery, payment, refund and pre-order terms with the business owner and add them to the FAQ/terms before accepting orders.
- Product images currently use remote Unsplash photography as visual placeholders. Use genuine product images for the live catalogue.

# Northline — Featured Product Section

A responsive fashion e-commerce product section built with semantic HTML, CSS and vanilla JavaScript. It has no framework, component library, package installation or build step.

## Run / preview

1. Extract the project ZIP.
2. Open the `featured-product` folder.
3. Double-click `index.html` to preview it in a modern browser.

For a local server preview, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

The product photographs use remote Unsplash image URLs, so an internet connection is needed to load those photographs. Local SVG illustrations are included as fallbacks if a remote image cannot load.

## Features

- Four colour options update the featured product image and its accessible alternative text.
- Five sizes display live stock availability for the selected colour.
- Sold-out sizes are disabled. A selected size also indicates which colours are unavailable in that size.
- Add to Cart updates the visible header quantity and prevents adding more units than the hardcoded stock allows.
- The related-products row supports touch/trackpad scrolling, CSS scroll snapping and previous/next controls on smaller screens.
- Layout adapts to mobile, tablet and desktop widths.
- Keyboard focus indicators, semantic fieldsets/legends and live status messages support accessible use.
- Reduced-motion preferences are respected.

## Project files

- `index.html` — semantic page structure and product content.
- `styles.css` — design tokens, responsive layout, selectors and carousel styling.
- `script.js` — product data, state, rendering, stock logic, cart behaviour and carousel controls.
- `images/` — local SVG fallback illustrations.

## Implementation decisions

- **Vanilla JavaScript only:** no UI framework or third-party interaction library is used.
- **Single state object:** selected colour, selected size and cart quantities are held in one state object. The UI is rendered from that state after each interaction.
- **Hardcoded inventory:** each colour has a stock quantity for each size. Remaining stock is calculated by subtracting the quantity already added to the cart.
- **Accessible native controls:** colour and size choices use radio inputs grouped with fieldsets and legends. Sold-out options are disabled rather than only styled differently.
- **Image fallback:** the page attempts to load product photography first and switches to the included local SVG illustration if the remote image fails.
- **CSS scroll snap:** the related-products row uses native horizontal scrolling and scroll snapping. JavaScript only handles the arrow controls and their disabled states.

## Limitations

- Cart data is held in memory and resets when the page is refreshed; there is no backend or checkout flow.
- Inventory is demonstration data and is not synchronised with a store.
- The featured colour photographs are illustrative references and may not show the exact same garment in every colour.
- The project is designed for current browsers. It should still be manually checked in Chrome, Safari and Firefox before production use.

# Donation thermometer

An embeddable donation thermometer: a small React widget, bundled with
[Parcel](https://parceljs.org/), that fills every `.dxe-donation-thermometer`
element on the page.

### `pnpm dev`

Serves `dev/index.html`, a page with sample embeds, at
[http://localhost:1234](http://localhost:1234), reloading as you edit.

### `pnpm build:parcel`

Builds the embed into `dist` (`index.js` and `index.css`).

## Usage

After building, copy the `dist` files into the
[static-s3](https://github.com/dxe/static-s3/tree/master/donation-thermometer) repo for hosting.

Then you can embed it on any website like this:

```html
<link href="https://dxe-static.s3.amazonaws.com/donation-thermometer/index.css" rel="stylesheet" />
<div class="dxe-donation-thermometer" data-start-date="2022-09-21" data-goal="25000"></div>
<script src="https://dxe-static.s3.amazonaws.com/donation-thermometer/index.js"></script>
```

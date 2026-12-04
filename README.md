# Donation thermometer

An embeddable donation thermometer: a small React widget, bundled with
[Parcel](https://parceljs.org/), that fills every `.dxe-donation-thermometer`
element on the page.

### `pnpm dev`

Serves `dev/index.html`, a page with sample embeds, at
[http://localhost:1234](http://localhost:1234), reloading as you edit.

### `pnpm test`

Runs the `src/lib` unit tests with Node's built-in test runner, using the
Node version in `.nvmrc` (any release that runs TypeScript directly will do,
which is why the tests import with `.ts` extensions). `pnpm typecheck`
type-checks everything, tests included.

### `pnpm build:parcel`

Builds the embed into `dist` (`index.js` and `index.css`).

## Usage

After building, copy the `dist` files into the
[static-s3](https://github.com/dxe/static-s3/tree/master/donation-thermometer) repo for hosting.

Then you can embed it on any website like this:

```html
<link
  href="https://dxe-static.s3.amazonaws.com/donation-thermometer/index.css"
  rel="stylesheet"
/>
<div
  class="dxe-donation-thermometer"
  data-start-date="2022-09-21"
  data-goal="25000"
></div>
<script src="https://dxe-static.s3.amazonaws.com/donation-thermometer/index.js"></script>
```

## Using it from a React app

The data and goal logic in `src/lib` is also a package, for React apps that
render their own thermometer. It is TypeScript source with no build step, so
install it from GitHub, pinned to a commit, and let the app's bundler compile
it. That needs a bundler that transpiles TypeScript from `node_modules` (Vite,
Bun and Parcel do; Next.js needs `transpilePackages: ["donation-thermometer"]`)
and a `tsconfig` with `moduleResolution: "bundler"`, because the source imports
its siblings without file extensions.

```sh
pnpm add github:dxe/donation-thermometer#<commit>
```

(`bun add` takes the same argument.)

```tsx
import { formatUSD, useThermometer } from "donation-thermometer";

const t = useThermometer({ startDate: "2026-12-01", goal: 0, offset: 0 });
// t.status: "loading" | "ready" (raised, goal, percent, count) | "failed"
```

`useThermometer` fetches after mount and refreshes every minute; the markup is
yours. The plain functions it uses (`fetchDonationData`, `calculateProgress`,
`getNextGoal`, …) are exported too. The embed in `src/components` uses the same
hook.

To try local changes in an app before pushing, run
`pnpm link ../donation-thermometer` in the app (with bun: `bun link` here, then
`bun link donation-thermometer` in the app).

Everything the embed needs is a dev dependency (Parcel bundles it), so
installing the package pulls in nothing else.

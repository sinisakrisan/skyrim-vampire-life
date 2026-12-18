# Skyrim Vampire Life

An unofficial calculator for Skyrim vampire overhauls, starting with Scions of the Night. Its controls are built with [Liquid Glass UI](https://liquidglass.onemorethink.dev).

**▶ Live site: [sinisakrisan.github.io/skyrim-vampire-life](https://sinisakrisan.github.io/skyrim-vampire-life/)**

The calculator covers every setting in the Scions of the Night notes, and each slider uses the mod's exact range and step:

| Setting | Range | Step |
| --- | --- | --- |
| Blood needed | 0.1 – 5.0 | 0.1 |
| Level | 0 – 200 | 10 |
| Days | 0 – 100 | 5 |
| Blood | 100 – 3000 | 100 |
| Feeding | 1 – 50 | 1 |
| Thralls | 1 – 50 | 1 |
| Spells | 0 – 100% | 5% |
| Potions | 0 – 100% | 5% |
| Base | 0 – 100 | 5 |
| Stage 1 | Enable / Disable | — |
| Sunrise | 1 – 12 | 1 h |
| Sunset | 12 – 24 | 1 h |

Blood needed sets the hours between feedings, using the table from the notes: 0.1 = 240 h, 1.0 = 24 h, 5.0 = 5 h. Every entry equals 24 ÷ Blood needed, rounded to the nearest hour. Optional Survival Mode planning adds reminders to the plan.

All ranges and the feeding table live in `src/data.ts` (`SETTINGS` and `BLOOD_HOURS`). The notes don't say what Feeding, Thralls, Base and Stage 1 do in-game, so the calculator shows their values without guessing at an effect.

## Development

Needs Node 20 or later.

```bash
npm install
npm run dev      # local dev server
npm run build    # writes the static site to dist/
```

`npm run build` also regenerates `public/THIRD_PARTY_NOTICES.txt` (see `scripts/notices.mjs`).

## Liquid Glass components

`src/components/liquid-glass/` holds Liquid Glass UI v3.4, copied **verbatim** from its official shadcn registry (`https://liquidglass.onemorethink.dev/r/liquid-glass.json`), together with its `LICENSE`. As the library asks, don't edit these files. Customise the components only through their props and class names. UI SDK (`@ui-sdk/core`, `@ui-sdk/react`) is pinned to the exact beta the kit was built on, `0.1.0-beta.13`.

## GitHub Pages

`.github/workflows/pages.yml` builds the site and deploys `dist/` to [sinisakrisan.github.io/skyrim-vampire-life](https://sinisakrisan.github.io/skyrim-vampire-life/) on every push to `main` (Pages → Source is set to GitHub Actions). The build uses relative paths, so it also works from a project sub-path.

## Credits

- **[Liquid Glass UI](https://liquidglass.onemorethink.dev)** by [Bilal Abdullah Gürşen](https://github.com/bilalgursen) ([source](https://github.com/bilalgursen/liquid-glass), MIT): the glass buttons, select, card, sliders and switches. If it's useful to you, consider [sponsoring the author](https://github.com/sponsors/bilalgursen).
- Liquid Glass UI in turn builds on [Glisse](https://github.com/0kzh/glisse) by Kelvin Zhang, [liquid-glass](https://github.com/Glass-HQ/liquid-glass) by Glass HQ, [Liquid Glass Studio](https://github.com/iyinchao/liquid-glass-studio) by Charles Yin and [Distortion Waves](https://github.com/Jakubantalik/Libraries.dev) by Jakub Antalik, all MIT. Its timings follow Emil Kowalski's.
- **[UI SDK](https://github.com/vercel-labs/ui)** by Vercel (Apache-2.0): keyboard, focus, form and ARIA behaviour of the controls.
- **[React](https://react.dev)** (MIT, Meta) and **[Tailwind CSS](https://tailwindcss.com)** (MIT, Tailwind Labs); built with [Vite](https://vite.dev).

Full licence texts are in [`public/THIRD_PARTY_NOTICES.txt`](public/THIRD_PARTY_NOTICES.txt), which ships with the site and is linked from its footer. The `licenses/` folder holds the upstream licences the notices are built from.

Skyrim is a trademark of Bethesda Softworks / ZeniMax Media. This is an unofficial fan tool, not affiliated with Bethesda or the authors of Scions of the Night.

## Status

Early public prototype. Formula coverage will expand as more overhaul settings and in-game behaviour are documented.

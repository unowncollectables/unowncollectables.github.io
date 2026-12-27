# Unown Collectables — New 3DS showcase

Static showcase site for the public New Nintendo 3DS homebrew ports and tools from [unowncollectables](https://github.com/unowncollectables).

The site is plain HTML, CSS, and JavaScript at the repository root, so GitHub Pages can serve it from `main` with no build step and no backend.

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000`.

## GitHub Pages

1. Push this repository to `unowncollectables/unowncollectables.github.io`.
2. In the repository settings, set Pages to deploy from the `main` branch root.
3. The live site is served from `index.html`, `styles.css`, `app.js`, and `assets/`.

`.nojekyll` keeps GitHub Pages from running the files through Jekyll.

## What’s on the page

- Interactive New 3DS hero with a flagship preview switcher and a 3D depth slider
- Project cards with thumbnail galleries and a keyboard lightbox
- Live GitHub star counts, last-updated dates, and the latest Patch Builder release, with static fallbacks
- A Pokémon ports feature matrix drawn only from each repository’s README
- A three-step how-to-play walkthrough and a short FAQ

## Public projects shown

- [Pokémon HeartGold & SoulSilver for New 3DS](https://github.com/unowncollectables/Pokemon-HeartGold-SoulSilver-New3ds)
- [Pokémon Platinum for New 3DS](https://github.com/unowncollectables/3ds-platinum)
- [Pokémon Black 2 & White 2 for New 3DS](https://github.com/unowncollectables/Pokemon-Black2-White2-New3ds)
- [Pokémon Pinball for New 3DS](https://github.com/unowncollectables/Pokemon-Pinball-New3ds)
- [Serious Sam Classic for New 3DS](https://github.com/unowncollectables/Serious-Sam-New3ds)
- [Pokémon 3DS Patch Builder](https://github.com/unowncollectables/patch-builder)
- [New3DS-FBI](https://github.com/unowncollectables/New3DS-FBI)

## Bring Your Own Game Files

Every linked project is open-source code and tooling only. No ROMs, ISOs, saves, or copyrighted game files are hosted or distributed.

## Community

- GitHub: https://github.com/unowncollectables
- Discord: https://discord.gg/VbCzqKkJcU

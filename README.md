# Unown Collectables — New 3DS showcase

Static showcase site for the public New Nintendo 3DS homebrew ports and tools from [unowncollectables](https://github.com/unowncollectables).

The site is plain HTML, CSS, and JavaScript at the repository root, so it can be published on GitHub Pages as `unowncollectables.github.io` with no build step and no backend.

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000`.

## GitHub Pages

1. Push this repository to `unowncollectables/unowncollectables.github.io` (or enable Pages on the default branch).
2. In the repository settings, set Pages to deploy from the branch root.
3. The live site is served from `index.html`, `styles.css`, and `app.js`.

`.nojekyll` keeps GitHub Pages from running the files through Jekyll.

## Bring Your Own Game Files

Every linked project is open-source code and tooling only. No ROMs, ISOs, saves, or copyrighted game files are hosted or distributed.

## Community

- GitHub: https://github.com/unowncollectables
- Discord: https://discord.gg/wMVpZcK7X

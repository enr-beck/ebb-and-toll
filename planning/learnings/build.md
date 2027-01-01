# Learnings: build

## 2027-01-01 · `translate` next to `transform` is merged in the wrong order

- **Problem:** the reflections in fights were right in the build and in the browser tests, but floated in the sky under `npm run dev`.
- **Cause:** when Vite minifies the CSS, it merges `translate` into `transform` and puts it last. Browsers apply `translate` first.
- **Workaround:** never use `translate`, `rotate` or `scale` in the same rule as `transform`, write everything into `transform`. `npm test` checks this. Look at changes to the looks under `npm run dev` too, not only in the build.

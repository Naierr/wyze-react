# Fonts

The Figma is set in **Gilroy** (`Gilroy-Regular` 400, `Gilroy-Medium` 500,
`Gilroy-SemiBold` 600). Gilroy is a commercial font — not on Google Fonts and not
redistributable in a public repo — so the clean clone ships a close geometric
substitute instead.

| Role | Figma | Shipped substitute |
| --- | --- | --- |
| All UI text | Gilroy 400/500/600 | **Plus Jakarta Sans** 400/500/600/700 |

The substitute is the `@fontsource/plus-jakarta-sans` package, imported in
[`src/main.tsx`](../main.tsx). Tailwind's `font-sans` resolves to the
`--font-gilroy` CSS variable defined in [`src/tokens/typography.css`](../tokens/typography.css).

## Using the real Gilroy

1. Get the licensed `.woff2` files (Regular / Medium / SemiBold) and drop them in this folder.
2. Add an `@font-face` block (e.g. in `src/styles/global.scss`):

```scss
@font-face {
  font-family: 'Gilroy';
  src: url('/src/fonts/gilroy-medium.woff2') format('woff2');
  font-weight: 500;
  font-display: swap;
}
/* …repeat for 400 / 600 */
```

3. Point the variable at it in `src/tokens/typography.css`:

```css
--font-gilroy: 'Gilroy', 'Inter', system-ui, sans-serif;
```

4. Remove the `@fontsource` imports from `src/main.tsx`.

Nothing else changes — every `font-sans` consumer picks it up.

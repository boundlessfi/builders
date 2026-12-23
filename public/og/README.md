# Boundless Builders Open Graph artwork

Final artwork for issue #382. Two directions were posted for review in PR #392;
the maintainer selected direction 1, constellation assembly.

## Files

- `background.svg`: text-free artwork used by `lib/seo/og-template.tsx` for
  route-specific cards (`/builders`, `/about`).
- `opengraph-image.svg`: layered source for the full share card, including the
  identity and copy.
- `opengraph-image.alt.txt`: alt text for the share card.
- `fonts/`: Bebas Neue and Plus Jakarta Sans, with SIL OFL notices.

The final default share card is wired in the app as
`app/opengraph-image.png` and `app/twitter-image.png`, with matching
`app/opengraph-image.alt.txt` and `app/twitter-image.alt.txt`.

## Source and editing

`opengraph-image.svg` and `background.svg` share the same layer names,
`01-background` through `06-sparkles`. `07-identity-and-copy` only exists in
the full card. The artwork uses the hero surface `#0d1111`, brand teal
`#2eedaa`, Bebas Neue for the display line, and Plus Jakarta Sans for
supporting text.

## Safe zone

The safe zone is x=50..1150 and y=40..590. The left copy block ends at x=665
and y=490. The clean strip for route titles is x=76..640 and y=510..590.
Keep route titles inside that strip so they never collide with the artwork.

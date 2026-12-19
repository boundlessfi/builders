# Boundless Builders Open Graph artwork

Final artwork for issue #382. Two directions were posted for review in PR #392;
the maintainer selected direction 1, constellation assembly. This directory
contains the polished version of that direction.

## Exports

- `opengraph-image.png`: 1200 x 630 final share card, under 1 MB.
- `opengraph-image@2x.png`: 2400 x 1260 high density export.
- `opengraph-background.png` and `opengraph-background@2x.png`: text-free
  artwork for route-specific overlays.
- `opengraph-background.svg`: text-free editable artwork.
- `opengraph-image.svg`: layered source with the identity and copy.
- `opengraph-image.alt.txt`: alt text for the share card.

## Source and editing

`opengraph-image.svg` and `opengraph-background.svg` share the same layer
names, `01-background` through `06-sparkles`. `07-identity-and-copy` only
exists in the final card. The artwork uses the hero surface `#0d1111`, brand
teal `#2eedaa`, Bebas Neue for the display line, and Plus Jakarta Sans for
supporting text.

The bundled fonts in `fonts/` are the ones used for the PNG exports. Their
SIL Open Font License notices are included as `BEBAS-LICENSE.txt` and
`JAKARTA-LICENSE.txt`.

## Safe zone

The safe zone is x=50..1150 and y=40..590. The left copy block ends at x=665
and y=490. The clean strip for route titles is x=76..640 and y=510..590.
Keep route titles inside that strip so they never collide with the artwork.

These are design assets. A follow-up code change must point Open Graph metadata
at `/og/opengraph-image.png` and supply the alt text; files under `public/og/`
do not create metadata tags by themselves.

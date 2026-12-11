# Design: "The road ahead"

One motif: the road. A navy line with gold lane dashes, a route line, nothing else decorative.
Gold is the lane paint (main action, route line, small highlights; under 10% of any screen).
Navy is the night road.

## Type
- Instrument Sans for everything. Instrument Serif italic in one place only: the hero headline.
- Scale: 14 (minimum) / 16 body / 20 / 22 / 30 / 40 / 44 / 56 / 72 px. Section headings 30 mobile, 44 desktop.
- Headings: sentence case, tracking -0.02em, line height 1.1, left aligned (final call to action centred).

## Colour
| Token | Value | Use |
| --- | --- | --- |
| navy-800 | #0B1F3A | dark base, text on light |
| cream | #F8F6F1 | light base |
| gold-500 | #C9A227 | accent |
| gold-300 | #E3C766 | accent text on navy |
| muted-foreground | #5B6472 | secondary text on light |
| white 75% | | secondary text on navy |

No gradients except the scrim over photos.

## Layout
- 4/8 px spacing. Sections 72 px mobile, 112 px desktop. Content width 1200 px.
- Radius: cards 16 px, buttons and fields 10 px, chips full.
- Home rhythm: hero with the facts along its bottom edge (dark), services (dark), fleet (light), tours (dark), steps (light), call to action (dark).
- Icons: Lucide, one stroke weight, inline with text.

## Motion (Motion for React)
- Reveals: opacity 0 to 1, y 24 to 0, 500 ms ease out, once, 60 ms stagger.
- Hero entrance: CSS, so text is there before JavaScript. Under 900 ms.
- Segmented control: spring, stiffness 400, damping 40.
- Hover: 200 ms, fill or ring only (cards may lift 4 px).
- Signature: the road draws and a car drives it past the three booking steps, once, 1.6 s.
- No carousel, marquee, counters, autoplay, scroll jacking or preloader. Reduced motion: fades only.

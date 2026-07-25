# ZENX — swapping in real assets

Everything under `public/img/` and `public/frames/rotation/` right now is a
placeholder generated locally (labeled gold-line silhouettes) so the site is
fully wireable and scrubbable before any real Higgsfield/Kling spend. Swap
1:1, same filenames, same aspect ratios, and nothing else needs to change.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## What to generate, and with what (via the skill's scripts/hf.py)

| File | Used in | Type | Notes |
|---|---|---|---|
| `public/img/hero.webp` | Hero, Explosion fallback | still, 16:9 | Front-on, symmetric, black+gold studio still. This is the anchor — iterate here before spending on video. |
| `public/frames/rotation/*` | Rotation section | **video → frames** | Kling 360° turntable clip from the hero (see `references/prompts.md` "360 rotation" recipe), then `scripts/extract.py <clip.mp4> public/frames/rotation --fps 12 --width 1280` |
| `public/img/macro-*.webp` (cap, nozzle, engraving, glass) | Craftsmanship | stills | Can be crops of the hero at high res, or dedicated macro stills |
| `public/img/ingredient-*.webp` (bergamot, amber, oud, vanilla, sandalwood, leather) | Ingredients | stills | No product-consistency needed — plain text-to-image per ingredient |
| `public/img/explosion.webp` | Bottle Explosion | still | cfg_scale 0.7, explicit exploded end-state in the prompt (see prompts.md "Assembly (reverse trick)") |
| `public/img/collection-{noir,aura,midnight}.webp` | Collection | stills | Same hero, three different lighting/color grades |
| `public/img/mood-{skyline,corridor,silhouette}.webp` | Emotion | stills | Deliberately atmospheric/silhouette-only — avoid generating detailed photoreal faces here, it's not this pipeline's strength and tends to look uncanny |

## Regenerating placeholders

If you tweak the layout and need fresh placeholders before real assets exist,
`gen_placeholders.py` (shared alongside this project) regenerates every file
above with the same names/aspects.

## Known gaps vs. the original brief

This build is the AI-video-scrub + GSAP interpretation of the brief, not a
real-time Three.js/WebGL/physics engine — there's no true 3D bottle, no
Rapier physics, no GLSL shaders, no scroll tunnel. See the chat history for
the full section-by-section mapping of why, and what each section stands in
for.

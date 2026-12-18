# DanDee homepage

The selected directions now form a single homepage, in order:

1. Hero: centered backgroundless models in front of the oversized DanDee wordmark, with an architectural stone backdrop and the existing look switcher.
2. Nocturne: the full-bleed campaign chapter.
3. Worlds: category entrances linking to `/men` and `/women`.
4. Editorial: the DanDee edit and brand story.

The comparison controls and Maison direction have been removed. The page uses one shared navigation, footer, material palette, and type system. Only the leading image is preloaded on each route; lower-page photography loads lazily. Hero images retain their natural proportions on phones and desktop.

## Hero imagery and rendering

The primary cutout is `public/images/dandee-nocturne-cutout.png`, extracted from `public/images/dandee-nocturne.webp` using the built-in `image_gen` tool with transparent alpha. The full original scene remains in the campaign chapter below. Earlier variants remain available in the look switcher.

Each look now renders as one complete image with `object-fit: contain` and its natural aspect ratio. The misaligned three-strip crops, pointer offsets, and scattering effects were removed. Only the incoming whole image fades in, so different poses do not overlap during a switch. Autoplay, manual selection, pause, and reduced-motion behavior remain available.

“Clothing” is a single smaller burgundy signature. Its split pseudo-elements, clipping, and reslicing animations were removed. On phones it occupies a separate row above the look controls.

Background-extraction prompt:

Use case: background-extraction. Edit target: the attached DanDee architectural campaign image. Remove ONLY the environment/background to extract the two existing models as a clean transparent PNG cutout. Preserve the exact same young Black woman in chocolate brown oversized tailored suit and ivory silk camisole at front-left, and the exact same young Black man in charcoal suit and black knit standing behind-right. Preserve their original facial identities, expressions, hair, pose, hands in pockets, clothing silhouettes, proportions, lighting, colors, fine photographic texture, shoes and relative arrangement. Do not redesign, restyle, beautify, smooth, relight, add motion or change the people. Remove the wall, sunbeams, pedestal, floor and every background element. Preserve both complete bodies, heads and shoes. Center the extracted pair together in a portrait canvas, tightly but comfortably framed with a little clear margin. Genuinely transparent alpha background, natural clean edges around hair and clothes, no white/grey matte or colored halo, no opaque floor, no text. Output a backgroundless PNG of these exact two people.

## Audit refinements

- Distinct menswear and womenswear search results, including multiple words, prefixes, punctuation, and empty/no-result states; nine regression tests pass.
- Active navigation, working campaign/story/bag panels, keyboard focus, Escape dismissal, clear search, result count, and sticky panel close control.
- Consistent gutters, readable supporting labels, narrow-phone category layout, footer wrapping, image quality, and safe-area support.
- Route-specific heading and anchor IDs, skip links, branded 404, social preview metadata, and Apple touch icon.
- Dedicated individual category/world portraits avoid enlarging half of a shared cutout.
- No catalog, pricing, shipping policy, or checkout behavior has been invented.

## Earlier hero variant (preserved)

The static charcoal/ivory pair remains at `public/images/dandee-signature-campaign.webp`. Its original prompt follows for provenance.

## Final generation prompt

Use case: photorealistic-natural. Asset type: primary hero fashion photograph, a clean transparent cutout of two young adult models for DanDee Clothing. Reference role: the supplied male-and-female pair establishes the coordinated charcoal and ivory palette and central full-body composition. Rephotograph this concept at substantially higher realism and stronger luxury styling, not a stylized digital render. A striking young adult Black man and Black woman, both approximately 27–31, stand confidently together, man left, woman right, their bodies naturally angled very slightly toward the camera. Bold presence, grounded posture, individual facial character, relaxed human asymmetry. Show both ENTIRE bodies from hair to soles, modest clear margins, no cropping. Man: sharply sculpted charcoal double-breasted relaxed wool blazer with broad sophisticated shoulders, fine cream knit underneath, high-waisted wide charcoal tailored trousers, refined black leather loafers, short natural textured hair, neatly groomed short beard, NO sunglasses so natural eyes are visible. Woman: beautifully cut warm ivory oversized blazer, dark chocolate silk camisole, fluid high-waisted ivory wide-leg trousers, black leather pointed shoes, small sculptural gold earrings, dark hair elegantly swept back with realistic individual strands. Hands naturally resting in trouser pockets, realistic anatomical construction and cloth interaction. Photography: genuine-looking professional fashion editorial, medium-format 80mm lens, soft broad directional key light and subtle fill, physically believable shadows and highlights, rich true fabric detail, visible fine wool weave and seams, realistic drape and weight, silk with subtle sheen, realistic skin pores, tiny natural skin imperfections, fine facial hairs, subtle under-eye texture, lifelike eyes and individual expression. Retouching restrained, no waxy skin, no smoothing, no glossy CGI look, no exaggerated beauty filters, no painterly texture, no over-sharpening, no illustration, no uncanny faces, no artificial symmetry, no exaggerated body proportions. Portrait 4:5 composition, ideally 2048x2560 detail. Background: genuinely TRANSPARENT ALPHA, extremely clean natural edges around hair and clothing, no grey or white halo, no colored fringe, no backdrop, no floor, no text, logos or watermarks. Only the pair of models, premium and unquestionably photographic in style.

## Tailoring-in-motion variant (preserved)

Built-in `image_gen`, `photorealistic-natural`, transparent alpha. Saved to `public/images/dandee-signature-motion.webp`. This variant was not selected for the final hero.

Final prompt:

Use case: photorealistic-natural. Asset type: a powerful full-body editorial fashion hero photograph for DanDee Clothing, with genuine transparent alpha for live typography behind the models. Create a NEW sophisticated fashion photograph of two young adult Black models, a man and a woman around 27–32, in MOTION rather than standing posing. They have distinct believable facial character, warm natural dark skin, and self-assured expressions. The man on the left is caught taking a long natural step, body angled three-quarter left, head slightly turned toward the camera; one hand briefly catches the open edge of his sculptural flowing charcoal wool overcoat, which swings behind him, over an ivory textured fine-knit top and beautiful relaxed black tailored trousers with refined polished dark leather loafers. The woman on the right is a half-step ahead, captured mid-stride three-quarter toward the right, looking naturally just past camera, in an outstanding deep oxblood long tailored coat with architectural shoulders, open and moving to reveal a rich dark silk top and fluid high-waisted ivory wide-leg trousers; sleek hair tied back with a few natural flyaway strands, discreet gold earrings, refined dark pointed leather shoes. Their movements have different rhythms and form a beautiful balanced fashion composition, elegant and alive, NOT a synchronized walking couple, NOT hand-in-hand, NOT both hands in pockets, NOT two static mannequin poses. Full bodies visible including entire heads and shoes, slight space between figures, no limbs merged, small margin around the group, composition taller than wide, portrait 4:5, visually dynamic and premium. Photography: the unforced believable character of a real high-end magazine fashion shoot, shot at waist height on an 80mm medium-format camera, physically plausible soft directional studio light, very subtle fine film grain, lifelike eyes, natural skin pores and tonal variation, slight facial asymmetry and fine expression lines. Absolutely no beauty-filter skin, no CGI or painted appearance, no waxy smoothing, no doll-like faces, no exaggerated anatomy. Rich tactile wool, authentic fabric weight, creases from movement, beautifully natural drape and moving coat hems. Mature art direction, bold silhouette, distinctive styling. Background must be genuinely TRANSPARENT ALPHA with clean natural edges, NO grey, white, colored or black halo, no colored fringe. Include only a very subtle physically realistic semi-transparent contact shadow immediately underneath the shoes to ground the photograph. No text, no lettering, no watermarks, no logos, no symbols. This will sit in front of a gigantic DanDee wordmark and must look like a striking actual fashion editorial rather than an AI catalog cutout.

## Individual world portraits

Built-in `image_gen`, using the motion pair only as an identity and wardrobe reference. Saved as `public/images/dandee-men-portrait.webp` and `public/images/dandee-women-portrait.webp`; opaque WebP, 1122 × 1402. These replace the enlarged halves of the earlier shared cutout in the category and world pages.

### menPortrait

Final prompt:

Use case: photorealistic-natural. Asset: a premium menswear category portrait for DanDee. Reference image role: preserve the male model's identity, charcoal wool overcoat, ivory knit, young adult age and natural skin texture. Create a NEW standalone editorial photograph of only this young Black man. Thigh-up three-quarter portrait, moving gently to the left and glancing toward camera, one hand at coat lapel, slightly wind-touched coat, easy confidence. Richly textured charcoal tailoring, quiet luxurious style. Place him center with full head clearly inside frame and generous space around head and shoulders; entire torso and upper legs visible. Muted olive grey studio backdrop, subtle light falloff, soft broad daylight, fine realistic skin pores and natural eyes, individual wool fibres and believable fabric weight. 4:5 portrait. Natural photographic editorial quality, restrained retouching, no smoothing, no CGI, no text, no logos, no extra people. Opaque background.

### womenPortrait

Final prompt:

Use case: photorealistic-natural. Asset: a premium womenswear category portrait for DanDee. Reference image role: preserve the female model's identity, sculptural oxblood long wool coat, dark silk top, ivory wide-leg trousers, small gold earrings, young adult age and natural skin texture. Create a NEW standalone editorial photograph of only this young Black woman. Thigh-up portrait, torso turned a little right, looking calmly toward the camera, a hand casually in trouser pocket, the other relaxed, asymmetrical poised confident natural posture, a few flyaway hairs. Architectural rich oxblood tailoring, modern luxurious style. Place her center with full head clearly inside frame and generous space around head and shoulders; entire torso and upper legs visible. Warm stone beige studio backdrop, subtle light falloff, soft broad daylight, realistic fine skin texture, believable eyes, wool weave, and silk sheen. 4:5 portrait. Natural photographic editorial quality, restrained retouching, no smoothing, no CGI, no text, no logos, no extra people. Opaque background.


# DanDee homepage directions

Historical design exploration. The chosen directions have since been combined into one homepage; the switcher and Maison have been removed. See `final-homepage.md` for the current implementation.

The sticky comparison bar switches between five fully responsive directions. The original Editorial design remains the default. Selection is encoded in `?style=editorial`, `signature`, `nocturne`, `diptych`, or `maison`, so a direction can be refreshed or shared. These are design previews, not five separate stores.

| Direction | Treatment |
| --- | --- |
| Editorial | Original ivory split layout and triptych |
| Signature | Centered pair in front of oversized live DanDee lettering |
| Nocturne | Full-bleed cinematic campaign and glass navigation |
| Diptych | Two contrasting entrances to menswear and womenswear |
| Maison | Oxblood, Cormorant Garamond masthead, and panoramic campaign |

## New assets

Both assets were created with the built-in `image_gen` tool and encoded as WebP. The cutout retains transparency. Previous artwork is preserved. These are concept campaign images, not photographs of an established product catalog.

- `public/images/dandee-duo-cutout.webp`
- `public/images/dandee-nocturne.webp`

## Final prompts

### Centered pair

Use case: background-extraction. Asset type: premium fashion homepage hero transparent cutout. From the reference triptych, extract and recreate ONLY THE TWO YOUNG ADULT MODELS FROM THE MIDDLE PHOTOGRAPH together in a single full-body image. Preserve the exact identities, faces, young late-20s ages, hairstyles, poses, coordinated wardrobe, skin tones, charcoal wool coat and knitwear on the man, ivory oversized blazer, cream knitwear and wide trousers on the woman, gold earrings, and dark shoes. Reconstruct only missing outer edges of their shoulders and clothing naturally so both figures are complete. The man stands on the left, the woman on the right, side by side with slight space, hands in pockets and calm confidence, both complete from the top of the hair to the soles of shoes. Keep coherent luxury campaign lighting and crisp wool textures. Center the pair in a portrait 3:4 image with small clear margins. Remove ALL photographic backgrounds, collage rectangles, gutters and other portraits. GENUINELY TRANSPARENT ALPHA BACKGROUND. No letters, words, logos, watermarks, borders, or graphic shapes. Only the isolated pair of models. This asset will be layered OVER a giant live-text wordmark on a web page.

### Nocturne campaign

Use case: ads-marketing. Asset type: landscape 3:2 high-fashion campaign photograph for a full-screen luxury fashion homepage. Primary request: a young adult Black male model and young adult Black female model, both in their late 20s, beautifully dressed in mature contemporary sculptural tailoring. The man wears a charcoal oversized tailored suit and fine black knit, the woman wears a fluid deep-chocolate oversized blazer and matching wide tailored trousers with a subtle ivory silk top, sleek tied-back dark hair and discreet gold earrings. They stand in a confident natural editorial pose near the RIGHT HALF of the composition, full bodies or generous three-quarter silhouettes clearly visible. One poised slightly in front of the other, fashion as the main event. Scene: a vast moody architectural studio with almost-black charcoal concrete walls, one striking beam of soft daylight from the high right, a restrained dark stone plinth, rich warm deep shadows, subtle film grain, true photographic realism and realistic skin. The LEFT 45 PERCENT must remain dark quiet usable negative space, with the pair clearly at right. Architectural, cinematic, magnetic, expensive and sophisticated, youthful adult energy, no elderly models. Strong dimensional light sculpting beautiful wool and silk textures. Restrained black, warm charcoal, dark chocolate and cream palette. NOT a collage. NO text, NO logos, NO typography, NO UI, NO watermark. Make a stunning original luxury fashion campaign photograph.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# AGENT.md: Dandee Clothing

This file guides the branding, design, mood and aesthetic of the Dandee Clothing website. Read it fully before making any design decision. Specifics (colors, copy, products, pages, assets) will be provided later. When they arrive, they override details here, but never the spirit of this document.

---

## 1. Brand Essence

**Dandee** is a fashion brand for people who dress with intention.

The name carries a nod to the dandy: someone who treats clothing as craft, character and quiet confidence. The brand is not loud for the sake of being loud. It is **bold because it is certain**.

- **Bold, not noisy.** Strength comes from scale, contrast and restraint, not from decoration.
- **Mature, not stiff.** Adult, polished and self-assured. Never childish, trendy-for-a-week or gimmicky.
- **Professional, not corporate.** It feels like a considered fashion house, not a SaaS landing page or a generic template store.
- **Confident, not arrogant.** The brand does not shout or beg for attention. It commands it.

**One-line feel:** *A well-tailored statement. Calm authority, delivered with impact.*

---

## 2. Mood and Emotional Targets

A visitor should feel:

1. **Respect for the brand.** It looks expensive, deliberate and established.
2. **Desire.** The clothes feel worth wanting, and the site makes them the hero.
3. **Calm control.** Nothing is cluttered, hurried or desperate.
4. **Sophistication with edge.** Mature taste with a bold pulse underneath.

A visitor should never feel:
- Overwhelmed, rushed or pushed.
- That this is a discount store, a dropshipping template or a startup demo.
- That the design is playful, cutesy or generic.

---

## 3. Visual Direction

### Overall Aesthetic
**Editorial fashion, modern and mature.** Think high-end magazine layouts and contemporary fashion house sites, translated into a clean, fast, usable web experience.

Keywords: *bold, mature, glass, iOS-inspired, premium, editorial, architectural, confident, refined, high-contrast, cinematic, intentional, minimal-but-powerful.*

The signature combination is **editorial boldness (big type, big imagery) layered with refined, iOS-style glass surfaces**. The photography and typography provide the power; the glass interface provides the polish and modernity.

### Typography Is the Voice
Typography carries much of the brand's boldness.

- Use **oversized, commanding display type** for hero moments and key statements. Headlines should feel like a poster or magazine cover.
- Pair display type with a **clean, highly legible supporting typeface** for body text, navigation and product details.
- Maintain a strict, consistent type hierarchy. Large contrast between sizes is encouraged.
- Letter-spacing and weight should feel considered: tight and heavy for headlines, open and airy for small labels and navigation.
- Uppercase is welcome for labels, navigation and short statements, used with discipline rather than everywhere.
- Prioritize readability. Boldness must never cost clarity.

### Photography and Imagery
- **Imagery is the star.** Large, full-bleed, high-quality fashion photography and video should dominate.
- Prefer **editorial, model-led, lifestyle and campaign-style imagery** over flat, cluttered product grids.
- Treat photos with care: generous crops, deliberate framing, consistent tone and treatment across the site.
- Use imagery to set mood, not just to show product. Some frames should be atmospheric.
- Product shots should be clean, consistent and uncluttered.
- Subtle motion (slow video, gentle parallax, refined reveals) can add a cinematic quality. It should never distract or slow the experience.

### Layout and Composition
- **Embrace negative space.** Breathing room signals luxury and confidence.
- Use **strong grids** with intentional breaks. Asymmetry and overlap are good when they feel designed.
- Mix **full-bleed sections** with tighter, structured content blocks to create rhythm.
- Favor **large, generous modules** over many small ones. Fewer, bolder moves.
- Layouts should feel architectural: clear structure, strong alignment, confident proportions.
- Maintain consistent spacing logic across the entire site.

### Glass and iOS-Inspired Material Language
The interface has a **premium glass quality** in the spirit of modern Apple/iOS design: translucent, layered, soft and precise.

- **Frosted glass surfaces:** Use translucent panels with background blur for navigation bars, floating menus, cards, filters, cart drawers, modals and overlays. Content and imagery should softly show through.
- **Depth through layering:** Build hierarchy with stacked layers, subtle light edges, soft shadows and gentle highlights, not heavy borders or flat boxes.
- **Fine detail:** Thin, delicate borders or inner highlights on glass edges, as if light is catching the material. Smooth, generous corner radii used consistently.
- **Floating UI:** Navigation, product actions and cart controls can float above imagery as glass elements (pill-shaped bars, capsule buttons, rounded panels), so photography stays full-bleed beneath.
- **Fluid, springy feel:** Interactions should feel like a native iOS app: responsive, physical and smooth. Sheets slide up, panels morph, and elements ease in with natural motion.
- **Clarity first:** Glass must always preserve legibility. Maintain readable contrast for text over blurred imagery, and adjust blur and opacity per context rather than applying one effect everywhere.
- **Restraint:** Glass is a premium accent, not a gimmick. Use it where it adds depth and function, not on every surface. The bold typography and photography stay the main event.
- **Consistency:** One coherent material system (blur level, translucency, radius, border, shadow) applied across the whole site so it feels like one product.
- **Performance and fallback:** Blur effects are costly. Optimize them, and provide graceful solid-surface fallbacks for unsupported browsers, low-power devices and reduced-transparency preferences.

The result should feel like **a luxury fashion house presented through a flagship iOS experience**: mature, bold, tactile and effortlessly smooth.

### Color Mood (Mood Only)
Specific colors will be provided later. Until then:
- Keep the overall palette **restrained and disciplined**.
- Favor **strong contrast** and clear tonal hierarchy.
- Let photography supply richness, and keep the interface itself composed and quiet.
- Avoid anything that reads as playful, saccharine, neon-trendy or chaotic.
- Use accents sparingly, only to direct attention to what matters.

---

## 4. Interaction and Motion

Motion should feel **smooth, deliberate and expensive**.

- Transitions are fluid and controlled, never bouncy, cartoonish or excessive.
- Hover states are refined and responsive: subtle shifts, reveals or scale changes that reward attention.
- Scroll experiences can be cinematic (pacing, reveals, layered movement), but must stay fast and never get in the way of shopping.
- Micro-interactions (buttons, cart, filters, menus) should feel tactile and polished.
- Respect users' reduced-motion preferences.
- If an animation does not improve clarity or mood, remove it.

---

## 5. Tone of Voice (Copy)

The brand speaks the way it dresses.

- **Short. Direct. Assured.** Say less, mean more.
- Mature and composed. No slang overload, no forced hype, no exclamation-mark energy.
- Bold statements are welcome, delivered calmly.
- Avoid clichés, filler and generic e-commerce phrasing ("Shop the hottest deals!").
- Product descriptions are precise and tasteful: fabric, fit, feel, craft.
- Calls to action are clear and understated ("Explore the Collection", "Shop Now", "View Look").

---

## 6. Component Principles

- **Navigation:** Clean, minimal, always clear. Never crowded. Strong, simple logo presence.
- **Hero:** Immediate impact. A commanding image or video with powerful typography. It should communicate the brand in seconds.
- **Product listings:** Spacious grids with excellent imagery, minimal text clutter and clear pricing. Show the product, not noise.
- **Product pages:** Image-led, with confident layouts, detailed but tidy information, and a frictionless path to purchase.
- **Buttons and CTAs:** Bold, clear, well-sized. Strong presence without being garish.
- **Footer:** Organized, refined and brand-consistent. Not an afterthought.
- **Forms and checkout:** Calm, clear, trustworthy. Remove friction.

---

## 7. Do

- Lead with large photography and commanding typography.
- Use space, contrast and scale to create impact.
- Keep every screen intentional: if an element has no purpose, remove it.
- Maintain strict consistency in spacing, type, imagery treatment and interaction.
- Design **mobile-first and fully responsive**. The boldness must survive on small screens.
- Prioritize performance. Heavy imagery must still load fast (optimize, lazy-load, use modern formats).
- Ensure accessibility: sufficient contrast, readable sizes, keyboard navigation, clear focus states, alt text.
- Treat the site as a brand statement and a store at the same time.

## 8. Don't

- Don't use generic template aesthetics or stock "online store" layouts.
- Don't clutter. Avoid busy banners, stacked promos, pop-up overload and noisy badges.
- Don't use playful, childish or novelty design devices.
- Don't mix too many fonts, styles or visual ideas.
- Don't let decoration compete with the clothing.
- Don't overdo glass: no stacked blurry panels, no low-contrast text over busy imagery, no cheap "glassmorphism template" look. It must read as refined, not trendy.
- Don't sacrifice usability, speed or clarity for style.
- Don't make anything feel cheap, rushed or discount-driven.

---

## 9. Reference Direction

The visual inspiration comes from contemporary **minimal editorial fashion websites**: oversized wordmarks and headlines, full-bleed model photography, clean grids, generous whitespace, confident typographic hierarchy and refined product presentation. Use these as a **feel reference only**. Do not copy any specific site, layout or brand. Dandee must look original, ownable and unmistakably itself.

---

## 10. Decision Test

When unsure, ask:

1. Does this feel **bold and certain**, or loud and insecure?
2. Does it look **mature and premium**, or trendy and disposable?
3. Does it make the **clothing the hero**?
4. Is it **simple enough to feel confident**, and distinctive enough to be remembered?
5. Would a discerning, grown, style-conscious customer **trust and want this brand**?

If the answer to any of these is no, revise.

---

## 11. Pending Inputs (Will Be Provided Later)

Do not invent or assume these. Wait for them or ask:

- Color palette and brand colors
- Logo and wordmark files
- Typefaces (if specified)
- Product catalog, pricing, categories
- Photography, video and campaign assets
- Site structure and page list
- Copy, taglines and brand story
- Tech stack and platform requirements
- Payment, shipping and regional details

Until provided, use neutral placeholders and keep the structure flexible so specifics can drop in cleanly.

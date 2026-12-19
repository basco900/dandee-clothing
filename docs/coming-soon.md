# Coming soon

The public root (`/`) is a standalone launch page. Its restrained composition uses a near-black ground, a faint gold contour, the standalone D emblem, a mixed sans-serif/italic “Coming soon.” heading, and two short lines of copy. There are no forms, email fields, signup actions, fabricated social links, or launch dates.

At the lower edge, oversized live DanDee lettering is deliberately cropped on desktop. On phones, the name sits higher and fully within the screen, above the copyright and bottom safe area. The separate Clothing signature has been removed. The name stays on a single line on phones. The footer and main content use separate grid rows to keep essential copy visible. Very short screens can scroll naturally. A brief entry reveal respects reduced-motion preferences; no continuous decorative animation or cursor effect runs.

Centered social icons link to the supplied X (`dandee_clothings`), Instagram (`dandee_clothings`), and TikTok (`@dandee.clothings`) profiles. They have 44px touch targets, keyboard focus states, accessible names, and open in a new tab.

The monogram is separate from the wordmark. `public/brand/dandee-mark-gold.png` contains the transparent emblem, and `public/brand/dandee-mark-mask.png` provides its alpha silhouette for the warm gold CSS treatment. The full navbar logo assets remain intact for the storefront.

The existing storefront lives at `/home`, with its shared navbar/footer confined to `app/home/layout.tsx`. Men and Women are at `/home/men` and `/home/women`. All internal links and search results use the new paths; `/men` and `/women` temporarily redirect to them. The root layout supplies shared fonts and base styles, without the storefront shell.

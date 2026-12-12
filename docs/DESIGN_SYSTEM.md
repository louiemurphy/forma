# Forma design system

## Visual direction

Forma uses bold Geist Sans marketing headings, Geist Sans body and interface text, and Geist Mono for metadata. The primary identity is midnight navy, white, and sky blue, with solid color blocks, generous whitespace, restrained borders, and realistic product interfaces. Avoid gradients outside the three feature illustration backgrounds, glow, glassmorphism, excessive rounding, and decorative effects. Maintain the asymmetric layouts and preserve legibility.

## Semantic colors

On light marketing surfaces, use `--body-text` (#334155) for supporting copy, `--list-text` (#1E293B) for feature lists, and `--muted` (#475569) for secondary text and metadata. Keep light and accent text on dark surfaces.

Canonical tokens live in `src/app/globals.css` and are exposed to Tailwind. `--navy` / `--foreground` is #0B192C; `--ocean` is #142D4E; `--sky` / `--accent` is #38BDF8; `--canvas` / `--surface` is #FFFFFF; `--light-muted` is #CBD5E1; `--warm` / `--illustration` is #F1F5F9; `--muted` is #475569; and `--border` is #E2E8F0. Use `--accent-strong` #075985 for small blue text on light surfaces and focus on light backgrounds. Sky blue with navy text has 8.24:1 contrast; light muted text on navy and ocean has 11.89:1 and 9.34:1 respectively. Check actual pairings when changing colors.

The header, hero and product-preview exterior use navy; the existing Forma mark appears white in the header. The workspace remains predominantly white with blue active navigation and functional green completion indicators. Its decorative window indicators use red, yellow, and green; restrained shadows and neutral surfaces provide depth. Row icons use blue and muted ink without repeated pastel containers. The problem and How It Works sections use ocean, with light text and sky accents. Meeting illustrations use ocean, documents use steel blue (#24547A), and workflows use navy, each with white internal content. Pricing remains white with a navy Team panel.

The three feature illustration backgrounds are a deliberate exception to the solid-color rule: use restrained radial lighting, faint grids for documents and workflows, 18px outer radii, and subtle shadows behind the white application panels.

Primary actions use `--action` #2563EB with white text and `--action-hover` #1D4ED8. The shared button styles use 8px corners, 600 weight, 48px standard and 52px large heights, 20px horizontal padding, and a 150ms transition. Marketing actions use a 16px `ArrowRight`; the outlined dark-surface secondary variant uses light text and border. Pending actions retain their accessible descriptions and do not start account or payment flows. Keep keyboard focus visible and verify contrast on each surface.

## Integrations and marks

The icon alignment follow-up uses fixed 40px square slots. Slack's brand terms restrict logo use and most uses require a written license; Notion limits logo use to approved marks and contexts. Google Drive's logo guidance expressly describes use for an application's integration, while Google's general product-icon guidance directs users to request permission; permission for this disconnected portfolio concept has not been established for either Drive or Calendar. Open-source icon distribution does not itself convey trademark permission.

The original Forma mark is `public/brand/forma-mark.svg`; the white header presentation preserves its geometry. It is a fictional concept and has not been trademark verified. The integrations list uses local official Linear and Figma SVGs from [Linear](https://linear.app/brand) and [Figma](https://www.figma.com/using-the-figma-brand/). Figma's built-in clear space is scaled for optical sizing without modifying the asset. Slack and Notion use user-supplied SVGs from Devicon; Google Drive and Google Calendar use user-supplied SVGs from gilbarbara/logos. The SVG files are stored locally; their use does not establish trademark permission. The centered icons have 36px boxes in 40px slots; platform names and descriptions remain visible, and icons are decorative for screen readers. The integrations are illustrative, not connected, and do not imply endorsement or partnership. [Slack's terms](https://slack.com/terms-of-service/slack-brand) restrict logo use; [Notion](https://notion.notion.site/Notion-Trademark-Usage-Guidelines-9826313c686a4f6e9d8a48347162714b) limits use to approved marks and contexts; [Google Drive](https://developers.google.com/workspace/drive/api/guides/branding) describes use for actual integrations; and [Google's brand terms](https://about.google/intl/en/brand-resource-center/brand-terms/) require approval where applicable. The [Simple Icons disclaimer](https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md) distinguishes asset licensing from trademark permission.

## Layout and components

Marketing eyebrows use 14px Geist Sans at weight 600, natural casing and standard letter spacing, with royal blue on light surfaces and sky blue on dark surfaces. Keep Geist Mono for product metadata and technical labels.

Motion progressively enhances visible server-rendered content: the hero and one-time viewport reveals use a 500ms ease-out and 14px upward movement with 70ms stagger; controls use 150–250ms feedback. Workspace and price changes remain immediate, with short opacity feedback. Reduced motion disables these effects and smooth scrolling; dialog dismissal stays immediate.

Marketing spacing uses `--space-section` (48–88px), `--space-section-intro` (40–48px), and `--space-feature-row` (48–72px). The hero uses 72px top and 40px bottom at wide desktop sizes, with tighter mobile spacing. Keep internal workspace dimensions and control targets comfortable; compress space between sections and illustrations before shrinking product content.

On narrow mobile screens, the hero heading uses a smaller size to keep its key phrase together, and meeting dates stack beneath their descriptions. Demo dialogs are centered with viewport margins and scroll internally when taller than the screen.

Use a 4px base rhythm and the existing `Container` (1280px maximum with responsive gutters), `Section`, `Button`, `Input`, `Label`, and `Divider`. Preserve semantic landmarks, heading order, meaningful accessible names, keyboard operation, visible focus, and reduced motion. Use dark ink on bright sky backgrounds. Reserve sky blue on dark backgrounds for legible accents. Do not rely on color alone for status. The design-system preview is a non-indexed reference at `/design-system`.

The sticky header has 76px desktop and 68px mobile height with matching anchor offsets; the mobile menu closes on Escape and returns focus. The hero is compact and asymmetric, keeping the workspace visible in the initial desktop viewport. The embedded workspace is local sample data, with search, views and shared task state that resets on reload. Feature visuals and How It Works are illustrative, with no live AI or external connections. Pricing is illustrative and uses native radio controls, integer-cent calculations and a 20% annual discount; no payments are collected. Get started opens a local-only demo form, and sign in explains that authentication is unavailable.

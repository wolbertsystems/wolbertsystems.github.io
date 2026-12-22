# UI Design Contract — Wolbert Systems (`WS`)

**Status:** FROZEN (Stage 0 `house-ui-craft` contract)
**Date:** 2026-12-22
**Product:** Public launch landing page + 5-question qualifying intake form (`wolbertsystems.com` / `wolbertsystems.ca`)

## Target Audience & Dual-Barbell Bar
1. **Primary Buyer (AB/SK Real-World Operators):** 45–68yo farm, cattle, grain-logistics, trucking, excavation, and equipment-shop owners reading on an iPhone or office monitor. Demands zero-hype industrial clarity, legible contrast, plain English, and instant trust.
2. **Secondary Audience (Local-AI & Open-Source Builders on X/GitHub):** Technical operators clicking through from `llama.cpp` PR #35281 or `c22-sovereign-lab`. Demands hardware-grade restraint, monospace system discipline, and verifiable receipts.

## Visual Reference Bars
- **Oxide Computer** — hardware-grade engineering seriousness, restrained typography, architectural grid rules.
- **Stripe / Linear editorial restraint** — generous breathing room, crisp hairlines, calm single primary action.
- **House Night-Prairie Instrument Identity** — editorial serif display (`Iowan Old Style` / `Palatino` / `Georgia`), tabular monospace codes (`WS · 01..04`), deep steel-obsidian canvas with warm brass-gold (`WS`) accent.

## Polarity, Density & Anti-Slop Locks
- **Default polarity:** Dark steel-obsidian (`color-scheme: dark light`, tokenized in `tokens.dtcg.json` via OKLCH).
- **Header cap:** Single calm bar — `WS` bound monogram + wordmark on left, 2 subtle text anchors (`Systems`, `Audit`) + 1 crisp primary CTA on right. Zero status-pill walls.
- **Banned patterns:** Zero purple/indigo glowing AI gradients, zero emoji chrome, zero raw hex scatter outside `tokens.dtcg.json`, zero external font/CDN requests, zero `transition: all`, zero private farm/client financial numbers or personal PII.
- **Security / CSP:** Strict single-origin CSP (`default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; frame-ancestors 'none'`). Strictly DOM-safe `textContent` updates only.

## Canonical States to Witness
1. Desktop (`1440×900`): Full hero, `WS · 01..04` systems strip, 3-tier engagement ladder, 5-question qualifying intake form.
2. Mobile (`390×844` iPhone, `412×915` Pixel): Zero horizontal overflow, `>= 44×44px` touch targets on all buttons/option tiles, `>= 16px` input font sizes, `viewport-fit=cover` + `100dvh` + `safe-area-inset`.
3. Interactive submit state: Validation on incomplete form + confirmed brief output with 1-click Copy Brief & `mailto:` handoff.

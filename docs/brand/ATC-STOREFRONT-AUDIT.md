# ATC Shopping — Storefront and Admin UX Audit

## Audit scope

This is a route/component inventory of the current frontend, not a claim that every route has been functionally acceptance-tested. Existing API contracts and working workflows are to be preserved during visual changes.

## Customer storefront: existing routes

| Area | Route(s) | Current state | UX direction |
|---|---|---|---|
| Home | `/` | Existing data-driven homepage | Rework hierarchy around the shop-to-delivery proposition; keep CMS content and product feeds |
| Catalogue | `/products` | Existing listing | Improve filters, sorting, responsive product grid and empty/loading states |
| Product | `/products/:slug` | Existing detail page | Improve gallery, price/availability hierarchy and add-to-cart clarity |
| Categories | `/categories`, `/categories/:slug` | Existing | Correct navigation destinations and improve discovery |
| Brands | `/brands`, `/brands/:slug` | Existing | Correct navigation destinations and improve brand browsing |
| Shipping | `/shipping` | Existing information/calculator page | Explain supported methods without implying unconfigured carrier coverage or prices |
| Sourcing | `/sourcing`, `/sourcing/:id` | Existing authenticated flow | Keep one sourcing workflow; improve request guidance and status visibility |
| Smart shopping | `/smart-shopping` | Existing | Retain as a distinct feature, but do not let it obscure core shopping |
| Cart and checkout | `/cart`, `/checkout` | Existing authenticated flow | Preserve quote validation and separate AIR/SEA carrier choices for mixed orders |
| Orders | `/orders`, `/orders/:id` | Existing authenticated flow | Make order and shipment progress easy to scan; keep separate fulfillment groups distinct |
| Account | `/account`, `/addresses`, wishlist and installment routes | Existing | Use a consistent account shell and clear navigation |

## Admin: separate operational UX

The admin must not reuse the customer storefront's navigation or page composition. It should share the same brand tokens, typography and accessibility rules, but use an operational sidebar, compact page headers, tables, filters, status labels and confirmation patterns.

Existing admin routes include products, categories, brands, reviews, orders, fulfillments, sourcing, FlexPay, shipping, warehouses and settings. The dashboard route currently renders an explicit “not available yet” placeholder; the existing dashboard page component is not wired into the route. Collections, inventory and customers also render placeholders.

Do not design placeholder routes as if their functionality is live. Admin shipping is a priority because shipping-company and AIR/SEA rate management is part of the current release scope.

## Defects identified during the first pass

- Desktop and mobile navigation incorrectly sent Categories and Brands to `/products`.
- Navigation and announcement links referenced the nonexistent `/importation` route.
- The announcement bar component existed but was not rendered by the header.
- The header Search control navigated to the nonexistent `/search` route.
- The hero data mapper included `href` and `actionLabel`, but the UI type and hero component did not expose a working CTA.
- Footer links referenced several nonexistent pages (`/about`, `/contact`, `/returns`, `/privacy`, `/terms`, and others).
- Sourcing banner copy still named the legacy Keplex brand.

The first implementation pass corrects these navigation/brand inconsistencies, adds the announcement bar, and connects hero CTA rendering to configured internal or HTTP(S) destinations. Search has been removed from the header until a real search route/interaction is available; a dead control is worse than a temporarily absent one.

## Implementation sequence

1. **Brand and customer shell:** shared tokens, wordmark, announcement bar, responsive navigation, valid destinations, hero CTA, footer integrity.
2. **Homepage composition:** clearer proposition, category/product discovery hierarchy, sourcing entry point, evidence-based trust and shipping explanation.
3. **Catalogue and product detail:** mobile filters, product card consistency, detail-page purchase hierarchy and states.
4. **Cart and checkout:** preserve existing shipping quote lifecycle; clearly separate AIR, SEA and local delivery groups.
5. **Account and order tracking:** account navigation, order summaries and independent shipment progress.
6. **Admin shell and shipping operations:** separate operational layout; carrier/rate configuration and lifecycle states.
7. **Final consistency and accessibility:** responsive checks, keyboard/focus, empty/error/loading states, copy and route audit.

## Non-negotiable implementation rules

- Do not duplicate backend pricing, shipping eligibility, quote or order-status logic in the browser.
- Do not fabricate delivery prices, timelines, coverage, carrier availability, reviews or performance metrics.
- Keep AIR and SEA company selections independent for mixed orders.
- Preserve immutable order/shipping snapshots and existing payment/fulfillment sequencing.
- Do not introduce routes or controls that imply unsupported backend capability.
- Build on existing components before adding replacements.

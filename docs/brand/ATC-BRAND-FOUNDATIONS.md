# ATC Shopping — Brand and UI Foundations

## Brand positioning
ATC Shopping is an international shopping and shipping platform serving Nigerian customers. Individual shoppers are the primary audience; businesses, bulk buyers and resellers are secondary audiences.

## Brand promise
**Shop Global. We Deliver in Nigeria.**

The promise must be supported by clear prices, understandable shipping choices, reliable order communication and honest delivery expectations. Do not imply guarantees or carrier coverage that operations have not confirmed.

## Brand personality
- Trustworthy and accountable
- Modern and capable
- Clear and transparent
- Approachable, not bargain-bin
- Premium in execution, accessible in tone

## Core palette
| Token | Hex | Role |
|---|---|---|
| Navy | #0B2D6B | Primary brand, navigation, headings, primary actions |
| Deep navy | #081F49 | Dark surfaces and footer |
| Orange | #FF7A00 | Accent, emphasis, high-value calls to action |
| Pale blue | #EDF3FC | Brand-tinted surfaces |
| Pale orange | #FFF3E8 | Accent-tinted surfaces |
| White | #FFFFFF | Main surface |
| Slate | #526078 | Secondary text |

Semantic colours remain independent: success #15803D, warning #B45309, error #B91C1C, info #2563EB.

## Typography
Use Inter as the initial interface family. Keep body copy readable and restrained. Headings use strong weight and compact line-height; avoid excessive all-caps.

## Visual principles
1. Lead with the shopping-to-delivery proposition, not a feature inventory.
2. Use generous whitespace and clear content hierarchy.
3. Use orange sparingly for emphasis; navy carries most of the brand weight.
4. Prefer real product and logistics imagery over decorative illustrations.
5. Keep cards purposeful. Do not put cards inside cards or turn every row into a card.
6. Make prices, fees, delivery estimates and shipping method distinctions explicit.
7. Design mobile-first checkout interactions; AIR and SEA company choices remain independent for mixed carts.
8. Keep admin surfaces operational and information-dense, distinct from the consumer storefront while sharing the same tokens.

## Non-negotiable product truth
- Do not invent shipping companies, prices, delivery estimates, service coverage, testimonials, order counts or performance statistics.
- Air and sea freight must be independently selectable when both are present in an order.
- Local delivery remains distinct from imported air/sea freight.
- Do not present placeholder functionality as working functionality.
- Existing API contracts and working storefront flows must be preserved during visual changes.

## Implementation tokens
The initial CSS token implementation lives in `src/index.css`. Components should consume these shared variables rather than hardcoding brand hex values. New components should use semantic tokens where possible.

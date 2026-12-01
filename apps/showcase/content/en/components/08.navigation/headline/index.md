---
title: Headline
componentName: OnyxHeadline
---

Headlines organize and structure content, guiding the user through different sections and conveying the hierarchy of information.
For all information about our typography system, please refer to:

<div class="onyx-grid">
<link-card class="onyx-grid-span-4" headline="Typography documentation" link="/docs/foundation/typography#usage"></link-card>
</div>

## Examples

### Types

The headline supports six semantical types (h1 to h6) which should match the page hierarchy and should not skip levels. Visually, only h1 to h4 are supported so h5 and h6 will have the same styles as h4. The visual size can be changed independently from the semantic type using the `showAs` property.

<<< ./examples/Types.example.vue preview=true  orientation="vertical" 

### Display Types

Display styles are used for large-format headlines, hero text, and high-impact moments in the UI. They can be applied via the `showAs` property.

<div class="onyx-text--small" style="color: var(--onyx-color-text-icons-info-intense)">

Use display styles sparingly. They work best as single-line statements, not paragraph text.
</div>

- **D1:** The largest tier, designed for maximum impact, is reserved exclusively for standalone statistics, counters, or landing page banners. Due to its massive footprint, D1 should be used sparingly and almost strictly as a single line.
- **D2:** Apply D2 for large-scale hero statements on product surfaces and key metric highlights. Its prominent scale instantly draws user focus to core focal points.
- **D3:** D3 is the default size for primary dashboard metrics and prominent in-app announcements. It provides single values and short phrases with necessary visual weight inside widgets.
- **D4:** Use D4 for secondary KPI values or compact feature headers within cards and modals. This style serves as the entry-level tier for visual highlights placed directly above H1.

<<< ./examples/Display.example.vue preview=true orientation="vertical"

### Hash

Mostly known from documentations, the headline can optionally define a "hash". This way, the headline can be clicked to automatically copy the headline link to the users clipboard. The page will also automatically scroll to the headline when clicked. The "hash" is the part at the end of the link after the `#` (e.g. `about-us` for `https://example.com#about-us`) and must be unique on the current page. You can also pass a regular text as hash, it will then be formatter automatically.

<p style="color: var(--onyx-color-text-icons-info-intense)">Hover over and click the headline to copy the link to it.</p>

<<< ./examples/Hash.example.vue preview=true 

### Skeleton

Use the skeleton on initial page load while the data for the headline is currently loading.

<<< ./examples/Skeleton.example.vue preview=true 

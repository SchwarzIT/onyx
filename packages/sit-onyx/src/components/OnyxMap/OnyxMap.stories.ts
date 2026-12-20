import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { ref } from "vue";
import OnyxMapCountry from "../OnyxMapCountry/OnyxMapCountry.vue";
import OnyxMap from "./OnyxMap.vue";
import { MAP_SAMPLE_DATA } from "./sampleData.js";
import type { OnyxMapProps } from "./types.js";

const visibleCodes = Object.entries(MAP_SAMPLE_DATA).map(([code]) => code);

const meta: Meta<typeof OnyxMap> = {
  title: "Basic/Map",
  component: OnyxMap,
  decorators: [() => ({ template: '<div style="width: 100%; height: 80vh"><story /></div>' })],
};

export default meta;
type Story = StoryObj<typeof OnyxMap>;

const SUBSET = ["IT", "DE", "FR"];

const render =
  (codes: string[], countryStyle = "") =>
  (args: OnyxMapProps) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({ args, codes, data: MAP_SAMPLE_DATA }),
    template: `<OnyxMap v-bind="args"><OnyxMapCountry v-for="code in codes" :key="code" :code="code" :path="data[code].path" ${countryStyle} /></OnyxMap>`,
  });

export const Default: Story = { render: render(visibleCodes) };

export const OrderedSubset: Story = { render: render(SUBSET) };

export const PerCountryColour: Story = {
  render: render(SUBSET, `:style="code === 'DE' ? '--onyx-map-country-fill: tomato' : undefined"`),
};

/**
 * Theme variables set on the map apply to all countries. A `style` on a country overrides them for
 * that country only.
 */
export const ThemeOnMap: Story = {
  args: { withHover: true },
  render: (args: OnyxMapProps) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({ args, codes: SUBSET, data: MAP_SAMPLE_DATA }),
    template: `
      <OnyxMap
        v-bind="args"
        style="--onyx-map-country-fill: lightsteelblue; --onyx-map-country-fill-hover: gold; --onyx-map-country-stroke: white; --onyx-map-country-stroke-width: 2px"
      >
        <OnyxMapCountry v-for="code in codes" :key="code" :code="code" :path="data[code].path" />
      </OnyxMap>`,
  }),
};

export const Hover: Story = { args: { withHover: true }, render: render(SUBSET) };

export const Focus: Story = { args: { withFocus: true }, render: render(SUBSET) };

export const Selection: Story = {
  args: { withHover: true, withFocus: true, withSelection: true, maxSelections: 2 },
  render: (args: OnyxMapProps) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({ args, selection: ref<string[]>(["DE"]), codes: SUBSET, data: MAP_SAMPLE_DATA }),
    template: `
      <OnyxMap v-bind="args" v-model="selection">
        <OnyxMapCountry v-for="code in codes" :key="code" :code="code" :path="data[code].path" />
      </OnyxMap>`,
  }),
};

/**
 * The `tooltip` slot of the map renders for every hovered or focused country.
 */
export const TooltipOnMap: Story = {
  args: { withHover: true, withFocus: true, tooltipOffset: { x: 12, y: 12 } },
  render: (args: OnyxMapProps) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({ args, codes: SUBSET, data: MAP_SAMPLE_DATA }),
    template: `
      <OnyxMap v-bind="args">
        <template #tooltip="{ code }">Country {{ code }}</template>
        <OnyxMapCountry v-for="code in codes" :key="code" :code="code" :path="data[code].path" />
      </OnyxMap>`,
  }),
};

/**
 * The `tooltip` slot of a country takes precedence over the one of the map. Here only DE has its
 * own tooltip.
 */
export const TooltipOwn: Story = {
  args: { withHover: true, withFocus: true },
  render: (args: OnyxMapProps) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({ args, codes: SUBSET, data: MAP_SAMPLE_DATA }),
    template: `
      <OnyxMap v-bind="args">
        <template #tooltip="{ code }">Map tooltip {{ code }}</template>
        <OnyxMapCountry v-for="code in codes" :key="code" :code="code" :path="data[code].path">
          <template v-if="code === 'DE'" #tooltip="{ code: own }">Own tooltip of {{ own }}</template>
        </OnyxMapCountry>
      </OnyxMap>`,
  }),
};

export const Disabled: Story = {
  args: { withHover: true, withFocus: true, withSelection: true },
  render: (args: OnyxMapProps) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({ args, selection: ref<string[]>([]), codes: SUBSET, data: MAP_SAMPLE_DATA }),
    template: `
      <OnyxMap v-bind="args" v-model="selection">
        <OnyxMapCountry v-for="code in codes" :key="code" :code="code" :path="data[code].path" :disabled="code === 'FR'" />
      </OnyxMap>`,
  }),
};

export const AutoFit: Story = {
  args: { autoFit: true, autoFitInclude: ["DE", "FR"] },
  render: render(visibleCodes),
};

/**
 * The `polylabel` slot is drawn in a constant size (`polyLabelOverlaySize` in px), whatever the
 * zoom.
 */
export const Polylabel: Story = {
  args: { autoFit: true, polyLabelOverlaySize: { width: 80, height: 32 } },
  render: (args: OnyxMapProps) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({ args, codes: SUBSET, data: MAP_SAMPLE_DATA }),
    template: `
      <OnyxMap v-bind="args">
        <OnyxMapCountry v-for="code in codes" :key="code" :code="code" :path="data[code].path" :polylabel="data[code].polylabel">
          <template #polylabel="{ code: label }"><strong>{{ label }}</strong></template>
        </OnyxMapCountry>
      </OnyxMap>`,
  }),
};

export const Compact: Story = { args: { density: "compact" }, render: render(SUBSET) };

export const Cozy: Story = { args: { density: "cozy" }, render: render(SUBSET) };

const ZOOM = { x: 10520, y: 5150, scale: 3.1 };
const ZOOM_VIEWBOX = [
  ZOOM.x / (10 * ZOOM.scale),
  ZOOM.y / (10 * ZOOM.scale),
  1009.34 / ZOOM.scale,
  665.6 / ZOOM.scale,
].join(" ");

/**
 * A static zoom without `autoFit`: the `viewBox` in map data units selects the visible part.
 * Here the area of an atom transform `translate(-10520, -5150) scale(3.1)`.
 */
export const StaticZoomByViewBox: Story = {
  args: { viewBox: ZOOM_VIEWBOX },
  render: render(visibleCodes),
};

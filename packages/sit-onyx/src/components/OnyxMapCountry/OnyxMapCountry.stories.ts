import type { Meta, StoryObj } from "@storybook/vue3-vite";
import OnyxMap from "../OnyxMap/OnyxMap.vue";
import { MAP_SAMPLE_DATA_SINGLE } from "../OnyxMap/sampleData.js";
import OnyxMapCountry from "./OnyxMapCountry.vue";

const meta: Meta<typeof OnyxMapCountry> = {
  title: "Basic/MapCountry",
  component: OnyxMapCountry,
  decorators: [() => ({ template: '<div style="width: 100%; height: 80vh"><story /></div>' })],
};

export default meta;
type Story = StoryObj<typeof OnyxMapCountry>;

export const Default: Story = {
  args: { code: "DE", label: "Germany" },
  render: (args) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({ args, single: MAP_SAMPLE_DATA_SINGLE.DE! }),
    template: `<OnyxMap :view-box="single.viewBox"><OnyxMapCountry v-bind="args" :path="single.path" /></OnyxMap>`,
  }),
};

/**
 * The `polylabel` slot is drawn in the size of `polyLabelOverlaySize` of the map (px).
 */
export const WithPolylabel: Story = {
  args: { code: "DE", label: "Germany" },
  render: (args) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({ args, single: MAP_SAMPLE_DATA_SINGLE.DE! }),
    template: `
      <OnyxMap :view-box="single.viewBox">
        <OnyxMapCountry v-bind="args" :path="single.path" :polylabel="single.polylabel">
          <template #polylabel="{ code }"><strong>{{ code }}</strong></template>
        </OnyxMapCountry>
      </OnyxMap>`,
  }),
};

export const OtherCountries: Story = {
  args: { code: "FR", label: "France" },
  render: (args) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({
      args,
      countries: ["FR", "IT"].map((code) => ({ code, single: MAP_SAMPLE_DATA_SINGLE[code]! })),
    }),
    template: `
      <div style="display: flex; height: 100%">
        <OnyxMap v-for="country in countries" :key="country.code" :view-box="country.single.viewBox" with-hover>
          <OnyxMapCountry :code="country.code" :path="country.single.path" :label="country.code" />
        </OnyxMap>
      </div>`,
  }),
};

export const Disabled: Story = {
  args: { code: "DE", label: "Germany", disabled: true },
  render: (args) => ({
    components: { OnyxMap, OnyxMapCountry },
    setup: () => ({ args, single: MAP_SAMPLE_DATA_SINGLE.DE! }),
    template: `<OnyxMap :view-box="single.viewBox" with-hover with-focus><OnyxMapCountry v-bind="args" :path="single.path" /></OnyxMap>`,
  }),
};

import type { DensityProp } from "../../composables/density.js";

export type OnyxMapCountryProps = DensityProp & {
  /**
   * Country code, used as the default label and as `data-country-code`.
   */
  code: string;
  /**
   * SVG path data (`d`) of the country, in map data units.
   */
  path: string;
  /**
   * Centre of the country label in map data units.
   */
  polylabel?: { x: number; y: number };
  /**
   * Accessible label of the country. Defaults to the `code`.
   */
  label?: string;
  /**
   * Whether the country is disabled.
   */
  disabled?: boolean;
};

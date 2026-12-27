import type { Density, DensityProp } from "sit-onyx";
import type { InjectionKey, Ref, ShallowRef, VNodeChild } from "vue";

type SvgAlign = "none" | `${"xMin" | "xMid" | "xMax"}${"YMin" | "YMid" | "YMax"}`;

export type OnyxCountryMapPreserveAspectRatio = SvgAlign | `${SvgAlign} ${"meet" | "slice"}`;

export type OnyxCountryMapProps = DensityProp & {
  /**
   * SVG viewBox in map data units (`min-x min-y width height`). The rendered svg attribute is
   * scaled by the map data scale.
   *
   * @default "0 0 1009.34 665.6"
   */
  viewBox?: string;
  /**
   * How the map is fitted into its container, see the SVG `preserveAspectRatio` attribute.
   *
   * @default "xMidYMid meet"
   */
  preserveAspectRatio?: OnyxCountryMapPreserveAspectRatio;
  /**
   * Whether countries show a hover state and the map emits `hoverCountry`.
   *
   * @default false
   */
  withHover?: boolean;
  /**
   * Whether countries are reachable by keyboard, show a focus state and the map emits
   * `hoverCountry` on focus.
   *
   * @default false
   */
  withFocus?: boolean;
  /**
   * Whether countries can be selected by click, Enter and Space.
   *
   * @default false
   */
  withSelection?: boolean;
  /**
   * Codes of the selected countries (`v-model`).
   */
  modelValue?: string[];
  /**
   * How many countries can be selected at once. Selecting more drops the oldest selection.
   *
   * @default 1
   */
  maxSelections?: number;
  /**
   * Offset of the tooltip to the pointer in px.
   *
   * @default { x: 0, y: 0 }
   */
  tooltipOffset?: { x: number; y: number };
  /**
   * Whether the map zooms and moves its content to fit the countries (see `autoFitInclude` and
   * `autoFitIgnore`). Without a country to fit, the previous transform stays.
   *
   * @default false
   */
  autoFit?: boolean;
  /**
   * Horizontal alignment of the fitted content.
   *
   * @default "center"
   */
  autoFitAlign?: "left" | "center";
  /**
   * Countries whose bounding box is not larger than this (in map data units, in both directions)
   * are not fitted.
   *
   * @default 0
   */
  autoFitMinimumBBSize?: number;
  /**
   * Codes of countries that are not fitted.
   *
   * @default [ ]
   */
  autoFitIgnore?: string[];
  /**
   * Codes of the countries to fit. Empty means all countries.
   *
   * @default [ ]
   */
  autoFitInclude?: string[];
  /**
   * Size in px of the `polylabel` slot of a country. It stays the same under fit, zoom and resize.
   *
   * @default { width: 120, height: 40 }
   */
  polyLabelOverlaySize?: { width: number; height: number };
};

export type MapContext = {
  /**
   * Density of the map, inherited by countries without an own density.
   */
  density: Ref<Density | undefined>;
  /**
   * Group above all country paths, target for the outline copy of an active country.
   */
  topLayer: Readonly<ShallowRef<SVGGElement | null>>;
  /**
   * Group above all other layers, target for overlays such as labels.
   */
  overlays: Readonly<ShallowRef<SVGGElement | null>>;
  /**
   * SVG user units per screen px of the content group, to draw overlays in a constant size.
   */
  pixelScale: Readonly<Ref<number>>;
  /**
   * Like `pixelScale` for the vertical axis, which differs with `preserveAspectRatio="none"`.
   */
  pixelScaleY: Readonly<Ref<number>>;
  /**
   * Screen size in px of the polylabel overlay of a country.
   */
  overlaySize: Readonly<Ref<{ width: number; height: number }>>;
  /**
   * Whether countries react to the pointer.
   */
  withHover: Ref<boolean>;
  /**
   * Whether countries are focusable and show a focus state.
   */
  withFocus: Ref<boolean>;
  /**
   * Code of the hovered country.
   */
  hovered: Readonly<Ref<string | null>>;
  /**
   * Code of the focused country.
   */
  focused: Readonly<Ref<string | null>>;
  /**
   * Whether countries can be selected.
   */
  withSelection: Ref<boolean>;
  /**
   * Whether the country with this code is selected.
   */
  isSelected: (code: string) => boolean;
  /**
   * Selects the country, or deselects it when it is selected. Does nothing without `withSelection`.
   */
  toggle: (code: string) => void;
  /**
   * The single tooltip of the map, rendered by `OnyxCountryMap`.
   *
   * @internal Shared between `OnyxCountryMap` and `OnyxCountryMapItem` only. Not part of the frozen public context.
   */
  tooltip: {
    /**
     * Viewport position (px) of the tooltip.
     */
    position: Ref<{ x: number; y: number }>;
    /**
     * Whether the tooltip is shown.
     */
    open: Ref<boolean>;
    /**
     * Whether the map has its own `tooltip` slot.
     */
    hasMapSlot: Readonly<Ref<boolean>>;
    /**
     * Code of the country the tooltip belongs to.
     */
    code: Ref<string | null>;
    /**
     * Id of the tooltip element, referenced by `aria-describedby`.
     */
    id: string;
    /**
     * Render function of the `#tooltip` slot of the active country, taking precedence over the slot
     * of the map.
     */
    ownerSlot: ShallowRef<(() => VNodeChild) | undefined>;
    /**
     * Closes the tooltip.
     */
    close: () => void;
    /**
     * Shows the given country's tooltip again, set by a country while it has the keyboard focus.
     * `null` when none has.
     */
    reopenFocused: ShallowRef<(() => void) | null>;
    /**
     * Code of the country that set `reopenFocused`.
     */
    focusedCode: Ref<string | null>;
  };
  /**
   * Offset of the tooltip to the pointer or the focused country.
   */
  tooltipOffset: Readonly<Ref<{ x: number; y: number }>>;
  /**
   * Sets or clears the hovered country.
   */
  setHovered: (code: string | null) => void;
  /**
   * Sets or clears the focused country.
   */
  setFocused: (code: string | null) => void;
  /**
   * Registers a mounted country by its code.
   */
  register: (code: string) => void;
  /**
   * Removes a country from the map.
   */
  unregister: (code: string) => void;
};

/**
 * Injection key to provide the map context from `OnyxCountryMap` to the `OnyxCountryMapItem`
 * children.
 */
export const MAP_INJECTION_KEY: InjectionKey<MapContext> = Symbol("onyx-country-map");

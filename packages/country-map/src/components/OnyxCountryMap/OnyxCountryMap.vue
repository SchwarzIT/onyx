<script lang="ts" setup>
import { useDensity, useVModel } from "sit-onyx";
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  reactive,
  ref,
  shallowRef,
  toRef,
  useId,
  useTemplateRef,
  watch,
  type VNodeChild,
} from "vue";
import {
  computeFitTransform,
  formatTransform,
  MAP_SCALE,
  MAP_VIEWBOX_DEFAULT,
} from "../../utils/mapFit.js";
import { MAP_INJECTION_KEY, type OnyxCountryMapProps } from "./types.js";

const props = withDefaults(defineProps<OnyxCountryMapProps>(), {
  viewBox: `0 0 ${MAP_VIEWBOX_DEFAULT.width} ${MAP_VIEWBOX_DEFAULT.height}`,
  preserveAspectRatio: "xMidYMid meet",
  maxSelections: 1,
  tooltipOffset: () => ({ x: 0, y: 0 }),
  autoFit: false,
  autoFitAlign: "center",
  autoFitMinimumBBSize: 0,
  autoFitIgnore: () => [],
  autoFitInclude: () => [],
  polyLabelOverlaySize: () => ({ width: 120, height: 40 }),
});

const emit = defineEmits<{
  /**
   * Emitted when the pointer enters a country or a country receives the keyboard focus.
   */
  hoverCountry: [code: string];
  /**
   * Emitted when the selection changes.
   */
  "update:modelValue": [value: string[]];
}>();

const slots = defineSlots<{
  /**
   * The countries of the map, one `OnyxCountryMapItem` each. They are drawn in slot order.
   */
  default(): unknown;
  /**
   * Tooltip content of the hovered or focused country, unless that country has its own `tooltip`
   * slot.
   */
  tooltip?(props: { code: string }): unknown;
}>();

const { densityClass } = useDensity(props);

const DEFAULT_VIEWBOX = `0 0 ${MAP_VIEWBOX_DEFAULT.width} ${MAP_VIEWBOX_DEFAULT.height}`;
const scaledViewBox = computed(() => {
  const parts = props.viewBox
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  const valid =
    parts.length === 4 && parts.every(Number.isFinite) && parts[2]! > 0 && parts[3]! > 0;
  return (valid ? parts : DEFAULT_VIEWBOX.split(" ").map(Number))
    .map((value) => Number((value * MAP_SCALE).toPrecision(12)))
    .join(" ");
});

const svg = useTemplateRef<SVGSVGElement>("svg");
const content = useTemplateRef<SVGGElement>("content");
const paths = useTemplateRef<SVGGElement>("paths");
const topLayer = useTemplateRef<SVGGElement>("topLayer");
const overlays = useTemplateRef<SVGGElement>("overlays");
const registered = reactive(new Map<string, number>());
const hovered = ref<string | null>(null);
const focused = ref<string | null>(null);
const selected = useVModel({ key: "modelValue", props, emit, default: () => [] });
const tooltipId = useId();
const tooltipPosition = ref({ x: 0, y: 0 });
const tooltipOpen = ref(false);
const tooltipOwnerSlot = shallowRef<(() => VNodeChild) | undefined>();
const tooltipCode = ref<string | null>(null);
const tooltipFocusedCode = ref<string | null>(null);
const reopenFocused = shallowRef<(() => void) | null>(null);
const closeTooltip = () => {
  tooltipOpen.value = false;
  tooltipCode.value = null;
  tooltipOwnerSlot.value = undefined;
};

const pixelScale = ref(1);
const pixelScaleY = ref(1);
const updatePixelScale = () => {
  const ctm = content.value?.getScreenCTM?.();
  if (!ctm) return;
  const scaleX = Math.hypot(ctm.a, ctm.b);
  const scaleY = Math.hypot(ctm.c, ctm.d);
  if (scaleX > 0 && scaleY > 0) {
    pixelScale.value = 1 / scaleX;
    pixelScaleY.value = 1 / scaleY;
  }
};

const autoFit = async () => {
  await nextTick();
  if (!svg.value || !content.value || !paths.value) return;

  const ignored = new Set(props.autoFitIgnore);
  const included = new Set(props.autoFitInclude);
  const boxes = [...paths.value.querySelectorAll<SVGPathElement>("path[data-country-code]")]
    .filter((path) => {
      const code = path.dataset.countryCode ?? "";
      return !ignored.has(code) && (included.size === 0 || included.has(code));
    })
    .map((path) => path.getBBox());

  const viewBox = svg.value.viewBox.baseVal;
  const fit = computeFitTransform(
    boxes,
    {
      width: viewBox.width > 0 ? viewBox.width : MAP_VIEWBOX_DEFAULT.width * MAP_SCALE,
      height: viewBox.height > 0 ? viewBox.height : MAP_VIEWBOX_DEFAULT.height * MAP_SCALE,
    },
    { align: props.autoFitAlign, minimumBBSize: props.autoFitMinimumBBSize },
  );
  if (!fit) return;

  requestAnimationFrame(() => {
    if (!content.value || !props.autoFit) return;
    content.value.setAttribute(
      "transform",
      formatTransform({ x: fit.x + viewBox.x, y: fit.y + viewBox.y, k: fit.k }),
    );
    closeTooltip();
    void nextTick(updatePixelScale);
  });
};

// one fit per tick: the prop and register watchers can fire several times in the same tick
let fitPending = false;
const scheduleFit = () => {
  if (!props.autoFit || fitPending) return;
  fitPending = true;
  void nextTick(() => {
    fitPending = false;
    return autoFit();
  });
};
watch(
  [
    () => props.autoFit,
    () => props.viewBox,
    () => props.autoFitAlign,
    () => props.autoFitMinimumBBSize,
    () => props.autoFitIgnore.join(","),
    () => props.autoFitInclude.join(","),
    () => registered.size,
  ],
  scheduleFit,
  { flush: "post" },
);
watch(
  () => props.autoFit,
  async (enabled) => {
    if (enabled) return;
    content.value?.removeAttribute("transform");
    await nextTick();
    updatePixelScale();
  },
  { flush: "post" },
);

let resizeObserver: ResizeObserver | undefined;
onMounted(() => {
  updatePixelScale();
  scheduleFit();
  if (typeof ResizeObserver === "undefined" || !svg.value) return;
  resizeObserver = new ResizeObserver(updatePixelScale);
  resizeObserver.observe(svg.value);
});
onBeforeUnmount(() => resizeObserver?.disconnect());

provide(MAP_INJECTION_KEY, {
  density: toRef(props, "density"),
  topLayer,
  overlays,
  pixelScale,
  pixelScaleY,
  overlaySize: toRef(props, "polyLabelOverlaySize"),
  withHover: toRef(props, "withHover"),
  withFocus: toRef(props, "withFocus"),
  withSelection: toRef(props, "withSelection"),
  isSelected: (code) => selected.value.includes(code),
  toggle: (code) => {
    if (!props.withSelection) return;
    selected.value = selected.value.includes(code)
      ? selected.value.filter((selectedCode) => selectedCode !== code)
      : [...selected.value, code].slice(-Math.max(props.maxSelections, 1));
  },
  tooltipOffset: toRef(props, "tooltipOffset"),
  tooltip: {
    position: tooltipPosition,
    open: tooltipOpen,
    code: tooltipCode,
    hasMapSlot: computed(() => "tooltip" in slots),
    id: tooltipId,
    ownerSlot: tooltipOwnerSlot,
    close: closeTooltip,
    reopenFocused,
    focusedCode: tooltipFocusedCode,
  },
  hovered,
  focused,
  setHovered: (code) => {
    hovered.value = code;
    if (code !== null) emit("hoverCountry", code);
  },
  setFocused: (code) => {
    focused.value = code;
    if (code !== null) emit("hoverCountry", code);
  },
  register: (code) => {
    registered.set(code, (registered.get(code) ?? 0) + 1);
  },
  unregister: (code) => {
    const count = (registered.get(code) ?? 0) - 1;
    if (count > 0) registered.set(code, count);
    else registered.delete(code);
    if (hovered.value === code) hovered.value = null;
    if (focused.value === code) focused.value = null;
    if (tooltipFocusedCode.value === code) {
      tooltipFocusedCode.value = null;
      reopenFocused.value = null;
    }
    if (tooltipCode.value === code) closeTooltip();
  },
});
</script>

<template>
  <div :class="['onyx-component', 'onyx-country-map', densityClass]">
    <svg
      ref="svg"
      class="onyx-country-map__canvas"
      role="group"
      :viewBox="scaledViewBox"
      :preserveAspectRatio="props.preserveAspectRatio"
    >
      <g ref="content" class="onyx-country-map__content">
        <g ref="paths" class="onyx-country-map__paths" :transform="`scale(${MAP_SCALE})`">
          <slot />
        </g>
        <g
          ref="topLayer"
          class="onyx-country-map__top"
          aria-hidden="true"
          :transform="`scale(${MAP_SCALE})`"
        />
        <g ref="overlays" class="onyx-country-map__overlays" />
      </g>
    </svg>
    <Teleport v-if="tooltipOpen && tooltipCode && (tooltipOwnerSlot || slots.tooltip)" to="body">
      <div
        :id="tooltipId"
        :class="['onyx-component', 'onyx-country-map__tooltip', densityClass]"
        role="tooltip"
        :style="{ left: `${tooltipPosition.x}px`, top: `${tooltipPosition.y}px` }"
      >
        <component :is="tooltipOwnerSlot" v-if="tooltipOwnerSlot" />
        <slot v-else name="tooltip" :code="tooltipCode" />
      </div>
    </Teleport>
  </div>
</template>

<style lang="scss">
@use "sit-onyx/src/styles/mixins/layers.scss";

@include layers.component() {
  .onyx-country-map {
    width: 100%;
    height: 100%;

    &__canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
  }

  .onyx-country-map__tooltip {
    position: fixed;
    z-index: 9999;
    pointer-events: none;
  }
}
</style>

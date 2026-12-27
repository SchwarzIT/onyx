<script lang="ts" setup>
import { useDensity } from "sit-onyx";
import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  useAttrs,
  useSlots,
  useTemplateRef,
} from "vue";
import { MAP_SCALE } from "../../utils/mapFit.js";
import { MAP_INJECTION_KEY } from "../OnyxCountryMap/types.js";
import type { OnyxCountryMapItemProps } from "./types.js";

const props = defineProps<OnyxCountryMapItemProps>();

const emit = defineEmits<{
  /**
   * Emitted when the country is clicked or activated by Enter or Space. Not emitted when disabled.
   */
  activate: [event: MouseEvent | KeyboardEvent];
}>();

defineSlots<{
  /**
   * Tooltip content of this country. Takes precedence over the `tooltip` slot of the map.
   */
  tooltip?(props: { code: string }): unknown;
  /**
   * Content centred on the polylabel point of the country, in the size `polyLabelOverlaySize` of
   * the map.
   */
  polylabel?(props: { code: string }): unknown;
}>();

const map = inject(MAP_INJECTION_KEY);
if (!map) throw new Error("OnyxCountryMapItem must be used inside an OnyxCountryMap");

const attrs = useAttrs();
const slots = useSlots();
const { densityClass } = useDensity(
  reactive({ density: computed(() => props.density ?? map.density.value) }),
);

const focusVisible = ref(false);
const pathElement = useTemplateRef<SVGPathElement>("pathElement");
const isActionable = computed(
  () => (map.withFocus.value || map.withSelection.value) && !props.disabled,
);
const isHovered = computed(() => map.hovered.value === props.code);
const isFocused = computed(() => map.focused.value === props.code);
const isSelected = computed(() => map.withSelection.value && map.isSelected(props.code));
const isActive = computed(
  () => isHovered.value || isFocused.value || isSelected.value || focusVisible.value,
);
const copyStyle = computed(() => attrs.style);
const isTooltipFocused = ref(false);
const describedBy = computed(() =>
  map.tooltip.open.value && map.tooltip.code.value === props.code ? map.tooltip.id : undefined,
);

const overlayBox = computed(() => {
  const { width, height } = map.overlaySize.value;
  const scaleX = map.pixelScale.value;
  const scaleY = map.pixelScaleY.value;
  return {
    x: (props.polylabel?.x ?? 0) * MAP_SCALE - (width * scaleX) / 2,
    y: (props.polylabel?.y ?? 0) * MAP_SCALE - (height * scaleY) / 2,
    width: width * scaleX,
    height: height * scaleY,
  };
});

// the content is laid out in screen px and scaled by the inverse of the zoom, so 1 css px stays 1 screen px
const contentStyle = computed(() => {
  const { width, height } = map.overlaySize.value;
  return {
    width: `${width}px`,
    height: `${height}px`,
    transform: `scale(${map.pixelScale.value}, ${map.pixelScaleY.value})`,
  };
});

const openTooltip = (position: { x: number; y: number }) => {
  if (!slots.tooltip && !map.tooltip.hasMapSlot.value) return;
  map.tooltip.ownerSlot.value = slots.tooltip
    ? () => slots.tooltip?.({ code: props.code })
    : undefined;
  map.tooltip.position.value = {
    x: position.x + map.tooltipOffset.value.x,
    y: position.y + map.tooltipOffset.value.y,
  };
  map.tooltip.code.value = props.code;
  map.tooltip.open.value = true;
};

const onMouseEnter = (event: MouseEvent) => {
  if (!map.withHover.value || props.disabled) return;
  map.setHovered(props.code);
  openTooltip({ x: event.clientX, y: event.clientY });
};
const onMouseMove = (event: MouseEvent) => {
  if (!isHovered.value) return;
  map.tooltip.position.value = {
    x: event.clientX + map.tooltipOffset.value.x,
    y: event.clientY + map.tooltipOffset.value.y,
  };
};
const onMouseLeave = () => {
  if (!isHovered.value) return;
  map.setHovered(null);
  if (isTooltipFocused.value) showFocusTooltip();
  else if (map.tooltip.reopenFocused.value) map.tooltip.reopenFocused.value();
  else map.tooltip.close();
};
const showFocusTooltip = () => {
  const rect = pathElement.value?.getBoundingClientRect();
  if (rect) openTooltip({ x: rect.left + rect.width / 2, y: rect.bottom });
};
const onFocus = (event: FocusEvent) => {
  if (!isActionable.value) return;
  isTooltipFocused.value = true;
  map.tooltip.focusedCode.value = props.code;
  map.tooltip.reopenFocused.value = showFocusTooltip;
  focusVisible.value = (event.target as Element).matches(":focus-visible");
  if (map.withFocus.value) map.setFocused(props.code);
  showFocusTooltip();
};
const onBlur = () => {
  focusVisible.value = false;
  if (isFocused.value) map.setFocused(null);
  if (isTooltipFocused.value) {
    isTooltipFocused.value = false;
    if (map.tooltip.focusedCode.value === props.code) {
      map.tooltip.focusedCode.value = null;
      map.tooltip.reopenFocused.value = null;
    }
    if (!isHovered.value) map.tooltip.close();
  }
};
const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    if (isTooltipFocused.value || isHovered.value) map.tooltip.close();
    if (map.tooltip.focusedCode.value === props.code) {
      map.tooltip.focusedCode.value = null;
      map.tooltip.reopenFocused.value = null;
    }
    return;
  }
  if (props.disabled || (event.key !== "Enter" && event.key !== " ")) return;
  event.preventDefault();
  map.toggle(props.code);
  emit("activate", event);
};
const onClick = (event: MouseEvent) => {
  if (props.disabled) return;
  map.toggle(props.code);
  emit("activate", event);
};

onMounted(() => map.register(props.code));
onBeforeUnmount(() => map.unregister(props.code));
</script>

<template>
  <g :class="['onyx-component', 'onyx-country-map-item', densityClass]">
    <path
      ref="pathElement"
      :class="[
        'onyx-country-map-item__path',
        {
          'onyx-country-map-item__path--disabled': props.disabled,
          'onyx-country-map-item__path--hovered': isHovered,
          'onyx-country-map-item__path--focused': isFocused,
          'onyx-country-map-item__path--selected': isSelected,
        },
      ]"
      :d="props.path"
      :data-country-code="props.code"
      :role="isActionable ? 'button' : 'img'"
      :aria-label="props.label ?? props.code"
      :aria-disabled="props.disabled ? 'true' : undefined"
      :aria-pressed="map.withSelection.value && isActionable ? isSelected : undefined"
      :aria-describedby="describedBy"
      :tabindex="isActionable ? 0 : -1"
      @mouseenter="onMouseEnter"
      @mousemove="onMouseMove"
      @mouseleave="onMouseLeave"
      @click="onClick"
      @keydown="onKeydown"
      @focus="onFocus"
      @blur="onBlur"
    />
    <!-- the target ref of the top layer is only set after the map is mounted -->
    <Teleport v-if="isActive && map.topLayer.value" :to="map.topLayer.value" defer>
      <path
        :class="[
          'onyx-country-map-item__outline',
          {
            'onyx-country-map-item__outline--focused': isFocused,
            'onyx-country-map-item__outline--selected': isSelected,
            'onyx-country-map-item__outline--hovered': isHovered,
            'onyx-country-map-item__outline--focus-visible': focusVisible,
          },
        ]"
        :d="props.path"
        :style="copyStyle"
      />
    </Teleport>
    <Teleport
      v-if="slots.polylabel && props.polylabel && map.overlays.value"
      :to="map.overlays.value"
      defer
    >
      <foreignObject class="onyx-country-map-item__polylabel" v-bind="overlayBox">
        <div
          xmlns="http://www.w3.org/1999/xhtml"
          class="onyx-country-map-item__polylabel-content"
          :style="contentStyle"
        >
          <slot name="polylabel" :code="props.code" />
        </div>
      </foreignObject>
    </Teleport>
  </g>
</template>

<style lang="scss">
@use "sit-onyx/src/styles/mixins/layers.scss";

@include layers.component() {
  .onyx-country-map-item__path {
    fill: var(--onyx-country-map-item-fill, var(--onyx-color-base-neutral-200, lightgray));
    stroke: var(--onyx-country-map-item-stroke, var(--onyx-color-base-primary-900, #0d47a1));
    stroke-width: var(--onyx-country-map-item-stroke-width, 1px);
    stroke-miterlimit: 10;
    vector-effect: non-scaling-stroke;
    outline: none;
    cursor: var(--onyx-country-map-item-cursor, pointer);
    transition:
      fill var(--onyx-country-map-item-transition-duration, 0.3s),
      stroke var(--onyx-country-map-item-transition-duration, 0.3s);

    &--disabled {
      fill: var(
        --onyx-country-map-item-fill-disabled,
        var(--onyx-color-base-neutral-200, lightgray)
      );
      cursor: not-allowed;
    }

    &--focused {
      fill: var(--onyx-country-map-item-fill-focus, var(--onyx-color-base-primary-400, #90caf9));
      stroke: var(
        --onyx-country-map-item-stroke-focus,
        var(--onyx-color-base-primary-900, #0d47a1)
      );
    }

    &--selected {
      fill: var(--onyx-country-map-item-fill-selected, var(--onyx-color-base-primary-600, #1e88e5));
      stroke: var(
        --onyx-country-map-item-stroke-selected,
        var(--onyx-color-base-primary-900, #0d47a1)
      );
    }

    &--hovered {
      fill: var(--onyx-country-map-item-fill-hover, var(--onyx-color-base-primary-400, #90caf9));
      stroke: var(
        --onyx-country-map-item-stroke-hover,
        var(--onyx-color-base-primary-900, #0d47a1)
      );
    }
  }

  .onyx-country-map-item__polylabel {
    overflow: visible;
    pointer-events: none;
  }

  .onyx-country-map-item__polylabel-content {
    display: flex;
    align-items: center;
    justify-content: center;
    transform-origin: 0 0;
  }

  .onyx-country-map-item__outline {
    fill: none;
    pointer-events: none;
    stroke: var(--onyx-country-map-item-stroke, var(--onyx-color-base-primary-900, #0d47a1));
    stroke-width: var(--onyx-country-map-item-stroke-width, 1px);
    stroke-miterlimit: 10;
    vector-effect: non-scaling-stroke;

    &--focused {
      stroke: var(
        --onyx-country-map-item-stroke-focus,
        var(--onyx-color-base-primary-900, #0d47a1)
      );
    }

    &--selected {
      stroke: var(
        --onyx-country-map-item-stroke-selected,
        var(--onyx-color-base-primary-900, #0d47a1)
      );
    }

    &--hovered {
      stroke: var(
        --onyx-country-map-item-stroke-hover,
        var(--onyx-color-base-primary-900, #0d47a1)
      );
    }

    &--focus-visible {
      stroke: var(
        --onyx-country-map-item-focus-ring-color,
        var(--onyx-color-base-primary-500, #2196f3)
      );
      stroke-width: var(--onyx-country-map-item-stroke-width-focus, 3px);
    }
  }
}
</style>

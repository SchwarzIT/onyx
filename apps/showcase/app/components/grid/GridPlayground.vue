<script lang="ts" setup>
import { iconEdit, iconEye, iconEyeDisabled, iconPlus, iconSettings } from "@sit-onyx/icons";
import { ONYX_BREAKPOINTS, ONYX_MAX_WIDTHS, type SelectOption, useResizeObserver } from "sit-onyx";
import { type GridElementConfig } from "./GridPlaygroundEditElementModal.vue";

const viewportSize = useResizeObserver();

type MaxWidth = keyof typeof ONYX_MAX_WIDTHS | "Filled";
type MaxColumns = 4 | 8 | 12 | 16 | 20;
type Alignment = "left" | "center";

const gridValues = ref<{
  margin: string;
  gutter: string;
  columnCount: number;
}>();

const gridSettings = ref<{
  alignment: Alignment;
  maxWidth: MaxWidth;
  maxColumns: MaxColumns;
}>({
  alignment: "left",
  maxWidth: "Filled",
  maxColumns: 12,
});

const gridElements = ref<GridElementConfig[]>(new Array(3).fill({ columnCount: 4 }));
const isAddDialogOpen = ref(false);
const gridElementIndexToEdit = ref<number>();
const showGridLines = ref(true);

const grid = useTemplateRef("grid");

watch(
  [viewportSize.width, grid, gridSettings],
  async () => {
    if (!grid.value) return;

    await nextTick();
    const style = getComputedStyle(grid.value);
    const columnCount = +style.getPropertyValue("--onyx-grid-columns");
    const marginInline = style.getPropertyValue("--onyx-grid-margin-inline");

    gridValues.value = {
      margin:
        marginInline && marginInline !== "initial"
          ? style.getPropertyValue("--onyx-grid-margin-inline")
          : style.getPropertyValue("--onyx-grid-margin"),
      gutter: style.getPropertyValue("--onyx-grid-gutter"),
      columnCount: columnCount,
    };

    if (!isLargeBreakpoint.value) {
      gridSettings.value.maxColumns = columnCount as MaxColumns;
    } else if (
      !maxColumnsOptions.value.find((option) => option.value === gridSettings.value.maxColumns)
    ) {
      gridSettings.value.maxColumns = maxColumnsOptions.value[0]!.value;
    }
  },
  { immediate: true, deep: true },
);

const closeEdit = () => {
  gridElementIndexToEdit.value = undefined;
};

const deleteElement = (index: number) => {
  gridElements.value.splice(index, 1);
  closeEdit();
};

const updateElement = (index: number, newElement: GridElementConfig) => {
  gridElements.value[index] = newElement;
  closeEdit();
};

const currentBreakpoint = computed(() => {
  if (viewportSize.width.value === 0) return;
  const breakpoint = Object.entries(ONYX_BREAKPOINTS).reduce((prev, [name, width]) => {
    if (viewportSize.width.value >= width) return name;
    return prev;
  }, "2xs");

  return breakpoint;
});

const alignmentOptionsEnabled = computed(() => {
  return gridSettings.value.maxWidth !== "Filled" && isLargeBreakpoint.value;
});

const alignmentOptions = [
  { label: "left", value: "left" },
  { label: "center", value: "center" },
] satisfies SelectOption<Alignment>[];

const maxWidthOptions = [
  { label: "Filled", value: "Filled" },
  { label: `${ONYX_MAX_WIDTHS.md}px`, value: "md" },
  { label: `${ONYX_MAX_WIDTHS.lg}px`, value: "lg" },
] satisfies SelectOption<MaxWidth>[];

const maxColumnsOptions = computed(() => {
  return [
    { label: "12 columns", value: 12 },
    { label: "16 columns", value: 16 },
    { label: "20 columns", value: 20, disabled: currentBreakpoint.value === "lg" },
  ] satisfies SelectOption<MaxColumns>[];
});

const readonlyMaxColumnsOptions = [
  { label: "4 columns", value: 4 },
  { label: "8 columns", value: 8 },
  { label: "12 columns", value: 12 },
] satisfies SelectOption<MaxColumns>[];

const isLargeBreakpoint = computed(() => {
  return currentBreakpoint.value === "lg" || currentBreakpoint.value === "xl";
});
</script>

<template>
  <div class="playground">
    <div class="playground__header onyx-grid-layout">
      <ProseH1>Grid playground</ProseH1>

      <ProseP>
        This is the playground for grid and breakpoint usage. Feel free to create placeholder
        objects play around with them. To see the responsiveness of the onyx grid in action, just
        use the window resizer to adjust the width of your browser. You can globally adjust the grid
        the way that fit your needs. Details about the technical implementation can be found
        <OnyxLink href="/docs/foundation/breakpoints-and-grid"> here </OnyxLink>
      </ProseP>

      <ProseP>
        Use the "Toggle Grid Lines Visibility" <OnyxIcon :icon="iconEye" size="inline" /> button on
        the right to see how the grid elements align with the grid columns.
      </ProseP>

      <ProseH3> Grid options </ProseH3>

      <div class="onyx-grid">
        <OnyxSelect
          v-model="gridSettings.maxWidth"
          class="onyx-grid-span-4 onyx-grid-lg-span-3"
          label="Maximum content width"
          list-label="List of max width options"
          label-tooltip="Limits the maximum width for the overall content so it does not grow infinitely on larger breakpoints / screens."
          hide-clear-icon
          :options="maxWidthOptions"
        />

        <OnyxSelect
          v-model="gridSettings.maxColumns"
          class="onyx-grid-span-4 onyx-grid-lg-span-3"
          label="Maximum column count"
          list-label="List of max columns options"
          label-tooltip="Defines the maximum column count. Since our grid system is dynamic, larger column counts are
        only available for certain breakpoints (such as 16 for lg and larger or 20 for xl and
        larger)."
          :options="!isLargeBreakpoint ? readonlyMaxColumnsOptions : maxColumnsOptions"
          :readonly="!isLargeBreakpoint"
          hide-clear-icon
        />

        <OnyxSelect
          v-model="gridSettings.alignment"
          class="onyx-grid-span-4 onyx-grid-lg-span-3"
          label="Grid alignment"
          list-label="List of alignment options"
          label-tooltip="Defines the alignment of the grid content if the overall width is limited and the screen is larger than the specified maximum width."
          :options="alignmentOptions"
          :readonly="!alignmentOptionsEnabled"
          hide-clear-icon
        />
      </div>
    </div>

    <section class="playground__values">
      <div class="onyx-grid-layout">
        <div class="playground__breakpoint">
          Current breakpoint:
          <OnyxSkeleton v-if="!currentBreakpoint" class="playground__breakpoint-skeleton" />
          <span v-else class="playground__breakpoint-value">{{ currentBreakpoint }}</span>
        </div>

        <div class="playground__badges">
          <GridPlaygroundBadge :value="gridValues?.margin" label="Margin" color="danger" />
          <GridPlaygroundBadge :value="gridValues?.columnCount" label="Columns" color="warning" />
          <GridPlaygroundBadge :value="gridValues?.gutter" label="Gutter" color="info" />
          <OnyxSeparator orientation="vertical" />
          <OnyxIconButton
            label="Grid lines visibility"
            :icon="showGridLines ? iconEye : iconEyeDisabled"
            @click="showGridLines = !showGridLines"
          />
        </div>
      </div>
    </section>

    <!-- since the showcase has grid settings itself, we need to set "initial" here if the playground settings is default. Otherwise, it would use the showcase value instead of the grid's default -->
    <section
      :class="[
        'playground__main',
        {
          [`onyx-grid-${currentBreakpoint}-${gridSettings.maxColumns}`]:
            gridSettings.maxColumns !== 12,
        },
      ]"
      :style="{
        '--onyx-grid-margin-inline': gridSettings.alignment === 'center' ? 'auto' : 'initial',
        '--onyx-grid-max-width':
          gridSettings.maxWidth === 'Filled'
            ? 'initial'
            : `${ONYX_MAX_WIDTHS[gridSettings.maxWidth]}px`,
      }"
    >
      <div class="onyx-grid-container">
        <GridPlaygroundOverlay :columns="gridValues?.columnCount" :visible="showGridLines" />

        <OnyxNavBar app-name="Playground" :app-area="{ link: '#' }">
          <template #contextArea>
            <OnyxUserMenu full-name="Jane Doe" description="Example user">
              <OnyxMenuItem>
                <OnyxIcon :icon="iconSettings" />
                Settings
              </OnyxMenuItem>

              <template #footer>
                App version
                <span class="onyx-text--monospace">0.0.0</span>
              </template>
            </OnyxUserMenu>
          </template>
        </OnyxNavBar>

        <div class="onyx-grid-layout">
          <div ref="grid" class="onyx-grid">
            <GridPlaygroundElement
              v-for="(element, index) in gridElements"
              :key="index"
              class="element"
              v-bind="element"
              :label="`Edit grid element ${index + 1}`"
              @click="gridElementIndexToEdit = index"
            >
              <template #default="{ gridSpan }">
                <span class="element__span">{{ gridSpan }}</span>
                <OnyxVisuallyHidden>
                  This grid element spans {{ gridSpan }} columns
                </OnyxVisuallyHidden>
                <OnyxIcon class="element__icon" :icon="iconEdit" />
              </template>
            </GridPlaygroundElement>

            <GridPlaygroundElement
              :column-count="2"
              mode="outline"
              label="Add grid element"
              @click="isAddDialogOpen = true"
            >
              <OnyxIcon :icon="iconPlus" />
            </GridPlaygroundElement>
          </div>
        </div>
      </div>
    </section>

    <GridPlaygroundEditElementModal
      :open="isAddDialogOpen"
      @close="isAddDialogOpen = false"
      @apply="
        gridElements.push($event);
        isAddDialogOpen = false;
      "
    />

    <GridPlaygroundEditElementModal
      :open="gridElementIndexToEdit != undefined"
      :initial-value="
        gridElementIndexToEdit != undefined ? gridElements[gridElementIndexToEdit] : undefined
      "
      @close="closeEdit"
      @apply="updateElement(gridElementIndexToEdit!, $event)"
      @delete="deleteElement(gridElementIndexToEdit!)"
    />
  </div>
</template>

<style lang="scss" scoped>
.playground {
  &__header {
    padding-bottom: var(--onyx-density-xl);
  }

  &__values {
    background-color: var(--onyx-color-base-background-blank);
    box-shadow: inset var(--onyx-shadow-medium-bottom);

    > .onyx-grid-layout {
      display: flex;
      flex-wrap: wrap;
      gap: var(--onyx-density-xl);
      align-items: center;
      justify-content: space-between;
      padding-bottom: var(--onyx-density-xs);
    }
  }

  &__main {
    container-type: inline-size;
    overflow: hidden;
    min-height: 70dvh;
  }

  &__breakpoint {
    font-size: var(--onyx-font-size-sm);
    line-height: var(--onyx-font-line-height-sm);
    color: var(--onyx-color-text-icons-neutral-medium);

    &__value {
      color: var(--onyx-color-text-icons-neutral-intense);
    }

    &-skeleton {
      height: 1lh;
      width: 1.5rem;
      display: inline-block;
      vertical-align: middle;
    }
  }

  &__badges {
    display: flex;
    gap: var(--onyx-density-xl);
    align-items: center;
    flex-wrap: wrap;
  }
}

.element {
  &__icon {
    display: none;
  }

  &:hover,
  &:focus-visible {
    background: var(--onyx-color-base-neutral-300);
    border-color: var(--onyx-color-component-border-neutral-hover);

    .element__icon {
      display: revert-layer;
    }

    .element__span {
      display: none;
    }
  }
}
</style>

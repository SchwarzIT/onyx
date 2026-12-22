<script setup lang="ts">
import { computed, h } from "vue";
import type { OnyxDataGridProps } from "../../../../index.js";
import { DataGridFeatures, OnyxDataGrid } from "../../../../index.js";

const props = withDefaults(
  defineProps<
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- for simplicity we use any here
    Pick<OnyxDataGridProps<any, any, any, any, any, any>, "columns" | "data"> & {
      enableSorting?: boolean;
      enabled?: boolean;
      /**
       * List of row IDs that should be disabled. We can not use the "enabled" function of the
       * feature options since functions props are not passed by Playwright.
       */
      disabledRows?: TEntry["id"][];
    }
  >(),
  {
    // eslint-disable-next-line vue/no-boolean-default -- used in test
    enabled: true,
  },
);

const withExpandableRows = computed(() =>
  DataGridFeatures.useExpandableRows({
    component: (row) => [
      h("div", "Details content for row:"),
      h("pre", {}, JSON.stringify(row, null, 2)),
    ],
    enabled: props.disabledRows ? (row) => !props.disabledRows?.includes(row.id) : props.enabled,
  }),
);

const withSorting = DataGridFeatures.useSorting({
  enabled: computed(() => props.enableSorting),
});

const features = computed(() => [withExpandableRows.value, withSorting]);
</script>

<template>
  <OnyxDataGrid :columns :data :features />
</template>

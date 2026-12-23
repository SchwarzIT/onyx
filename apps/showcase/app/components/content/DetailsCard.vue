<script lang="ts" setup>
type DetailsItem = {
  label: string;
  value: string;
  copy?: boolean;
};

const props = defineProps<{
  name: string | number;
  items: DetailsItem[];
}>();

const name = computed(() => props.name.toString());
</script>

<template>
  <OnyxCard class="card onyx-grid-span-4">
    <OnyxAvatar class="card__avatar" :full-name="name" :initials="name" />

    <OnyxSeparator class="card__separator" />

    <div class="card__details">
      <div v-for="item in props.items" :key="item.label" class="detail">
        <span class="detail__label"> {{ item.label }} </span>
        <span class="detail__value">
          {{ item.value }}
          <CopyButton v-if="item.copy" :value="item.value" />
        </span>
      </div>
    </div>
  </OnyxCard>
</template>

<style lang="scss" scoped>
.card {
  align-items: center;

  &__avatar {
    max-width: 100%;

    :deep(.onyx-avatar__initials) {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  &__separator {
    width: 100%;
    margin-block: var(--onyx-card-gap);
  }

  &__details {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: var(--onyx-card-gap);
  }
}

.detail {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--onyx-density-xs);
  flex-wrap: wrap;

  &__label {
    color: var(--onyx-color-text-icons-neutral-medium);
  }

  &__value {
    display: flex;
    flex-wrap: wrap;
    gap: var(--onyx-density-2xs);
  }
}
</style>

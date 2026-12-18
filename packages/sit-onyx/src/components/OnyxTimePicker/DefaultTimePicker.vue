<script lang="ts" setup>
import { iconClock, iconXSmall } from "@sit-onyx/icons";
import { computed, useTemplateRef } from "vue";
import { useAutofocus } from "../../composables/useAutoFocus.js";
import { useClearButton } from "../../composables/useClearButton.js";
import { useFormElementError } from "../../composables/useFormElementError.js";
import { useVModel } from "../../composables/useVModel.js";
import { injectI18n } from "../../i18n/index.js";
import { mergeVueProps, useRootAttrs } from "../../utils/attrs.js";
import { useForwardProps } from "../../utils/props.js";
import { useFormContext } from "../OnyxForm/OnyxForm.core.js";
import OnyxFormElementAction from "../OnyxFormElementAction/OnyxFormElementAction.vue";
import OnyxFormElementV2 from "../OnyxFormElementV2/OnyxFormElementV2.vue";
import { customMessageToFormElementV2Message } from "../OnyxFormElementV2/useLegacyFormElementProps.js";
import OnyxSelect from "../OnyxSelect/OnyxSelect.vue";
import type { SelectOption } from "../OnyxSelect/types.js";
import type { OnyxTimePickerProps, OnyxTimePickerSlots } from "./types.js";
import {
  createTimeString,
  parseTimeString,
  sanitizeTimeForNativeInput,
  useAmPmValue,
} from "./utils.js";

const props = defineProps<OnyxTimePickerProps>();

const emit = defineEmits<{
  /**
   * Emitted when modelValue changes.
   */
  "update:modelValue": [value?: string];
  /**
   * Emitted when the validity state of the input changes.
   */
  validityChange: [validity: ValidityState];
}>();

const slots = defineSlots<OnyxTimePickerSlots>();

const modelValue = useVModel({
  props,
  emit,
  key: "modelValue",
});

defineOptions({ inheritAttrs: false });
const { rootAttrs, restAttrs } = useRootAttrs();
const formElementV2Props = useForwardProps(props, OnyxFormElementV2);

const { vCustomValidity, errorMessages } = useFormElementError({
  props: computed(() => ({ ...props, type: "date" })),
  emit,
  error: computed(() => props.error),
});

const { t } = injectI18n();
const { disabled } = useFormContext(props);

const input = useTemplateRef("input");
useAutofocus(input, props);

const min = computed(() => sanitizeTimeForNativeInput(props.min, props.showSeconds));
const max = computed(() => sanitizeTimeForNativeInput(props.max, props.showSeconds));

const inputValue = computed({
  get: () => {
    if (typeof modelValue.value !== "string") return;
    return sanitizeTimeForNativeInput(modelValue.value, props.showSeconds);
  },
  set: (newValue) => {
    const { hours, minutes, seconds } = parseTimeString(props.showSeconds, newValue);
    modelValue.value = createTimeString(hours, minutes, seconds, props.showSeconds);
  },
});

const handleIconClick = () => {
  try {
    input.value?.showPicker();
  } catch {
    // noop
  }
};

const { timeSuffix } = useAmPmValue(
  inputValue,
  computed(() => props.showSeconds),
);

const amPmOptions = computed<SelectOption<"am" | "pm">[]>(() => {
  return [
    { label: t.value("timePicker.labels.am"), value: "am" },
    { label: t.value("timePicker.labels.pm"), value: "pm" },
  ];
});

const { showClearButton } = useClearButton({ props, modelValue });

defineExpose({ input });
</script>

<template>
  <OnyxFormElementV2
    v-bind="mergeVueProps(rootAttrs, formElementV2Props)"
    :label="props.label"
    class="onyx-time-picker"
    :error="customMessageToFormElementV2Message(errorMessages)"
  >
    <template #default="inputProps">
      <!-- eslint-disable-next-line vuejs-accessibility/form-control-has-label -- is provided via inputProps -->
      <input
        v-bind="mergeVueProps(inputProps, restAttrs)"
        ref="input"
        v-model="inputValue"
        v-custom-validity
        type="time"
        :required="props.required"
        :autofocus="props.autofocus"
        :name="props.name"
        :readonly="props.readonly"
        :disabled="disabled || props.loading"
        :step="props.showSeconds ? 1 : 60"
        :min
        :max
      />
    </template>

    <template #trailingIcons>
      <slot name="trailingIcons"></slot>

      <OnyxFormElementAction
        v-if="showClearButton"
        :label="t('input.clear')"
        :icon="iconXSmall"
        show-on-focus
        @click="modelValue = undefined"
      />

      <OnyxFormElementAction
        :label="t('timePicker.toggleDropDown')"
        :icon="iconClock"
        :disabled="disabled || props.readonly || props.loading"
        highlighted="auto"
        @click="handleIconClick"
      />
    </template>

    <template v-if="props.showAmPm || slots.trailing" #trailing>
      <slot name="trailing">
        <OnyxSelect
          v-if="props.showAmPm"
          v-model="timeSuffix"
          :label="t('timePicker.labels.timeSuffix')"
          :list-label="t('timePicker.labels.timeSuffix')"
          hide-label
          hide-clear-icon
          :options="amPmOptions"
        />
      </slot>
    </template>

    <template v-if="slots.leading" #leading>
      <slot name="leading"></slot>
    </template>

    <template v-if="slots.leadingIcons" #leadingIcons>
      <slot name="leadingIcons"></slot>
    </template>

    <template v-if="slots.bottomRight" #bottomRight>
      <slot name="bottomRight"></slot>
    </template>
  </OnyxFormElementV2>
</template>

<style lang="scss">
@use "../../styles/mixins/layers.scss";

.onyx-time-picker {
  @include layers.component() {
    // Firefox does not expose a pseudo-element to hide or style the native time icon yet, so this workaround is currently required.
    //TODO: check if this is still necessary
    input[type="time"] {
      @supports (-moz-appearance: none) {
        clip-path: inset(0 30px 0 0);
        margin-right: -30px;
      }
    }
  }
}
</style>

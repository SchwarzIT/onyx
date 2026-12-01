<script lang="ts" setup>
import { Placeholder } from "@tiptap/extensions/placeholder";
import { EditorContent, mergeAttributes, useEditor } from "@tiptap/vue-3";
import {
  FORM_INJECTED_SYMBOL,
  injectI18n,
  OnyxUnstableFormElementV2,
  OnyxVisuallyHidden,
  SKELETON_INJECTED_SYMBOL,
  useFormContext,
  useForwardProps,
  useVModel,
  type FormElementV2Tooltip,
} from "sit-onyx";
import { useWhitespaceValidation } from "sit-onyx";
import { computed, provide, ref, useTemplateRef, watch, watchEffect, type StyleValue } from "vue";
import EditorToolbar from "./EditorToolbar.vue";
import { OnyxStarterKit } from "./extensions/starterKit.js";
import { TEXT_EDITOR_INJECTION_KEY, type OnyxTextEditorProps } from "./types.js";

const props = withDefaults(defineProps<OnyxTextEditorProps>(), {
  toolbar: () => ({ position: "top" }),
  disabled: FORM_INJECTED_SYMBOL,
  reserveMessageSpace: FORM_INJECTED_SYMBOL,
  showError: FORM_INJECTED_SYMBOL,
  requiredMarker: FORM_INJECTED_SYMBOL,
  skeleton: SKELETON_INJECTED_SYMBOL,
  extensions: () => [OnyxStarterKit],
});

const emit = defineEmits<{
  /**
   * Emitted when the value of the editor changes.
   */
  "update:modelValue": [value: string];
}>();

defineSlots<{
  /**
   * Optional slot to add custom actions to the toolbar.
   */
  actions?(): unknown;
}>();

const { t } = injectI18n();
const formContext = useFormContext(props);
const disabled = computed(() => formContext.disabled.value || props.loading);
provide(TEXT_EDITOR_INJECTION_KEY, { disabled });

const modelValue = useVModel({
  props,
  emit,
  key: "modelValue",
  default: "<p></p>",
});

// eslint-disable-next-line vue/no-setup-props-reactivity-loss -- documented in props JSDoc that extensions should not be changed at runtime
const editor = useEditor({
  content: modelValue.value,
  extensions: [
    ...props.extensions,
    Placeholder.configure({
      showOnlyWhenEditable: false, // same behavior as OnyxTextarea
      placeholder: () => props.placeholder ?? "",
    }),
  ],
  editorProps: {
    attributes: {
      class: "onyx-form-element-v2__input onyx-text-editor__input",
      role: "textbox",
    },
    handleDOMEvents: {
      mousedown: (view, event) => {
        if (props.disableManualResize) return false;
        const rect = view.dom.getBoundingClientRect();
        const resizeHandleSize = 16;
        // Let the browser handle mousedown in the bottom-right resize handle area
        // so ProseMirror (>= 1.43.0) does not call event.preventDefault() and block native CSS resizing.
        return (
          rect.right - event.clientX <= resizeHandleSize &&
          rect.bottom - event.clientY <= resizeHandleSize
        );
      },
    },
  },
  onUpdate: () => {
    if (!editor.value) return;
    const newValue = editor.value.getHTML();
    if (newValue === modelValue.value) return;
    modelValue.value = newValue;
  },
});

const textValue = computed(() => editor.value?.getText());

const { whitespaceError } = useWhitespaceValidation({ modelValue: textValue, props });

watch([modelValue, editor], ([newValue]) => {
  if (!editor.value) return;
  if (newValue === editor.value.getHTML()) return;
  editor.value.commands.setContent(newValue);
});

watch(
  [() => props.autofocus, editor],
  () => {
    if (props.autofocus) editor.value?.commands.focus();
  },
  { immediate: true },
);

watch(
  [disabled, editor],
  () => {
    editor.value?.setEditable(!disabled.value);
  },
  { immediate: true },
);

const characterCount = computed(() => editor.value?.storage.characterCount.characters() ?? 0);

const counter = computed(() => {
  if (!props.withCounter || !props.maxlength) return;
  const length = characterCount.value;
  const maxlength = props.maxlength;
  const violated = length > maxlength;
  return { length, maxlength, violated };
});

/**
 * The Tiptap editor uses a contenteditable div so it does not support the native CSS ":invalid" for
 * showing the error. To workaround this, the track if the value has ever been changed and consider
 * this as "touched" / interacted.
 */
const isTouched = ref(false);
watch(modelValue, () => (isTouched.value = true), { once: true });

/**
 * The Tiptap editor uses a contenteditable div so it does not support native form validation.
 * To workaround this, we determine if the editor is invalid manually.
 */
const error = computed<string | FormElementV2Tooltip | undefined>(() => {
  if (props.error) return props.error;

  // determine validations manually
  if (props.required && editor.value?.isEmpty) {
    return {
      label: t.value("validations.valueMissing.preview"),
      tooltipText: t.value("validations.valueMissing.fullError"),
    };
  }

  if (whitespaceError.value) {
    return {
      label: whitespaceError.value.shortMessage,
      tooltipText: whitespaceError.value.longMessage,
    };
  }

  if (props.minlength && characterCount.value < props.minlength) {
    const translationData = { n: characterCount.value, minLength: props.minlength };
    return {
      label: t.value("validations.tooShort.preview", translationData),
      tooltipText: t.value("validations.tooShort.fullError", translationData),
    };
  }

  if (props.maxlength && characterCount.value > props.maxlength) {
    const translationData = { n: characterCount.value, maxLength: props.maxlength };
    return {
      label: t.value("validations.tooLong.preview", translationData),
      tooltipText: t.value("validations.tooLong.fullError", translationData),
    };
  }

  return undefined;
});

watch(
  [() => props.label, () => props.disableManualResize, editor, isTouched, error],
  () => {
    const attributes = editor.value?.options.editorProps.attributes;

    editor.value?.setOptions({
      editorProps: {
        ...editor.value.options.editorProps,
        attributes: (state) => {
          const currentAttributes =
            typeof attributes === "function" ? attributes(state) : (attributes ?? {});

          const classes: string[] = [];
          if (props.disableManualResize) classes.push("onyx-text-editor__input--no-resize");
          if (isTouched.value) classes.push("onyx-form-element-v2__input--touched");

          return mergeAttributes(currentAttributes, {
            "aria-label": props.label,
            class: classes,
            "aria-invalid": error.value ? "true" : "false",
          });
        },
      },
    });
  },
  { immediate: true },
);

// needed to sync the placeholder property with the extension
watch(
  () => props.placeholder,
  () => {
    editor.value?.view.dispatch(editor.value.state.tr);
  },
);

const formElementV2Props = useForwardProps(props, OnyxUnstableFormElementV2);

/**
 * Current CSS variables for the autosize min/max height.
 */
const autosizeMinMaxStyles = computed<StyleValue>(() => {
  if (!props.autosize) return;
  const min = props.autosize.min ? Math.max(props.autosize.min, 2) : undefined; // ensure min is not smaller than 2
  const max = props.autosize.max;
  return {
    "--onyx-text-editor-autosize-min-rows": min,
    "--onyx-text-editor-autosize-max-rows": max ?? "unset",
  };
});

const autosizeValue = computed(() => {
  return editor.value?.getText({ blockSeparator: "\n" });
});

const formElement = useTemplateRef("formElement");
const toolbarTeleportTarget = computed(() => {
  const el = formElement.value?.$el as HTMLElement | undefined;
  return el?.querySelector(".onyx-form-element-v2__content");
});

const nativeInput = useTemplateRef("nativeInput");
watchEffect(() => {
  if (!error.value) {
    nativeInput.value?.setCustomValidity("");
    return;
  }

  const errorMessage =
    typeof error.value === "string"
      ? error.value
      : `${error.value.label} ${error.value.tooltipText ?? ""}`.trim();
  nativeInput.value?.setCustomValidity(errorMessage);
});

defineExpose({
  /**
   * Tiptap editor instance.
   */
  editor,
});
</script>

<template>
  <OnyxUnstableFormElementV2
    v-bind="formElementV2Props"
    ref="formElement"
    :error
    :class="[
      'onyx-text-editor',
      { 'onyx-text-editor--toolbar-bottom': props.toolbar?.position === 'bottom' },
    ]"
    :style="autosizeMinMaxStyles"
  >
    <Teleport v-if="toolbarTeleportTarget" :to="toolbarTeleportTarget">
      <EditorToolbar :editor>
        <slot name="actions"> </slot>
      </EditorToolbar>
    </Teleport>

    <EditorContent class="onyx-text-editor__wrapper" :data-autosize-value="autosizeValue" :editor />

    <!-- using a native input to include the editor into HTML form validation -->
    <OnyxVisuallyHidden aria-hidden="true">
      <input
        ref="nativeInput"
        tabindex="-1"
        @invalid="isTouched = true"
        @focus="editor?.commands.focus()"
      />
    </OnyxVisuallyHidden>

    <template v-if="counter" #bottomRight>
      <span
        :class="[
          'onyx-text-editor__counter',
          { 'onyx-text-editor__counter--violated': counter.violated },
        ]"
      >
        {{ counter.length }}/{{ counter.maxlength }}
      </span>
    </template>
  </OnyxUnstableFormElementV2>
</template>

<style lang="scss">
@use "sit-onyx/src/styles/mixins/layers.scss";
@use "sit-onyx/src/styles/mixins/input.scss";

.onyx-text-editor {
  @include layers.component() {
    --onyx-text-editor-autosize-min-rows: 3;
    --onyx-text-editor-autosize-max-rows: 10;

    // calculated values
    --onyx-text-editor-min-height: calc(
      var(--onyx-text-editor-autosize-min-rows) * 1lh + 2 *
        var(--onyx-form-element-v2-padding-block)
    );
    --onyx-text-editor-max-height: calc(
      var(--onyx-text-editor-autosize-max-rows) * 1lh + 2 *
        var(--onyx-form-element-v2-padding-block)
    );

    // needed for correct skeleton height
    --onyx-form-element-v2-content-height: calc(1lh * var(--onyx-text-editor-autosize-min-rows));

    // remove max height and disable auto-sizing if user resizes the textarea manually
    &:has(.onyx-text-editor__input[style*="height"]) {
      --onyx-text-editor-max-height: unset;

      .onyx-text-editor__wrapper::after {
        // workaround for [#1142](https://github.com/SchwarzIT/onyx/issues/1142)
        // `display: none` or changing "content" causes user resizing to be interrupted
        height: 0;
      }
    }

    &__counter {
      &--violated {
        color: var(--onyx-color-text-icons-danger-intense);
      }
    }
  }
}

/** Applies styles to the editor (HTML) content */
@mixin content-styles() {
  blockquote {
    border-left: var(--onyx-spacing-5xs) solid var(--onyx-color-component-border-neutral);
    padding-left: var(--onyx-density-xs);
    color: var(--onyx-color-text-icons-neutral-medium);
  }

  /* placeholder, see: https://tiptap.dev/docs/editor/extensions/functionality/placeholder#additional-setup */
  p.is-editor-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    height: 0;
    pointer-events: none;

    color: var(--onyx-color-text-icons-neutral-medium);
    font-weight: var(--onyx-font-weight-regular);
  }
}

.onyx-text-editor {
  @include layers.component() {
    --onyx-text-editor-flex-direction: column-reverse;
    --onyx-text-editor-input-border-radius-top: 0;
    --onyx-text-editor-input-border-radius-bottom: var(--onyx-form-element-v2-border-radius);
    --onyx-form-element-v2-border-color-focus: var(--onyx-form-element-v2-border-color);
    --onyx-form-element-v2-outline-color: transparent;
    max-width: 100%;

    &--toolbar-bottom {
      --onyx-text-editor-flex-direction: column;
      --onyx-text-editor-input-border-radius-top: var(--onyx-form-element-v2-border-radius);
      --onyx-text-editor-input-border-radius-bottom: 0;
    }

    &__wrapper {
      padding: 0;
      display: grid;
      width: 100%;
      height: 100%;

      // auto-resize, based on: https://css-tricks.com/the-cleanest-trick-for-autogrowing-textareas
      &::after {
        /* Note the weird space! Needed to prevent jumpy behavior */
        content: attr(data-autosize-value) " ";
        white-space: pre-wrap; // this is how textarea text behaves
        visibility: hidden; // hidden from view, clicks, and screen readers
        overflow-wrap: anywhere;
        overflow-y: hidden;
      }
    }

    // scope styles so they do not apply to nested content, e.g. inside the toolbar
    > .onyx-form-element-v2__body > .onyx-form-element-v2__content {
      height: unset; // needed for autosize to work
      flex-direction: var(--onyx-text-editor-flex-direction);

      > .onyx-form-element-v2__input-container {
        width: 100%;
        align-items: flex-start; // top align slots (loading indicator etc.)
        border-top-left-radius: var(--onyx-text-editor-input-border-radius-top);
        border-top-right-radius: var(--onyx-text-editor-input-border-radius-top);
        border-bottom-left-radius: var(--onyx-text-editor-input-border-radius-bottom);
        border-bottom-right-radius: var(--onyx-text-editor-input-border-radius-bottom);

        // needed so toolbar does not overlay the outline
        &:focus-within {
          z-index: 0;
        }
      }
    }

    /**
     * Styles that are shared between the <textarea> and the ::after element of the wrapper
     * that is used for the autosize feature.
     */
    &__wrapper:after,
    &__input {
      grid-area: 1 / 1;
      height: 100%;
      min-height: var(--onyx-text-editor-min-height);
      max-height: var(--onyx-text-editor-max-height);
      padding: var(--onyx-form-element-v2-padding-block) var(--onyx-form-element-v2-padding-inline);
      word-break: break-word;
    }

    &__input {
      @include content-styles();
      resize: vertical;
      overflow-y: auto;
      overflow-x: unset;
      white-space: pre-line;

      &--no-resize {
        resize: none;
      }
    }
  }
}
</style>

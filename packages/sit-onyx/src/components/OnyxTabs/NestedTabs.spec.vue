<script lang="ts" setup>
import { ref } from "vue";
import OnyxCodeTab from "../OnyxCodeTab/OnyxCodeTab.vue";
import OnyxCodeTabs from "../OnyxCodeTabs/OnyxCodeTabs.vue";
import OnyxTab from "../OnyxTab/OnyxTab.vue";
import OnyxTabs from "../OnyxTabs/OnyxTabs.vue";

const selectedParentTab = ref("parent-1");
const selectedFirstChildTab = ref("child-2");
const selectedSecondChildTab = ref("child-3");
</script>

<template>
  <OnyxTabs v-model="selectedParentTab" label="Parents">
    <!-- tab 1 -->
    <OnyxTab value="parent-1" label="Parent1">
      <OnyxCodeTabs v-model="selectedFirstChildTab" label="Parent1: Example code snippets">
        <OnyxCodeTab code="1111" label="index1.ts" language="ts" value="child-1">1111</OnyxCodeTab>
        <OnyxCodeTab code="2222" label="index2.ts" language="ts" value="child-2">2222</OnyxCodeTab>
      </OnyxCodeTabs>
    </OnyxTab>
    <!-- tab 2 -->
    <OnyxTab value="parent-2" label="Parent2">
      <OnyxCodeTabs v-model="selectedSecondChildTab" label="Parent2: Example code snippets">
        <OnyxCodeTab code="3333" label="index3.ts" language="ts" value="child-3">3333</OnyxCodeTab>
        <OnyxCodeTab code="4444" label="index4.ts" language="ts" value="child-4">4444</OnyxCodeTab>
      </OnyxCodeTabs>
    </OnyxTab>
  </OnyxTabs>
</template>

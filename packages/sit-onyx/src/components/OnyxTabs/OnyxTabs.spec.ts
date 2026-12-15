import { flushPromises, mount, type VueWrapper } from "@vue/test-utils";
import { describe, expect, test } from "vitest";
import NestedTabs from "./NestedTabs.spec.vue";

const getTab = (wrapper: VueWrapper, label: string) => {
  const tab = wrapper.findAll('[role="tab"]').find((tab) => tab.text() === label);
  if (!tab) throw new Error(`Tab with label "${label}" not found`);
  return tab;
};

const selectTab = async (wrapper: VueWrapper, label: string) => {
  await getTab(wrapper, label).trigger("click");
  await flushPromises();
};

const getNestedContent = (wrapper: VueWrapper) => {
  const panels = wrapper.findAll(".onyx-code-tab__code-wrapper");
  expect(panels).toHaveLength(1);
  return panels[0]!.text();
};

const getNestedTabLabels = (wrapper: VueWrapper) => {
  return wrapper.findAll(".onyx-code-tab").map((tab) => tab.text());
};

describe("OnyxTabs", () => {
  // Checks against regression of https://github.com/SchwarzIT/onyx/issues/6628
  test("should render the correct nested content when switching the parent tab", async () => {
    // ARRANGE
    const wrapper = mount(NestedTabs);
    await flushPromises();

    // ASSERT
    expect(getTab(wrapper, "Parent1").attributes("aria-selected")).toBe("true");
    expect(getTab(wrapper, "Parent2").attributes("aria-selected")).toBe("false");
    expect(getNestedTabLabels(wrapper)).toStrictEqual(["index1.ts", "index2.ts"]);
    expect(getNestedContent(wrapper)).toBe("2222");

    // ACT
    await selectTab(wrapper, "Parent2");

    // ASSERT
    expect(getTab(wrapper, "Parent1").attributes("aria-selected")).toBe("false");
    expect(getTab(wrapper, "Parent2").attributes("aria-selected")).toBe("true");
    expect(getNestedTabLabels(wrapper)).toStrictEqual(["index3.ts", "index4.ts"]);
    expect(getNestedContent(wrapper)).toBe("3333");

    // ACT
    await selectTab(wrapper, "index4.ts");

    // ASSERT
    expect(getNestedContent(wrapper)).toBe("4444");

    // ACT
    await selectTab(wrapper, "Parent1");

    // ASSERT
    // the sub tab selection is shared between both parents via the same v-model
    expect(getNestedTabLabels(wrapper)).toStrictEqual(["index1.ts", "index2.ts"]);
    expect(getNestedContent(wrapper)).toBe("2222");

    // ACT
    await selectTab(wrapper, "index1.ts");

    // ASSERT
    expect(getNestedContent(wrapper)).toBe("1111");
  });
});

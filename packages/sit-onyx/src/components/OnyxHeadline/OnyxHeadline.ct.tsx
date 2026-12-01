import { expect, test } from "../../playwright/a11y.js";
import { executeMatrixScreenshotTest } from "../../playwright/screenshots.js";
import OnyxHeadline from "./OnyxHeadline.vue";
import { DISPLAY_TYPES, HEADLINE_TYPES } from "./types.js";

test.describe("Screenshot tests", () => {
  executeMatrixScreenshotTest({
    name: "Headline",
    columns: ["default", "skeleton"],
    rows: HEADLINE_TYPES,
    fastNoIsolation: true,
    component: (column, row) => (
      <OnyxHeadline is={row} skeleton={column === "skeleton"}>
        Hello World
      </OnyxHeadline>
    ),
  });
});

test.describe("Screenshot tests (display fonts)", () => {
  executeMatrixScreenshotTest({
    name: "Display Fonts",
    columns: ["default", "skeleton"],
    rows: DISPLAY_TYPES,
    fastNoIsolation: true,
    component: (column, row) => (
      <OnyxHeadline is={"h1"} skeleton={column === "skeleton"} showAs={row}>
        Hello World
      </OnyxHeadline>
    ),
  });
});

test.describe("Screenshot tests (visual size)", () => {
  executeMatrixScreenshotTest({
    name: "Headline (visual sizes)",
    columns: ["h1", "h2", "h3", "h4"],
    rows: HEADLINE_TYPES,
    fastNoIsolation: true,
    component: (column, row) => (
      <OnyxHeadline is={row} showAs={column}>
        Hello World
      </OnyxHeadline>
    ),
  });
});

test.describe("Screenshot tests (hash)", () => {
  executeMatrixScreenshotTest({
    name: "Headline (hash)",
    columns: HEADLINE_TYPES,
    rows: ["default", "hover", "focus-visible"],
    component: (column) => (
      <OnyxHeadline is={column} hash="example" style={{ marginLeft: "1rem" }}>
        Hello World
      </OnyxHeadline>
    ),
    hooks: {
      beforeEach: async (component, page, column, row) => {
        if (row === "hover") await component.hover();
        if (row === "focus-visible") await page.keyboard.press("Tab");
      },
    },
  });
});

test("should copy hash", async ({ mount, page, context, browserName }) => {
  // eslint-disable-next-line playwright/no-skipped-test -- clipboard permission granting is only supported in chromium
  test.skip(
    browserName !== "chromium",
    "clipboard permission granting is only supported in chromium",
  );

  await context.grantPermissions(["clipboard-read", "clipboard-write"]);

  // ARRANGE
  const component = await mount(
    <OnyxHeadline is="h1" hash="example-hash" style={{ marginLeft: "1rem" }}>
      Example
    </OnyxHeadline>,
  );

  // ACT
  await component.getByRole("link", { name: "Example" }).click();

  // ASSERT
  const expectedUrl = "http://localhost:3100/#example-hash";
  await expect(page).toHaveURL(expectedUrl);

  const copiedValue = await page.evaluate(() => navigator.clipboard.readText());
  expect(copiedValue).toEqual(expectedUrl);
});

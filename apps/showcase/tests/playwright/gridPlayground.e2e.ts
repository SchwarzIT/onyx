import { expect, test } from "@nuxt/test-utils/playwright";
import { ONYX_BREAKPOINTS } from "sit-onyx";

const DEFAULT_VIEWPORT_SIZE = { width: ONYX_BREAKPOINTS.xl, height: 1080 };

test.use({
  viewport: DEFAULT_VIEWPORT_SIZE,
});

test("grid playground", async ({ page, goto }) => {
  await test.step("should show playground link on breakpoints and grid page", async () => {
    // ARRANGE
    await goto("/docs/foundation/breakpoints-and-grid", { waitUntil: "hydration" });

    // ASSERT
    await page.getByRole("link", { name: "Grid Playground" }).click();

    await expect(page, "should open grid playground page").toHaveURL(/\/playgrounds\/grid$/);
  });

  await test.step("default screenshots", async () => {
    await expect(page).toHaveScreenshot("default.png");

    // ACT
    await page.getByLabel("Grid lines visibility").click();

    // ASSERT
    await expect(page).toHaveScreenshot("hidden-grid-lines.png");
  });

  await test.step("should add a new grid element", async () => {
    // ACT
    await page.getByLabel("Add grid element").click();

    // ASSERT
    const dialog = page.getByRole("dialog", { name: "Column configuration" });
    await expect(dialog).toBeVisible();

    // ACT
    const columnCountStepper = dialog.getByLabel("Default number of columns");
    await columnCountStepper.fill("4");
    await dialog.getByRole("button", { name: "Apply" }).click();

    // ASSERT
    await expect(dialog).toBeHidden();

    // ACT (add a second grid element)
    await page.getByLabel("Add grid element").click();

    // ASSERT
    await expect(columnCountStepper, "should reset stepper when being re-opened").toHaveValue("");

    // ACT
    await columnCountStepper.fill("2");
    await dialog.getByRole("button", { name: "Apply" }).click();
  });

  await test.step("should edit grid element", async () => {
    // ACT
    await page.getByLabel("Edit grid element 5").click();

    // ASSERT
    const dialog = page.getByRole("dialog", { name: "Column configuration" });
    await expect(dialog).toBeVisible();

    const columnCountStepper = dialog.getByLabel("Default number of columns");
    await expect(
      columnCountStepper,
      "should fill stepper with current grid element value",
    ).toHaveValue("2");

    // ACT
    await columnCountStepper.fill("4");
    await dialog.getByRole("button", { name: "Apply" }).click();

    await page.getByRole("document").click({ position: { x: 0, y: 0 } }); // reset mouse (needed for webkit screenshot)

    // ASSERT
    await expect(page).toHaveScreenshot("filled.png");
  });

  await test.step("should delete grid element", async () => {
    // ACT
    const element = page.getByLabel("Edit grid element 5");
    await element.click();

    const dialog = page.getByRole("dialog", { name: "Column configuration" });
    await dialog.getByRole("button", { name: "Delete" }).click();

    // ASSERT
    await expect(dialog).toBeHidden();
    await expect(element).toBeHidden();
  });

  await test.step("should show current grid values", async () => {
    // ASSERT
    await expect(page.getByText("Current breakpoint: xl")).toBeVisible();

    await expect(page.getByLabel("Margin", { exact: true })).toContainText("4rem");
    await expect(page.getByLabel("Columns", { exact: true })).toContainText("12");
    await expect(page.getByLabel("Gutter", { exact: true })).toContainText("2rem");

    // ACT
    await page.setViewportSize({ width: 800, height: 1080 });

    // ASSERT
    await expect(page.getByText("Current breakpoint: sm")).toBeVisible();

    await expect(page.getByLabel("Margin", { exact: true })).toContainText("2rem");
    await expect(page.getByLabel("Columns", { exact: true })).toContainText("8");
    await expect(page.getByLabel("Gutter", { exact: true })).toContainText("1.5rem");

    // clean up
    await page.setViewportSize(DEFAULT_VIEWPORT_SIZE);
  });

  await test.step("should support to configure the grid", async () => {
    // ARRANGE
    const maxWidthInput = page.getByRole("combobox", { name: "Maximum content width" });
    const columnCountInput = page.getByRole("combobox", { name: "Maximum column count" });
    const alignmentInput = page.getByRole("combobox", { name: "Grid alignment" });

    // ASSERT
    await expect(maxWidthInput).toHaveValue("Filled");
    await expect(columnCountInput).toHaveValue("12 columns");
    await expect(alignmentInput).toHaveValue("left");

    // ACT
    await maxWidthInput.click();
    await page.getByRole("option", { name: "1440px" }).click();
    await columnCountInput.click();
    await page.getByRole("option", { name: "16 columns" }).click();
    await alignmentInput.click();
    await page.getByRole("option", { name: "center" }).click();

    // ASSERT
    await expect(page).toHaveScreenshot("options-limited-width.png");
  });

  await test.step("should apply grid element correctly", async () => {
    // ACT
    await page.getByLabel("Add grid element").click();

    // ASSERT
    const dialog = page.getByRole("dialog", { name: "Column configuration" });
    await expect(dialog).toBeVisible();

    const columnCountStepper = dialog.getByLabel("Default number of columns");
    await expect(columnCountStepper, "should focus stepper when opening the dialog").toBeFocused();
    await expect(columnCountStepper).toHaveAttribute("min", "1");
    await expect(columnCountStepper).toHaveAttribute("max", "20");

    await expect(dialog).toHaveScreenshot("modal.png");

    const mdBreakpointStepper = dialog.getByLabel("Number of columns for breakpoint md");
    await expect(
      mdBreakpointStepper,
      "should disable breakpoint inputs when no default column count is set",
    ).toBeDisabled();

    // ACT
    await columnCountStepper.fill("2");
    await columnCountStepper.blur();

    // ASSERT
    await expect(mdBreakpointStepper).toBeEnabled();

    // ACT
    await mdBreakpointStepper.fill("1");
    await mdBreakpointStepper.blur();

    // ASSERT
    await expect(
      dialog.getByRole("checkbox", { name: "MD breakpoint" }),
      "should check breakpoint when value is entered",
    ).toBeChecked();

    // ACT
    await dialog.getByRole("checkbox", { name: "LG breakpoint" }).check();

    // ASSERT
    const lgBreakpointStepper = dialog.getByLabel("Number of columns for breakpoint lg");
    await expect(
      lgBreakpointStepper,
      "should fill default value when breakpoint is checked",
    ).toHaveValue("2");

    // ACT
    await lgBreakpointStepper.fill("4");

    // ASSERT
    await expect(dialog).toHaveScreenshot("modal-filled.png");

    // ACT
    await dialog.getByRole("button", { name: "Apply" }).click();

    // ASSERT
    await expect(dialog).toBeHidden();

    const element = page.getByLabel("Edit grid element 5");
    await expect(element).toContainClass(
      "onyx-grid-span-2 onyx-grid-md-span-1 onyx-grid-lg-span-4",
    );
  });
});

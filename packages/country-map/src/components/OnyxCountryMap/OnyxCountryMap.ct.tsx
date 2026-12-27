import type { Locator, Page } from "@playwright/test";
import { DENSITIES } from "sit-onyx";
import { expect, test } from "../../playwright/a11y.js";
import { executeMatrixScreenshotTest } from "../../playwright/screenshots.js";
import OnyxCountryMapItem from "../OnyxCountryMapItem/OnyxCountryMapItem.vue";
import { FIT, type Fit } from "./mapFit.fixture.js";
import MapHarness from "./MapHarness.ct.vue";
import OnyxCountryMap from "./OnyxCountryMap.vue";
import PolylabelHarness from "./PolylabelHarness.ct.vue";
import { MAP_SAMPLE_DATA, MAP_SAMPLE_DATA_SINGLE } from "./sampleData.js";
import ScopedHarness from "./ScopedHarness.ct.vue";
import TooltipHarness from "./TooltipHarness.ct.vue";

const SIZE = "width: 1000px; height: 800px; display: block;";
const THEME_VARIABLES = [
  "fill",
  "fill-hover",
  "fill-focus",
  "fill-selected",
  "fill-disabled",
  "stroke",
  "stroke-hover",
  "stroke-focus",
  "stroke-selected",
  "stroke-width",
  "stroke-width-focus",
  "focus-ring-color",
  "transition-duration",
  "cursor",
].map((name) => `--onyx-country-map-item-${name}`);

test.describe("OnyxCountryMap", () => {
  test("renders one path per visible country of the data", async ({ mount }) => {
    const component = await mount(MapHarness, { props: { mapStyle: SIZE } });

    const expected = Number(await component.getAttribute("data-visible-count"));
    expect(expected).toBe(7);
    await expect(
      component.locator("path.onyx-country-map-item__path[data-country-code]"),
    ).toHaveCount(expected);
  });

  test("draws the countries in slot order", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: { codes: ["IT", "DE", "FR"], mapStyle: SIZE },
    });

    const codes = await component
      .locator("path.onyx-country-map-item__path[data-country-code]")
      .evaluateAll((paths) => paths.map((path) => path.getAttribute("data-country-code")));
    expect(codes).toEqual(["IT", "DE", "FR"]);
  });

  test("has the onyx root classes, svg canvas and layer groups in order", async ({ mount }) => {
    const component = await mount(MapHarness, { props: { codes: ["DE"], mapStyle: SIZE } });

    await expect(component).toHaveClass(/\bonyx-component\b/);
    await expect(component).toHaveClass(/\bonyx-country-map\b/);
    const content = component.locator("svg.onyx-country-map__canvas > g.onyx-country-map__content");
    await expect(content.locator("> g")).toHaveCount(3);
    const classes = await content
      .locator("> g")
      .evaluateAll((groups) => groups.map((g) => g.getAttribute("class")));
    expect(classes).toEqual([
      "onyx-country-map__paths",
      "onyx-country-map__top",
      "onyx-country-map__overlays",
    ]);
    await expect(content.locator("> g.onyx-country-map__top")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    await expect(content.locator("> g.onyx-country-map__paths")).toHaveAttribute(
      "transform",
      "scale(10)",
    );
    await expect(content.locator("> g.onyx-country-map__top")).toHaveAttribute(
      "transform",
      "scale(10)",
    );
  });

  test("applies the density class of the map", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: { codes: ["DE"], density: "compact", mapStyle: SIZE },
    });

    await expect(component).toHaveClass(/\bonyx-density-compact\b/);
  });

  test("uses the default viewBox in scaled units", async ({ mount }) => {
    const component = await mount(MapHarness, { props: { codes: ["DE"], mapStyle: SIZE } });

    const svg = component.locator("svg.onyx-country-map__canvas");
    await expect(svg).toHaveAttribute("viewBox", "0 0 10093.4 6656");
    await expect(svg).toHaveAttribute("preserveAspectRatio", "xMidYMid meet");
  });

  test("multiplies a custom viewBox by ten", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: { codes: ["DE"], viewBox: "10 20 30 40.5", mapStyle: SIZE },
    });

    await expect(component.locator("svg.onyx-country-map__canvas")).toHaveAttribute(
      "viewBox",
      "100 200 300 405",
    );
  });

  test("a variable on the map paints every country", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: {
        codes: ["IT", "DE"],
        mapStyle: `${SIZE} --onyx-country-map-item-fill: rgb(255, 0, 0);`,
      },
    });

    for (const path of await component.locator("path.onyx-country-map-item__path").all()) {
      await expect(path).toHaveCSS("fill", "rgb(255, 0, 0)");
    }
  });

  test("declares no custom property on its root", async ({ mount }) => {
    const component = await mount(MapHarness, { props: { codes: ["DE"], mapStyle: SIZE } });

    const values = await component.evaluate(
      (el, names) => names.map((name) => getComputedStyle(el).getPropertyValue(name).trim()),
      THEME_VARIABLES,
    );
    expect(values).toEqual(THEME_VARIABLES.map(() => ""));
  });

  test("falls back to the default viewBox when the viewBox is invalid (F7)", async ({ mount }) => {
    for (const viewBox of ["abc", "", "1 2 3", "0 0 0 10", "0 0 10 -5"]) {
      const component = await mount(MapHarness, {
        props: { codes: ["DE"], viewBox, mapStyle: SIZE },
      });

      await expect(component.locator("svg.onyx-country-map__canvas"), viewBox).toHaveAttribute(
        "viewBox",
        "0 0 10093.4 6656",
      );
      await component.unmount();
    }
  });
});

test.describe("OnyxCountryMap hover and focus", () => {
  const CODES = ["DE", "FR", "IT"];
  const path = (component: Locator, code: string) =>
    component.locator(`path[data-country-code="${code}"]`);
  const top = (component: Locator) => component.locator("g.onyx-country-map__top");
  const copies = (component: Locator) =>
    top(component).locator("path.onyx-country-map-item__outline");
  const box = (locator: Locator) =>
    locator.evaluate((el) => (el as SVGGraphicsElement).getBoundingClientRect().toJSON());

  test("with withFocus the countries are buttons in the tab order", async ({ mount, page }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withFocus: true, mapStyle: SIZE },
    });

    for (const code of CODES) {
      await expect(path(component, code)).toHaveAttribute("role", "button");
      await expect(path(component, code)).toHaveAttribute("tabindex", "0");
    }
    for (const code of CODES) {
      await page.keyboard.press("Tab");
      await expect(path(component, code)).toHaveClass(/\bonyx-country-map-item__path--focused\b/);
      await expect(path(component, code)).toBeFocused();
    }
  });

  test("without withFocus the countries stay images and nothing is focusable", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withHover: true, mapStyle: SIZE },
    });

    await expect(path(component, "DE")).toHaveAttribute("role", "img");
    await expect(path(component, "DE")).toHaveAttribute("tabindex", "-1");
    await page.keyboard.press("Tab");
    await expect(component.locator(".onyx-country-map-item__path--focused")).toHaveCount(0);
  });

  test("hovering another country keeps the focus and both get an outline copy", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withHover: true, withFocus: true, mapStyle: SIZE },
    });

    await page.keyboard.press("Tab");
    await expect(path(component, "DE")).toBeFocused();
    await path(component, "FR").hover();

    await expect(path(component, "DE")).toBeFocused();
    await expect(path(component, "DE")).toHaveClass(/\bonyx-country-map-item__path--focused\b/);
    await expect(path(component, "FR")).toHaveClass(/\bonyx-country-map-item__path--hovered\b/);
    await expect(copies(component)).toHaveCount(2);

    const originalOrder = await component
      .locator("path.onyx-country-map-item__path")
      .evaluateAll((paths) => paths.map((p) => p.getAttribute("data-country-code")));
    expect(originalOrder).toEqual(CODES);
  });

  test("the outline copy is aligned, inert and carries no identity", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withHover: true, mapStyle: SIZE },
    });

    await path(component, "DE").hover();
    const copy = copies(component);
    await expect(copy).toHaveCount(1);

    const original = await box(path(component, "DE"));
    const outline = await box(copy);
    for (const key of ["x", "y", "width", "height"] as const) {
      expect(Math.abs(original[key] - outline[key])).toBeLessThanOrEqual(1);
    }
    await expect(copy).toHaveCSS("fill", "none");
    await expect(copy).toHaveCSS("pointer-events", "none");
    for (const attribute of ["role", "tabindex", "data-country-code", "aria-label"]) {
      await expect(copy).not.toHaveAttribute(attribute, /.*/);
    }
  });

  test("the copy shows the focus ring after Tab but not after a mouse click", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withFocus: true, mapStyle: SIZE },
    });

    await page.keyboard.press("Tab");
    const copy = copies(component);
    await expect(copy).toHaveClass(/\bonyx-country-map-item__outline--focus-visible\b/);
    const ring = Number.parseFloat(await copy.evaluate((el) => getComputedStyle(el).strokeWidth));
    const resting = Number.parseFloat(
      await path(component, "DE").evaluate((el) => getComputedStyle(el).strokeWidth),
    );
    expect(ring).toBeGreaterThan(0);
    expect(ring).not.toBe(resting);

    await page.mouse.move(0, 0);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(copies(component)).toHaveCount(0);

    await path(component, "FR").click();
    await expect(path(component, "FR")).toBeFocused();
    await expect(copies(component)).toHaveCount(1);
    await expect(copies(component)).not.toHaveClass(
      /onyx-country-map-item__outline--focus-visible/,
    );
  });

  test("a stroke variable set by style on the country reaches the copy (D24)", async ({
    mount,
  }) => {
    const component = await mount(MapHarness, {
      props: {
        codes: CODES,
        withHover: true,
        countryStyle: { DE: "--onyx-country-map-item-stroke-hover: rgb(255, 0, 0)" },
        mapStyle: SIZE,
      },
    });

    await path(component, "DE").hover();
    await expect(copies(component)).toHaveCSS("stroke", "rgb(255, 0, 0)");
    await expect(path(component, "DE")).toHaveCSS("stroke", "rgb(255, 0, 0)");
  });

  test("a country with an own fill takes the hover fill and gets its fill back after leave (D9)", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: {
        codes: CODES,
        withHover: true,
        countryStyle: { DE: "--onyx-country-map-item-fill: rgb(255, 0, 0)" },
        mapStyle: `${SIZE} --onyx-country-map-item-fill-hover: rgb(0, 0, 255); --onyx-country-map-item-transition-duration: 0s;`,
      },
    });

    await expect(path(component, "DE")).toHaveCSS("fill", "rgb(255, 0, 0)");
    await path(component, "DE").hover();
    await expect(path(component, "DE")).toHaveCSS("fill", "rgb(0, 0, 255)");
    await page.mouse.move(0, 0);
    await expect(path(component, "DE")).toHaveCSS("fill", "rgb(255, 0, 0)");
  });

  test("the copy disappears when the state ends", async ({ mount, page }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withHover: true, mapStyle: SIZE },
    });

    await path(component, "DE").hover();
    await expect(copies(component)).toHaveCount(1);
    await page.mouse.move(0, 0);
    await expect(copies(component)).toHaveCount(0);
    await expect(path(component, "DE")).not.toHaveClass(/onyx-country-map-item__path--hovered/);
  });

  test("hoverCountry emits the hovered code", async ({ mount }) => {
    const emitted: string[] = [];
    const component = await mount(MapHarness, {
      props: { codes: CODES, withHover: true, mapStyle: SIZE },
      on: { hoverCountry: (code: string) => emitted.push(code) },
    });

    await path(component, "DE").hover();
    await expect.poll(() => emitted).toEqual(["DE"]);
  });

  test("hoverCountry emits the code of a country that gets the keyboard focus", async ({
    mount,
    page,
  }) => {
    const emitted: string[] = [];
    await mount(MapHarness, {
      props: { codes: CODES, withFocus: true, mapStyle: SIZE },
      on: { hoverCountry: (code: string) => emitted.push(code) },
    });

    await page.keyboard.press("Tab");
    await expect.poll(() => emitted).toEqual(["DE"]);
  });

  test("without withHover and withFocus nothing happens", async ({ mount, page }) => {
    const emitted: string[] = [];
    const component = await mount(MapHarness, {
      props: { codes: CODES, mapStyle: SIZE },
      on: { hoverCountry: (code: string) => emitted.push(code) },
    });

    await path(component, "DE").hover();
    await page.keyboard.press("Tab");
    await expect(copies(component)).toHaveCount(0);
    await expect(
      component.locator(
        ".onyx-country-map-item__path--hovered, .onyx-country-map-item__path--focused",
      ),
    ).toHaveCount(0);
    expect(emitted).toEqual([]);
  });

  test("removing the hovered country clears the state without error", async ({ mount, page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const component = await mount(MapHarness, {
      props: { codes: CODES, withHover: true, mapStyle: SIZE },
    });

    await path(component, "DE").hover();
    await expect(copies(component)).toHaveCount(1);
    await component.update({ props: { codes: ["FR", "IT"] } });

    await expect(path(component, "DE")).toHaveCount(0);
    await expect(copies(component)).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test("scoped caller CSS reaches the original path but not the copy (D24)", async ({ mount }) => {
    const component = await mount(ScopedHarness);

    await expect(path(component, "DE")).toHaveCSS("fill", "rgb(0, 128, 0)");
    await path(component, "DE").hover();
    const copy = copies(component);
    await expect(copy).toHaveCount(1);
    const value = await copy.evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--onyx-country-map-item-fill"),
    );
    expect(value.trim()).toBe("");
    const own = await path(component, "DE").evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--onyx-country-map-item-fill"),
    );
    expect(own.trim()).toBe("rgb(0, 128, 0)");
  });
});

test.describe("OnyxCountryMap selection", () => {
  const CODES = ["DE", "FR", "IT"];
  const path = (component: Locator, code: string) =>
    component.locator(`path[data-country-code="${code}"]`);
  const copies = (component: Locator) =>
    component.locator("g.onyx-country-map__top path.onyx-country-map-item__outline");

  test("withSelection alone makes the countries buttons; Tab, Enter select and the focus stays (AC-3, D25)", async ({
    mount,
    page,
  }) => {
    const emitted: string[][] = [];
    const component = await mount(MapHarness, {
      props: { codes: CODES, withSelection: true, mapStyle: SIZE },
      on: { "update:modelValue": (value: string[]) => emitted.push(value) },
    });

    await expect(path(component, "DE")).toHaveAttribute("role", "button");
    await expect(path(component, "DE")).toHaveAttribute("tabindex", "0");
    await page.keyboard.press("Tab");
    await expect(path(component, "DE")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect.poll(() => emitted).toEqual([["DE"]]);
    await expect(path(component, "DE")).toBeFocused();
  });

  test("Space selects and the focus stays", async ({ mount, page }) => {
    const emitted: string[][] = [];
    const component = await mount(MapHarness, {
      props: { codes: CODES, withSelection: true, mapStyle: SIZE },
      on: { "update:modelValue": (value: string[]) => emitted.push(value) },
    });

    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    await expect.poll(() => emitted).toEqual([["DE"]]);
    await expect(path(component, "DE")).toBeFocused();
  });

  test("the default maxSelections is 1, maxSelections 2 keeps two", async ({ mount }) => {
    const single: string[][] = [];
    const first = await mount(MapHarness, {
      props: { codes: CODES, withSelection: true, mapStyle: SIZE },
      on: { "update:modelValue": (value: string[]) => single.push(value) },
    });
    await path(first, "DE").click();
    await path(first, "FR").click();
    await expect.poll(() => single.at(-1)).toEqual(["FR"]);
    await expect(path(first, "FR")).toHaveAttribute("aria-pressed", "true");
    await expect(path(first, "DE")).toHaveAttribute("aria-pressed", "false");
    await first.unmount();

    const double: string[][] = [];
    const second = await mount(MapHarness, {
      props: { codes: CODES, withSelection: true, maxSelections: 2, mapStyle: SIZE },
      on: { "update:modelValue": (value: string[]) => double.push(value) },
    });
    await path(second, "DE").click();
    await path(second, "FR").click();
    await expect.poll(() => double.at(-1)).toEqual(["DE", "FR"]);
  });

  test("clicking a selected country toggles it off", async ({ mount }) => {
    const emitted: string[][] = [];
    const component = await mount(MapHarness, {
      props: { codes: CODES, withSelection: true, mapStyle: SIZE },
      on: { "update:modelValue": (value: string[]) => emitted.push(value) },
    });

    await path(component, "DE").click();
    await path(component, "DE").click();
    await expect.poll(() => emitted).toEqual([["DE"], []]);
    await expect(path(component, "DE")).toHaveAttribute("aria-pressed", "false");
  });

  test("a bound modelValue wins over the internal state", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withSelection: true, modelValue: ["IT"], mapStyle: SIZE },
    });

    await expect(path(component, "IT")).toHaveAttribute("aria-pressed", "true");
    await path(component, "DE").click();
    await expect(path(component, "IT")).toHaveAttribute("aria-pressed", "true");
    await expect(path(component, "DE")).toHaveAttribute("aria-pressed", "false");

    await component.update({ props: { modelValue: ["FR"] } });
    await expect(path(component, "FR")).toHaveAttribute("aria-pressed", "true");
    await expect(path(component, "IT")).toHaveAttribute("aria-pressed", "false");
  });

  test("aria-pressed exists only with withSelection and clicks change nothing without it", async ({
    mount,
  }) => {
    const emitted: string[][] = [];
    const component = await mount(MapHarness, {
      props: { codes: CODES, withHover: true, mapStyle: SIZE },
      on: { "update:modelValue": (value: string[]) => emitted.push(value) },
    });

    await expect(path(component, "DE")).not.toHaveAttribute("aria-pressed", /.*/);
    await path(component, "DE").click();
    await expect(path(component, "DE")).not.toHaveClass(/onyx-country-map-item__path--selected/);
    expect(emitted).toEqual([]);
  });

  test("a selected country has an outline copy above its neighbours", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withSelection: true, modelValue: ["DE"], mapStyle: SIZE },
    });

    await expect(path(component, "DE")).toHaveClass(/\bonyx-country-map-item__path--selected\b/);
    await expect(copies(component)).toHaveCount(1);
    await expect(copies(component)).toHaveClass(/\bonyx-country-map-item__outline--selected\b/);
  });

  test("the selected fill comes from the map and DE can override it by style (AC-6)", async ({
    mount,
  }) => {
    const component = await mount(MapHarness, {
      props: {
        codes: CODES,
        withSelection: true,
        modelValue: ["DE", "FR"],
        maxSelections: 2,
        countryStyle: { DE: "--onyx-country-map-item-fill-selected: rgb(0, 255, 0)" },
        mapStyle: `${SIZE} --onyx-country-map-item-fill-selected: rgb(255, 0, 0); --onyx-country-map-item-transition-duration: 0s;`,
      },
    });

    await expect(path(component, "FR")).toHaveCSS("fill", "rgb(255, 0, 0)");
    await expect(path(component, "DE")).toHaveCSS("fill", "rgb(0, 255, 0)");
  });

  test("a disabled country is neither selectable nor focusable and emits no click", async ({
    mount,
    page,
  }) => {
    const emitted: string[][] = [];
    const clicks: { code: string; type: string }[] = [];
    const component = await mount(MapHarness, {
      props: {
        codes: CODES,
        withSelection: true,
        withHover: true,
        withFocus: true,
        disabledCodes: ["DE"],
        mapStyle: SIZE,
      },
      on: {
        "update:modelValue": (value: string[]) => emitted.push(value),
        countryClick: (value: { code: string; type: string }) => clicks.push(value),
      },
    });

    const de = path(component, "DE");
    await expect(de).toHaveAttribute("aria-disabled", "true");
    await expect(de).toHaveAttribute("tabindex", "-1");
    await de.click({ force: true });
    await expect(de).not.toHaveClass(/--hovered/);
    await expect(de).not.toHaveClass(/--selected/);
    await page.keyboard.press("Tab");
    await expect(path(component, "FR")).toBeFocused();
    expect(emitted).toEqual([]);
    expect(clicks).toEqual([]);
  });

  test("click emits the MouseEvent for a mouse click and the KeyboardEvent for Enter", async ({
    mount,
    page,
  }) => {
    const clicks: { code: string; type: string }[] = [];
    const component = await mount(MapHarness, {
      props: { codes: CODES, withFocus: true, mapStyle: SIZE },
      on: { countryClick: (value: { code: string; type: string }) => clicks.push(value) },
    });

    await path(component, "FR").click();
    await page.keyboard.press("Enter");
    await expect
      .poll(() => clicks)
      .toEqual([
        { code: "FR", type: "click" },
        { code: "FR", type: "keydown" },
      ]);
  });
});

test.describe("OnyxCountryMap tooltip", () => {
  const CODES = ["DE", "FR", "IT"];
  const path = (component: Locator, code: string) =>
    component.locator(`path[data-country-code="${code}"]`);
  const tooltip = (page: Page) => page.locator('div[role="tooltip"]');

  test("the map tooltip receives the code and shows at the pointer plus the offset", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: {
        codes: CODES,
        withHover: true,
        mapTooltip: true,
        tooltipOffset: { x: 10, y: 20 },
        mapStyle: SIZE,
      },
    });

    const fr = path(component, "FR");
    const bounds = (await fr.boundingBox())!;
    const x = bounds.x + bounds.width / 2;
    const y = bounds.y + bounds.height / 2;
    await page.mouse.move(x, y);
    await expect(page.getByTestId("map-tooltip")).toHaveText("map FR");
    const rect = (await tooltip(page).boundingBox())!;
    expect(Math.abs(rect.x - (x + 10))).toBeLessThanOrEqual(1);
    expect(Math.abs(rect.y - (y + 20))).toBeLessThanOrEqual(1);

    await page.mouse.move(x + 5, y + 3);
    await expect
      .poll(async () => Math.abs((await tooltip(page).boundingBox())!.x - (x + 5 + 10)))
      .toBeLessThanOrEqual(1);
  });

  test("the default offset is zero and the tooltip closes on mouseleave", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withHover: true, mapTooltip: true, mapStyle: SIZE },
    });

    const bounds = (await path(component, "FR").boundingBox())!;
    const x = bounds.x + bounds.width / 2;
    const y = bounds.y + bounds.height / 2;
    await page.mouse.move(x, y);
    const rect = (await tooltip(page).boundingBox())!;
    expect(Math.abs(rect.x - x)).toBeLessThanOrEqual(1);
    expect(Math.abs(rect.y - y)).toBeLessThanOrEqual(1);

    await page.mouse.move(0, 0);
    await expect(tooltip(page)).toHaveCount(0);
  });

  test("the tooltip element is XHTML, visible and outside the svg", async ({ mount, page }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withHover: true, mapTooltip: true, mapStyle: SIZE },
    });

    await path(component, "FR").hover();
    const element = tooltip(page);
    await expect(element).toHaveCount(1);
    expect(await element.evaluate((el) => el.namespaceURI)).toBe("http://www.w3.org/1999/xhtml");
    const rect = (await element.boundingBox())!;
    expect(rect.width).toBeGreaterThan(0);
    expect(rect.height).toBeGreaterThan(0);
    await expect(element).toHaveCSS("pointer-events", "none");
    expect(await element.evaluate((el) => el.closest("svg"))).toBeNull();
  });

  test("the own tooltip of a country wins over the map tooltip (AC-11)", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: {
        codes: CODES,
        withHover: true,
        mapTooltip: true,
        ownTooltipCodes: ["DE"],
        mapStyle: SIZE,
      },
    });

    await path(component, "DE").hover();
    await expect(page.getByTestId("own-tooltip")).toHaveText("own DE");
    await expect(page.getByTestId("map-tooltip")).toHaveCount(0);
    await expect(tooltip(page)).toHaveCount(1);

    await path(component, "FR").hover();
    await expect(page.getByTestId("map-tooltip")).toHaveText("map FR");
    await expect(page.getByTestId("own-tooltip")).toHaveCount(0);
    await expect(tooltip(page)).toHaveCount(1);
  });

  test("a country without any tooltip slot shows no tooltip element", async ({ mount, page }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withHover: true, withFocus: true, mapStyle: SIZE },
    });

    await path(component, "DE").hover();
    await page.keyboard.press("Tab");
    await expect(path(component, "DE")).toBeFocused();
    await expect(tooltip(page)).toHaveCount(0);
    await expect(path(component, "DE")).not.toHaveAttribute("aria-describedby", /.*/);
  });

  test("keyboard focus shows the tooltip next to the country; Esc and blur close it", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: { codes: CODES, withSelection: true, mapTooltip: true, mapStyle: SIZE },
    });

    await page.keyboard.press("Tab");
    const de = path(component, "DE");
    await expect(de).toBeFocused();
    const element = tooltip(page);
    await expect(element).toHaveCount(1);
    const id = await element.evaluate((el) => el.id);
    expect(id).toBeTruthy();
    await expect(de).toHaveAttribute("aria-describedby", id);

    const country = (await de.boundingBox())!;
    const rect = (await element.boundingBox())!;
    expect(rect.x).toBeGreaterThan(0);
    expect(rect.y).toBeGreaterThan(0);
    expect(rect.x).toBeGreaterThanOrEqual(country.x - 1);
    expect(rect.x).toBeLessThanOrEqual(country.x + country.width + 1);
    expect(Math.abs(rect.y - (country.y + country.height))).toBeLessThanOrEqual(10);

    await page.keyboard.press("Escape");
    await expect(element).toHaveCount(0);
    await expect(de).not.toHaveAttribute("aria-describedby", /.*/);
    await expect(de).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(path(component, "FR")).toBeFocused();
    await expect(element).toHaveCount(1);
    await page.locator("body").click({ position: { x: 1, y: 1 } });
    await expect(element).toHaveCount(0);
  });

  test("the tooltip returns to the focused country after the pointer leaves another one (F1)", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: {
        codes: CODES,
        withSelection: true,
        withHover: true,
        mapTooltip: true,
        mapStyle: SIZE,
      },
    });

    await page.keyboard.press("Tab");
    const de = path(component, "DE");
    await expect(de).toBeFocused();
    await expect(page.getByTestId("map-tooltip")).toHaveText("map DE");

    await path(component, "FR").hover();
    await expect(page.getByTestId("map-tooltip")).toHaveText("map FR");
    await page.mouse.move(0, 0);

    await expect(page.getByTestId("map-tooltip")).toHaveText("map DE");
    const id = await tooltip(page).evaluate((el) => el.id);
    await expect(de).toHaveAttribute("aria-describedby", id);
    await expect(path(component, "FR")).not.toHaveAttribute("aria-describedby", /.*/);
  });

  test("the tooltip stays closed after Escape when the pointer leaves another country, and returns on refocus", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: {
        codes: CODES,
        withSelection: true,
        withHover: true,
        mapTooltip: true,
        mapStyle: SIZE,
      },
    });

    await page.keyboard.press("Tab");
    const de = path(component, "DE");
    await expect(de).toBeFocused();
    await expect(page.getByTestId("map-tooltip")).toHaveText("map DE");

    await page.keyboard.press("Escape");
    await expect(tooltip(page)).toHaveCount(0);
    await expect(de).not.toHaveAttribute("aria-describedby", /.*/);

    await path(component, "FR").hover();
    await expect(page.getByTestId("map-tooltip")).toHaveText("map FR");
    await page.mouse.move(0, 0);
    await expect(tooltip(page)).toHaveCount(0);
    await expect(de).not.toHaveAttribute("aria-describedby", /.*/);

    await de.blur();
    await de.focus();
    await expect(page.getByTestId("map-tooltip")).toHaveText("map DE");
  });

  test("the tooltip stays on focus plus hover of the same country and closes on a hover-only leave", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: {
        codes: CODES,
        withSelection: true,
        withHover: true,
        mapTooltip: true,
        mapStyle: SIZE,
      },
    });

    await page.keyboard.press("Tab");
    await expect(path(component, "DE")).toBeFocused();
    await path(component, "DE").hover();
    await page.mouse.move(0, 0);
    await expect(page.getByTestId("map-tooltip")).toHaveText("map DE");

    await page.locator("body").click({ position: { x: 1, y: 1 } });
    await expect(tooltip(page)).toHaveCount(0);
    await path(component, "FR").hover();
    await expect(tooltip(page)).toHaveCount(1);
    await page.mouse.move(0, 0);
    await expect(tooltip(page)).toHaveCount(0);
  });

  test("removing the focused country closes the tooltip without error", async ({ mount, page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const component = await mount(MapHarness, {
      props: { codes: CODES, withSelection: true, mapTooltip: true, mapStyle: SIZE },
    });

    await page.keyboard.press("Tab");
    await expect(tooltip(page)).toHaveCount(1);
    await component.update({ props: { codes: ["FR", "IT"] } });

    await expect(path(component, "DE")).toHaveCount(0);
    await expect(tooltip(page)).toHaveCount(0);
    expect(errors).toEqual([]);
  });
});

test.describe("OnyxCountryMap autoFit", () => {
  const TRANSFORM_PATTERN = /^translate\((-?[\d.e+-]+),(-?[\d.e+-]+)\) scale\(([\d.e+-]+)\)$/;
  const fitProps = { mapStyle: SIZE, autoFit: true };
  const content = (component: Locator) => component.locator("g.onyx-country-map__content");

  const parseTransform = (attribute: string | null): Fit | null => {
    const match = attribute?.match(TRANSFORM_PATTERN);
    return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : null;
  };

  const expectFit = async (group: Locator, expected: Fit) => {
    await expect(async () => {
      const actual = parseTransform(await group.getAttribute("transform"));
      if (!actual) throw new Error("transform attribute is missing or invalid");
      expected.forEach((value, index) =>
        expect(Math.abs(actual[index]! - value) / Math.abs(value)).toBeLessThan(1e-5),
      );
    }).toPass();
  };

  const waitForAnimationFrames = (page: Page) =>
    page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );

  test("fits the included countries (AC-7)", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: { ...fitProps, codes: ["DE", "FR"], autoFitInclude: ["DE", "FR"] },
    });

    await expectFit(content(component), FIT.deFr!);
  });

  test("fits all countries by default align center", async ({ mount }) => {
    const component = await mount(MapHarness, { props: { ...fitProps, codes: ["DE", "FR"] } });

    await expectFit(content(component), FIT.deFr!);
  });

  test("aligns the fit to the left", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: {
        ...fitProps,
        codes: ["DE", "FR"],
        autoFitInclude: ["DE", "FR"],
        autoFitAlign: "left",
      },
    });

    await expectFit(content(component), FIT.deFrAlignLeft!);
  });

  test("skips countries smaller than autoFitMinimumBBSize", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: {
        ...fitProps,
        codes: ["DE", "MT"],
        autoFitInclude: ["DE", "MT"],
        autoFitMinimumBBSize: 5,
      },
    });

    await expectFit(content(component), FIT.deMtMinimumBBSize!);
  });

  test("skips countries listed in autoFitIgnore", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: { ...fitProps, codes: ["DE", "FR", "IT"], autoFitIgnore: ["IT"] },
    });

    await expectFit(content(component), FIT.deFrIgnoringIt!);
  });

  test("fits again when autoFitInclude changes", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: { ...fitProps, codes: ["DE", "FR"], autoFitInclude: ["DE"] },
    });
    const group = content(component);

    await expectFit(group, FIT.de!);
    await component.update({ props: { autoFitInclude: ["FR"] } });
    await expectFit(group, FIT.fr!);
  });

  test("removes the transform when autoFit is turned off", async ({ mount }) => {
    const component = await mount(MapHarness, { props: { ...fitProps, codes: ["DE"] } });
    const group = content(component);

    await expectFit(group, FIT.de!);
    await component.update({ props: { autoFit: false } });
    await expect(group).not.toHaveAttribute("transform", /.*/);
  });

  test("fits again when the country list changes", async ({ mount }) => {
    const component = await mount(MapHarness, { props: { ...fitProps, codes: ["DE"] } });
    const group = content(component);

    await expectFit(group, FIT.de!);
    await component.update({ props: { codes: ["DE", "FR"] } });
    await expectFit(group, FIT.deFr!);
  });

  test("fits again when one country is swapped for another in the same tick", async ({ mount }) => {
    const component = await mount(MapHarness, { props: { ...fitProps, codes: ["DE"] } });
    const group = content(component);

    await expectFit(group, FIT.de!);
    await component.update({ props: { codes: ["FR"] } });
    await expectFit(group, FIT.fr!);
  });

  test("a re-keyed country keeps its registration and later fits still apply (F2)", async ({
    mount,
  }) => {
    const component = await mount(MapHarness, {
      props: { ...fitProps, codes: ["DE", "FR"], autoFitInclude: ["DE"] },
    });
    const group = content(component);
    await expectFit(group, FIT.de!);

    await component.update({ props: { keyVersion: 1 } });
    await expectFit(group, FIT.de!);
    await component.update({ props: { autoFitInclude: ["FR"] } });
    await expectFit(group, FIT.fr!);
    await component.update({ props: { keyVersion: 2, autoFitInclude: ["DE"] } });
    await expectFit(group, FIT.de!);
  });

  test("without autoFit there is no transform", async ({ mount, page }) => {
    const component = await mount(MapHarness, { props: { codes: ["DE", "FR"], mapStyle: SIZE } });

    await waitForAnimationFrames(page);
    await expect(content(component)).not.toHaveAttribute("transform");
  });

  test.describe("nothing to fit (BR-2)", () => {
    test("a matching include does get a transform (positive control)", async ({ mount }) => {
      const component = await mount(MapHarness, {
        props: { ...fitProps, codes: ["DE", "FR"], autoFitInclude: ["DE"] },
      });

      await expect(content(component)).toHaveAttribute("transform", TRANSFORM_PATTERN);
    });

    test("no transform when no country matches", async ({ mount, page }) => {
      const component = await mount(MapHarness, {
        props: { ...fitProps, codes: ["DE", "FR"], autoFitInclude: ["XX"] },
      });

      await waitForAnimationFrames(page);
      await expect(content(component)).not.toHaveAttribute("transform");
    });

    test("no transform when no country passes autoFitMinimumBBSize", async ({ mount, page }) => {
      const component = await mount(MapHarness, {
        props: {
          ...fitProps,
          codes: ["DE", "MT"],
          autoFitInclude: ["MT"],
          autoFitMinimumBBSize: 5,
        },
      });

      await expect(component.locator('path[data-country-code="MT"]')).toHaveCount(1);
      await waitForAnimationFrames(page);
      await expect(content(component)).not.toHaveAttribute("transform");
    });

    test("no transform without countries", async ({ mount, page }) => {
      const component = await mount(MapHarness, { props: { ...fitProps, codes: [] } });

      await waitForAnimationFrames(page);
      await expect(content(component)).not.toHaveAttribute("transform");
    });

    test("keeps the earlier transform when all countries are removed", async ({ mount, page }) => {
      const component = await mount(MapHarness, { props: { ...fitProps, codes: ["DE", "FR"] } });
      const group = content(component);

      await expectFit(group, FIT.deFr!);
      await component.update({ props: { codes: [] } });
      await waitForAnimationFrames(page);

      await expectFit(group, FIT.deFr!);
    });

    test("keeps the earlier transform when autoFitInclude matches nothing", async ({
      mount,
      page,
    }) => {
      const component = await mount(MapHarness, { props: { ...fitProps, codes: ["DE", "FR"] } });
      const group = content(component);

      await expectFit(group, FIT.deFr!);
      await component.update({ props: { autoFitInclude: ["XX"] } });
      await waitForAnimationFrames(page);

      await expectFit(group, FIT.deFr!);
    });
  });

  test("the tooltip closes on a fit", async ({ mount, page }) => {
    const component = await mount(MapHarness, {
      props: { ...fitProps, codes: ["DE", "FR"], withHover: true, mapTooltip: true },
    });
    await expect(content(component)).toHaveAttribute("transform", TRANSFORM_PATTERN);

    await component.locator('path[data-country-code="DE"]').hover();
    const tooltip = page.getByTestId("map-tooltip");
    await expect(tooltip).toBeVisible();

    await component.update({ props: { autoFitInclude: ["DE"] } });

    await expect(tooltip).toBeHidden();
  });

  test("an equal autoFitInclude array keeps the tooltip open", async ({ mount, page }) => {
    const component = await mount(MapHarness, {
      props: {
        ...fitProps,
        codes: ["DE", "FR"],
        autoFitInclude: ["DE"],
        withHover: true,
        mapTooltip: true,
      },
    });
    await expect(content(component)).toHaveAttribute("transform", TRANSFORM_PATTERN);

    await component.locator('path[data-country-code="DE"]').hover();
    const tooltip = page.getByTestId("map-tooltip");
    await expect(tooltip).toBeVisible();

    await component.update({ props: { autoFitInclude: ["DE"] } });
    await waitForAnimationFrames(page);

    await expect(tooltip).toBeVisible();
  });

  test("fits again when the viewBox changes", async ({ mount }) => {
    const component = await mount(MapHarness, { props: { ...fitProps, codes: ["DE"] } });
    const group = content(component);
    await expect(group).toHaveAttribute("transform", TRANSFORM_PATTERN);
    const before = await group.getAttribute("transform");

    await component.update({ props: { viewBox: "100 50 1009.34 665.6" } });

    await expect(async () => {
      const after = await group.evaluate((el) => el.getAttribute("transform"));
      expect(after).toMatch(TRANSFORM_PATTERN);
      expect(after).not.toBe(before);
    }).toPass();
  });

  test("a selected country does not change the fit", async ({ mount, page }) => {
    const component = await mount(MapHarness, {
      props: { ...fitProps, codes: ["DE", "FR"], withSelection: true, modelValue: ["DE"] },
    });

    await expect(
      component.locator("g.onyx-country-map__top path.onyx-country-map-item__outline"),
    ).toHaveCount(1);
    await waitForAnimationFrames(page);
    await expectFit(content(component), FIT.deFr!);
  });

  test("centres the fit in the frame of a viewBox with an offset (D20)", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: {
        ...fitProps,
        codes: ["DE", "FR"],
        autoFitInclude: ["DE"],
        viewBox: "100 50 1009.34 665.6",
      },
    });

    await expect(content(component)).toHaveAttribute("transform", TRANSFORM_PATTERN);
    await expect(async () => {
      const svg = (await component.locator("svg.onyx-country-map__canvas").boundingBox())!;
      const de = (await component.locator('path[data-country-code="DE"]').boundingBox())!;
      expect(Math.abs(de.x + de.width / 2 - (svg.x + svg.width / 2))).toBeLessThanOrEqual(1);
      expect(Math.abs(de.y + de.height / 2 - (svg.y + svg.height / 2))).toBeLessThanOrEqual(1);
    }).toPass();
  });
});

const SCREENSHOT_CODES = ["DE", "FR", "IT"];

const SCREENSHOT_STYLE = "width: 20rem; height: 16rem;";

for (const type of ["default", "selected"] as const) {
  test.describe(`Screenshot tests (${type})`, () => {
    executeMatrixScreenshotTest({
      name: `Map (${type})`,
      columns: DENSITIES,
      rows: ["default", "hover", "focus-visible", "disabled"],
      component: (column, row) => (
        <OnyxCountryMap
          density={column}
          style={SCREENSHOT_STYLE}
          withHover
          withFocus
          withSelection
          autoFit
          modelValue={type === "selected" ? ["DE"] : []}
        >
          {SCREENSHOT_CODES.map((code) => (
            <OnyxCountryMapItem
              key={code}
              code={code}
              path={MAP_SAMPLE_DATA[code]!.path}
              disabled={row === "disabled" && code === "DE"}
            />
          ))}
        </OnyxCountryMap>
      ),
      hooks: {
        beforeEach: async (component, page, column, row) => {
          if (row === "hover") await component.getByRole("button", { name: "DE" }).hover();
          if (row === "focus-visible") await page.keyboard.press("Tab");
        },
      },
    });
  });
}

test.describe("Screenshot tests (theme variables)", () => {
  executeMatrixScreenshotTest({
    name: "Map (theme variables)",
    columns: ["default", "custom"],
    rows: ["default", "hover"],
    component: (column) => (
      <OnyxCountryMap
        style={`${SCREENSHOT_STYLE}${
          column === "custom"
            ? "--onyx-country-map-item-fill: #cfe8ea; --onyx-country-map-item-fill-hover: #00adba; --onyx-country-map-item-stroke: #018da0;"
            : ""
        }`}
        withHover
        autoFit
      >
        {SCREENSHOT_CODES.map((code) => (
          <OnyxCountryMapItem key={code} code={code} path={MAP_SAMPLE_DATA[code]!.path} />
        ))}
      </OnyxCountryMap>
    ),
    hooks: {
      beforeEach: async (component, page, column, row) => {
        if (row === "hover") await component.locator("path[data-country-code='DE']").hover();
      },
    },
  });
});

test.describe("Screenshot tests (selection)", () => {
  executeMatrixScreenshotTest({
    name: "Map (selection)",
    columns: ["single", "multiple"],
    rows: ["default", "hover-selected", "focus-visible"],
    component: (column) => (
      <OnyxCountryMap
        style={SCREENSHOT_STYLE}
        withHover
        withFocus
        withSelection
        autoFit
        maxSelections={column === "multiple" ? 3 : 1}
        modelValue={column === "multiple" ? ["DE", "FR"] : ["DE"]}
      >
        {SCREENSHOT_CODES.map((code) => (
          <OnyxCountryMapItem key={code} code={code} path={MAP_SAMPLE_DATA[code]!.path} />
        ))}
      </OnyxCountryMap>
    ),
    hooks: {
      beforeEach: async (component, page, column, row) => {
        if (row === "hover-selected") await component.getByRole("button", { name: "DE" }).hover();
        if (row === "focus-visible") {
          await page.keyboard.press("Tab");
          await page.keyboard.press("Tab");
        }
      },
    },
  });
});

test.describe("Screenshot tests (per country styles)", () => {
  executeMatrixScreenshotTest({
    name: "Map (per country styles)",
    columns: ["default", "hover"],
    rows: ["own fill", "own fill and hover fill"],
    component: (column, row) => (
      <OnyxCountryMap style={SCREENSHOT_STYLE} withHover autoFit>
        {SCREENSHOT_CODES.map((code) => (
          <OnyxCountryMapItem
            key={code}
            code={code}
            path={MAP_SAMPLE_DATA[code]!.path}
            style={
              row === "own fill"
                ? { "--onyx-country-map-item-fill": code === "DE" ? "#f5c26b" : "#cfe8ea" }
                : {
                    "--onyx-country-map-item-fill": code === "DE" ? "#f5c26b" : "#cfe8ea",
                    "--onyx-country-map-item-fill-hover": code === "DE" ? "#e08a00" : "#00adba",
                  }
            }
          />
        ))}
      </OnyxCountryMap>
    ),
    hooks: {
      beforeEach: async (component, page, column) => {
        if (column === "hover") await component.locator("path[data-country-code='DE']").hover();
      },
    },
  });
});

test.describe("Screenshot tests (view box and aspect ratio)", () => {
  executeMatrixScreenshotTest({
    name: "Map (view box and aspect ratio)",
    columns: ["meet", "slice", "none"],
    rows: ["auto fit", "zoomed by viewBox"],
    fastNoIsolation: true,
    component: (column, row) => (
      <OnyxCountryMap
        style="width: 20rem; height: 12rem; outline: 1px dashed #999;"
        preserveAspectRatio={column === "none" ? "none" : `xMidYMid ${column}`}
        viewBox={row === "zoomed by viewBox" ? "430 270 120 100" : undefined}
        autoFit={row === "auto fit"}
      >
        {SCREENSHOT_CODES.map((code) => (
          <OnyxCountryMapItem key={code} code={code} path={MAP_SAMPLE_DATA[code]!.path} />
        ))}
      </OnyxCountryMap>
    ),
  });
});

test.describe("Screenshot tests (polylabel)", () => {
  executeMatrixScreenshotTest({
    name: "Map (polylabel)",
    columns: ["default", "custom size"],
    rows: ["auto fit", "zoomed by viewBox"],
    fastNoIsolation: true,
    component: (column, row) => (
      <PolylabelHarness
        autoFit={row === "auto fit"}
        viewBox={row === "zoomed by viewBox" ? "430 270 120 100" : undefined}
        polyLabelOverlaySize={column === "custom size" ? { width: 48, height: 24 } : undefined}
      />
    ),
  });
});

test.describe("Screenshot tests (single country)", () => {
  executeMatrixScreenshotTest({
    name: "Map (single country)",
    columns: ["DE", "FR", "IT"],
    rows: ["default", "hover"],
    component: (column) => (
      <OnyxCountryMap
        style="width: 12rem; height: 12rem;"
        viewBox={MAP_SAMPLE_DATA_SINGLE[column]!.viewBox}
        withHover
      >
        <OnyxCountryMapItem code={column} path={MAP_SAMPLE_DATA_SINGLE[column]!.path} />
      </OnyxCountryMap>
    ),
    hooks: {
      beforeEach: async (component, page, column, row) => {
        if (row === "hover") await component.locator(`path[data-country-code='${column}']`).hover();
      },
    },
  });
});

test.describe("Screenshot tests (tooltip)", () => {
  test("shows the tooltip of a hovered country", async ({ mount, page }) => {
    const component = await mount(TooltipHarness);

    await component.locator("path[data-country-code='DE']").hover();
    await expect(page.getByRole("tooltip")).toBeVisible();
    await expect(page).toHaveScreenshot("Map-tooltip.png", {
      animations: "disabled",
      clip: { x: 0, y: 0, width: 400, height: 300 },
    });
  });
});

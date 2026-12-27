import type { Locator } from "@playwright/test";
import { expect, test } from "../../playwright/a11y.js";
import MapHarness from "../OnyxCountryMap/MapHarness.ct.vue";
import OnyxCountryMapItem from "./OnyxCountryMapItem.vue";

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
const props = (extra: Record<string, unknown> = {}) => ({
  codes: ["IT", "DE", "FR"],
  mapStyle: SIZE,
  ...extra,
});

test.describe("OnyxCountryMapItem", () => {
  test("labels a country with its label, else its code", async ({ mount }) => {
    const component = await mount(MapHarness, { props: props({ labels: { DE: "Germany" } }) });

    await expect(component.locator('path[data-country-code="DE"]')).toHaveAttribute(
      "aria-label",
      "Germany",
    );
    await expect(component.locator('path[data-country-code="FR"]')).toHaveAttribute(
      "aria-label",
      "FR",
    );
  });

  test("a static country is an img that is not keyboard reachable and not a button", async ({
    mount,
  }) => {
    const component = await mount(MapHarness, { props: props() });

    const de = component.locator('path[data-country-code="DE"]');
    await expect(de).toHaveAttribute("role", "img");
    await expect(de).toHaveAttribute("tabindex", "-1");
    await expect(component.getByRole("button")).toHaveCount(0);
    await expect(component.getByRole("img", { name: "DE", exact: true })).toHaveCount(1);
  });

  test("the root is a g with the onyx classes and the density of the map", async ({ mount }) => {
    const component = await mount(MapHarness, { props: props({ density: "compact" }) });

    const root = component.locator("g.onyx-component.onyx-country-map-item").first();
    await expect(root).toHaveClass(/\bonyx-density-compact\b/);
  });

  test("an own density overrides the density of the map", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: props({ density: "compact", countryDensity: { DE: "cozy" } }),
    });

    const roots = component.locator("g.onyx-country-map-item");
    await expect(roots.nth(1)).toHaveClass(/\bonyx-density-cozy\b/);
    await expect(roots.nth(1)).not.toHaveClass(/\bonyx-density-compact\b/);
    await expect(roots.nth(0)).toHaveClass(/\bonyx-density-compact\b/);
  });

  test("class, style and data attributes land on the root g without a Vue warning", async ({
    mount,
    page,
  }) => {
    const warnings: string[] = [];
    page.on("console", (message) => {
      if (["warning", "error"].includes(message.type())) warnings.push(message.text());
    });

    const component = await mount(MapHarness, {
      props: props({
        countryClass: { DE: "x" },
        countryStyle: { DE: "--onyx-country-map-item-fill: red" },
        countryTestId: { DE: "de" },
      }),
    });

    const root = page.getByTestId("de");
    await expect(root).toHaveClass(/\bx\b/);
    await expect(root).toHaveClass(/\bonyx-country-map-item\b/);
    expect(await root.evaluate((el) => el.tagName.toLowerCase())).toBe("g");
    await expect(component.locator('path[data-country-code="DE"]')).toHaveCSS(
      "fill",
      "rgb(255, 0, 0)",
    );
    await expect(component.locator('path[data-country-code="FR"]')).not.toHaveCSS(
      "fill",
      "rgb(255, 0, 0)",
    );
    expect(
      warnings.filter((text) => /Vue warn|Extraneous non-props attributes/.test(text)),
    ).toEqual([]);
  });

  test("declares no custom property on its root", async ({ mount }) => {
    const component = await mount(MapHarness, { props: props() });

    const values = await component
      .locator("g.onyx-country-map-item")
      .first()
      .evaluate(
        (el, names) => names.map((name) => getComputedStyle(el).getPropertyValue(name).trim()),
        THEME_VARIABLES,
      );
    expect(values).toEqual(THEME_VARIABLES.map(() => ""));
  });

  // Vue reports a setup error to the console (dev build) or as an uncaught page error, depending on the mount path.
  test("throws an error naming the parent when used without OnyxCountryMap", async ({
    mount,
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => errors.push(message.text()));

    await mount(OnyxCountryMapItem, { props: { code: "DE", path: "M0 0L1 1" } }).catch(
      () => undefined,
    );

    await expect
      .poll(() => errors.join("\n"))
      .toContain("OnyxCountryMapItem must be used inside an OnyxCountryMap");
  });

  test("with withSelection a country is a pressable button and a disabled one is an img", async ({
    mount,
  }) => {
    const component = await mount(MapHarness, {
      props: props({ withSelection: true, disabledCodes: ["FR"] }),
    });

    const de = component.locator('path[data-country-code="DE"]');
    await expect(de).toHaveAttribute("role", "button");
    await expect(de).toHaveAttribute("aria-pressed", "false");
    const fr = component.locator('path[data-country-code="FR"]');
    await expect(fr).toHaveAttribute("role", "img");
    await expect(fr).toHaveAttribute("aria-disabled", "true");
    await expect(fr).toHaveAttribute("tabindex", "-1");
    await expect(fr).not.toHaveAttribute("aria-pressed", /.*/);
  });

  test("withSelection alone shows the focus ring on keyboard focus", async ({ mount, page }) => {
    const component = await mount(MapHarness, { props: props({ withSelection: true }) });

    await page.keyboard.press("Tab");
    await expect(
      component.locator("path.onyx-country-map-item__outline--focus-visible"),
    ).toHaveCount(1);
  });

  test("a country with its own tooltip slot sets aria-describedby only while it shows", async ({
    mount,
    page,
  }) => {
    const component = await mount(MapHarness, {
      props: props({ withHover: true, ownTooltipCodes: ["DE"] }),
    });

    const de = component.locator('path[data-country-code="DE"]');
    await expect(de).not.toHaveAttribute("aria-describedby", /.*/);
    await de.hover();
    const id = await page.locator('div[role="tooltip"]').getAttribute("id");
    await expect(de).toHaveAttribute("aria-describedby", id!);
    await page.mouse.move(0, 0);
    await expect(de).not.toHaveAttribute("aria-describedby", /.*/);
  });
});

test.describe("OnyxCountryMapItem polylabel", () => {
  const overlay = (component: Locator) =>
    component.locator("g.onyx-country-map__overlays foreignObject");
  const screenBox = (locator: Locator) =>
    locator.evaluate((el) => (el as SVGGraphicsElement).getBoundingClientRect().toJSON());

  const expectSize = async (component: Locator, width: number, height: number) => {
    await expect(async () => {
      const box = await screenBox(overlay(component));
      expect(Math.abs(box.width - width)).toBeLessThanOrEqual(1);
      expect(Math.abs(box.height - height)).toBeLessThanOrEqual(1);
    }).toPass();
  };

  const polylabelOfDe = async (component: Locator) => {
    const root = component.locator('g.onyx-country-map-item:has(path[data-country-code="DE"])');
    return {
      x: Number(await root.getAttribute("data-polylabel-x")),
      y: Number(await root.getAttribute("data-polylabel-y")),
    };
  };

  const expectCentred = async (component: Locator) => {
    await expect(async () => {
      const box = await screenBox(overlay(component));
      const expected = await component.evaluate(
        (root, point) => {
          const svg = root.querySelector("svg")!;
          const group = root.querySelector("g.onyx-country-map__content") as SVGGElement;
          const target = svg.createSVGPoint();
          target.x = point.x * 10;
          target.y = point.y * 10;
          const screen = target.matrixTransform(group.getScreenCTM()!);
          return { x: screen.x, y: screen.y };
        },
        await polylabelOfDe(component),
      );
      expect(Math.abs(box.x + box.width / 2 - expected.x)).toBeLessThanOrEqual(1);
      expect(Math.abs(box.y + box.height / 2 - expected.y)).toBeLessThanOrEqual(1);
    }).toPass();
  };

  test("renders only with a polylabel slot and passes the code to it (AC-9)", async ({ mount }) => {
    const without = await mount(MapHarness, { props: props({ codes: ["DE"] }) });
    await expect(without.locator("g.onyx-country-map__overlays > *")).toHaveCount(0);
    await without.unmount();

    const component = await mount(MapHarness, {
      props: props({ codes: ["DE", "FR"], polylabelCodes: ["DE"] }),
    });
    await expect(overlay(component)).toHaveCount(1);
    await expect(component.getByTestId("polylabel")).toHaveText("DE");
  });

  test("has the default size of 120 by 40 px and is centred on the polylabel point", async ({
    mount,
  }) => {
    const component = await mount(MapHarness, {
      props: props({ codes: ["DE"], polylabelCodes: ["DE"] }),
    });

    await expectSize(component, 120, 40);
    await expectCentred(component);
  });

  test("keeps its screen size and position before and after a fit (D21)", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: props({
        codes: ["DE", "FR"],
        polylabelCodes: ["DE"],
        autoFit: true,
        autoFitInclude: ["FR"],
      }),
    });
    await expect(component.locator("g.onyx-country-map__content")).toHaveAttribute(
      "transform",
      /scale/,
    );
    await expectSize(component, 120, 40);
    await expectCentred(component);

    await component.update({ props: { autoFitInclude: ["DE"] } });
    await expectSize(component, 120, 40);
    await expectCentred(component);
  });

  for (const code of ["DE", "AT", "AD", "GI"]) {
    test(`renders content of 40 by 20 css px at 40 by 20 screen px whatever the zoom of ${code}`, async ({
      mount,
    }) => {
      const component = await mount(MapHarness, {
        props: props({ codes: [code], polylabelCodes: [code], autoFit: true }),
      });

      await expect(component.locator("g.onyx-country-map__content")).toHaveAttribute(
        "transform",
        /scale/,
      );
      await expect(async () => {
        const box = await screenBox(component.getByTestId("polylabel-box"));
        expect(Math.abs(box.width - 40)).toBeLessThanOrEqual(1);
        expect(Math.abs(box.height - 20)).toBeLessThanOrEqual(1);
      }).toPass();
    });
  }

  test("polyLabelOverlaySize sets the screen size", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: props({
        codes: ["DE"],
        polylabelCodes: ["DE"],
        autoFit: true,
        polyLabelOverlaySize: { width: 80, height: 30 },
      }),
    });

    await expectSize(component, 80, 30);
  });

  test("keeps its screen size when the map is resized", async ({ mount, page }) => {
    const component = await mount(MapHarness, {
      props: props({ codes: ["DE"], polylabelCodes: ["DE"] }),
    });

    await expectSize(component, 120, 40);
    await page.setViewportSize({ width: 700, height: 500 });
    await component.evaluate((el) => ((el as HTMLElement).style.width = "500px"));
    await expectSize(component, 120, 40);
  });

  test("keeps its screen size with preserveAspectRatio none in a container of another aspect (F3)", async ({
    mount,
  }) => {
    const component = await mount(MapHarness, {
      props: props({
        codes: ["DE"],
        polylabelCodes: ["DE"],
        preserveAspectRatio: "none",
        mapStyle: "width: 1000px; height: 400px; display: block;",
      }),
    });

    await expectSize(component, 120, 40);
  });

  test("gets its screen size when a map mounted hidden is shown (F4)", async ({ mount }) => {
    const component = await mount(MapHarness, {
      props: props({
        codes: ["DE"],
        polylabelCodes: ["DE"],
        mapStyle: "width: 1000px; height: 800px; display: none;",
      }),
    });

    await component.evaluate((el) => ((el as HTMLElement).style.display = "block"));
    await expectSize(component, 120, 40);
  });
});

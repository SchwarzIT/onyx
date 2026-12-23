import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // iteration start dates (e.g. "2025-08-13") have no time or timezone while all timestamps of
    // the GitHub API are in UTC, so all date calculations must be timezone independent.
    // a timezone ahead of UTC is used here so tests fail if dates are interpreted as local time.
    env: { TZ: "Europe/Berlin" },
  },
});

import { describe, expect, it } from "vitest";
import {
  createGuideDropdownOptions,
  createGuideNavigationGroups
} from "../src/utils/guide.js";

describe("createGuideNavigationGroups", () => {
  it("returns grouped navigation items for the guide sidebar", () => {
    const groups = createGuideNavigationGroups();

    expect(groups.length).toBeGreaterThan(1);
    expect(groups[0].items[0].id).toBe("ringkasan");
    expect(groups.some((group) => group.items.some((item) => item.id === "tahap3"))).toBe(true);
  });
});

describe("createGuideDropdownOptions", () => {
  it("returns section and subsection options for quick navigation", () => {
    const options = createGuideDropdownOptions();

    expect(options.find((option) => option.value === "bab1")).toBeTruthy();
    expect(options.find((option) => option.value === "tahap4")).toBeTruthy();
    expect(options.every((option) => typeof option.label === "string")).toBe(true);
  });
});

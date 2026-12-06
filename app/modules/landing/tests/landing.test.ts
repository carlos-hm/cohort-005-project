import { describe, expect, it } from "vitest";
import { landingHeroActions, landingStats } from "../index";

describe("landingHeroActions", () => {
  it("sends a signed-out visitor to the catalogue, then to sign up", () => {
    expect(landingHeroActions(false)).toEqual({
      primary: { label: "Browse courses", to: "/courses" },
      secondary: { label: "Create a free account", to: "/signup" },
    });
  });

  it("sends a signed-in visitor to their dashboard, then to the catalogue", () => {
    expect(landingHeroActions(true)).toEqual({
      primary: { label: "Go to your dashboard", to: "/dashboard" },
      secondary: { label: "Browse courses", to: "/courses" },
    });
  });
});

describe("landingStats", () => {
  it("lists courses, categories and pace, in that order", () => {
    expect(landingStats({ totalCourses: 4, totalCategories: 5 })).toEqual([
      { key: "courses", value: "4", label: "courses available" },
      { key: "categories", value: "5", label: "categories" },
      { key: "pace", value: "Self-paced", label: "Learn on your schedule" },
    ]);
  });

  it("uses the singular for a count of one", () => {
    const [courses, categories] = landingStats({
      totalCourses: 1,
      totalCategories: 1,
    });
    expect(courses.label).toBe("course available");
    expect(categories.label).toBe("category");
  });

  it("uses the plural for a count of zero", () => {
    const [courses, categories] = landingStats({
      totalCourses: 0,
      totalCategories: 0,
    });
    expect(courses).toMatchObject({ value: "0", label: "courses available" });
    expect(categories.label).toBe("categories");
  });
});

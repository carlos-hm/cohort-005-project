export type LandingStatKey = "courses" | "categories" | "pace";

export type LandingStat = { key: LandingStatKey; value: string; label: string };

export type LandingCounts = { totalCourses: number; totalCategories: number };

function plural(count: number, one: string, many: string) {
  return count === 1 ? one : many;
}

export function statsFor({
  totalCourses,
  totalCategories,
}: LandingCounts): LandingStat[] {
  return [
    {
      key: "courses",
      value: String(totalCourses),
      label: plural(totalCourses, "course available", "courses available"),
    },
    {
      key: "categories",
      value: String(totalCategories),
      label: plural(totalCategories, "category", "categories"),
    },
    { key: "pace", value: "Self-paced", label: "Learn on your schedule" },
  ];
}

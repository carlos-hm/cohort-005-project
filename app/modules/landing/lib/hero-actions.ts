export type HeroAction = { label: string; to: string };

export type HeroActions = { primary: HeroAction; secondary: HeroAction };

const browseCourses: HeroAction = { label: "Browse courses", to: "/courses" };

export function heroActionsFor(signedIn: boolean): HeroActions {
  if (signedIn) {
    return {
      primary: { label: "Go to your dashboard", to: "/dashboard" },
      secondary: browseCourses,
    };
  }
  return {
    primary: browseCourses,
    secondary: { label: "Create a free account", to: "/signup" },
  };
}

import { Link } from "react-router";
import { ArrowRight, BookOpen, GraduationCap, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "~/components/ui/button";
import {
  landingHeroActions,
  landingStats,
  type LandingCounts,
  type LandingStat,
  type LandingStatKey,
} from "~/modules/landing";

const STAT_ICONS: Record<LandingStatKey, LucideIcon> = {
  courses: BookOpen,
  categories: GraduationCap,
  pace: Users,
};

type LandingHeroProps = LandingCounts & { signedIn: boolean };

export function LandingHero({
  signedIn,
  totalCourses,
  totalCategories,
}: LandingHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-transparent via-transparent to-primary/5"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[3fr_2fr] lg:py-28">
        <HeroCopy signedIn={signedIn} />
        <HeroStats stats={landingStats({ totalCourses, totalCategories })} />
      </div>
    </section>
  );
}

function HeroCopy({ signedIn }: { signedIn: boolean }) {
  const { primary, secondary } = landingHeroActions(signedIn);
  return (
    <div>
      <p className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
        <span className="size-1.5 rounded-full bg-primary" />
        Courses for developers
      </p>
      <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl">
        Learn to code,
        <br />
        <span className="text-muted-foreground">at your own pace</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        Structured courses built by experienced instructors. Track your
        progress, take quizzes, and build real-world skills.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Button asChild size="lg">
          <Link to={primary.to}>
            {primary.label}
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link to={secondary.to}>{secondary.label}</Link>
        </Button>
      </div>
    </div>
  );
}

function HeroStats({ stats }: { stats: LandingStat[] }) {
  return (
    <ul className="divide-y divide-border rounded-xl border border-border bg-card shadow-sm">
      {stats.map((stat) => {
        const Icon = STAT_ICONS[stat.key];
        return (
          <li key={stat.key} className="flex items-center gap-4 p-6">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="size-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

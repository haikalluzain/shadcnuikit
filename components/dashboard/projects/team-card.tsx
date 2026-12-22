"use client";

import { PM_TEAM_HEROES, PM_TEAM_STATS } from "@/data/projects";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function PmTeamCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team</CardTitle>
        <CardDescription>Professionals across all projects</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-5">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-0.5">
            <p className="font-display text-2xl tabular-nums">357</p>
            <p className="text-xs text-muted-foreground">professionals</p>
          </div>
          <div className="space-y-1.5 text-end">
            <p className="text-xs text-muted-foreground">Today&apos;s heroes</p>
            <TooltipProvider>
              <div className="flex -space-x-2">
                {PM_TEAM_HEROES.map((hero) => (
                  <Tooltip key={hero.name}>
                    <TooltipTrigger
                      render={
                        <span className="inline-flex">
                          <Avatar className="size-7 ring-2 ring-card hover:z-10">
                            <AvatarImage src={hero.avatar} alt={hero.name} />
                            <AvatarFallback className="text-xs">
                              {hero.initials}
                            </AvatarFallback>
                          </Avatar>
                        </span>
                      }
                    />
                    <TooltipContent>{hero.name}</TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </TooltipProvider>
          </div>
        </div>

        <ul className="mt-auto divide-y border-t">
          {PM_TEAM_STATS.map((stat) => (
            <li
              key={stat.label}
              className="flex items-center justify-between py-2.5 text-sm last:pb-0"
            >
              <span className="text-muted-foreground">{stat.label}</span>
              <span className="font-medium tabular-nums">{stat.value}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

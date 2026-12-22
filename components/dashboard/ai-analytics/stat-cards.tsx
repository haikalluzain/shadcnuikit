import { cn } from "cn";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AI_STAT_CARDS } from "@/data/ai-analytics";

const SEGMENT_COUNT = 32;

function SegmentedProgress({
  ratio,
  color,
  label,
}: {
  ratio: number;
  color: string;
  label: string;
}) {
  const activeCount = Math.round(SEGMENT_COUNT * ratio);

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(ratio * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className="flex items-center gap-1"
    >
      {Array.from({ length: SEGMENT_COUNT }).map((_, index) => (
        <span
          key={index}
          className="bg-muted relative h-4 w-1 flex-1 rounded-full"
        >
          {index < activeCount && (
            <span
              className={cn(
                color,
                "animate-in fade-in fill-mode-backwards absolute inset-0 rounded-full duration-300 motion-reduce:animate-none"
              )}
              style={{ animationDelay: `${35 * index}ms` }}
            />
          )}
        </span>
      ))}
    </div>
  );
}

export function AiStatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {AI_STAT_CARDS.map((card) => (
        <Card key={card.name}>
          <CardHeader>
            <CardTitle className="text-muted-foreground font-normal">
              {card.name}
            </CardTitle>
            <CardDescription>{card.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col justify-end gap-3">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl tabular-nums">
                {card.value}
              </span>
              {card.target && (
                <span className="text-muted-foreground text-sm">
                  of {card.target}
                </span>
              )}
            </div>
            <SegmentedProgress
              ratio={card.ratio}
              color={card.color}
              label={`${card.name} progress`}
            />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

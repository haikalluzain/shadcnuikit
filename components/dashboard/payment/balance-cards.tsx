import { PAYMENT_BALANCES } from "@/data/payment";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function BalanceCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {PAYMENT_BALANCES.map((balance) => (
        <Card key={balance.id}>
          <CardHeader>
            <CardTitle className="font-normal text-muted-foreground">
              {balance.name}
            </CardTitle>
            <CardAction>
              <span className="text-base leading-none" aria-hidden="true">
                {balance.flag}
              </span>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-1">
            <p className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl tabular-nums">
                {balance.amount}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                {balance.currency}
              </span>
            </p>
            <p className="text-xs text-muted-foreground">{balance.caption}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { DIGITAL_WALLETS } from "@/data/crypto";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function DigitalWalletsCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Digital Wallets</CardTitle>
        <CardDescription>
          {DIGITAL_WALLETS.length} connected wallets
        </CardDescription>
        <CardAction>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="#crypto-activities" />}
          >
            View all <ChevronRight />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="divide-y">
          {DIGITAL_WALLETS.map((wallet) => (
            <li key={wallet.id}>
              <Link
                href="#crypto-portfolio"
                className="-mx-2 flex items-center gap-3 rounded-md px-2 py-3 transition-colors hover:bg-muted/50"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="size-8 shrink-0 object-contain"
                  src={`/images/crypto-icons/${wallet.icon}.svg`}
                  alt={wallet.name}
                />
                <span className="text-sm font-medium">{wallet.name}</span>
                <span className="ms-auto text-sm tabular-nums">
                  {wallet.amount}{" "}
                  <span className="text-xs text-muted-foreground">
                    {wallet.symbol}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

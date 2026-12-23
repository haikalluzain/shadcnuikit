"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { INITIAL_WALLET_CARDS, type WalletCardItem } from "@/data/finance";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

function VisaLogo() {
  return (
    <svg
      fill="#FFFFFF"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 50 50"
      width="40"
      height="40"
      aria-label="Visa"
    >
      <path d="M 5 7 C 2.25 7 0 9.25 0 12 L 0 38 C 0 40.75 2.25 43 5 43 L 45 43 C 47.75 43 50 40.75 50 38 L 50 12 C 50 9.25 47.75 7 45 7 Z M 5 9 L 45 9 C 46.667969 9 48 10.332031 48 12 L 48 38 C 48 39.667969 46.667969 41 45 41 L 5 41 C 3.332031 41 2 39.667969 2 38 L 2 12 C 2 10.332031 3.332031 9 5 9 Z M 29.6875 19.40625 C 26.585938 19.40625 25 20.933594 25 22.875 C 25 26.386719 29.0625 25.914063 29.0625 27.71875 C 29.0625 28.023438 28.828125 28.75 27.125 28.75 C 25.417969 28.75 24.3125 28.09375 24.3125 28.09375 L 23.78125 30.46875 C 23.78125 30.46875 24.886719 31.09375 27 31.09375 C 29.113281 31.09375 32.03125 29.476563 32.03125 27.125 C 32.03125 24.296875 27.96875 24.074219 27.96875 22.8125 C 27.96875 22.167969 28.46875 21.6875 29.9375 21.6875 C 30.890625 21.6875 31.96875 22.40625 31.96875 22.40625 L 32.46875 19.96875 C 32.46875 19.96875 31.050781 19.40625 29.6875 19.40625 Z M 16.46875 19.625 L 13.78125 27.5625 C 13.78125 27.5625 13.597656 26.886719 13.53125 26.46875 C 11.996094 23.023438 9.5 21.75 9.5 21.75 L 11.875 30.75 L 15.125 30.75 L 19.625 19.625 Z M 20.78125 19.625 L 19.03125 30.75 L 22 30.75 L 23.78125 19.625 Z M 36.8125 19.625 L 31.96875 30.75 L 34.90625 30.75 L 35.5 29.15625 L 39.1875 29.15625 L 39.5 30.75 L 42.1875 30.75 L 39.90625 19.625 Z M 6.25 19.65625 C 6.25 19.65625 12.054688 21.453125 13.40625 25.8125 L 12.40625 20.75 C 12.40625 20.75 11.976563 19.65625 10.8125 19.65625 Z M 37.9375 22.84375 L 38.75 27.03125 L 36.3125 27.03125 Z" />
    </svg>
  );
}

function MastercardLogo() {
  return (
    <svg
      version="1.1"
      x="0px"
      y="0px"
      width="60"
      height="40"
      viewBox="0 0 999.2 776"
      aria-label="Mastercard"
    >
      <path d="M181.1,774.3v-51.5c0-19.7-12-32.6-32.6-32.6  c-10.3,0-21.5,3.4-29.2,14.6c-6-9.4-14.6-14.6-27.5-14.6c-8.6,0-17.2,2.6-24,12v-10.3h-18v82.4h18v-45.5c0-14.6,7.7-21.5,19.7-21.5  s18,7.7,18,21.5v45.5h18v-45.5c0-14.6,8.6-21.5,19.7-21.5c12,0,18,7.7,18,21.5v45.5H181.1z M448.1,691.9h-29.2V667h-18v24.9h-16.3  v16.3h16.3v37.8c0,18.9,7.7,30,28.3,30c7.7,0,16.3-2.6,22.3-6l-5.2-15.5c-5.2,3.4-11.2,4.3-15.5,4.3c-8.6,0-12-5.2-12-13.7v-36.9  h29.2V691.9z M600.9,690.1c-10.3,0-17.2,5.2-21.5,12v-10.3h-18v82.4h18v-46.4c0-13.7,6-21.5,17.2-21.5c3.4,0,7.7,0.9,11.2,1.7  l5.2-17.2C609.4,690.1,604.3,690.1,600.9,690.1L600.9,690.1z M370,698.7c-8.6-6-20.6-8.6-33.5-8.6c-20.6,0-34.3,10.3-34.3,26.6  c0,13.7,10.3,21.5,28.3,24l8.6,0.9c9.4,1.7,14.6,4.3,14.6,8.6c0,6-6.9,10.3-18.9,10.3c-12,0-21.5-4.3-27.5-8.6l-8.6,13.7  c9.4,6.9,22.3,10.3,35.2,10.3c24,0,37.8-11.2,37.8-26.6c0-14.6-11.2-22.3-28.3-24.9l-8.6-0.9c-7.7-0.9-13.7-2.6-13.7-7.7  c0-6,6-9.4,15.5-9.4c10.3,0,20.6,4.3,25.8,6.9L370,698.7L370,698.7z M848.9,690.1c-10.3,0-17.2,5.2-21.5,12v-10.3h-18v82.4h18v-46.4  c0-13.7,6-21.5,17.2-21.5c3.4,0,7.7,0.9,11.2,1.7L861,691C857.5,690.1,852.4,690.1,848.9,690.1L848.9,690.1z M618.9,733.1  c0,24.9,17.2,42.9,43.8,42.9c12,0,20.6-2.6,29.2-9.4l-8.6-14.6c-6.9,5.2-13.7,7.7-21.5,7.7c-14.6,0-24.9-10.3-24.9-26.6  c0-15.5,10.3-25.8,24.9-26.6c7.7,0,14.6,2.6,21.5,7.7l8.6-14.6c-8.6-6.9-17.2-9.4-29.2-9.4C636.1,690.1,618.9,708.2,618.9,733.1  L618.9,733.1L618.9,733.1z M785.4,733.1v-41.2h-18v10.3c-6-7.7-14.6-12-25.8-12c-23.2,0-41.2,18-41.2,42.9c0,24.9,18,42.9,41.2,42.9  c12,0,20.6-4.3,25.8-12v10.3h18V733.1L785.4,733.1z M719.3,733.1c0-14.6,9.4-26.6,24.9-26.6c14.6,0,24.9,11.2,24.9,26.6  c0,14.6-10.3,26.6-24.9,26.6C728.8,758.8,719.3,747.6,719.3,733.1L719.3,733.1z M503.9,690.1c-24,0-41.2,17.2-41.2,42.9  c0,25.8,17.2,42.9,42.1,42.9c12,0,24-3.4,33.5-11.2l-8.6-12.9c-6.9,5.2-15.5,8.6-24,8.6c-11.2,0-22.3-5.2-24.9-19.7h60.9  c0-2.6,0-4.3,0-6.9C542.5,707.3,527,690.1,503.9,690.1L503.9,690.1L503.9,690.1z M503.9,705.6c11.2,0,18.9,6.9,20.6,19.7h-42.9  C483.3,714.2,491,705.6,503.9,705.6L503.9,705.6z M951.1,733.1v-73.8h-18v42.9c-6-7.7-14.6-12-25.8-12c-23.2,0-41.2,18-41.2,42.9  c0,24.9,18,42.9,41.2,42.9c12,0,20.6-4.3,25.8-12v10.3h18V733.1L951.1,733.1z M885,733.1c0-14.6,9.4-26.6,24.9-26.6  c14.6,0,24.9,11.2,24.9,26.6c0,14.6-10.3,26.6-24.9,26.6C894.4,758.8,885,747.6,885,733.1L885,733.1z M282.4,733.1v-41.2h-18v10.3  c-6-7.7-14.6-12-25.8-12c-23.2,0-41.2,18-41.2,42.9c0,24.9,18,42.9,41.2,42.9c12,0,20.6-4.3,25.8-12v10.3h18V733.1L282.4,733.1z   M215.5,733.1c0-14.6,9.4-26.6,24.9-26.6c14.6,0,24.9,11.2,24.9,26.6c0,14.6-10.3,26.6-24.9,26.6  C224.9,758.8,215.5,747.6,215.5,733.1z" />
      <g>
        <rect x="364" y="66.1" fill="#FF5A00" width="270.4" height="485.8" />
        <path
          fill="#EB001B"
          d="M382,309c0-98.7,46.4-186.3,117.6-242.9   C447.2,24.9,381.1,0,309,0C138.2,0,0,138.2,0,309s138.2,309,309,309c72.1,0,138.2-24.9,190.6-66.1C428.3,496.1,382,407.7,382,309z"
        />
        <path
          fill="#F79E1B"
          d="M999.2,309c0,170.8-138.2,309-309,309   c-72.1,0-138.2-24.9-190.6-66.1c72.1-56.7,117.6-144.2,117.6-242.9S570.8,122.7,499.6,66.1C551.9,24.9,618,0,690.1,0   C861,0,999.2,139.1,999.2,309z"
        />
      </g>
    </svg>
  );
}

export function MyWalletCard() {
  const [cards, setCards] =
    React.useState<WalletCardItem[]>(INITIAL_WALLET_CARDS);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const dragState = React.useRef({ dragging: false, startX: 0, scrollLeft: 0 });

  const totalBalance = React.useMemo(
    () =>
      cards
        .reduce(
          (sum, card) => sum + Number(card.balance.replace(/[$,]/g, "")),
          0
        )
        .toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }),
    [cards]
  );

  const handleAddCard = () => {
    const nextIdx = cards.length + 1;
    const newCard: WalletCardItem = {
      id: Date.now(),
      type: "Virtual Card",
      number: `4242 **** **** ${String(1000 + nextIdx * 37).slice(-4)}`,
      balance: "$1,500.00",
      brand: nextIdx % 2 === 0 ? "mastercard" : "visa",
    };
    setCards((prev) => [...prev, newCard]);
    toast.success("Added a new card to My Wallet.");
  };

  return (
    <Card className="flex-1 gap-4">
      <CardHeader>
        <CardTitle>My Wallet</CardTitle>
        <CardDescription>{cards.length} cards</CardDescription>
        <CardAction>
          <Button type="button" variant="outline" onClick={handleAddCard}>
            <Plus /> Add new
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-4">
        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Wallet cards"
          className="no-scrollbar cursor-grab overflow-x-auto select-none active:cursor-grabbing"
          onMouseDown={(e) => {
            if (!trackRef.current) return;
            dragState.current = {
              dragging: true,
              startX: e.pageX - trackRef.current.offsetLeft,
              scrollLeft: trackRef.current.scrollLeft,
            };
          }}
          onMouseLeave={() => {
            dragState.current.dragging = false;
          }}
          onMouseUp={() => {
            dragState.current.dragging = false;
          }}
          onMouseMove={(e) => {
            if (!dragState.current.dragging || !trackRef.current) return;
            e.preventDefault();
            const x = e.pageX - trackRef.current.offsetLeft;
            const walk = x - dragState.current.startX;
            trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
          }}
        >
          <div className="-ml-4 flex snap-x snap-mandatory">
            {cards.map((card) => (
              <div
                key={card.id}
                role="group"
                aria-roledescription="slide"
                className="min-w-0 shrink-0 grow-0 snap-start basis-2/3 pl-4 sm:basis-2/5 lg:basis-2/3"
              >
                <div
                  className="relative flex h-40 flex-col justify-between overflow-hidden rounded-lg p-5 text-white"
                  style={{ backgroundColor: "oklch(0.205 0 0)" }}
                >
                  <div className="space-y-1">
                    <div className="text-xs text-white/60">{card.type}</div>
                    <div className="font-mono text-sm tracking-wider">
                      {card.number}
                    </div>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-xs text-white/60">Balance</div>
                      <div className="font-display text-2xl tabular-nums">
                        {card.balance}
                      </div>
                    </div>
                    <div className="[&_svg]:h-8 [&_svg]:w-auto">
                      {card.brand === "visa" ? (
                        <VisaLogo />
                      ) : (
                        <MastercardLogo />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <dl className="divide-y">
          <div className="flex items-center justify-between py-3 text-sm">
            <dt className="text-muted-foreground">Total balance</dt>
            <dd className="font-medium tabular-nums">${totalBalance}</dd>
          </div>
          <div className="space-y-2 py-3 text-sm last:pb-0">
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Monthly spending limit</dt>
              <dd className="tabular-nums">
                <span className="font-medium">$4,960</span>
                <span className="text-muted-foreground text-xs">
                  {" "}
                  of $8,000 · 62%
                </span>
              </dd>
            </div>
            <Progress value={62} trackClassName="h-1.5 bg-muted" />
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}

"use client";

import * as React from "react";
import { toast } from "sonner";
import { CRYPTO_CURRENT_VALUE, TRADABLE_COINS } from "@/data/crypto";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const COIN_ITEMS = TRADABLE_COINS.map((c) => ({
  value: c.name,
  label: `${c.name}/${c.shortName}`,
}));

export function TradingCard() {
  const [selectedCoinName, setSelectedCoinName] = React.useState(
    TRADABLE_COINS[0].name
  );
  const [mode, setMode] = React.useState<"buy" | "sell">("buy");
  const [coinAmount, setCoinAmount] = React.useState("0.0105");
  const [usdAmount, setUsdAmount] = React.useState("485.10");

  const activeCoin =
    TRADABLE_COINS.find((c) => c.name === selectedCoinName) ?? TRADABLE_COINS[0];

  const handleCoinChange = (nextName: string | null) => {
    if (!nextName) return;
    setSelectedCoinName(nextName);
    const nextCoin =
      TRADABLE_COINS.find((c) => c.name === nextName) ?? TRADABLE_COINS[0];
    const parsedCoin = Number.parseFloat(coinAmount);
    if (!Number.isNaN(parsedCoin)) {
      setUsdAmount((parsedCoin * nextCoin.usdPrice).toFixed(2));
    }
  };

  const handleCoinAmountChange = (val: string) => {
    setCoinAmount(val);
    const num = Number.parseFloat(val);
    if (!Number.isNaN(num) && num >= 0) {
      setUsdAmount((num * activeCoin.usdPrice).toFixed(2));
    }
  };

  const handleUsdAmountChange = (val: string) => {
    setUsdAmount(val);
    const num = Number.parseFloat(val);
    if (!Number.isNaN(num) && num >= 0 && activeCoin.usdPrice > 0) {
      setCoinAmount((num / activeCoin.usdPrice).toFixed(6));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(
      mode === "buy"
        ? `Buy order placed: ${coinAmount} ${activeCoin.shortName} ($${usdAmount})`
        : `Sell offer placed: ${coinAmount} ${activeCoin.shortName} ($${usdAmount})`
    );
  };

  const renderTradeForm = () => (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-2">
        <Label>Coin</Label>
        <Select
          items={COIN_ITEMS}
          value={selectedCoinName}
          onValueChange={handleCoinChange}
        >
          <SelectTrigger className="w-full" aria-label="Select cryptocurrency">
            <SelectValue>
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="size-6 object-contain"
                  src={`/images/crypto-icons/${activeCoin.icon}.svg`}
                  alt={activeCoin.name}
                />
                <span>
                  {activeCoin.name}/{activeCoin.shortName}
                </span>
              </div>
            </SelectValue>
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              {TRADABLE_COINS.map((coin) => (
                <SelectItem key={coin.name} value={coin.name}>
                  <div className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="size-6 object-contain"
                      src={`/images/crypto-icons/${coin.icon}.svg`}
                      alt={coin.name}
                    />
                    <span>
                      {coin.name}/{coin.shortName}
                    </span>
                  </div>
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="grid space-y-4 lg:grid-cols-2 lg:space-y-0 lg:space-x-4">
        <div className="grid gap-2">
          <Label htmlFor={`amount-coin-${mode}`}>
            Amount ({activeCoin.shortName})
          </Label>
          <Input
            id={`amount-coin-${mode}`}
            value={coinAmount}
            onChange={(e) => handleCoinAmountChange(e.target.value)}
            inputMode="decimal"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`amount-usd-${mode}`}>Amount (USD)</Label>
          <Input
            id={`amount-usd-${mode}`}
            value={usdAmount}
            onChange={(e) => handleUsdAmountChange(e.target.value)}
            inputMode="decimal"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Button type="submit" className="w-full">
          {mode === "buy" ? "Make Payment" : "Place Offer"}
        </Button>
        <p className="text-center text-xs text-muted-foreground">
          Network fee ≈ $1.20 · Settles in about 10 minutes
        </p>
      </div>
    </form>
  );

  return (
    <Card id="crypto-trading" className="h-full">
      <CardHeader>
        <CardDescription>Trading</CardDescription>
        <CardTitle className="font-display text-2xl">
          ${CRYPTO_CURRENT_VALUE.toLocaleString("en-US")}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs
          value={mode}
          onValueChange={(val) => {
            if (val === "buy" || val === "sell") setMode(val);
          }}
        >
          <TabsList className="mb-4 w-full">
            <TabsTrigger className="w-full" value="buy">
              Buy
            </TabsTrigger>
            <TabsTrigger className="w-full" value="sell">
              Sell
            </TabsTrigger>
          </TabsList>
          <TabsContent value="buy">{renderTradeForm()}</TabsContent>
          <TabsContent value="sell">{renderTradeForm()}</TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

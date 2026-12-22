"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard } from "lucide-react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function PayPalMark({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106zm14.146-14.42a3.35 3.35 0 0 0-.607-.541c-.013.076-.026.175-.041.254-.93 4.778-4.005 7.201-9.138 7.201h-2.19a.563.563 0 0 0-.556.479l-1.187 7.527h-.506l-.24 1.516a.56.56 0 0 0 .554.647h3.882c.46 0 .85-.334.922-.788.06-.26.76-4.852.816-5.09a.932.932 0 0 1 .923-.788h.58c3.76 0 6.705-1.528 7.565-5.946.36-1.847.174-3.388-.777-4.471z"
        fill="currentColor"
      />
    </svg>
  );
}

function AppleMark({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
        fill="currentColor"
      />
    </svg>
  );
}

const MONTHS = [
  { value: null, label: "Month" },
  { value: "01", label: "January" },
  { value: "02", label: "February" },
  { value: "03", label: "March" },
  { value: "04", label: "April" },
  { value: "05", label: "May" },
  { value: "06", label: "June" },
  { value: "07", label: "July" },
  { value: "08", label: "August" },
  { value: "09", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" },
];

const YEARS = [
  { value: null, label: "Year" },
  ...Array.from({ length: 10 }, (_, idx) => {
    const year = String(2026 + idx);
    return { value: year, label: year };
  }),
];

const paymentSchema = z.object({
  method: z.enum(["card", "paypal", "apple"]),
  name: z.string().trim().min(2, "Name is required"),
  city: z.string().trim().min(2, "City is required"),
  number: z
    .string()
    .refine(
      (val) => val.replace(/\s+/g, "").length >= 13,
      "Enter a valid card number"
    ),
  month: z.string().min(1, "Select month"),
  year: z.string().min(1, "Select year"),
  cvc: z.string().trim().min(3, "3-4 digits").max(4, "Max 4 digits"),
  isDefault: z.boolean(),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

function formatCardNumber(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

export function PaymentMethodCard() {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      method: "card",
      name: "",
      city: "",
      number: "",
      month: "",
      year: "",
      cvc: "",
      isDefault: true,
    },
  });

  const selectedMethod = useWatch({ control, name: "method" });

  const onSubmit = (values: PaymentFormValues) => {
    const label =
      values.method === "card"
        ? "Card"
        : values.method === "paypal"
          ? "PayPal"
          : "Apple Pay";
    toast.success(`${label} payment method saved for ${values.name}.`);
    reset({
      method: values.method,
      name: "",
      city: "",
      number: "",
      month: "",
      year: "",
      cvc: "",
      isDefault: true,
    });
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Payment Method</CardTitle>
        <CardDescription>
          Add a new payment method to your account
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-1 flex-col gap-4"
        >
          <Controller
            control={control}
            name="method"
            render={({ field }) => (
              <RadioGroup
                value={field.value}
                onValueChange={(val) =>
                  field.onChange(val as PaymentFormValues["method"])
                }
                className="grid w-full grid-cols-3 gap-3"
              >
                {[
                  { id: "card", label: "Card", icon: CreditCard },
                  { id: "paypal", label: "Paypal", icon: PayPalMark },
                  { id: "apple", label: "Apple", icon: AppleMark },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = selectedMethod === opt.id;
                  return (
                    <div key={opt.id}>
                      <RadioGroupItem
                        id={`pm-${opt.id}`}
                        value={opt.id}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={`pm-${opt.id}`}
                        className={cn(
                          "flex cursor-pointer flex-col items-center justify-between gap-2 rounded-md border bg-transparent p-3 text-sm font-medium select-none transition-colors hover:bg-muted/50 peer-focus-visible:border-ring peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
                          active && "border-primary ring-1 ring-primary"
                        )}
                      >
                        <Icon className="mb-2 size-5" />
                        {opt.label}
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>
            )}
          />

          <div className="grid gap-2">
            <Label htmlFor="name">Name on the card</Label>
            <Controller
              control={control}
              name="name"
              render={({ field }) => (
                <Input
                  id="name"
                  aria-invalid={Boolean(errors.name)}
                  {...field}
                />
              )}
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="city">City</Label>
            <Controller
              control={control}
              name="city"
              render={({ field }) => (
                <Input
                  id="city"
                  placeholder=""
                  aria-invalid={Boolean(errors.city)}
                  {...field}
                />
              )}
            />
            {errors.city && (
              <p className="text-xs text-destructive">{errors.city.message}</p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="number">Card number</Label>
            <Controller
              control={control}
              name="number"
              render={({ field }) => (
                <Input
                  id="number"
                  placeholder="1234 5678 9012 3456"
                  inputMode="numeric"
                  aria-invalid={Boolean(errors.number)}
                  value={field.value}
                  onChange={(e) =>
                    field.onChange(formatCardNumber(e.target.value))
                  }
                />
              )}
            />
            {errors.number && (
              <p className="text-xs text-destructive">
                {errors.number.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="month">Expires</Label>
              <Controller
                control={control}
                name="month"
                render={({ field }) => (
                  <Select
                    items={MONTHS}
                    value={field.value || null}
                    onValueChange={(val) => field.onChange(val ?? "")}
                  >
                    <SelectTrigger
                      id="month"
                      aria-label="Month"
                      className="w-full"
                      aria-invalid={Boolean(errors.month)}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {MONTHS.filter((m) => m.value !== null).map((m) => (
                          <SelectItem key={m.value!} value={m.value!}>
                            {m.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="year">Year</Label>
              <Controller
                control={control}
                name="year"
                render={({ field }) => (
                  <Select
                    items={YEARS}
                    value={field.value || null}
                    onValueChange={(val) => field.onChange(val ?? "")}
                  >
                    <SelectTrigger
                      id="year"
                      aria-label="Year"
                      className="w-full"
                      aria-invalid={Boolean(errors.year)}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {YEARS.filter((y) => y.value !== null).map((y) => (
                          <SelectItem key={y.value!} value={y.value!}>
                            {y.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="cvc">CVC</Label>
              <Controller
                control={control}
                name="cvc"
                render={({ field }) => (
                  <Input
                    id="cvc"
                    placeholder="CVC"
                    inputMode="numeric"
                    maxLength={4}
                    aria-invalid={Boolean(errors.cvc)}
                    {...field}
                  />
                )}
              />
            </div>
          </div>

          <Controller
            control={control}
            name="isDefault"
            render={({ field }) => (
              <div className="flex items-center gap-2">
                <Checkbox
                  id="default-method"
                  checked={field.value}
                  onCheckedChange={(checked) =>
                    field.onChange(Boolean(checked))
                  }
                />
                <Label htmlFor="default-method" className="font-normal">
                  Set as default payment method
                </Label>
              </div>
            )}
          />

          <div className="mt-auto space-y-2">
            <Button type="submit" className="w-full">
              Continue
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Card details are encrypted and never stored on our servers.
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

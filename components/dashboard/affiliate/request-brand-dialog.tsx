"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const requestSchema = z.object({
  brand: z
    .string()
    .trim()
    .min(2, "Enter the brand name")
    .max(60, "Use 60 characters or fewer"),
  website: z
    .string()
    .trim()
    .regex(
      /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i,
      "Enter a website like brand.com"
    ),
  reason: z
    .string()
    .trim()
    .min(20, "Tell us a bit more, at least 20 characters")
    .max(500, "Use 500 characters or fewer"),
});

type RequestValues = z.infer<typeof requestSchema>;

const DEFAULT_VALUES: RequestValues = {
  brand: "",
  website: "",
  reason: "",
};

export function RequestBrandDialog() {
  const [open, setOpen] = React.useState(false);
  const form = useForm<RequestValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: DEFAULT_VALUES,
  });

  React.useEffect(() => {
    if (open) form.reset(DEFAULT_VALUES);
  }, [open, form]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>
        Request a brand
      </DialogTrigger>
      <DialogContent>
        <form
          noValidate
          onSubmit={form.handleSubmit((values) => {
            setOpen(false);
            toast.success(`Request sent for ${values.brand}`, {
              description:
                "We will reach out to the brand and let you know when a program opens.",
            });
          })}
          className="grid gap-4"
        >
          <DialogHeader>
            <DialogTitle>Request a brand</DialogTitle>
            <DialogDescription>
              Suggest a brand you would like to promote. Our partnerships team
              reviews every request.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup className="gap-4">
            <Controller
              control={form.control}
              name="brand"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="request-brand">Brand name</FieldLabel>
                  <Input
                    {...field}
                    id="request-brand"
                    placeholder="Acme Outdoors"
                    autoComplete="off"
                    autoFocus
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
            <Controller
              control={form.control}
              name="website"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="request-website">Website</FieldLabel>
                  <Input
                    {...field}
                    id="request-website"
                    placeholder="acme.com"
                    inputMode="url"
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
            <Controller
              control={form.control}
              name="reason"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="request-reason">
                    Why this brand
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="request-reason"
                    rows={4}
                    placeholder="My audience asks about their gear in almost every video."
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Send request</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

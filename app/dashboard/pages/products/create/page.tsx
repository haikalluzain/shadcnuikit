"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ChevronLeft,
  CirclePlus,
  ImageIcon,
  PlusCircle,
  Upload,
  X,
} from "lucide-react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const productFormSchema = z.object({
  name: z.string().min(2, {
    message: "Product name must be at least 2 characters.",
  }),
  sku: z.string(),
  barcode: z.string(),
  description: z.string(),
  variants: z.array(
    z.object({
      option: z.string(),
      value: z.string(),
      price: z.string(),
    })
  ),
  price: z.string(),
  discounted_price: z.string(),
  chargeTax: z.boolean(),
  inStock: z.boolean(),
  status: z.string(),
  category: z.string(),
  sub_category: z.string(),
});

type ProductFormValues = z.infer<typeof productFormSchema>;

interface UploadedImage {
  id: string;
  name: string;
  preview: string;
}

const VARIANT_OPTIONS = [
  { value: null, label: "Select an option" },
  { value: "size", label: "Size" },
  { value: "color", label: "Color" },
  { value: "weight", label: "Weight" },
  { value: "smell", label: "Smell" },
];

const STATUS_OPTIONS = [
  { value: "draft", label: "Draft", dot: "bg-orange-400" },
  { value: "active", label: "Active", dot: "bg-green-400" },
  { value: "archived", label: "Archived", dot: "bg-indigo-400" },
];

const INITIAL_CATEGORIES = ["Clothing", "Accessories", "Electronics", "Sports"];
const INITIAL_SUB_CATEGORIES = ["Hoodies", "T-Shirts", "Pants"];

function QuickAddCategoryPopover({
  onAdd,
  label,
}: {
  onAdd: (name: string) => void;
  label: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("");

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue("");
    setOpen(false);
    toast.success(`Added ${label.toLowerCase()} "${trimmed}".`);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            size="icon"
            variant="outline"
            aria-label={`Add ${label}`}
          />
        }
      >
        <PlusCircle className="size-4" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72">
        <div className="flex items-center gap-2">
          <Label htmlFor={`new-${label}`} className="shrink-0">
            Name
          </Label>
          <Input
            id={`new-${label}`}
            className="h-8"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSave();
              }
            }}
          />
          <Button type="button" size="sm" onClick={handleSave}>
            Add
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function AddProductPage() {
  const [images, setImages] = React.useState<UploadedImage[]>([]);
  const [isDragging, setIsDragging] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);
  const [urlDialogOpen, setUrlDialogOpen] = React.useState(false);
  const [mediaUrl, setMediaUrl] = React.useState("");
  const [categories, setCategories] = React.useState(INITIAL_CATEGORIES);
  const [subCategories, setSubCategories] = React.useState(
    INITIAL_SUB_CATEGORIES
  );
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: "",
      sku: "",
      barcode: "",
      description: "",
      variants: [
        { option: "", value: "", price: "" },
        { option: "", value: "", price: "" },
      ],
      price: "",
      discounted_price: "",
      chargeTax: false,
      inStock: true,
      status: "draft",
      category: "",
      sub_category: "",
    },
  });

  const { fields, append } = useFieldArray({
    control: form.control,
    name: "variants",
  });

  const categoryItems = React.useMemo(
    () => [
      { value: null, label: "Select a category" },
      ...categories.map((c) => ({ value: c, label: c })),
    ],
    [categories]
  );

  const subCategoryItems = React.useMemo(
    () => [
      { value: null, label: "Select a sub category" },
      ...subCategories.map((c) => ({ value: c, label: c })),
    ],
    [subCategories]
  );

  const addFiles = (fileList: FileList | null) => {
    if (!fileList?.length) return;
    setUploadError(null);
    const next: UploadedImage[] = [];
    for (const file of Array.from(fileList)) {
      if (images.length + next.length >= 6) {
        setUploadError("You can upload up to 6 images.");
        break;
      }
      if (file.size > 5 * 1024 * 1024) {
        setUploadError(`"${file.name}" exceeds the 5MB size limit.`);
        continue;
      }
      next.push({
        id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        preview: URL.createObjectURL(file),
      });
    }
    if (next.length) {
      setImages((prev) => [...prev, ...next]);
    }
  };

  const handleAddFromUrl = () => {
    const trimmed = mediaUrl.trim();
    if (!trimmed) return;
    if (images.length >= 6) {
      setUploadError("You can upload up to 6 images.");
      return;
    }
    setImages((prev) => [
      ...prev,
      { id: `url-${Date.now()}`, name: trimmed, preview: trimmed },
    ]);
    setMediaUrl("");
    setUrlDialogOpen(false);
    toast.success("Image added from URL.");
  };

  const onSubmit = (values: ProductFormValues) => {
    toast.success(`Published "${values.name}" to your catalog.`);
  };

  return (
    <div className="mx-auto max-w-5xl">
      <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className="mb-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            render={
              <Link
                href="/dashboard/pages/products"
                aria-label="Back to products"
              />
            }
            nativeButton={false}
          >
            <ChevronLeft />
          </Button>
          <h1 className="text-lg font-semibold tracking-tight">Add product</h1>
        </div>

        <div className="flex gap-2">
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              form.reset();
              setImages([]);
              setUploadError(null);
              toast.info("Changes discarded.");
            }}
          >
            Discard
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => toast.success("Product draft saved.")}
          >
            Save draft
          </Button>
          <Button type="submit">Publish</Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-6">
        <div className="space-y-4 lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Product details</CardTitle>
              <CardDescription>
                Name, identifiers and description
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="product-name">Name</Label>
                  <Input
                    id="product-name"
                    aria-invalid={Boolean(form.formState.errors.name)}
                    {...form.register("name")}
                  />
                  {form.formState.errors.name && (
                    <p className="text-xs text-destructive">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="product-sku">SKU</Label>
                    <Input id="product-sku" {...form.register("sku")} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="product-barcode">Barcode</Label>
                    <Input id="product-barcode" {...form.register("barcode")} />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="product-description">
                    Description (Optional)
                  </Label>
                  <Textarea
                    id="product-description"
                    {...form.register("description")}
                  />
                  <p className="text-sm text-muted-foreground">
                    Set a description to the product for better visibility.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Product images</CardTitle>
              <CardDescription>
                Up to 6 images, the first one is the cover
              </CardDescription>
              <CardAction>
                <Dialog open={urlDialogOpen} onOpenChange={setUrlDialogOpen}>
                  <DialogTrigger
                    render={<Button type="button" variant="outline" />}
                  >
                    <span className="hidden lg:block">Add media from URL</span>
                    <span className="block lg:hidden">Add URL</span>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Add Media From Url</DialogTitle>
                    </DialogHeader>
                    <div className="mt-2">
                      <Input
                        placeholder="https://www.example.com/image.jpg"
                        value={mediaUrl}
                        onChange={(e) => setMediaUrl(e.target.value)}
                      />
                    </div>
                    <DialogFooter>
                      <Button type="button" onClick={handleAddFromUrl}>
                        Add
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <div
                  onDragEnter={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                  }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    addFiles(e.dataTransfer.files);
                  }}
                  data-dragging={isDragging || undefined}
                  data-files={images.length > 0 || undefined}
                  className="relative flex min-h-52 flex-col items-center overflow-hidden rounded-xl border border-dashed border-input p-4 transition-colors not-data-[files]:justify-center has-[input:focus]:border-ring has-[input:focus]:ring-[3px] has-[input:focus]:ring-ring/50 data-[dragging=true]:bg-accent/50"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    multiple
                    className="sr-only"
                    aria-label="Upload image file"
                    onChange={(e) => addFiles(e.target.files)}
                  />

                  {images.length > 0 ? (
                    <div className="flex w-full flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="truncate text-sm font-medium">
                          Uploaded Files ({images.length})
                        </h3>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => fileInputRef.current?.click()}
                          disabled={images.length >= 6}
                        >
                          <Upload
                            className="-ms-0.5 size-3.5 opacity-60"
                            aria-hidden="true"
                          />
                          Add more
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                        {images.map((img) => (
                          <div
                            key={img.id}
                            className="relative aspect-square rounded-md border bg-accent"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={img.preview}
                              alt={img.name}
                              className="size-full rounded-[inherit] object-cover"
                            />
                            <Button
                              type="button"
                              onClick={() =>
                                setImages((prev) =>
                                  prev.filter((item) => item.id !== img.id)
                                )
                              }
                              size="icon"
                              aria-label="Remove image"
                              className="absolute -top-2 -right-2 size-6 rounded-full border-2 border-background shadow-none focus-visible:border-background"
                            >
                              <X className="size-3.5" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center px-4 py-3 text-center">
                      <div
                        className="mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border bg-background"
                        aria-hidden="true"
                      >
                        <ImageIcon className="size-4 opacity-60" />
                      </div>
                      <p className="mb-1.5 text-sm font-medium">
                        Drop your images here
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PNG or JPG (max. 5MB)
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-4"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload
                          className="-ms-1 opacity-60"
                          aria-hidden="true"
                        />
                        Select images
                      </Button>
                    </div>
                  )}
                </div>

                {uploadError && (
                  <div
                    className="flex items-center gap-1 text-xs text-destructive"
                    role="alert"
                  >
                    <AlertCircle className="size-3 shrink-0" />
                    <span>{uploadError}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Variants</CardTitle>
              <CardDescription>Size, color and other options</CardDescription>
              <CardAction>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => append({ option: "", value: "", price: "" })}
                >
                  <CirclePlus />
                  Add variant
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {fields.map((fieldItem, idx) => (
                  <div
                    key={fieldItem.id}
                    className="grid gap-4 lg:grid-flow-col"
                  >
                    <div className="grid gap-2">
                      {idx === 0 && <Label>Options</Label>}
                      <Controller
                        control={form.control}
                        name={`variants.${idx}.option`}
                        render={({ field }) => (
                          <Select
                            items={VARIANT_OPTIONS}
                            value={field.value || null}
                            onValueChange={(val) => field.onChange(val ?? "")}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent alignItemWithTrigger={false}>
                              <SelectGroup>
                                {VARIANT_OPTIONS.filter(
                                  (o) => o.value !== null
                                ).map((o) => (
                                  <SelectItem key={o.value!} value={o.value!}>
                                    {o.label}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        )}
                      />
                    </div>

                    <div className="grid gap-2">
                      {idx === 0 && (
                        <Label htmlFor={`variant-val-${idx}`}>Value</Label>
                      )}
                      <Input
                        id={`variant-val-${idx}`}
                        {...form.register(`variants.${idx}.value`)}
                      />
                    </div>

                    <div className="grid gap-2">
                      {idx === 0 && (
                        <Label htmlFor={`variant-price-${idx}`}>Price</Label>
                      )}
                      <Input
                        id={`variant-price-${idx}`}
                        {...form.register(`variants.${idx}.price`)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
              <CardDescription>Prices in USD</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="base-price">Base price</Label>
                  <Input id="base-price" {...form.register("price")} />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="discounted-price">Discounted price</Label>
                  <Input
                    id="discounted-price"
                    {...form.register("discounted_price")}
                  />
                </div>

                <Controller
                  control={form.control}
                  name="chargeTax"
                  render={({ field }) => (
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="charge-tax"
                        checked={field.value}
                        onCheckedChange={(checked) =>
                          field.onChange(Boolean(checked))
                        }
                      />
                      <Label htmlFor="charge-tax" className="font-normal">
                        Charge tax on this product
                      </Label>
                    </div>
                  )}
                />

                <Controller
                  control={form.control}
                  name="inStock"
                  render={({ field }) => (
                    <div className="flex items-center justify-between gap-2 border-t pt-4">
                      <Label htmlFor="in-stock" className="font-normal">
                        In stock
                      </Label>
                      <Switch
                        id="in-stock"
                        checked={field.value}
                        onCheckedChange={(checked) =>
                          field.onChange(Boolean(checked))
                        }
                      />
                    </div>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Status</CardTitle>
              <CardDescription>Visibility in your store</CardDescription>
            </CardHeader>
            <CardContent>
              <Controller
                control={form.control}
                name="status"
                render={({ field }) => (
                  <Select
                    items={STATUS_OPTIONS.map((s) => ({
                      value: s.value,
                      label: s.label,
                    }))}
                    value={field.value}
                    onValueChange={(val) => {
                      if (val) field.onChange(val);
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue>
                        {(val: string) => {
                          const opt =
                            STATUS_OPTIONS.find((s) => s.value === val) ??
                            STATUS_OPTIONS[0]!;
                          return (
                            <>
                              <span
                                className={`size-2 rounded-full ${opt.dot}`}
                              />
                              {opt.label}
                            </>
                          );
                        }}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      <SelectGroup>
                        {STATUS_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            <span
                              className={`size-2 rounded-full ${opt.dot}`}
                            />
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Categories</CardTitle>
              <CardDescription>
                Used for filters and navigation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Controller
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <div className="flex gap-2">
                      <div className="grow">
                        <Select
                          items={categoryItems}
                          value={field.value || null}
                          onValueChange={(val) => field.onChange(val ?? "")}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent alignItemWithTrigger={false}>
                            <SelectGroup>
                              {categories.map((cat) => (
                                <SelectItem key={cat} value={cat}>
                                  {cat}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                      <QuickAddCategoryPopover
                        label="Category"
                        onAdd={(name) => {
                          if (!categories.includes(name)) {
                            setCategories((prev) => [...prev, name]);
                          }
                          field.onChange(name);
                        }}
                      />
                    </div>
                  )}
                />

                <Controller
                  control={form.control}
                  name="sub_category"
                  render={({ field }) => (
                    <div className="flex gap-2">
                      <div className="grow">
                        <Select
                          items={subCategoryItems}
                          value={field.value || null}
                          onValueChange={(val) => field.onChange(val ?? "")}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent alignItemWithTrigger={false}>
                            <SelectGroup>
                              {subCategories.map((sub) => (
                                <SelectItem key={sub} value={sub}>
                                  {sub}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>
                      <QuickAddCategoryPopover
                        label="Sub category"
                        onAdd={(name) => {
                          if (!subCategories.includes(name)) {
                            setSubCategories((prev) => [...prev, name]);
                          }
                          field.onChange(name);
                        }}
                      />
                    </div>
                  )}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
    </div>
  );
}

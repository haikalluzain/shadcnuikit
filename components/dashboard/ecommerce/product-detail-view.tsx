"use client";

import * as React from "react";
import Link from "next/link";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CirclePlus,
  Heart,
  PenLine,
  ShoppingCart,
  Star,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  PRODUCT_COLORS,
  PRODUCT_DETAIL_REVIEWS,
  PRODUCT_GALLERY_IMAGES,
  PRODUCT_KEY_FEATURES,
  PRODUCT_SIZES,
  type ProductRecord,
  type ProductReview,
} from "@/data/ecommerce-pages";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function ProductDetailView({ product }: { product: ProductRecord }) {
  const gallery = React.useMemo(() => {
    const rest = PRODUCT_GALLERY_IMAGES.filter((img) => img !== product.image);
    return [product.image, ...rest].slice(0, 6);
  }, [product.image]);

  const [activeImgIdx, setActiveImgIdx] = React.useState(0);
  const [selectedColor, setSelectedColor] = React.useState("gray");
  const [selectedSize, setSelectedSize] = React.useState<string>("md");
  const [wishlisted, setWishlisted] = React.useState(false);

  const [reviews, setReviews] = React.useState<ProductReview[]>(
    PRODUCT_DETAIL_REVIEWS
  );
  const [visibleCount, setVisibleCount] = React.useState(7);
  const [reviewOpen, setReviewOpen] = React.useState(false);
  const [newRating, setNewRating] = React.useState(5);
  const [newAuthor, setNewAuthor] = React.useState("");
  const [newTitle, setNewTitle] = React.useState("");
  const [newBody, setNewBody] = React.useState("");

  const ordersCount = 250;
  const totalRevenue = product.price * ordersCount;

  const avgRating = React.useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / reviews.length;
  }, [reviews]);

  const ratingDistribution = React.useMemo(() => {
    return [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter((r) => r.rating === stars).length;
      const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
      return { stars, pct };
    });
  }, [reviews]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const author = newAuthor.trim() || "Guest User";
    const title = newTitle.trim();
    const body = newBody.trim();
    if (!title || !body) {
      toast.error("Please fill in both review title and comment.");
      return;
    }
    const initials = author
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("");
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author,
        initials: initials || "GU",
        rating: newRating,
        date: "Just now",
        title,
        body,
      },
      ...prev,
    ]);
    setNewAuthor("");
    setNewTitle("");
    setNewBody("");
    setNewRating(5);
    setReviewOpen(false);
    toast.success("Review submitted.");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-lg font-semibold tracking-tight">
            {product.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            Poetic Fashion
            <span className="mx-1.5">·</span>
            Published Oct 20, 2026
            <span className="mx-1.5">·</span>
            SKU {product.sku}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Delete product"
            onClick={() => toast.info(`Delete requested for ${product.name}.`)}
          >
            <Trash2 />
          </Button>
          <Button
            render={<Link href="/dashboard/pages/products/create" />}
            nativeButton={false}
          >
            <PenLine />
            <span className="hidden lg:inline">Edit</span>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-1">
          <div className="sticky top-20 space-y-4">
            <div className="relative overflow-hidden rounded-lg border bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={gallery[activeImgIdx]!}
                alt={product.name}
                className="aspect-3/2 w-full object-contain lg:aspect-square"
              />
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label="Previous image"
                onClick={() =>
                  setActiveImgIdx((prev) =>
                    prev === 0 ? gallery.length - 1 : prev - 1
                  )
                }
                className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-xs"
              >
                <ChevronLeft />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                aria-label="Next image"
                onClick={() =>
                  setActiveImgIdx((prev) =>
                    prev === gallery.length - 1 ? 0 : prev + 1
                  )
                }
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-xs"
              >
                <ChevronRight />
              </Button>
            </div>

            <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-6 xl:grid-cols-4">
              {gallery.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  className={cn(
                    "overflow-hidden rounded-lg border bg-card transition-opacity",
                    idx === activeImgIdx
                      ? "border-primary opacity-100 ring-1 ring-primary"
                      : "opacity-60 hover:opacity-90"
                  )}
                  aria-label={`View image ${idx + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt=""
                    className="aspect-square w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-4 xl:col-span-2">
          <Card className="py-0">
            <CardContent className="grid p-0 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1 p-(--card-spacing)">
                <p className="text-xs text-muted-foreground">Price</p>
                <p className="font-display text-xl tabular-nums">
                  {currencyFormatter.format(product.price)}
                </p>
              </div>
              <div className="space-y-1 border-t p-(--card-spacing) sm:border-s sm:border-t-0">
                <p className="text-xs text-muted-foreground">Orders</p>
                <p className="font-display text-xl tabular-nums">
                  {ordersCount}
                </p>
              </div>
              <div className="space-y-1 border-t p-(--card-spacing) lg:border-s lg:border-t-0">
                <p className="text-xs text-muted-foreground">Available stock</p>
                <p className="font-display text-xl tabular-nums">
                  {product.stock}
                </p>
              </div>
              <div className="space-y-1 border-t p-(--card-spacing) sm:border-s lg:border-t-0">
                <p className="text-xs text-muted-foreground">Total revenue</p>
                <p className="font-display text-xl tabular-nums">
                  {currencyFormatter.format(totalRevenue)}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Product details</CardTitle>
              <CardDescription>{product.category}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <div className="grid items-start gap-6 lg:grid-cols-5">
                <div className="space-y-5 lg:col-span-3">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-medium">Description</h3>
                    <p className="text-sm text-muted-foreground">
                      {product.description}.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-medium">Key features</h3>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {PRODUCT_KEY_FEATURES.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <Check className="size-3.5 shrink-0 text-foreground" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <dl className="divide-y rounded-lg border lg:col-span-2">
                  <div className="flex items-center justify-between gap-2 px-3 py-2.5 text-sm">
                    <dt className="text-muted-foreground">Category</dt>
                    <dd className="font-medium">{product.category}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3 py-2.5 text-sm">
                    <dt className="text-muted-foreground">SKU</dt>
                    <dd className="font-medium">{product.sku}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3 py-2.5 text-sm">
                    <dt className="text-muted-foreground">Brand</dt>
                    <dd className="font-medium">Poetic Fashion</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3 py-2.5 text-sm">
                    <dt className="text-muted-foreground">Weight</dt>
                    <dd className="font-medium">420 g</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap gap-x-10 gap-y-5 border-t pt-5">
                <div className="space-y-2.5">
                  <h3 className="text-sm font-medium">Color</h3>
                  <RadioGroup
                    value={selectedColor}
                    onValueChange={(val) => setSelectedColor(String(val))}
                    className="flex w-full gap-2"
                  >
                    {PRODUCT_COLORS.map((c) => {
                      const active = selectedColor === c.value;
                      return (
                        <div key={c.value} className="relative">
                          <RadioGroupItem
                            id={`color-${c.value}`}
                            value={c.value}
                            aria-label={c.label}
                            className="peer sr-only absolute"
                          />
                          <Label
                            htmlFor={`color-${c.value}`}
                            title={c.label}
                            className={cn(
                              "size-7 cursor-pointer rounded-full border ring-offset-2 ring-offset-background transition-shadow",
                              active && "ring-2 ring-primary"
                            )}
                            style={{ backgroundColor: c.swatch }}
                          >
                            <span className="sr-only">{c.label}</span>
                          </Label>
                        </div>
                      );
                    })}
                  </RadioGroup>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-sm font-medium">Size</h3>
                  <RadioGroup
                    value={selectedSize}
                    onValueChange={(val) => setSelectedSize(String(val))}
                    className="flex w-full gap-1.5"
                  >
                    {PRODUCT_SIZES.map((sz) => {
                      const active = selectedSize === sz;
                      return (
                        <div key={sz} className="relative">
                          <RadioGroupItem
                            id={`size-${sz}`}
                            value={sz}
                            aria-label={sz}
                            className="peer sr-only absolute"
                          />
                          <Label
                            htmlFor={`size-${sz}`}
                            className={cn(
                              "flex h-8 min-w-9 cursor-pointer items-center justify-center rounded-md border px-2 text-xs font-medium uppercase transition-colors hover:bg-muted",
                              active &&
                                "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                            )}
                          >
                            {sz}
                          </Label>
                        </div>
                      );
                    })}
                  </RadioGroup>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={() =>
                    toast.success(
                      `Added ${product.name} (${selectedSize.toUpperCase()}) to cart.`
                    )
                  }
                >
                  <ShoppingCart />
                  Add to cart
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setWishlisted((w) => !w);
                    toast.success(
                      wishlisted
                        ? "Removed from wishlist."
                        : "Added to wishlist."
                    );
                  }}
                >
                  <Heart
                    className={cn(
                      wishlisted && "fill-red-500 text-red-500"
                    )}
                  />
                  Wishlist
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card id="reviews">
            <CardHeader>
              <CardTitle>Reviews</CardTitle>
              <CardDescription>
                {reviews.length} customer reviews
              </CardDescription>
              <CardAction>
                <Dialog open={reviewOpen} onOpenChange={setReviewOpen}>
                  <DialogTrigger
                    render={<Button type="button" variant="outline" />}
                  >
                    <CirclePlus />
                    Submit review
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Submit a review</DialogTitle>
                      <DialogDescription>
                        Share your experience with {product.name}.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmitReview} className="space-y-4">
                      <div className="space-y-2">
                        <Label>Rating</Label>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewRating(star)}
                              aria-label={`${star} stars`}
                              className="p-0.5"
                            >
                              <Star
                                className={cn(
                                  "size-5",
                                  star <= newRating
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-muted-foreground/40"
                                )}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="review-author">Your name</Label>
                        <Input
                          id="review-author"
                          placeholder="Alex R."
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="review-title">Title</Label>
                        <Input
                          id="review-title"
                          placeholder="Summary of your review"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="review-body">Comment</Label>
                        <Textarea
                          id="review-body"
                          placeholder="Write your feedback..."
                          value={newBody}
                          onChange={(e) => setNewBody(e.target.value)}
                        />
                      </div>
                      <DialogFooter>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setReviewOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button type="submit">Post review</Button>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardAction>
            </CardHeader>

            <CardContent>
              <div className="grid gap-6 xl:grid-cols-3">
                <div className="order-last min-w-0 xl:order-first xl:col-span-2">
                  <div className="space-y-4">
                    <ul className="divide-y">
                      {reviews.slice(0, visibleCount).map((rev) => (
                        <li key={rev.id} className="space-y-2 py-4 first:pt-0">
                          <div className="flex items-center gap-3">
                            <Avatar className="size-8">
                              <AvatarFallback>{rev.initials}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium">
                                {rev.author}
                              </p>
                              <div className="flex items-center gap-0.5">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={cn(
                                      "size-3",
                                      star <= rev.rating
                                        ? "fill-amber-400 text-amber-400"
                                        : "text-muted-foreground/40"
                                    )}
                                  />
                                ))}
                              </div>
                            </div>
                            <span className="shrink-0 text-xs text-muted-foreground">
                              {rev.date}
                            </span>
                          </div>
                          <p className="text-sm font-medium">{rev.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {rev.body}
                          </p>
                        </li>
                      ))}
                    </ul>

                    {visibleCount < reviews.length && (
                      <div className="text-center">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setVisibleCount((c) => c + 5)}
                        >
                          Load more
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="order-first xl:order-last">
                  <div className="space-y-4 rounded-lg border p-4 xl:sticky xl:top-20">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-3xl tabular-nums">
                        {avgRating.toFixed(1)}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={cn(
                              "size-3.5",
                              star <= Math.round(avgRating)
                                ? "fill-amber-400 text-amber-400"
                                : "text-muted-foreground/40"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="-mt-2 text-xs text-muted-foreground">
                      Based on {reviews.length} reviews
                    </p>
                    <ul className="space-y-2">
                      {ratingDistribution.map((row) => (
                        <li
                          key={row.stars}
                          className="flex items-center gap-3 text-xs"
                        >
                          <span className="w-3 text-muted-foreground tabular-nums">
                            {row.stars}
                          </span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${row.pct}%` }}
                            />
                          </div>
                          <span className="w-8 text-end text-muted-foreground tabular-nums">
                            {row.pct}%
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

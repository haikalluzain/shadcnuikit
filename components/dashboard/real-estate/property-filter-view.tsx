"use client";

import * as React from "react";
import {
  ArrowUpDown,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Heart,
  Home,
  Hospital,
  Laptop,
  Mail,
  MapPin,
  MoreHorizontal,
  Phone,
  SlidersHorizontal,
  Star,
  Store,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { RealEstateProperty } from "@/data/real-estate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
} from "@/components/ui/drawer";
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
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";

const LOCATION_OPTIONS = [
  { value: "all", label: "All locations" },
  { value: "jakarta", label: "Jakarta, Indonesia" },
  { value: "bali", label: "Bali, Indonesia" },
  { value: "surabaya", label: "Surabaya, Indonesia" },
  { value: "new-york", label: "New York, USA" },
  { value: "ohio", label: "Ohio, USA" },
];

const BEDROOM_OPTIONS = [
  { value: "any", label: "Any" },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4+" },
];

const SORT_OPTIONS = [
  { value: "default", label: "Recommended" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "rating", label: "Highest rated" },
];

const PROPERTY_TYPES = [
  { id: "house", label: "House", icon: Home },
  { id: "medical", label: "Medical", icon: Hospital },
  { id: "office", label: "Office", icon: Laptop },
  { id: "shophouse", label: "Shophouse", icon: Store },
  { id: "apartment", label: "Apartment", icon: Building2 },
] as const;

const AMENITIES = [
  "Backyard",
  "Fireplace",
  "Garden",
  "Garage",
  "Gym",
  "Swimming Pool",
  "Surveillance Cameras",
  "Laundry",
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

function getTypeLabel(typeId: string) {
  return PROPERTY_TYPES.find((t) => t.id === typeId)?.label ?? typeId;
}

function PropertyGridCard({
  property,
  isFavorite,
  onOpenDetail,
  onToggleFavorite,
}: {
  property: RealEstateProperty;
  isFavorite: boolean;
  onOpenDetail: (p: RealEstateProperty) => void;
  onToggleFavorite: (id: number, e?: React.MouseEvent) => void;
}) {
  return (
    <Card
      className="cursor-pointer overflow-hidden pt-0 transition-colors hover:bg-muted/30"
      onClick={() => onOpenDetail(property)}
    >
      <div className="relative">
        <img
          src={property.image}
          alt={property.title}
          className="h-44 w-full object-cover"
        />
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          onClick={(e) => onToggleFavorite(property.id, e)}
          className={cn(
            "absolute top-2 right-2 rounded-full bg-background/80 text-muted-foreground backdrop-blur-sm hover:text-destructive",
            isFavorite && "text-destructive"
          )}
        >
          <Heart fill={isFavorite ? "currentColor" : "none"} />
        </Button>
        <div className="absolute bottom-2 left-2 flex items-baseline gap-1.5 rounded-full bg-background/90 px-3 py-1 text-sm shadow-xs backdrop-blur-sm">
          {property.originalPrice && (
            <s className="text-xs text-muted-foreground">
              {currencyFormatter.format(property.originalPrice)}
            </s>
          )}
          <span className="font-semibold">
            {currencyFormatter.format(property.price)}
          </span>
          <span className="text-xs text-muted-foreground">
            /{property.priceType}
          </span>
        </div>
      </div>

      <CardContent className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-semibold">{property.title}</h3>
            <div className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3 shrink-0" />
              <span className="truncate">{property.address}</span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-sm">
            <Star className="size-3.5 fill-amber-500 text-amber-500" />
            <span className="font-medium">{property.rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t pt-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Home className="size-3.5" />
            {property.rooms} {property.rooms === 1 ? "room" : "rooms"}
          </span>
          {property.beds > 0 && (
            <span className="flex items-center gap-1.5">
              <BedDouble className="size-3.5" />
              {property.beds} {property.beds === 1 ? "bed" : "beds"}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Bath className="size-3.5" />
            {property.baths} {property.baths === 1 ? "bath" : "baths"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export function PropertyFilterView({
  properties,
}: {
  properties: RealEstateProperty[];
}) {
  const [location, setLocation] = React.useState("all");
  const [priceRange, setPriceRange] = React.useState("all");
  const [customRange, setCustomRange] = React.useState<number[]>([8000, 40000]);
  const [selectedType, setSelectedType] = React.useState("all");
  const [bedroom, setBedroom] = React.useState("any");
  const [selectedAmenities, setSelectedAmenities] = React.useState<string[]>(
    []
  );
  const [sortBy, setSortBy] = React.useState("default");
  const [page, setPage] = React.useState(1);

  const [favorites, setFavorites] = React.useState<number[]>(() =>
    properties.filter((p) => p.isFavorite).map((p) => p.id)
  );
  const [activeProperty, setActiveProperty] =
    React.useState<RealEstateProperty | null>(null);
  const [detailOpen, setDetailOpen] = React.useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  const resetFilters = () => {
    setLocation("all");
    setPriceRange("all");
    setCustomRange([8000, 40000]);
    setSelectedType("all");
    setBedroom("any");
    setSelectedAmenities([]);
    setPage(1);
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity]
    );
    setPage(1);
  };

  const toggleFavorite = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openDetail = (property: RealEstateProperty) => {
    setActiveProperty(property);
    setDetailOpen(true);
  };

  const filtered = React.useMemo(() => {
    let result = [...properties];
    if (location !== "all") {
      result = result.filter((p) => p.location === location);
    }
    if (priceRange === "under-10k") {
      result = result.filter((p) => p.price < 10000);
    } else if (priceRange === "10k-20k") {
      result = result.filter((p) => p.price >= 10000 && p.price <= 20000);
    } else if (priceRange === "20k+") {
      result = result.filter((p) => p.price > 20000);
    } else if (priceRange === "custom") {
      result = result.filter(
        (p) => p.price >= customRange[0] && p.price <= customRange[1]
      );
    }
    if (selectedType !== "all") {
      result = result.filter((p) => p.propertyType === selectedType);
    }
    if (bedroom !== "any") {
      const target = bedroom === "4" ? 4 : Number.parseInt(bedroom, 10);
      result = result.filter((p) =>
        bedroom === "4" ? p.beds >= target : p.beds === target
      );
    }
    if (selectedAmenities.length > 0) {
      result = result.filter((p) =>
        selectedAmenities.every((amenity) => p.amenities.includes(amenity))
      );
    }

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [
    properties,
    location,
    priceRange,
    customRange,
    selectedType,
    bedroom,
    selectedAmenities,
    sortBy,
  ]);

  const maxPrice = React.useMemo(
    () =>
      10000 * Math.ceil(Math.max(...properties.map((p) => p.price)) / 10000),
    [properties]
  );

  const pageSize = 9;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const pageTokens = React.useMemo(() => {
    const tokens: (number | "ellipsis")[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) tokens.push(i);
    } else {
      tokens.push(1);
      if (currentPage > 3) tokens.push("ellipsis");
      for (
        let i = Math.max(2, currentPage - 1);
        i <= Math.min(totalPages - 1, currentPage + 1);
        i++
      ) {
        tokens.push(i);
      }
      if (currentPage < totalPages - 2) tokens.push("ellipsis");
      tokens.push(totalPages);
    }
    return tokens;
  }, [currentPage, totalPages]);

  const filterForm = (
    <>
      <div>
        <Label className="mb-2 block text-sm font-medium">Location</Label>
        <Select
          value={location}
          items={LOCATION_OPTIONS}
          onValueChange={(value) => {
            if (value) {
              setLocation(value);
              setPage(1);
            }
          }}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select location" />
          </SelectTrigger>
          <SelectContent align="start" alignItemWithTrigger={false}>
            <SelectGroup>
              {LOCATION_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="mb-3 block text-sm font-medium">Price range</Label>
        <RadioGroup
          value={priceRange}
          onValueChange={(value) => {
            setPriceRange(value);
            setPage(1);
          }}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="all" id="r0" />
            <Label htmlFor="r0" className="text-sm font-normal">
              All prices
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="under-10k" id="r-under" />
            <Label htmlFor="r-under" className="text-sm font-normal">
              Under $10,000
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="10k-20k" id="r1" />
            <Label htmlFor="r1" className="text-sm font-normal">
              $10,000 to $20,000
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="20k+" id="r2" />
            <Label htmlFor="r2" className="text-sm font-normal">
              More than $20,000
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="custom" id="r3" />
            <Label htmlFor="r3" className="text-sm font-normal">
              Custom
            </Label>
          </div>
        </RadioGroup>

        {priceRange === "custom" && (
          <div className="mt-4">
            <div className="mb-2 flex justify-between text-sm text-muted-foreground">
              <span>${(customRange[0] / 1000).toFixed(0)}K</span>
              <span>${(customRange[1] / 1000).toFixed(0)}K</span>
            </div>
            <Slider
              value={customRange}
              onValueChange={(val) => {
                if (Array.isArray(val)) {
                  setCustomRange([...val]);
                  setPage(1);
                }
              }}
              min={1000}
              max={maxPrice}
              step={1000}
              className="w-full"
            />
          </div>
        )}
      </div>

      <div>
        <Label className="mb-3 block text-sm font-medium">Property type</Label>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedType === "all" ? "default" : "outline"}
            size="sm"
            className="rounded-full"
            onClick={() => {
              setSelectedType("all");
              setPage(1);
            }}
          >
            All
          </Button>
          {PROPERTY_TYPES.map((item) => {
            const Icon = item.icon;
            const active = selectedType === item.id;
            return (
              <Button
                key={item.id}
                variant={active ? "default" : "outline"}
                size="sm"
                className="rounded-full"
                onClick={() => {
                  setSelectedType(item.id);
                  setPage(1);
                }}
              >
                <Icon />
                {item.label}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <Label className="mb-2 block text-sm font-medium">Bedrooms</Label>
          <Select
            value={bedroom}
            items={BEDROOM_OPTIONS}
            onValueChange={(value) => {
              if (value) {
                setBedroom(value);
                setPage(1);
              }
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent align="start" alignItemWithTrigger={false}>
              <SelectGroup>
                {BEDROOM_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label className="mb-3 block text-sm font-medium">Amenities</Label>
        <div className="flex flex-wrap gap-2">
          {AMENITIES.map((amenity) => {
            const active = selectedAmenities.includes(amenity);
            return (
              <Button
                key={amenity}
                variant={active ? "default" : "outline"}
                size="sm"
                className="rounded-full"
                onClick={() => toggleAmenity(amenity)}
              >
                {amenity}
              </Button>
            );
          })}
        </div>
      </div>

      <Button
        className="w-full xl:hidden"
        onClick={() => setMobileFiltersOpen(false)}
      >
        Show {filtered.length} results
      </Button>
    </>
  );

  return (
    <div className="flex gap-4">
      <aside className="hidden w-80 shrink-0 xl:block">
        <Card>
          <CardHeader>
            <CardTitle>Filter</CardTitle>
            <CardAction>
              <Button variant="link" onClick={resetFilters} size="xs">
                Reset
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent className="space-y-6">{filterForm}</CardContent>
        </Card>
      </aside>

      <main className="min-w-0 flex-1">
        <div className="mb-4 flex justify-between gap-4 sm:items-center">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="xl:hidden"
              onClick={() => setMobileFiltersOpen(true)}
              aria-label="Open filters"
            >
              <SlidersHorizontal />
            </Button>
            <h1 className="text-lg font-semibold tracking-tight">Properties</h1>
          </div>
          <div className="flex items-center gap-2">
            <Select
              value={sortBy}
              items={SORT_OPTIONS}
              onValueChange={(value) => {
                if (value) setSortBy(value);
              }}
            >
              <SelectTrigger className="max-sm:w-8 max-sm:justify-center max-sm:p-0 max-sm:*:data-[slot=select-value]:hidden max-sm:[&>svg:last-child]:hidden">
                <ArrowUpDown className="size-4 text-muted-foreground sm:hidden" />
                <SelectValue placeholder="Recommended" />
              </SelectTrigger>
              <SelectContent align="end" alignItemWithTrigger={false}>
                <SelectGroup>
                  {SORT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        {pageItems.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center gap-3 rounded-lg border border-dashed text-center">
            <p className="text-sm font-medium">
              No properties match these filters
            </p>
            <p className="-mt-2 text-sm text-muted-foreground">
              Try widening the price range or removing an amenity.
            </p>
            <Button variant="outline" onClick={resetFilters}>
              Reset filters
            </Button>
          </div>
        ) : (
          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pageItems.map((property) => (
              <PropertyGridCard
                key={property.id}
                property={property}
                isFavorite={favorites.includes(property.id)}
                onOpenDetail={openDetail}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}

        {filtered.length > 0 && (
          <div className="flex items-center justify-between gap-4">
            <p className="flex-1 text-sm text-muted-foreground tabular-nums">
              Showing {(currentPage - 1) * pageSize + 1} to{" "}
              {Math.min(currentPage * pageSize, filtered.length)} of{" "}
              {filtered.length} properties
            </p>

            {totalPages > 1 && (
              <nav
                role="navigation"
                aria-label="pagination"
                className="flex w-auto justify-end"
              >
                <ul className="flex items-center gap-0.5">
                  <li>
                    <Button
                      variant="ghost"
                      size="default"
                      className="pl-1.5!"
                      disabled={currentPage === 1}
                      onClick={() => setPage(Math.max(1, currentPage - 1))}
                    >
                      <ChevronLeft />
                      <span className="hidden sm:block">Previous</span>
                    </Button>
                  </li>
                  {pageTokens.map((token, idx) =>
                    token === "ellipsis" ? (
                      <li key={`ellipsis-${idx}`}>
                        <span className="flex size-8 items-center justify-center">
                          <MoreHorizontal className="size-4" />
                        </span>
                      </li>
                    ) : (
                      <li key={token}>
                        <Button
                          variant={currentPage === token ? "outline" : "ghost"}
                          size="icon"
                          onClick={() => setPage(token)}
                        >
                          {token}
                        </Button>
                      </li>
                    )
                  )}
                  <li>
                    <Button
                      variant="ghost"
                      size="default"
                      className="pr-1.5!"
                      disabled={currentPage === totalPages}
                      onClick={() =>
                        setPage(Math.min(totalPages, currentPage + 1))
                      }
                    >
                      <span className="hidden sm:block">Next</span>
                      <ChevronRight />
                    </Button>
                  </li>
                </ul>
              </nav>
            )}
          </div>
        )}
      </main>

      <Drawer
        swipeDirection="left"
        open={mobileFiltersOpen}
        onOpenChange={setMobileFiltersOpen}
      >
        <DrawerContent className="overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between">
              <DrawerTitle className="text-lg font-semibold">Filter</DrawerTitle>
              <Button variant="link" onClick={resetFilters} size="xs">
                Reset
              </Button>
            </div>
            <Separator className="my-4" />
            <div className="space-y-6">{filterForm}</div>
          </div>
        </DrawerContent>
      </Drawer>

      <Drawer
        swipeDirection="right"
        open={detailOpen}
        onOpenChange={setDetailOpen}
      >
        <DrawerContent className="overflow-y-auto">
          <DrawerTitle className="sr-only">
            {activeProperty?.title ?? "Property details"}
          </DrawerTitle>
          {activeProperty && (
            <>
              <div className="relative">
                <img
                  src={activeProperty.image}
                  alt={activeProperty.title}
                  className="aspect-video w-full object-cover"
                />
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => toggleFavorite(activeProperty.id)}
                  className={cn(
                    "absolute top-3 left-3 rounded-full bg-background text-muted-foreground hover:text-destructive",
                    favorites.includes(activeProperty.id) && "text-destructive"
                  )}
                  aria-label="Toggle favorite"
                >
                  <Heart
                    fill={
                      favorites.includes(activeProperty.id)
                        ? "currentColor"
                        : "none"
                    }
                  />
                </Button>
              </div>
              <div className="p-4">
                <div className="mb-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <h4 className="text-lg font-semibold">
                        {activeProperty.title}
                      </h4>
                      <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="size-3 shrink-0" />
                        <span className="truncate">
                          {activeProperty.address}
                        </span>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Star className="size-4 fill-amber-500 text-amber-500" />
                      <span className="text-sm font-medium text-muted-foreground">
                        {activeProperty.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex flex-wrap items-baseline gap-2">
                    {activeProperty.originalPrice && (
                      <span className="text-base text-muted-foreground line-through sm:text-lg">
                        {currencyFormatter.format(activeProperty.originalPrice)}
                      </span>
                    )}
                    <span className="font-display text-2xl tabular-nums">
                      {currencyFormatter.format(activeProperty.price)}
                    </span>
                    <span className="text-muted-foreground">
                      /{activeProperty.priceType}
                    </span>
                  </div>
                </div>

                <div className="mb-6 flex flex-wrap gap-2 sm:gap-3">
                  <Badge
                    variant="outline"
                    className="gap-1.5 px-2.5 py-1.5 text-xs font-normal sm:px-3 sm:py-2 sm:text-sm"
                  >
                    <Home className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    {activeProperty.rooms}{" "}
                    {activeProperty.rooms === 1 ? "room" : "rooms"}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="gap-1.5 px-2.5 py-1.5 text-xs font-normal sm:px-3 sm:py-2 sm:text-sm"
                  >
                    <BedDouble className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    {activeProperty.beds}{" "}
                    {activeProperty.beds === 1 ? "bed" : "beds"}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="gap-1.5 px-2.5 py-1.5 text-xs font-normal sm:px-3 sm:py-2 sm:text-sm"
                  >
                    <Bath className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    {activeProperty.baths}{" "}
                    {activeProperty.baths === 1 ? "bath" : "baths"}
                  </Badge>
                </div>

                <div className="mb-6">
                  <h4 className="mb-2 text-sm font-medium">Property type</h4>
                  <Badge variant="secondary" className="text-sm">
                    {getTypeLabel(activeProperty.propertyType)}
                  </Badge>
                </div>

                <div className="mb-6">
                  <h4 className="mb-3 text-sm font-medium">Amenities</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProperty.amenities.map((amenity) => (
                      <Badge
                        key={amenity}
                        variant="outline"
                        className="font-normal"
                      >
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="mb-3 text-sm font-medium">Description</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    This beautiful{" "}
                    {getTypeLabel(activeProperty.propertyType).toLowerCase()} is
                    located in {activeProperty.address}. Featuring{" "}
                    {activeProperty.rooms} spacious rooms,{" "}
                    {activeProperty.beds} comfortable bedrooms, and{" "}
                    {activeProperty.baths} modern bathrooms. The property comes
                    with excellent amenities including{" "}
                    {activeProperty.amenities.join(", ").toLowerCase()}.
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="mb-3 text-sm font-medium">Contact</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>+62 812 3456 7890</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span>contact@realestate.com</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    className="flex-1"
                    onClick={() =>
                      toast.success(
                        `Scheduled visit for ${activeProperty.title}.`
                      )
                    }
                  >
                    <Calendar />
                    Schedule visit
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() =>
                      toast.info(
                        `Opening chat with agent for ${activeProperty.title}.`
                      )
                    }
                  >
                    <Phone />
                    Contact agent
                  </Button>
                </div>
              </div>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
}

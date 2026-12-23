"use client";

import * as React from "react";
import { Truck } from "lucide-react";
import type { PaddingOptions } from "maplibre-gl";
import { vehicleStatusMeta, type Vehicle } from "@/data/logistics";
import { cn } from "@/lib/utils";
import {
  Map,
  MapControls,
  MapMarker,
  MapRoute,
  MarkerContent,
  MarkerTooltip,
  RouteProgress,
  useMap,
} from "@/components/ui/map";

const NYC_BOUNDS: [[number, number], [number, number]] = [
  [-74.12, 40.64],
  [-73.8, 40.82],
];

type BoundsPadding = number | PaddingOptions;

function computeRouteBounds(
  coords: [number, number][]
): [[number, number], [number, number]] {
  let minLng = Infinity;
  let minLat = Infinity;
  let maxLng = -Infinity;
  let maxLat = -Infinity;
  for (const [lng, lat] of coords) {
    minLng = Math.min(minLng, lng);
    maxLng = Math.max(maxLng, lng);
    minLat = Math.min(minLat, lat);
    maxLat = Math.max(maxLat, lat);
  }
  return [
    [minLng, minLat],
    [maxLng, maxLat],
  ];
}

function FitBoundsController({
  bounds,
  padding,
}: {
  bounds: [[number, number], [number, number]] | null;
  padding?: BoundsPadding;
}) {
  const { map, isLoaded } = useMap();
  const key =
    (bounds ? bounds.flat().join(",") : "city") +
    JSON.stringify(padding ?? null);

  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (!map || !isLoaded) return;
    const apply = (duration: number) =>
      map.fitBounds(bounds ?? NYC_BOUNDS, {
        padding: bounds && padding ? padding : 32,
        duration,
        maxZoom: 14,
      });
    apply(700);
    const onResize = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => apply(0), 150);
    };
    map.on("resize", onResize);
    return () => {
      if (timer) clearTimeout(timer);
      map.off("resize", onResize);
    };
    // Key encodes serialized bounds/padding intentionally
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, isLoaded, key]);

  return null;
}

export function FleetMap({
  vehicles,
  selectedId,
  onSelect,
  showAllRoutes = true,
  focusSelected = false,
  focusPadding,
  className,
  children,
}: {
  vehicles: Vehicle[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  showAllRoutes?: boolean;
  focusSelected?: boolean;
  focusPadding?: BoundsPadding;
  className?: string;
  children?: React.ReactNode;
}) {
  const selected = vehicles.find((v) => v.id === selectedId);
  const selectedBounds =
    focusSelected && selected?.route
      ? computeRouteBounds(selected.route.coordinates)
      : null;

  const orderedMarkers = [
    ...vehicles.filter((v) => v.id !== selectedId),
    ...vehicles.filter((v) => v.id === selectedId),
  ];

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Map
        bounds={NYC_BOUNDS}
        fitBoundsOptions={{ padding: 48 }}
        scrollZoom={false}
        attributionControl={{ compact: true }}
      >
        {vehicles.map((v) => {
          if (!v.route) return null;
          const isSelected = v.id === selectedId;
          if (!showAllRoutes && !isSelected) return null;
          const statusColor = vehicleStatusMeta[v.status].color;
          return (
            <MapRoute
              key={`route-${v.id}`}
              id={`route-${v.id}`}
              coordinates={v.route.coordinates}
              progress={v.route.progress}
              color="#a1a1aa"
              width={3}
              opacity={selectedId && !isSelected ? 0.45 : 0.8}
              active={isSelected}
              activeColor="#71717a"
              activeWidth={5}
              activeOpacity={0.9}
              onClick={() => onSelect?.(v.id)}
            >
              <RouteProgress color={statusColor} />
            </MapRoute>
          );
        })}

        {orderedMarkers.map((v) => {
          const isSelected = v.id === selectedId;
          const meta = vehicleStatusMeta[v.status];
          return (
            <MapMarker
              key={`marker-${v.id}`}
              longitude={v.location.lng}
              latitude={v.location.lat}
              anchor="center"
              onClick={() => onSelect?.(v.id)}
            >
              <MarkerContent>
                <span
                  className={cn(
                    "flex items-center justify-center rounded-full border-2 border-white text-white shadow-md transition-transform",
                    isSelected ? "size-9 scale-100" : "size-7 hover:scale-110"
                  )}
                  style={{
                    backgroundColor: meta.color,
                    boxShadow: isSelected
                      ? `0 0 0 6px ${meta.color}33`
                      : undefined,
                  }}
                >
                  <Truck className={isSelected ? "size-4" : "size-3.5"} />
                </span>
              </MarkerContent>
              <MarkerTooltip>
                {v.id} · {meta.label}
              </MarkerTooltip>
            </MapMarker>
          );
        })}

        <FitBoundsController bounds={selectedBounds} padding={focusPadding} />
        <MapControls position="bottom-right" showZoom showFullscreen />
      </Map>
      {children}
    </div>
  );
}

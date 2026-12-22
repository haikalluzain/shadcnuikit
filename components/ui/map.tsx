"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { useTheme } from "next-themes";
import "maplibre-gl/dist/maplibre-gl.css";
import type {
  AttributionControlOptions,
  FitBoundsOptions,
  LngLatBoundsLike,
  Map as MapLibreMap,
  Marker as MapLibreMarker,
  MarkerOptions,
} from "maplibre-gl";
import { Loader2, Locate, Maximize, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type MapLibreModule = typeof import("maplibre-gl");

const DEFAULT_STYLES = {
  light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
  dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
};

interface MapContextValue {
  map: MapLibreMap | null;
  mapLib: MapLibreModule | null;
  isLoaded: boolean;
  resolvedTheme: "light" | "dark";
  fallbackBounds?: [[number, number], [number, number]];
  fallbackMode: boolean;
}

const MapContext = React.createContext<MapContextValue | null>(null);

export function useMap() {
  const ctx = React.useContext(MapContext);
  if (!ctx) {
    throw new Error("useMap must be used within a Map component");
  }
  return ctx;
}

interface MarkerContextValue {
  marker: MapLibreMarker | null;
  map: MapLibreMap | null;
  longitude: number;
  latitude: number;
  onClick?: (e: MouseEvent) => void;
  onMouseEnter?: (e: MouseEvent) => void;
  onMouseLeave?: (e: MouseEvent) => void;
}

const MarkerContext = React.createContext<MarkerContextValue | null>(null);

function useMarkerContext() {
  const ctx = React.useContext(MarkerContext);
  if (!ctx) {
    throw new Error("Marker components must be used within MapMarker");
  }
  return ctx;
}

function MapLoader() {
  return (
    <div className="bg-background/50 absolute inset-0 z-10 flex items-center justify-center">
      <div className="flex gap-1">
        <span className="bg-muted-foreground/60 size-1.5 animate-pulse rounded-full" />
        <span className="bg-muted-foreground/60 size-1.5 animate-pulse rounded-full [animation-delay:150ms]" />
        <span className="bg-muted-foreground/60 size-1.5 animate-pulse rounded-full [animation-delay:300ms]" />
      </div>
    </div>
  );
}

let cachedMapLibrePromise: Promise<MapLibreModule> | null = null;

function loadMapLibre(): Promise<MapLibreModule> {
  if (!cachedMapLibrePromise) {
    cachedMapLibrePromise = import("maplibre-gl")
      .then((mod) => {
        if (!mod.getWorkerUrl()) {
          mod.setWorkerUrl(
            `https://unpkg.com/maplibre-gl@${mod.getVersion()}/dist/maplibre-gl-worker.mjs`
          );
        }
        return mod;
      })
      .catch((err) => {
        cachedMapLibrePromise = null;
        throw err;
      });
  }
  return cachedMapLibrePromise;
}

export interface MapProps {
  children?: React.ReactNode;
  className?: string;
  theme?: "light" | "dark";
  styles?: { light?: string; dark?: string };
  bounds?: LngLatBoundsLike;
  fitBoundsOptions?: FitBoundsOptions;
  center?: [number, number];
  zoom?: number;
  scrollZoom?: boolean;
  renderWorldCopies?: boolean;
  attributionControl?: false | AttributionControlOptions;
  loading?: boolean;
}

export function Map({
  children,
  className,
  theme,
  styles,
  bounds,
  fitBoundsOptions,
  center,
  zoom,
  scrollZoom = false,
  renderWorldCopies = false,
  attributionControl = { compact: true },
  loading = false,
}: MapProps) {
  const { resolvedTheme: appTheme } = useTheme();
  const resolvedTheme: "light" | "dark" =
    theme ?? (appTheme === "dark" ? "dark" : "light");

  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [mapLib, setMapLib] = React.useState<MapLibreModule | null>(null);
  const [map, setMap] = React.useState<MapLibreMap | null>(null);
  const [isLoaded, setIsLoaded] = React.useState(false);
  const [isStyleReady, setIsStyleReady] = React.useState(false);
  const [fallbackMode, setFallbackMode] = React.useState(false);
  const activeStyleRef = React.useRef<string | null>(null);

  const mapStyles = React.useMemo(
    () => ({
      light: styles?.light ?? DEFAULT_STYLES.light,
      dark: styles?.dark ?? DEFAULT_STYLES.dark,
    }),
    [styles?.dark, styles?.light]
  );

  const initRef = React.useRef({
    bounds,
    fitBoundsOptions,
    center,
    zoom,
    scrollZoom,
    renderWorldCopies,
    attributionControl,
    resolvedTheme,
    mapStyles,
  });

  React.useEffect(() => {
    initRef.current = {
      bounds,
      fitBoundsOptions,
      center,
      zoom,
      scrollZoom,
      renderWorldCopies,
      attributionControl,
      resolvedTheme,
      mapStyles,
    };
  });

  React.useEffect(() => {
    let instance: MapLibreMap | null = null;
    let cancelled = false;

    loadMapLibre()
      .then((mod) => {
        if (cancelled || !containerRef.current) return;
        const cfg = initRef.current;
        const initialStyle =
          cfg.resolvedTheme === "dark"
            ? cfg.mapStyles.dark
            : cfg.mapStyles.light;
        activeStyleRef.current = initialStyle;

        try {
          instance = new mod.Map({
            container: containerRef.current,
            style: initialStyle,
            renderWorldCopies: cfg.renderWorldCopies,
            attributionControl: cfg.attributionControl,
            scrollZoom: cfg.scrollZoom,
            bounds: cfg.bounds,
            fitBoundsOptions: cfg.fitBoundsOptions,
            center: cfg.center,
            zoom: cfg.zoom,
          });
          if (!instance.painter) {
            throw new Error("MapLibre painter unavailable");
          }
        } catch {
          setFallbackMode(true);
          setIsLoaded(true);
          return;
        }

        instance.on("load", () => {
          if (!cancelled) setIsLoaded(true);
        });
        instance.on("style.load", () => {
          if (!cancelled) setIsStyleReady(true);
        });
        instance.on("error", () => {
          if (!cancelled) setIsLoaded(true);
        });

        setMapLib(mod);
        setMap(instance);
      })
      .catch(() => {
        if (!cancelled) {
          setFallbackMode(true);
          setIsLoaded(true);
        }
      });

    return () => {
      cancelled = true;
      if (instance) {
        instance.remove();
      }
      setIsLoaded(false);
      setIsStyleReady(false);
      setMap(null);
    };
  }, []);

  React.useEffect(() => {
    if (!map) return;
    const nextStyle =
      resolvedTheme === "dark" ? mapStyles.dark : mapStyles.light;
    if (activeStyleRef.current !== nextStyle) {
      activeStyleRef.current = nextStyle;
      setIsStyleReady(false);
      map.setStyle(nextStyle, { diff: false });
    }
  }, [map, mapStyles, resolvedTheme]);

  React.useEffect(() => {
    if (!map || !bounds) return;
    map.fitBounds(bounds, fitBoundsOptions);
  }, [map, bounds, fitBoundsOptions]);

  const fallbackBounds = React.useMemo(() => {
    if (
      Array.isArray(bounds) &&
      bounds.length === 2 &&
      Array.isArray(bounds[0]) &&
      Array.isArray(bounds[1])
    ) {
      return bounds as [[number, number], [number, number]];
    }
    return [
      [-125, -32],
      [110, 74],
    ] as [[number, number], [number, number]];
  }, [bounds]);

  const contextValue = React.useMemo<MapContextValue>(
    () => ({
      map,
      mapLib,
      isLoaded: isLoaded && (isStyleReady || fallbackMode),
      resolvedTheme,
      fallbackBounds,
      fallbackMode,
    }),
    [
      map,
      mapLib,
      isLoaded,
      isStyleReady,
      fallbackMode,
      resolvedTheme,
      fallbackBounds,
    ]
  );

  return (
    <MapContext.Provider value={contextValue}>
      <div
        ref={containerRef}
        className={cn(
          "relative h-full w-full",
          fallbackMode &&
            "bg-muted/30 bg-[radial-gradient(circle_at_1px_1px,var(--border)_1px,transparent_0)] [background-size:18px_18px]",
          className
        )}
      >
        {(!isLoaded || loading) && <MapLoader />}
        {(map || fallbackMode) && children}
      </div>
    </MapContext.Provider>
  );
}

export interface MapMarkerProps extends MarkerOptions {
  longitude: number;
  latitude: number;
  children?: React.ReactNode;
  onClick?: (e: MouseEvent) => void;
  onMouseEnter?: (e: MouseEvent) => void;
  onMouseLeave?: (e: MouseEvent) => void;
}

export function MapMarker({
  longitude,
  latitude,
  children,
  draggable = false,
  anchor = "bottom",
  onClick,
  onMouseEnter,
  onMouseLeave,
  ...markerOptions
}: MapMarkerProps) {
  const { map, mapLib } = useMap();

  const marker = React.useMemo(() => {
    if (!mapLib) return null;
    const element = document.createElement("div");
    return new mapLib.Marker({
      anchor,
      ...markerOptions,
      element,
      draggable,
    }).setLngLat([longitude, latitude]);
    // Marker instance stays mounted across coordinate updates
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapLib]);

  React.useEffect(() => {
    const element = marker?.getElement();
    if (!element) return;
    const handleClick = (e: MouseEvent) => onClick?.(e);
    const handleEnter = (e: MouseEvent) => onMouseEnter?.(e);
    const handleLeave = (e: MouseEvent) => onMouseLeave?.(e);
    element.addEventListener("click", handleClick);
    element.addEventListener("mouseenter", handleEnter);
    element.addEventListener("mouseleave", handleLeave);
    return () => {
      element.removeEventListener("click", handleClick);
      element.removeEventListener("mouseenter", handleEnter);
      element.removeEventListener("mouseleave", handleLeave);
    };
  }, [marker, onClick, onMouseEnter, onMouseLeave]);

  React.useEffect(() => {
    if (!map || !marker) return;
    marker.addTo(map);
    return () => {
      marker.remove();
    };
  }, [map, marker]);

  React.useEffect(() => {
    if (!marker) return;
    const current = marker.getLngLat();
    if (current.lng !== longitude || current.lat !== latitude) {
      marker.setLngLat([longitude, latitude]);
    }
    if (marker.isDraggable() !== draggable) {
      marker.setDraggable(draggable);
    }
  }, [marker, longitude, latitude, draggable]);

  const value = React.useMemo<MarkerContextValue>(
    () => ({
      marker,
      map,
      longitude,
      latitude,
      onClick,
      onMouseEnter,
      onMouseLeave,
    }),
    [marker, map, longitude, latitude, onClick, onMouseEnter, onMouseLeave]
  );

  return (
    <MarkerContext.Provider value={value}>{children}</MarkerContext.Provider>
  );
}

export function MarkerContent({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  const { marker, longitude, latitude, onClick, onMouseEnter, onMouseLeave } =
    useMarkerContext();
  const { fallbackMode, fallbackBounds } = useMap();

  if (fallbackMode && fallbackBounds) {
    const [[minLng, minLat], [maxLng, maxLat]] = fallbackBounds;
    const xPct = Math.min(
      92,
      Math.max(8, ((longitude - minLng) / (maxLng - minLng)) * 100)
    );
    const yPct = Math.min(
      88,
      Math.max(12, (1 - (latitude - minLat) / (maxLat - minLat)) * 100)
    );
    return (
      <div
        className={cn(
          "group/marker absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer",
          className
        )}
        style={{ left: `${xPct}%`, top: `${yPct}%` }}
        onClick={(e) => onClick?.(e.nativeEvent)}
        onMouseEnter={(e) => onMouseEnter?.(e.nativeEvent)}
        onMouseLeave={(e) => onMouseLeave?.(e.nativeEvent)}
      >
        {children}
      </div>
    );
  }

  const target = marker?.getElement();
  if (!target) return null;

  return createPortal(
    <div className={cn("relative cursor-pointer", className)}>{children}</div>,
    target
  );
}

export function MarkerTooltip({
  children,
  className,
  offset = 16,
  maxWidth,
}: {
  children?: React.ReactNode;
  className?: string;
  offset?: number;
  maxWidth?: string;
}) {
  const { marker, map } = useMarkerContext();
  const { mapLib, fallbackMode } = useMap();
  const container = React.useMemo(
    () => (typeof document !== "undefined" ? document.createElement("div") : null),
    []
  );

  const popup = React.useMemo(() => {
    if (!mapLib || fallbackMode) return null;
    return new mapLib.Popup({
      offset,
      closeOnClick: true,
      closeButton: false,
    }).setMaxWidth(maxWidth ?? "none");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapLib, fallbackMode]);

  React.useEffect(() => {
    if (!popup || !map || !marker || !container) return;
    popup.setDOMContent(container);
    const el = marker.getElement();
    const show = () => popup.setLngLat(marker.getLngLat()).addTo(map);
    const hide = () => popup.remove();
    el?.addEventListener("mouseenter", show);
    el?.addEventListener("mouseleave", hide);
    return () => {
      el?.removeEventListener("mouseenter", show);
      el?.removeEventListener("mouseleave", hide);
      popup.remove();
    };
  }, [popup, map, marker, container]);

  React.useEffect(() => {
    if (!popup) return;
    popup.setOffset(offset);
    if (maxWidth) popup.setMaxWidth(maxWidth);
  }, [popup, offset, maxWidth]);

  if (fallbackMode || !container) return null;

  return createPortal(
    <div
      className={cn(
        "bg-foreground text-background pointer-events-none rounded-md px-2 py-1 text-xs text-balance shadow-md",
        "animate-in fade-in-0 zoom-in-95 duration-200 ease-out",
        className
      )}
    >
      {children}
    </div>,
    container
  );
}

interface RouteMetrics {
  cumulative: number[];
  total: number;
}

interface RouteContextValue {
  id: string;
  ready: boolean;
  coordinates: [number, number][];
  traveled: [number, number][];
  progress?: number;
  color: string;
  width: number;
  opacity: number;
  dashArray?: number[];
  beforeId?: string;
  registerLayer: (layerId: string) => () => void;
}

const RouteContext = React.createContext<RouteContextValue | null>(null);

function computeMetrics(coords: [number, number][]): RouteMetrics {
  if (coords.length < 2) return { cumulative: [], total: 0 };
  const cumulative = [0];
  let total = 0;
  for (let i = 1; i < coords.length; i += 1) {
    const [lng1, lat1] = coords[i - 1];
    const [lng2, lat2] = coords[i];
    total += Math.hypot(
      (lng2 - lng1) * Math.cos(((lat1 + lat2) / 2) * (Math.PI / 180)),
      lat2 - lat1
    );
    cumulative.push(total);
  }
  return { cumulative, total };
}

function clamp01(value: number): number {
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
}

function interpolatePoint(
  coords: [number, number][],
  metrics: RouteMetrics,
  ratio: number
): [number, number] | null {
  if (coords.length === 0) return null;
  if (coords.length === 1 || metrics.total === 0) return coords[0];
  const target = metrics.total * clamp01(ratio);
  let lo = 0;
  let hi = metrics.cumulative.length - 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (metrics.cumulative[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  const idx = Math.min(lo === 0 ? 0 : lo - 1, coords.length - 2);
  const [lng1, lat1] = coords[idx];
  const [lng2, lat2] = coords[idx + 1];
  const seg = metrics.cumulative[idx + 1] - metrics.cumulative[idx];
  const frac = seg === 0 ? 0 : (target - metrics.cumulative[idx]) / seg;
  return [lng1 + (lng2 - lng1) * frac, lat1 + (lat2 - lat1) * frac];
}

function sliceTraveled(
  coords: [number, number][],
  metrics: RouteMetrics,
  progress?: number
): [number, number][] {
  if (progress === undefined || coords.length < 2) return [];
  const p = clamp01(progress);
  if (p <= 0 || metrics.total === 0) return [];
  if (p >= 1) return coords;
  const target = metrics.total * p;
  let lo = 0;
  let hi = metrics.cumulative.length - 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (metrics.cumulative[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  const idx = Math.min(lo === 0 ? 0 : lo - 1, coords.length - 2);
  const pt = interpolatePoint(coords, metrics, p);
  const out = coords.slice(0, idx + 1);
  if (pt) out.push(pt);
  return out;
}

function getBeforeLayerId(map: MapLibreMap, beforeId?: string) {
  return beforeId && map.getLayer(beforeId) ? beforeId : undefined;
}

export interface MapRouteProps {
  id?: string;
  coordinates: [number, number][];
  color?: string;
  width?: number;
  opacity?: number;
  dashArray?: number[];
  progress?: number;
  active?: boolean;
  activeColor?: string;
  activeWidth?: number;
  activeOpacity?: number;
  activeDashArray?: number[];
  beforeId?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  interactive?: boolean;
  children?: React.ReactNode;
}

export function MapRoute({
  id,
  coordinates,
  color = "#4285F4",
  width = 3,
  opacity = 0.8,
  dashArray,
  progress,
  active = false,
  activeColor,
  activeWidth,
  activeOpacity,
  activeDashArray,
  beforeId,
  onClick,
  onMouseEnter,
  onMouseLeave,
  interactive = true,
  children,
}: MapRouteProps) {
  const { map, isLoaded, fallbackMode, fallbackBounds } = useMap();
  const autoId = React.useId();
  const routeId = id ?? autoId;
  const sourceId = `route-source-${routeId}`;
  const layerId = `route-layer-${routeId}`;

  const [ready, setReady] = React.useState(false);
  const childLayersRef = React.useRef<string[]>([]);

  const strokeColor = active ? (activeColor ?? color) : color;
  const strokeWidth = active ? (activeWidth ?? width) : width;
  const strokeOpacity = active ? (activeOpacity ?? opacity) : opacity;
  const strokeDash = active ? (activeDashArray ?? dashArray) : dashArray;

  const metrics = React.useMemo(
    () => computeMetrics(coordinates),
    [coordinates]
  );
  const traveled = React.useMemo(
    () => sliceTraveled(coordinates, metrics, progress),
    [coordinates, metrics, progress]
  );

  const registerLayer = React.useCallback((childLayerId: string) => {
    childLayersRef.current = [...childLayersRef.current, childLayerId];
    return () => {
      childLayersRef.current = childLayersRef.current.filter(
        (l) => l !== childLayerId
      );
    };
  }, []);

  React.useEffect(() => {
    if (!isLoaded || !map || fallbackMode) return;
    if (!map.getSource(sourceId)) {
      map.addSource(sourceId, {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: { type: "LineString", coordinates: [] },
        },
      });
    }
    if (!map.getLayer(layerId)) {
      map.addLayer(
        {
          id: layerId,
          type: "line",
          source: sourceId,
          layout: { "line-join": "round", "line-cap": "round" },
          paint: {
            "line-color": strokeColor,
            "line-width": strokeWidth,
            "line-opacity": strokeOpacity,
            ...(strokeDash ? { "line-dasharray": strokeDash } : {}),
          },
        },
        getBeforeLayerId(map, beforeId)
      );
    }
    let active = true;
    queueMicrotask(() => {
      if (active) setReady(true);
    });

    return () => {
      active = false;
      setReady(false);
      try {
        if (map.getLayer(layerId)) map.removeLayer(layerId);
        if (map.getSource(sourceId)) map.removeSource(sourceId);
      } catch {
        // Ignore teardown races
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, map, fallbackMode]);

  React.useEffect(() => {
    if (!isLoaded || !map || fallbackMode) return;
    const src = map.getSource(sourceId) as
      | { setData: (data: unknown) => void }
      | undefined;
    src?.setData({
      type: "Feature",
      properties: {},
      geometry: {
        type: "LineString",
        coordinates: coordinates.length < 2 ? [] : coordinates,
      },
    });
  }, [isLoaded, map, fallbackMode, coordinates, sourceId]);

  React.useEffect(() => {
    if (!isLoaded || !map || fallbackMode || !map.getLayer(layerId)) return;
    map.setPaintProperty(layerId, "line-color", strokeColor);
    map.setPaintProperty(layerId, "line-width", strokeWidth);
    map.setPaintProperty(layerId, "line-opacity", strokeOpacity);
    map.setPaintProperty(layerId, "line-dasharray", strokeDash);
  }, [
    isLoaded,
    map,
    fallbackMode,
    layerId,
    strokeColor,
    strokeWidth,
    strokeOpacity,
    strokeDash,
  ]);

  React.useEffect(() => {
    if (!ready || !map || !active || fallbackMode) return;
    let lastSig = "";
    const bringToFront = () => {
      const order = map.getLayersOrder();
      const sig = [...order].sort().join("|");
      if (sig === lastSig) return;
      lastSig = sig;
      const targets = [layerId, ...childLayersRef.current].filter((l) =>
        map.getLayer(l)
      );
      if (targets.length === 0) return;
      const before = getBeforeLayerId(map, beforeId);
      for (const l of targets) {
        map.moveLayer(l, before);
      }
    };
    bringToFront();
    map.on("styledata", bringToFront);
    return () => {
      map.off("styledata", bringToFront);
    };
  }, [ready, map, active, layerId, beforeId, fallbackMode]);

  React.useEffect(() => {
    if (!isLoaded || !map || !interactive || fallbackMode) return;
    const handleClick = () => onClick?.();
    const handleEnter = () => {
      map.getCanvas().style.cursor = "pointer";
      onMouseEnter?.();
    };
    const handleLeave = () => {
      map.getCanvas().style.cursor = "";
      onMouseLeave?.();
    };
    map.on("click", layerId, handleClick);
    map.on("mouseenter", layerId, handleEnter);
    map.on("mouseleave", layerId, handleLeave);
    return () => {
      map.off("click", layerId, handleClick);
      map.off("mouseenter", layerId, handleEnter);
      map.off("mouseleave", layerId, handleLeave);
    };
  }, [
    isLoaded,
    map,
    layerId,
    onClick,
    onMouseEnter,
    onMouseLeave,
    interactive,
    fallbackMode,
  ]);

  const value = React.useMemo<RouteContextValue>(
    () => ({
      id: routeId,
      ready,
      coordinates,
      traveled,
      progress,
      color: strokeColor,
      width: strokeWidth,
      opacity: strokeOpacity,
      dashArray: strokeDash,
      beforeId,
      registerLayer,
    }),
    [
      routeId,
      ready,
      coordinates,
      traveled,
      progress,
      strokeColor,
      strokeWidth,
      strokeOpacity,
      strokeDash,
      beforeId,
      registerLayer,
    ]
  );

  if (fallbackMode && fallbackBounds && coordinates.length >= 2) {
    const [[minLng, minLat], [maxLng, maxLat]] = fallbackBounds;
    const toPoints = (pts: [number, number][]) =>
      pts
        .map(([lng, lat]) => {
          const x = Math.min(
            98,
            Math.max(2, ((lng - minLng) / (maxLng - minLng)) * 100)
          );
          const y = Math.min(
            96,
            Math.max(4, (1 - (lat - minLat) / (maxLat - minLat)) * 100)
          );
          return `${x.toFixed(2)},${y.toFixed(2)}`;
        })
        .join(" ");

    return (
      <RouteContext.Provider value={value}>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <polyline
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth * 0.4}
            strokeOpacity={strokeOpacity}
            strokeLinecap="round"
            strokeLinejoin="round"
            points={toPoints(coordinates)}
          />
        </svg>
        {children}
      </RouteContext.Provider>
    );
  }

  return (
    <RouteContext.Provider value={value}>{children}</RouteContext.Provider>
  );
}

export function RouteProgress({
  color,
  width,
  opacity,
  dashArray,
}: {
  color?: string;
  width?: number;
  opacity?: number;
  dashArray?: number[];
}) {
  const { map, isLoaded, fallbackMode, fallbackBounds } = useMap();
  const route = React.useContext(RouteContext);
  if (!route) {
    throw new Error("RouteProgress must be used within MapRoute");
  }

  const { ready, traveled, registerLayer, beforeId } = route;
  const sourceId = `route-progress-source-${route.id}`;
  const layerId = `route-progress-layer-${route.id}`;
  const strokeColor = color ?? route.color;
  const strokeWidth = width ?? route.width;
  const strokeOpacity = opacity ?? route.opacity;

  React.useEffect(() => {
    if (!ready || !map || fallbackMode) return;
    if (!map.getSource(sourceId)) {
      map.addSource(sourceId, {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: { type: "LineString", coordinates: [] },
        },
      });
    }
    if (!map.getLayer(layerId)) {
      map.addLayer(
        {
          id: layerId,
          type: "line",
          source: sourceId,
          layout: { "line-join": "round", "line-cap": "round" },
          paint: {
            "line-color": strokeColor,
            "line-width": strokeWidth,
            "line-opacity": strokeOpacity,
            ...(dashArray ? { "line-dasharray": dashArray } : {}),
          },
        },
        getBeforeLayerId(map, beforeId)
      );
    }
    const unregister = registerLayer(layerId);
    return () => {
      unregister();
      try {
        if (map.getLayer(layerId)) map.removeLayer(layerId);
        if (map.getSource(sourceId)) map.removeSource(sourceId);
      } catch {
        // Ignore teardown races
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, map, fallbackMode]);

  React.useEffect(() => {
    if (!ready || !map || fallbackMode) return;
    const src = map.getSource(sourceId) as
      | { setData: (data: unknown) => void }
      | undefined;
    src?.setData({
      type: "Feature",
      properties: {},
      geometry: {
        type: "LineString",
        coordinates: traveled.length < 2 ? [] : traveled,
      },
    });
  }, [ready, map, fallbackMode, traveled, sourceId]);

  React.useEffect(() => {
    if (!isLoaded || !map || fallbackMode || !map.getLayer(layerId)) return;
    map.setPaintProperty(layerId, "line-color", strokeColor);
    map.setPaintProperty(layerId, "line-width", strokeWidth);
    map.setPaintProperty(layerId, "line-opacity", strokeOpacity);
    map.setPaintProperty(layerId, "line-dasharray", dashArray);
  }, [
    isLoaded,
    map,
    fallbackMode,
    layerId,
    strokeColor,
    strokeWidth,
    strokeOpacity,
    dashArray,
  ]);

  if (fallbackMode && fallbackBounds && traveled.length >= 2) {
    const [[minLng, minLat], [maxLng, maxLat]] = fallbackBounds;
    const points = traveled
      .map(([lng, lat]) => {
        const x = Math.min(
          98,
          Math.max(2, ((lng - minLng) / (maxLng - minLng)) * 100)
        );
        const y = Math.min(
          96,
          Math.max(4, (1 - (lat - minLat) / (maxLat - minLat)) * 100)
        );
        return `${x.toFixed(2)},${y.toFixed(2)}`;
      })
      .join(" ");

    return (
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full"
      >
        <polyline
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth * 0.45}
          strokeOpacity={strokeOpacity}
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
    );
  }

  return null;
}

const CONTROL_POSITIONS = {
  "top-left": "top-2 left-2",
  "top-right": "top-2 right-2",
  "bottom-left": "bottom-2 left-2",
  "bottom-right": "bottom-10 right-2",
} as const;

function ControlGroup({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-border bg-background [&>button:not(:last-child)]:border-border flex flex-col overflow-hidden rounded-md border shadow-sm [&>button:not(:last-child)]:border-b">
      {children}
    </div>
  );
}

function ControlButton({
  onClick,
  label,
  disabled = false,
  children,
}: {
  onClick: () => void;
  label: string;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className={cn(
        "flex size-8 items-center justify-center transition-colors",
        "first:rounded-t-md last:rounded-b-md",
        "hover:bg-accent dark:hover:bg-accent/40",
        "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset",
        "disabled:pointer-events-none disabled:opacity-50"
      )}
    >
      {children}
    </button>
  );
}

export function MapControls({
  position = "bottom-right",
  showZoom = true,
  showLocate = false,
  showFullscreen = false,
  className,
  onLocate,
}: {
  position?: keyof typeof CONTROL_POSITIONS;
  showZoom?: boolean;
  showLocate?: boolean;
  showFullscreen?: boolean;
  className?: string;
  onLocate?: (coords: { longitude: number; latitude: number }) => void;
}) {
  const { map } = useMap();
  const [locating, setLocating] = React.useState(false);

  const handleZoomIn = React.useCallback(() => {
    map?.zoomTo(map.getZoom() + 1, { duration: 300 });
  }, [map]);

  const handleZoomOut = React.useCallback(() => {
    map?.zoomTo(map.getZoom() - 1, { duration: 300 });
  }, [map]);

  const handleLocate = React.useCallback(() => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          longitude: pos.coords.longitude,
          latitude: pos.coords.latitude,
        };
        map?.flyTo({
          center: [coords.longitude, coords.latitude],
          zoom: 14,
          duration: 1500,
        });
        onLocate?.(coords);
        setLocating(false);
      },
      () => {
        setLocating(false);
      },
      { timeout: 10000 }
    );
  }, [map, onLocate]);

  const handleFullscreen = React.useCallback(() => {
    const container = map?.getContainer();
    if (!container) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      container.requestFullscreen();
    }
  }, [map]);

  return (
    <div
      className={cn(
        "absolute z-10 flex flex-col gap-1.5",
        CONTROL_POSITIONS[position],
        className
      )}
    >
      {showZoom && (
        <ControlGroup>
          <ControlButton onClick={handleZoomIn} label="Zoom in">
            <Plus className="size-4" />
          </ControlButton>
          <ControlButton onClick={handleZoomOut} label="Zoom out">
            <Minus className="size-4" />
          </ControlButton>
        </ControlGroup>
      )}
      {showLocate && (
        <ControlGroup>
          <ControlButton
            onClick={handleLocate}
            label="Find my location"
            disabled={locating}
          >
            {locating ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Locate className="size-4" />
            )}
          </ControlButton>
        </ControlGroup>
      )}
      {showFullscreen && (
        <ControlGroup>
          <ControlButton onClick={handleFullscreen} label="Toggle fullscreen">
            <Maximize className="size-4" />
          </ControlButton>
        </ControlGroup>
      )}
    </div>
  );
}

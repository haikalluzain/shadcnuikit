"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  DndContext,
  DragOverlay,
  KeyboardCode,
  KeyboardSensor,
  MeasuringStrategy,
  MouseSensor,
  TouchSensor,
  closestCenter,
  closestCorners,
  defaultDropAnimationSideEffects,
  getFirstCollision,
  pointerWithin,
  rectIntersection,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type DropAnimation,
  type KeyboardCoordinateGetter,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  defaultAnimateLayoutChanges,
  horizontalListSortingStrategy,
  useSortable,
  verticalListSortingStrategy,
  type AnimateLayoutChanges,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { cn } from "@/lib/utils";

const DIRECTIONS: string[] = [
  KeyboardCode.Down,
  KeyboardCode.Right,
  KeyboardCode.Up,
  KeyboardCode.Left,
];

const coordinateGetter: KeyboardCoordinateGetter = (
  event,
  { context: { active, droppableRects, droppableContainers, collisionRect } }
) => {
  if (!DIRECTIONS.includes(event.code)) return;
  event.preventDefault();
  if (!active || !collisionRect) return;

  const filtered = [];
  for (const entry of droppableContainers.getEnabled()) {
    if (!entry || entry.disabled) continue;
    const rect = droppableRects.get(entry.id);
    if (!rect) continue;
    const data = entry.data.current;
    if (
      data &&
      data.type === "container" &&
      Array.isArray(data.children) &&
      data.children.length > 0 &&
      active.data.current?.type !== "container"
    ) {
      continue;
    }
    switch (event.code) {
      case KeyboardCode.Down:
        if (collisionRect.top < rect.top) filtered.push(entry);
        break;
      case KeyboardCode.Up:
        if (collisionRect.top > rect.top) filtered.push(entry);
        break;
      case KeyboardCode.Left:
        if (collisionRect.left >= rect.left + rect.width) filtered.push(entry);
        break;
      case KeyboardCode.Right:
        if (collisionRect.left + collisionRect.width <= rect.left)
          filtered.push(entry);
        break;
    }
  }

  const collisions = closestCorners({
    active,
    collisionRect,
    droppableRects,
    droppableContainers: filtered,
    pointerCoordinates: null,
  });
  const closestId = getFirstCollision(collisions, "id");
  if (closestId == null) return;

  const overContainer = droppableContainers.get(closestId);
  const newRect = overContainer?.rect.current;
  if (!overContainer || !newRect) return;

  if (overContainer.id === "placeholder") {
    return {
      x: newRect.left + (newRect.width - collisionRect.width) / 2,
      y: newRect.top + (newRect.height - collisionRect.height) / 2,
    };
  }
  if (overContainer.data.current?.type === "container") {
    return { x: newRect.left + 20, y: newRect.top + 74 };
  }
  return { x: newRect.left, y: newRect.top };
};

interface KanbanContextValue<T> {
  id: string;
  items: Record<UniqueIdentifier, T[]>;
  orientation: "horizontal" | "vertical";
  activeId: UniqueIdentifier | null;
  getItemValue: (item: T) => UniqueIdentifier;
  flatCursor: boolean;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const KanbanContext = React.createContext<KanbanContextValue<any> | null>(null);
const KanbanBoardContext = React.createContext(false);
const KanbanOverlayContext = React.createContext(false);

interface ColumnContextValue {
  id: string;
  attributes: ReturnType<typeof useSortable>["attributes"];
  listeners: ReturnType<typeof useSortable>["listeners"];
  setActivatorNodeRef: ReturnType<typeof useSortable>["setActivatorNodeRef"];
  isDragging: boolean;
  disabled?: boolean;
}

const KanbanColumnContext = React.createContext<ColumnContextValue | null>(
  null
);

function useKanbanContext(name: string) {
  const ctx = React.useContext(KanbanContext);
  if (!ctx) throw new Error(`${name} must be used within Kanban`);
  return ctx;
}

export function Kanban<T>({
  value,
  onValueChange,
  getItemValue,
  orientation = "horizontal",
  flatCursor = false,
  children,
}: {
  value: Record<UniqueIdentifier, T[]>;
  onValueChange: (next: Record<UniqueIdentifier, T[]>) => void;
  getItemValue: (item: T) => UniqueIdentifier;
  orientation?: "horizontal" | "vertical";
  flatCursor?: boolean;
  children: React.ReactNode;
}) {
  const id = React.useId();
  const [activeId, setActiveId] = React.useState<UniqueIdentifier | null>(null);
  const lastOverId = React.useRef<UniqueIdentifier | null>(null);
  const recentlyMoved = React.useRef(false);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 5 },
    }),
    useSensor(KeyboardSensor, { coordinateGetter })
  );

  const findContainer = React.useCallback(
    (targetId: UniqueIdentifier) => {
      if (targetId in value) return targetId;
      for (const [colId, list] of Object.entries(value)) {
        if (list.some((item) => getItemValue(item) === targetId)) return colId;
      }
      return null;
    },
    [value, getItemValue]
  );

  const collisionDetection = React.useCallback<CollisionDetection>(
    (args) => {
      if (activeId && activeId in value) {
        return closestCenter({
          ...args,
          droppableContainers: args.droppableContainers.filter(
            (c) => c.id in value
          ),
        });
      }

      const pointer = pointerWithin(args);
      const hits = pointer.length > 0 ? pointer : rectIntersection(args);
      let overId = getFirstCollision(hits, "id");

      if (overId == null) {
        if (recentlyMoved.current) {
          lastOverId.current = activeId;
        }
        return lastOverId.current ? [{ id: lastOverId.current }] : [];
      }

      if (overId in value) {
        const list = value[overId];
        if (list && list.length > 0) {
          const inner = closestCenter({
            ...args,
            droppableContainers: args.droppableContainers.filter(
              (c) =>
                c.id !== overId &&
                list.some((item) => getItemValue(item) === c.id)
            ),
          });
          if (inner.length > 0) overId = inner[0]?.id ?? overId;
        }
      }

      lastOverId.current = overId;
      return [{ id: overId }];
    },
    [activeId, value, getItemValue]
  );

  const handleDragStart = React.useCallback((event: DragStartEvent) => {
    if (!event.activatorEvent.defaultPrevented) {
      setActiveId(event.active.id);
    }
  }, []);

  const handleDragOver = React.useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event;
      if (!over || event.activatorEvent.defaultPrevented) return;
      const fromCol = findContainer(active.id);
      const toCol = findContainer(over.id);
      if (!fromCol || !toCol) return;

      if (fromCol === toCol) {
        const items = value[fromCol] ?? [];
        const oldIdx = items.findIndex((i) => getItemValue(i) === active.id);
        const newIdx = items.findIndex((i) => getItemValue(i) === over.id);
        if (oldIdx !== -1 && newIdx !== -1 && oldIdx !== newIdx) {
          onValueChange({
            ...value,
            [fromCol]: arrayMove(items, oldIdx, newIdx),
          });
        }
        return;
      }

      const source = value[fromCol] ?? [];
      const dest = value[toCol] ?? [];
      const sourceIdx = source.findIndex((i) => getItemValue(i) === active.id);
      if (sourceIdx === -1) return;
      const moved = source[sourceIdx];

      let insertIdx: number;
      if (over.id in value) {
        insertIdx = dest.length;
      } else {
        const overIdx = dest.findIndex((i) => getItemValue(i) === over.id);
        const belowOver =
          active.rect.current.translated &&
          active.rect.current.translated.top > over.rect.top + over.rect.height / 2;
        insertIdx = overIdx >= 0 ? overIdx + (belowOver ? 1 : 0) : dest.length;
      }

      const nextDest = [...dest];
      nextDest.splice(insertIdx, 0, moved);
      onValueChange({
        ...value,
        [fromCol]: source.filter((i) => getItemValue(i) !== active.id),
        [toCol]: nextDest,
      });
      recentlyMoved.current = true;
    },
    [value, findContainer, getItemValue, onValueChange]
  );

  const handleDragEnd = React.useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over) {
        setActiveId(null);
        recentlyMoved.current = false;
        return;
      }
      if (active.id in value && over.id in value) {
        const keys = Object.keys(value);
        const oldIdx = keys.indexOf(String(active.id));
        const newIdx = keys.indexOf(String(over.id));
        if (oldIdx !== -1 && newIdx !== -1 && oldIdx !== newIdx) {
          const ordered: Record<UniqueIdentifier, T[]> = {};
          for (const key of arrayMove(keys, oldIdx, newIdx)) {
            ordered[key] = value[key];
          }
          onValueChange(ordered);
        }
      } else {
        const fromCol = findContainer(active.id);
        const toCol = findContainer(over.id);
        if (fromCol && toCol && fromCol === toCol) {
          const items = value[fromCol] ?? [];
          const oldIdx = items.findIndex((i) => getItemValue(i) === active.id);
          const newIdx = items.findIndex((i) => getItemValue(i) === over.id);
          if (oldIdx !== -1 && newIdx !== -1 && oldIdx !== newIdx) {
            onValueChange({
              ...value,
              [fromCol]: arrayMove(items, oldIdx, newIdx),
            });
          }
        }
      }
      setActiveId(null);
      recentlyMoved.current = false;
    },
    [value, findContainer, getItemValue, onValueChange]
  );

  const handleDragCancel = React.useCallback(() => {
    setActiveId(null);
    recentlyMoved.current = false;
  }, []);

  const contextValue = React.useMemo(
    () => ({ id, items: value, orientation, activeId, getItemValue, flatCursor }),
    [id, value, orientation, activeId, getItemValue, flatCursor]
  );

  return (
    <KanbanContext.Provider value={contextValue}>
      <DndContext
        id={id}
        sensors={sensors}
        collisionDetection={collisionDetection}
        measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        {children}
      </DndContext>
    </KanbanContext.Provider>
  );
}

export function KanbanBoard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = useKanbanContext("KanbanBoard");
  const columnIds = React.useMemo(() => Object.keys(ctx.items), [ctx.items]);

  return (
    <KanbanBoardContext.Provider value={true}>
      <SortableContext
        items={columnIds}
        strategy={
          ctx.orientation === "horizontal"
            ? horizontalListSortingStrategy
            : verticalListSortingStrategy
        }
      >
        <div
          data-slot="kanban-board"
          data-orientation={ctx.orientation}
          className={cn(
            "flex size-full gap-4",
            ctx.orientation === "horizontal" ? "flex-row" : "flex-col",
            className
          )}
        >
          {children}
        </div>
      </SortableContext>
    </KanbanBoardContext.Provider>
  );
}

const animateLayoutChanges: AnimateLayoutChanges = (args) =>
  defaultAnimateLayoutChanges({ ...args, wasDragging: true });

export function KanbanColumn({
  value,
  disabled,
  className,
  children,
}: {
  value: string;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = useKanbanContext("KanbanColumn");
  const inBoard = React.useContext(KanbanBoardContext);
  const inOverlay = React.useContext(KanbanOverlayContext);
  if (!inBoard && !inOverlay) {
    throw new Error("KanbanColumn must be used within KanbanBoard");
  }

  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: value, disabled, animateLayoutChanges });

  const itemIds = React.useMemo(
    () => (ctx.items[value] ?? []).map((item) => ctx.getItemValue(item)),
    [ctx, value]
  );

  const columnContext = React.useMemo(
    () => ({
      id: value,
      attributes,
      listeners,
      setActivatorNodeRef,
      isDragging,
      disabled,
    }),
    [value, attributes, listeners, setActivatorNodeRef, isDragging, disabled]
  );

  return (
    <KanbanColumnContext.Provider value={columnContext}>
      <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
        <div
          ref={disabled ? undefined : setNodeRef}
          data-slot="kanban-column"
          data-dragging={isDragging ? "" : undefined}
          style={{ transform: CSS.Transform.toString(transform), transition }}
          className={cn(
            "bg-muted flex size-full flex-col gap-2 rounded-lg p-2.5",
            isDragging && "opacity-50",
            disabled && "pointer-events-none opacity-50",
            className
          )}
        >
          {children}
        </div>
      </SortableContext>
    </KanbanColumnContext.Provider>
  );
}

export function KanbanColumnHandle({
  className,
  children,
  "aria-label": ariaLabel,
}: {
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
}) {
  const col = React.useContext(KanbanColumnContext);
  if (!col) throw new Error("KanbanColumnHandle must be used within KanbanColumn");

  return (
    <button
      type="button"
      ref={col.disabled ? undefined : col.setActivatorNodeRef}
      aria-label={ariaLabel}
      aria-controls={col.id}
      data-slot="kanban-column-handle"
      data-dragging={col.isDragging ? "" : undefined}
      disabled={col.disabled}
      {...(col.disabled ? {} : col.attributes)}
      {...(col.disabled ? {} : col.listeners)}
      className={cn(
        "hover:bg-background/80 inline-flex size-7 cursor-grab items-center justify-center rounded-md select-none active:cursor-grabbing disabled:pointer-events-none disabled:opacity-50",
        className
      )}
    >
      {children}
    </button>
  );
}

export function KanbanItem({
  value,
  disabled,
  className,
  children,
}: {
  value: string;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = useKanbanContext("KanbanItem");
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: value, disabled });

  return (
    <div
      ref={disabled ? undefined : setNodeRef}
      data-slot="kanban-item"
      data-dragging={isDragging ? "" : undefined}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...(disabled ? {} : attributes)}
      {...(disabled ? {} : listeners)}
      className={cn(
        "focus-visible:ring-ring touch-manipulation select-none focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-hidden",
        !ctx.flatCursor && (isDragging ? "cursor-grabbing" : "cursor-grab"),
        isDragging && "opacity-50",
        className
      )}
    >
      {children}
    </div>
  );
}

const dropAnimation: DropAnimation = {
  sideEffects: defaultDropAnimationSideEffects({
    styles: { active: { opacity: "0.4" } },
  }),
};

const emptySubscribe = () => () => {};

export function KanbanOverlay({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctx = useKanbanContext("KanbanOverlay");
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted || typeof document === "undefined") return null;

  return createPortal(
    <DragOverlay dropAnimation={dropAnimation} className="cursor-grabbing">
      <KanbanOverlayContext.Provider value={true}>
        {ctx.activeId ? children : null}
      </KanbanOverlayContext.Provider>
    </DragOverlay>,
    document.body
  );
}

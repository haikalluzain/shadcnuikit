"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  Background,
  BackgroundVariant,
  EdgeLabelRenderer,
  Handle,
  Position,
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  getSmoothStepPath,
  useEdgesState,
  useNodes,
  useNodesState,
  useReactFlow,
  type Connection,
  type EdgeProps,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Blocks,
  CheckIcon,
  ChevronDown,
  Loader2Icon,
  Maximize,
  Minus,
  Network,
  Play,
  Plus,
  Search,
  Star,
  Trash2,
  X,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useIsTablet } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import {
  DEFAULT_EDGE_STYLE,
  INITIAL_EDGES,
  INITIAL_NODES,
  STEP_BY_KIND,
  STEP_CATALOG,
  StepBadge,
  WORKFLOW_DRAG_MIME,
  createNodeData,
  type StepDefinition,
  type StepField,
  type WorkflowEdge,
  type WorkflowNode,
  type WorkflowNodeData,
} from "./workflow-catalog";

type Side = "left" | "right" | "top" | "bottom";

type AddModalState =
  | { kind: "side"; sourceId: string; side: Side }
  | {
      kind: "edge";
      edgeId: string;
      sourceId: string;
      targetId: string;
      sourceHandle: string | null;
      targetHandle: string | null;
    }
  | null;

interface CanvasContextValue {
  openAddModal: (sourceId: string, side: Side) => void;
  openEdgeModal: (
    edgeId: string,
    sourceId: string,
    targetId: string,
    sourceHandle: string | null,
    targetHandle: string | null
  ) => void;
  getConnectedHandles: (nodeId: string) => Set<string>;
}

const CanvasContext = React.createContext<CanvasContextValue>({
  openAddModal: () => {},
  openEdgeModal: () => {},
  getConnectedHandles: () => new Set(),
});

const PROX_TEMP_EDGE_ID = "__proximity_temp__";

const HIDDEN_HANDLE_STYLE: React.CSSProperties = {
  width: 8,
  height: 8,
  borderRadius: "50%",
  background: "transparent",
  border: "none",
  opacity: 0,
};

const VISIBLE_HANDLE_STYLE: React.CSSProperties = {
  width: 10,
  height: 10,
  borderRadius: "50%",
  background: "var(--card)",
  border: "2px solid var(--border)",
  cursor: "crosshair",
};

function NodeHandle({
  nodeId,
  selected,
  type,
  position,
  id,
}: {
  nodeId: string;
  selected: boolean;
  type: "source" | "target";
  position: Position;
  id: Side;
}) {
  const { getConnectedHandles } = React.useContext(CanvasContext);
  const show = selected && !getConnectedHandles(nodeId).has(id);
  return (
    <Handle
      type={type}
      position={position}
      id={id}
      style={show ? VISIBLE_HANDLE_STYLE : HIDDEN_HANDLE_STYLE}
    />
  );
}

function SideAddButton({ nodeId, side }: { nodeId: string; side: Side }) {
  const { openAddModal } = React.useContext(CanvasContext);
  return (
    <button
      type="button"
      aria-label={`Add step ${side === "left" || side === "top" ? "before" : "after"}`}
      className={cn(
        "nodrag nopan bg-card absolute z-10 flex size-5 items-center justify-center rounded-full border shadow-xs transition-colors",
        "hover:border-primary hover:bg-primary hover:text-primary-foreground",
        side === "left" && "top-1/2 -left-2.5 -translate-y-1/2",
        side === "right" && "top-1/2 -right-2.5 -translate-y-1/2",
        side === "top" && "-top-2.5 left-1/2 -translate-x-1/2",
        side === "bottom" && "-bottom-2.5 left-1/2 -translate-x-1/2"
      )}
      onClick={(event) => {
        event.stopPropagation();
        openAddModal(nodeId, side);
      }}
    >
      <Plus className="size-3" />
    </button>
  );
}

function WorkflowStepNode({ id, data, selected }: NodeProps<WorkflowNode>) {
  const def = STEP_BY_KIND[data.kind];
  const { getConnectedHandles } = React.useContext(CanvasContext);
  if (!def) return null;

  const isTrigger = def.group === "trigger";
  const connected = getConnectedHandles(id);
  const openSides: Side[] = selected
    ? (["left", "right", "top", "bottom"] as Side[]).filter(
        (s) => !connected.has(s)
      )
    : [];
  const summary = def.summary ? def.summary(data.values) : def.description;

  return (
    <div
      style={{ width: 256 }}
      className={cn(
        "bg-card relative cursor-pointer rounded-xl border p-3 shadow-xs transition-[box-shadow,border-color]",
        selected ? "border-primary ring-primary/20 ring-2" : "hover:shadow-sm",
        data.run === "success" && !selected && "border-emerald-500/60"
      )}
    >
      {openSides.map((side) => (
        <SideAddButton key={side} nodeId={id} side={side} />
      ))}
      <NodeHandle nodeId={id} selected={Boolean(selected)} type="target" position={Position.Top} id="top" />
      <NodeHandle nodeId={id} selected={Boolean(selected)} type="target" position={Position.Left} id="left" />
      <NodeHandle nodeId={id} selected={Boolean(selected)} type="source" position={Position.Right} id="right" />
      <NodeHandle nodeId={id} selected={Boolean(selected)} type="source" position={Position.Bottom} id="bottom" />

      <div className="flex items-center gap-2.5">
        <StepBadge def={def} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm leading-tight font-medium">
            {data.title || def.name}
          </p>
          <p className="text-muted-foreground truncate text-xs">{summary}</p>
        </div>
        {data.run === "running" ? (
          <Loader2Icon
            aria-label="Running"
            className="text-muted-foreground size-4 shrink-0 animate-spin"
          />
        ) : data.run === "success" ? (
          <span
            aria-label="Succeeded"
            className="flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"
          >
            <CheckIcon className="size-3" />
          </span>
        ) : isTrigger ? (
          <span className="text-muted-foreground inline-flex shrink-0 items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-medium">
            <Zap className="size-3" />
            Trigger
          </span>
        ) : null}
      </div>

      {isTrigger && def.hint && (
        <p className="text-muted-foreground mt-2.5 border-t pt-2.5 text-xs">
          {def.hint}
        </p>
      )}
    </div>
  );
}

function WorkflowButtonEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style,
  source,
  target,
  sourceHandleId,
  targetHandleId,
}: EdgeProps) {
  const { openEdgeModal } = React.useContext(CanvasContext);
  const [hovered, setHovered] = React.useState(false);
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <path d={edgePath} fill="none" className="react-flow__edge-path" style={style} />
      <path
        d={edgePath}
        fill="none"
        stroke="transparent"
        strokeWidth={20}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <EdgeLabelRenderer>
        {hovered && (
          <button
            type="button"
            aria-label="Insert step"
            style={{
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            }}
            className="nodrag nopan bg-background hover:bg-primary hover:text-primary-foreground hover:border-primary pointer-events-auto absolute flex size-5 items-center justify-center rounded-full border shadow-xs transition-colors"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={(event) => {
              event.stopPropagation();
              openEdgeModal(
                id,
                source,
                target,
                sourceHandleId ?? null,
                targetHandleId ?? null
              );
            }}
          >
            <Plus className="size-3" />
          </button>
        )}
      </EdgeLabelRenderer>
    </>
  );
}

const NODE_TYPES = { step: WorkflowStepNode };
const EDGE_TYPES = { button: WorkflowButtonEdge };

function getNodeBounds(node: WorkflowNode) {
  const width = node.measured?.width ?? 256;
  const height = node.measured?.height ?? 58;
  return {
    l: node.position.x,
    r: node.position.x + width,
    cx: node.position.x + width / 2,
    t: node.position.y,
    b: node.position.y + height,
    cy: node.position.y + height / 2,
  };
}

function serializeWorkflow(nodes: WorkflowNode[], edges: WorkflowEdge[]) {
  return JSON.stringify([
    nodes.map((node) => {
      const rest = { ...node.data };
      delete rest.run;
      return [node.id, Math.round(node.position.x), Math.round(node.position.y), rest];
    }),
    edges
      .filter((edge) => edge.id !== PROX_TEMP_EDGE_ID)
      .map((edge) => [edge.source, edge.sourceHandle, edge.target, edge.targetHandle]),
  ]);
}

function CanvasIconButton({
  label,
  onClick,
  disabled,
  className,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={label}
            disabled={disabled}
            onClick={onClick}
            className={cn("text-muted-foreground hover:text-foreground", className)}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function StepLibraryItem({
  item,
  favorite,
  onAdd,
  onToggleFavorite,
}: {
  item: StepDefinition;
  favorite: boolean;
  onAdd: () => void;
  onToggleFavorite: () => void;
}) {
  return (
    <div
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData(WORKFLOW_DRAG_MIME, item.kind);
        event.dataTransfer.effectAllowed = "copy";
      }}
      className="group hover:bg-muted/60 flex cursor-grab items-center gap-1 rounded-md pe-1 transition-colors active:cursor-grabbing"
    >
      <button
        type="button"
        onClick={onAdd}
        title="Click to add, or drag onto the canvas"
        className="flex min-w-0 flex-1 items-center gap-2.5 px-2 py-1.5 text-start"
      >
        <StepBadge def={item} size="sm" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{item.name}</span>
          <span className="text-muted-foreground block truncate text-xs">
            {item.description}
          </span>
        </span>
        <Plus className="text-muted-foreground size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
      </button>
      <button
        type="button"
        onClick={onToggleFavorite}
        aria-label={
          favorite
            ? `Remove ${item.name} from favorites`
            : `Add ${item.name} to favorites`
        }
        aria-pressed={favorite}
        className="hover:bg-muted flex size-6 shrink-0 items-center justify-center rounded-md"
      >
        <Star
          className={cn(
            "size-3.5 transition-colors",
            favorite
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground/40 group-hover:text-muted-foreground"
          )}
        />
      </button>
    </div>
  );
}

function StepLibraryGroup({
  title,
  items,
  favorites,
  onAdd,
  onToggleFavorite,
}: {
  title: string;
  items: StepDefinition[];
  favorites: string[];
  onAdd: (kind: string) => void;
  onToggleFavorite: (kind: string) => void;
}) {
  const [expanded, setExpanded] = React.useState(true);
  if (items.length === 0) return null;

  return (
    <div>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className="text-muted-foreground hover:text-foreground flex w-full items-center justify-between px-3 py-1.5 text-xs font-medium transition-colors"
      >
        <span>
          {title}{" "}
          <span className="tabular-nums opacity-70">{items.length}</span>
        </span>
        <ChevronDown
          className={cn("size-3.5 transition-transform", !expanded && "-rotate-90")}
        />
      </button>
      {expanded && (
        <div className="space-y-0.5 px-1.5 pb-2">
          {items.map((item) => (
            <StepLibraryItem
              key={item.kind}
              item={item}
              favorite={favorites.includes(item.kind)}
              onAdd={() => onAdd(item.kind)}
              onToggleFavorite={() => onToggleFavorite(item.kind)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function StepsSidebar({
  favorites,
  onAdd,
  onToggleFavorite,
}: {
  favorites: string[];
  onAdd: (kind: string) => void;
  onToggleFavorite: (kind: string) => void;
}) {
  const [search, setSearch] = React.useState("");
  const query = search.trim().toLowerCase();
  const filtered = STEP_CATALOG.filter(
    (item) =>
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
  );
  const favoriteItems = filtered.filter((item) => favorites.includes(item.kind));

  return (
    <div className="bg-card flex h-full w-[260px] shrink-0 flex-col border-e">
      <div className="space-y-3 border-b p-3">
        <div>
          <h2 className="text-sm font-medium">Steps</h2>
          <p className="text-muted-foreground text-xs">
            Click or drag onto the canvas.
          </p>
        </div>
        <div className="relative">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2" />
          <Input
            aria-label="Search steps"
            placeholder="Search steps..."
            className="h-8 ps-8"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>
      <ScrollArea className="min-h-0 flex-1 [&>[data-slot=scroll-area-viewport]>div]:block!">
        <div className="py-2">
          <StepLibraryGroup
            title="Favorites"
            items={favoriteItems}
            favorites={favorites}
            onAdd={onAdd}
            onToggleFavorite={onToggleFavorite}
          />
          <StepLibraryGroup
            title="Triggers"
            items={filtered.filter((item) => item.group === "trigger")}
            favorites={favorites}
            onAdd={onAdd}
            onToggleFavorite={onToggleFavorite}
          />
          <StepLibraryGroup
            title="Actions"
            items={filtered.filter((item) => item.group === "action")}
            favorites={favorites}
            onAdd={onAdd}
            onToggleFavorite={onToggleFavorite}
          />
          {filtered.length === 0 && (
            <p className="text-muted-foreground px-3 py-6 text-center text-xs">
              No steps match “{search.trim()}”.
            </p>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

function SegmentedControl({
  value,
  options,
  onChange,
  label,
}: {
  value: string;
  options: string[];
  onChange: (next: string) => void;
  label: string;
}) {
  return (
    <ToggleGroup
      multiple={false}
      variant="outline"
      size="sm"
      spacing={0}
      aria-label={label}
      value={[value]}
      onValueChange={(nextValues) => {
        const picked = nextValues[0];
        if (picked) onChange(String(picked));
      }}
      className="w-full"
    >
      {options.map((option) => (
        <ToggleGroupItem key={option} value={option} className="flex-1 text-xs">
          {option}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

function InspectorField({
  field,
  id,
  value,
  onChange,
}: {
  field: StepField;
  id: string;
  value: string | boolean;
  onChange: (value: string | boolean) => void;
}) {
  if (field.type === "connection") {
    return (
      <div className="space-y-1.5">
        <p className="text-sm font-medium">{field.label}</p>
        <div className="flex h-8 items-center justify-between gap-2 rounded-md border px-2.5">
          <span className="truncate text-sm">{field.account}</span>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Connected
          </span>
        </div>
      </div>
    );
  }

  if (field.type === "switch") {
    return (
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-0.5">
          <Label htmlFor={id}>{field.label}</Label>
          {field.description && (
            <p className="text-muted-foreground text-xs">{field.description}</p>
          )}
        </div>
        <Switch id={id} checked={Boolean(value)} onCheckedChange={onChange} />
      </div>
    );
  }

  if (field.type === "segmented") {
    return (
      <div className="space-y-1.5">
        <p className="text-sm font-medium">{field.label}</p>
        <SegmentedControl
          label={field.label}
          value={String(value)}
          options={field.options}
          onChange={onChange}
        />
      </div>
    );
  }

  if (field.type === "textarea") {
    return (
      <div className="space-y-1.5">
        <Label htmlFor={id}>{field.label}</Label>
        <Textarea
          id={id}
          rows={3}
          className="min-h-20 resize-none"
          value={String(value ?? "")}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{field.label}</Label>
      <div className="relative flex items-center">
        {field.prefix && (
          <span className="text-muted-foreground pointer-events-none absolute left-2.5 text-sm">
            {field.prefix}
          </span>
        )}
        <Input
          id={id}
          inputMode={field.inputMode}
          className={cn(
            "h-8",
            field.mono && "font-mono text-xs",
            field.prefix && "ps-6",
            field.suffix && "pe-16"
          )}
          value={String(value ?? "")}
          onChange={(event) =>
            onChange(
              field.inputMode === "numeric"
                ? event.target.value.replace(/[^\d]/g, "")
                : event.target.value
            )
          }
        />
        {field.suffix && (
          <span className="text-muted-foreground pointer-events-none absolute right-2.5 text-xs">
            {field.suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function StepInspector({
  selectedNodeId,
  onClose,
}: {
  selectedNodeId: string;
  onClose: () => void;
}) {
  const nodes = useNodes<WorkflowNode>();
  const node = nodes.find((n) => n.id === selectedNodeId);
  if (!node || !STEP_BY_KIND[node.data.kind]) return null;

  return (
    <StepInspectorForm
      key={node.id}
      nodeId={node.id}
      data={node.data}
      onClose={onClose}
    />
  );
}

function StepInspectorForm({
  nodeId,
  data,
  onClose,
}: {
  nodeId: string;
  data: WorkflowNodeData;
  onClose: () => void;
}) {
  const flow = useReactFlow();
  const def = STEP_BY_KIND[data.kind];
  const [values, setValues] = React.useState<Record<string, string | boolean>>(() => ({
    ...data.values,
  }));
  const [title, setTitle] = React.useState(data.title ?? "");
  const [continueOnError, setContinueOnError] = React.useState(
    Boolean(data.continueOnError)
  );
  const [retries, setRetries] = React.useState(data.retries ?? "1");

  const hasEmptyField = def.fields.some(
    (field) =>
      (field.type === "text" || field.type === "textarea") &&
      !String(values[field.key] ?? "").trim()
  );

  return (
    <div className="bg-card flex h-full w-[300px] shrink-0 flex-col border-s">
      <div className="flex items-start gap-3 border-b p-4">
        <StepBadge def={def} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">
            {title.trim() || def.name}
          </p>
          <p className="text-muted-foreground text-xs">
            {def.group === "trigger" ? "Trigger" : "Action"} · {def.description}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Close"
          className="-me-1.5 -mt-1"
          onClick={onClose}
        >
          <X />
        </Button>
      </div>

      <Tabs defaultValue="setup" className="min-h-0 flex-1 gap-0">
        <div className="border-b px-4 py-3">
          <TabsList className="w-full">
            <TabsTrigger value="setup">Setup</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
        </div>
        <ScrollArea className="min-h-0 flex-1 [&>[data-slot=scroll-area-viewport]>div]:block!">
          <TabsContent value="setup" className="space-y-4 p-4">
            {def.fields.map((field) => (
              <InspectorField
                key={field.key}
                id={`${nodeId}-${field.key}`}
                field={field}
                value={values[field.key]}
                onChange={(nextValue) =>
                  setValues((prev) => ({ ...prev, [field.key]: nextValue }))
                }
              />
            ))}
          </TabsContent>
          <TabsContent value="settings" className="space-y-4 p-4">
            <div className="space-y-1.5">
              <Label htmlFor={`${nodeId}-title`}>Step name</Label>
              <Input
                id={`${nodeId}-title`}
                className="h-8"
                placeholder={def.name}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <p className="text-sm font-medium">Retries on failure</p>
              <SegmentedControl
                label="Retries on failure"
                value={retries}
                options={["0", "1", "3", "5"]}
                onChange={setRetries}
              />
            </div>
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5">
                <Label htmlFor={`${nodeId}-continue`}>Continue on error</Label>
                <p className="text-muted-foreground text-xs">
                  Run the next steps even if this one fails.
                </p>
              </div>
              <Switch
                id={`${nodeId}-continue`}
                checked={continueOnError}
                onCheckedChange={setContinueOnError}
              />
            </div>
          </TabsContent>
        </ScrollArea>
      </Tabs>

      <div className="flex items-center gap-2 border-t p-3">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Delete step"
          className="text-muted-foreground hover:text-destructive"
          onClick={() => flow.deleteElements({ nodes: [{ id: nodeId }] })}
        >
          <Trash2 />
        </Button>
        <Button variant="outline" className="ms-auto" onClick={onClose}>
          Cancel
        </Button>
        <Button
          disabled={hasEmptyField}
          title={hasEmptyField ? "Fill in every field" : undefined}
          onClick={() => {
            flow.updateNodeData(nodeId, {
              values,
              title: title.trim() || undefined,
              continueOnError,
              retries,
            });
            toast.success(`${title.trim() || def.name} saved`);
            onClose();
          }}
        >
          Save
        </Button>
      </div>
    </div>
  );
}

function WorkflowCanvas({
  selectedNodeId,
  onNodeSelect,
  addHandlerRef,
  toolbarSlot,
}: {
  selectedNodeId: string | null;
  onNodeSelect: (id: string | null) => void;
  addHandlerRef: React.MutableRefObject<(kind: string) => void>;
  toolbarSlot: React.ReactNode;
}) {
  const flow = useReactFlow<WorkflowNode, WorkflowEdge>();
  const [nodes, setNodes, onNodesChange] = useNodesState<WorkflowNode>(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState<WorkflowEdge>(INITIAL_EDGES);
  const [addModal, setAddModal] = React.useState<AddModalState>(null);
  const [active, setActive] = React.useState(true);
  const [running, setRunning] = React.useState(false);
  const [savedSnapshot, setSavedSnapshot] = React.useState(() =>
    serializeWorkflow(INITIAL_NODES, INITIAL_EDGES)
  );
  const [savedLabel, setSavedLabel] = React.useState("Saved 2 hours ago");
  const timersRef = React.useRef<ReturnType<typeof setTimeout>[]>([]);

  React.useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach(clearTimeout);
  }, []);

  const isDirty = serializeWorkflow(nodes, edges) !== savedSnapshot;

  const nodesWithSelection = React.useMemo(
    () => nodes.map((node) => ({ ...node, selected: node.id === selectedNodeId })),
    [nodes, selectedNodeId]
  );

  const openAddModal = React.useCallback((sourceId: string, side: Side) => {
    setAddModal({ kind: "side", sourceId, side });
  }, []);

  const openEdgeModal = React.useCallback(
    (
      edgeId: string,
      sourceId: string,
      targetId: string,
      sourceHandle: string | null,
      targetHandle: string | null
    ) => {
      setAddModal({
        kind: "edge",
        edgeId,
        sourceId,
        targetId,
        sourceHandle,
        targetHandle,
      });
    },
    []
  );

  const getConnectedHandles = React.useCallback(
    (nodeId: string) => {
      const handles = new Set<string>();
      for (const edge of edges) {
        if (edge.id === PROX_TEMP_EDGE_ID) continue;
        if (edge.source === nodeId && edge.sourceHandle) {
          handles.add(edge.sourceHandle);
        }
        if (edge.target === nodeId && edge.targetHandle) {
          handles.add(edge.targetHandle);
        }
      }
      return handles;
    },
    [edges]
  );

  const canvasContext = React.useMemo(
    () => ({ openAddModal, openEdgeModal, getConnectedHandles }),
    [openAddModal, openEdgeModal, getConnectedHandles]
  );

  const findOpenPosition = React.useCallback(
    (pos: { x: number; y: number }) => {
      const next = { ...pos };
      while (
        nodes.some(
          (node) =>
            Math.abs(node.position.x - next.x) < 24 &&
            Math.abs(node.position.y - next.y) < 24
        )
      ) {
        next.x += 32;
        next.y += 32;
      }
      return next;
    },
    [nodes]
  );

  const insertNode = React.useCallback(
    (kind: string, position: { x: number; y: number }) => {
      const id = `node-${Date.now()}`;
      setNodes((prev) => [
        ...prev,
        { id, type: "step", position, data: createNodeData(kind) },
      ]);
      onNodeSelect(id);
      return id;
    },
    [onNodeSelect, setNodes]
  );

  React.useEffect(() => {
    addHandlerRef.current = (kind: string) => {
      const minX = nodes.length ? Math.min(...nodes.map((n) => n.position.x)) : 0;
      const maxY = nodes.length
        ? Math.max(...nodes.map((n) => n.position.y + (n.measured?.height ?? 58)))
        : 0;
      const pos = findOpenPosition({ x: minX, y: nodes.length ? maxY + 64 : 0 });
      insertNode(kind, pos);
      setTimeout(
        () =>
          flow.setCenter(pos.x + 128, pos.y + 29, {
            zoom: flow.getZoom(),
            duration: 300,
          }),
        50
      );
      toast.success(`${STEP_BY_KIND[kind]?.name ?? "Step"} added`, {
        description: "Drag a handle or use + to connect it.",
      });
    };
  }, [addHandlerRef, findOpenPosition, flow, insertNode, nodes]);

  const edgeExists = (list: WorkflowEdge[], source: string, target: string) =>
    list.some(
      (edge) =>
        edge.id !== PROX_TEMP_EDGE_ID &&
        ((edge.source === source && edge.target === target) ||
          (edge.source === target && edge.target === source))
    );

  const getProximityEdge = React.useCallback(
    (node: WorkflowNode): WorkflowEdge | null => {
      let nearestId: string | null = null;
      let minDist = 150;
      for (const other of nodes) {
        if (other.id === node.id) continue;
        const dist = Math.hypot(
          other.position.x - node.position.x,
          other.position.y - node.position.y
        );
        if (dist < minDist) {
          minDist = dist;
          nearestId = other.id;
        }
      }
      if (!nearestId) return null;
      const target = nodes.find((n) => n.id === nearestId);
      if (!target) return null;
      const dx = target.position.x - node.position.x;
      const dy = target.position.y - node.position.y;
      let source: string;
      let targetId: string;
      let sourceHandle: Side;
      let targetHandle: Side;
      if (Math.abs(dx) >= Math.abs(dy)) {
        if (dx > 0) {
          [source, sourceHandle, targetId, targetHandle] = [node.id, "right", nearestId, "left"];
        } else {
          [source, sourceHandle, targetId, targetHandle] = [nearestId, "right", node.id, "left"];
        }
      } else if (dy > 0) {
        [source, sourceHandle, targetId, targetHandle] = [node.id, "bottom", nearestId, "top"];
      } else {
        [source, sourceHandle, targetId, targetHandle] = [nearestId, "bottom", node.id, "top"];
      }
      return {
        id: PROX_TEMP_EDGE_ID,
        source,
        sourceHandle,
        target: targetId,
        targetHandle,
        type: "smoothstep",
        style: {
          stroke: "var(--border)",
          strokeWidth: 1.5,
          strokeDasharray: "6 3",
          opacity: 0.6,
        },
      };
    },
    [nodes]
  );

  const handleNodeDrag = React.useCallback(
    (_event: MouseEvent | TouchEvent, node: WorkflowNode) => {
      const candidate = getProximityEdge(node);
      setEdges((prev) => {
        const clean = prev.filter((edge) => edge.id !== PROX_TEMP_EDGE_ID);
        if (candidate && !edgeExists(clean, candidate.source, candidate.target)) {
          return [...clean, candidate];
        }
        return clean;
      });
    },
    [getProximityEdge, setEdges]
  );

  const handleNodeDragStop = React.useCallback(
    (_event: MouseEvent | TouchEvent, node: WorkflowNode) => {
      const bounds = getNodeBounds(node);
      const width = bounds.r - bounds.l;
      const height = bounds.b - bounds.t;
      let nextX = node.position.x;
      let nextY = node.position.y;

      for (const other of nodes) {
        if (other.id === node.id) continue;
        const ob = getNodeBounds(other);
        if (Math.abs(bounds.l - ob.l) < 8) nextX = ob.l;
        if (Math.abs(bounds.cx - ob.cx) < 8) nextX = ob.cx - width / 2;
        if (Math.abs(bounds.r - ob.r) < 8) nextX = ob.r - width;
        if (Math.abs(bounds.t - ob.t) < 8) nextY = ob.t;
        if (Math.abs(bounds.cy - ob.cy) < 8) nextY = ob.cy - height / 2;
        if (Math.abs(bounds.b - ob.b) < 8) nextY = ob.b - height;
      }

      if (nextX !== node.position.x || nextY !== node.position.y) {
        setNodes((prev) =>
          prev.map((n) =>
            n.id === node.id ? { ...n, position: { x: nextX, y: nextY } } : n
          )
        );
      }

      const candidate = getProximityEdge(node);
      setEdges((prev) => {
        const clean = prev.filter((edge) => edge.id !== PROX_TEMP_EDGE_ID);
        if (!candidate || edgeExists(clean, candidate.source, candidate.target)) {
          return clean;
        }
        return [
          ...clean,
          {
            ...candidate,
            id: `e-prox-${Date.now()}`,
            type: "button",
            style: DEFAULT_EDGE_STYLE,
          },
        ];
      });
    },
    [getProximityEdge, nodes, setEdges, setNodes]
  );

  const handleConnect = React.useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return;
      setEdges((prev) => {
        if (edgeExists(prev, connection.source, connection.target)) return prev;
        return addEdge({ ...connection, type: "button", style: DEFAULT_EDGE_STYLE }, prev);
      });
    },
    [setEdges]
  );

  const handleAutoLayout = React.useCallback(() => {
    const cleanEdges = edges.filter((e) => e.id !== PROX_TEMP_EDGE_ID);
    const outgoing: Record<string, string[]> = {};
    const indegree: Record<string, number> = {};
    for (const node of nodes) {
      outgoing[node.id] = [];
      indegree[node.id] = 0;
    }
    for (const edge of cleanEdges) {
      outgoing[edge.source]?.push(edge.target);
      indegree[edge.target] = (indegree[edge.target] ?? 0) + 1;
    }
    const level: Record<string, number> = {};
    const queue = nodes
      .filter((node) => (indegree[node.id] ?? 0) === 0)
      .map((node) => node.id);
    for (const id of queue) level[id] = 0;

    let i = 0;
    while (i < queue.length && i < nodes.length * nodes.length) {
      const id = queue[i++];
      for (const next of outgoing[id] || []) {
        const nextLevel = (level[id] ?? 0) + 1;
        if (nextLevel < nodes.length && (level[next] === undefined || level[next] < nextLevel)) {
          level[next] = nextLevel;
          queue.push(next);
        }
      }
    }
    const maxLevel = Math.max(0, ...Object.values(level));
    for (const node of nodes) {
      if (level[node.id] === undefined) level[node.id] = maxLevel + 1;
    }
    const columns: Record<number, string[]> = {};
    for (const node of nodes) {
      const col = level[node.id];
      columns[col] = [...(columns[col] ?? []), node.id];
    }
    const colX: Record<number, number> = {};
    let cursorX = 0;
    for (const col of Object.keys(columns).map(Number).sort((a, b) => a - b)) {
      colX[col] = cursorX;
      const maxWidth = Math.max(
        ...columns[col].map((id) => nodes.find((n) => n.id === id)?.measured?.width ?? 256)
      );
      cursorX += maxWidth + 80;
    }
    setNodes((prev) =>
      prev.map((node) => {
        const col = level[node.id] ?? 0;
        const ids = columns[col] ?? [];
        const idx = ids.indexOf(node.id);
        const h = node.measured?.height ?? 58;
        const totalHeight = ids.length * h + (ids.length - 1) * 40;
        return {
          ...node,
          position: { x: colX[col] ?? 0, y: -totalHeight / 2 + idx * (h + 40) },
        };
      })
    );
    setEdges((prev) =>
      prev.map((edge) =>
        edge.id === PROX_TEMP_EDGE_ID
          ? edge
          : (level[edge.source] ?? 0) === (level[edge.target] ?? 0)
            ? { ...edge, sourceHandle: "bottom", targetHandle: "top" }
            : { ...edge, sourceHandle: "right", targetHandle: "left" }
      )
    );
    setTimeout(() => flow.fitView({ padding: 0.3, maxZoom: 1, duration: 300 }), 50);
  }, [edges, flow, nodes, setEdges, setNodes]);

  const handlePickModalStep = React.useCallback(
    (def: StepDefinition) => {
      if (!addModal) return;
      const newId = `node-${Date.now()}`;
      const newData = createNodeData(def.kind);

      if (addModal.kind === "edge") {
        const sourceNode = nodes.find((n) => n.id === addModal.sourceId);
        const targetNode = nodes.find((n) => n.id === addModal.targetId);
        if (!sourceNode || !targetNode) return;
        const sourceHandle = addModal.sourceHandle ?? "bottom";
        const targetHandle = addModal.targetHandle ?? "top";
        const vertical = sourceHandle === "bottom";

        setNodes((prev) => [
          ...prev.map((n) => {
            const shouldShift = vertical
              ? n.position.y >= targetNode.position.y - 1
              : n.position.x >= targetNode.position.x - 1;
            if (!shouldShift) return n;
            return {
              ...n,
              position: vertical
                ? { x: n.position.x, y: n.position.y + 124 }
                : { x: n.position.x + 320, y: n.position.y },
            };
          }),
          {
            id: newId,
            type: "step",
            position: { ...targetNode.position },
            data: newData,
          },
        ]);
        setEdges((prev) => [
          ...prev.filter((edge) => edge.id !== addModal.edgeId),
          {
            id: `e-${addModal.sourceId}-${newId}`,
            source: addModal.sourceId,
            sourceHandle,
            target: newId,
            targetHandle,
            type: "button",
            style: DEFAULT_EDGE_STYLE,
          },
          {
            id: `e-${newId}-${addModal.targetId}`,
            source: newId,
            sourceHandle,
            target: addModal.targetId,
            targetHandle,
            type: "button",
            style: DEFAULT_EDGE_STYLE,
          },
        ]);
        onNodeSelect(newId);
        setAddModal(null);
        return;
      }

      const sourceNode = nodes.find((n) => n.id === addModal.sourceId);
      if (!sourceNode) return;
      const width = sourceNode.measured?.width ?? 256;
      const height = sourceNode.measured?.height ?? 58;
      let nextX = sourceNode.position.x;
      let nextY = sourceNode.position.y;
      let edgeSource = addModal.sourceId;
      let edgeTarget = newId;
      let sourceHandle: Side = "right";
      let targetHandle: Side = "left";

      switch (addModal.side) {
        case "right":
          nextX = sourceNode.position.x + width + 64;
          break;
        case "left":
          nextX = sourceNode.position.x - 256 - 64;
          [edgeSource, edgeTarget] = [newId, addModal.sourceId];
          break;
        case "bottom":
          nextY = sourceNode.position.y + height + 64;
          [sourceHandle, targetHandle] = ["bottom", "top"];
          break;
        case "top":
          nextY = sourceNode.position.y - 58 - 64;
          [sourceHandle, targetHandle] = ["bottom", "top"];
          [edgeSource, edgeTarget] = [newId, addModal.sourceId];
          break;
      }

      setNodes((prev) => [
        ...prev,
        {
          id: newId,
          type: "step",
          position: findOpenPosition({ x: nextX, y: nextY }),
          data: newData,
        },
      ]);
      setEdges((prev) => [
        ...prev,
        {
          id: `e-${edgeSource}-${edgeTarget}`,
          source: edgeSource,
          sourceHandle,
          target: edgeTarget,
          targetHandle,
          type: "button",
          style: DEFAULT_EDGE_STYLE,
        },
      ]);
      onNodeSelect(newId);
      setAddModal(null);
    },
    [addModal, findOpenPosition, nodes, onNodeSelect, setEdges, setNodes]
  );

  const handleTestRun = () => {
    if (running) return;
    const cleanEdges = edges.filter((e) => e.id !== PROX_TEMP_EDGE_ID);
    const triggers = nodes.filter(
      (n) => STEP_BY_KIND[n.data.kind]?.group === "trigger"
    );
    if (triggers.length === 0) {
      toast.error("Add a trigger first", {
        description: "A workflow needs a trigger to start.",
      });
      return;
    }
    const order: string[] = [];
    const queue = triggers.map((t) => t.id);
    while (queue.length > 0) {
      const id = queue.shift()!;
      if (order.includes(id)) continue;
      order.push(id);
      for (const edge of cleanEdges) {
        if (edge.source === id) queue.push(edge.target);
      }
    }
    const skipped = nodes.length - order.length;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setRunning(true);
    setNodes((prev) =>
      prev.map((n) => ({ ...n, data: { ...n.data, run: undefined } }))
    );

    const setRunState = (id: string, state: "running" | "success" | undefined) =>
      setNodes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, data: { ...n.data, run: state } } : n))
      );

    order.forEach((id, idx) => {
      timersRef.current.push(setTimeout(() => setRunState(id, "running"), idx * 450));
      timersRef.current.push(setTimeout(() => setRunState(id, "success"), idx * 450 + 400));
    });
    timersRef.current.push(
      setTimeout(() => {
        setRunning(false);
        toast.success("Test run succeeded", {
          description: `${order.length} ${order.length === 1 ? "step" : "steps"} completed in ${(order.length * 0.45).toFixed(1)}s${
            skipped ? `. ${skipped} unconnected ${skipped === 1 ? "step was" : "steps were"} skipped.` : "."
          }`,
        });
      }, order.length * 450 + 100)
    );
    timersRef.current.push(
      setTimeout(() => {
        setNodes((prev) =>
          prev.map((n) => ({ ...n, data: { ...n.data, run: undefined } }))
        );
      }, order.length * 450 + 4000)
    );
  };

  return (
    <CanvasContext.Provider value={canvasContext}>
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <div className="bg-card flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b px-3 py-2">
          {toolbarSlot}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate text-sm font-medium">Order processing</h1>
              <span className="inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium">
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    active ? "bg-emerald-500" : "bg-amber-500"
                  )}
                />
                {active ? "Active" : "Paused"}
              </span>
            </div>
            <p className="text-muted-foreground text-xs">
              {nodes.length} steps · {isDirty ? "Unsaved changes" : savedLabel}
            </p>
          </div>

          <div className="ms-auto flex items-center gap-2">
            <label className="text-muted-foreground hidden items-center gap-2 text-xs sm:flex">
              <Switch
                checked={active}
                onCheckedChange={(next) => {
                  setActive(next);
                  toast.success(next ? "Workflow activated" : "Workflow paused");
                }}
                aria-label="Workflow active"
              />
              Active
            </label>
            <Button variant="outline" onClick={handleTestRun} disabled={running}>
              {running ? <Loader2Icon className="animate-spin" /> : <Play />}
              {running ? "Running..." : "Test run"}
            </Button>
            <Button
              disabled={!isDirty}
              onClick={() => {
                setSavedSnapshot(serializeWorkflow(nodes, edges));
                setSavedLabel("Saved just now");
                toast.success("Workflow saved");
              }}
            >
              Save
            </Button>
          </div>
        </div>

        <div
          className="relative flex-1"
          onDragOver={(event) => {
            if (event.dataTransfer.types.includes(WORKFLOW_DRAG_MIME)) {
              event.preventDefault();
              event.dataTransfer.dropEffect = "copy";
            }
          }}
          onDrop={(event) => {
            const kind = event.dataTransfer.getData(WORKFLOW_DRAG_MIME);
            if (!kind || !STEP_BY_KIND[kind]) return;
            event.preventDefault();
            const pos = flow.screenToFlowPosition({
              x: event.clientX,
              y: event.clientY,
            });
            insertNode(kind, findOpenPosition({ x: pos.x - 128, y: pos.y - 29 }));
          }}
        >
          <ReactFlow
            nodes={nodesWithSelection}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={NODE_TYPES}
            edgeTypes={EDGE_TYPES}
            onNodeClick={(_event, node) => onNodeSelect(node.id)}
            onPaneClick={() => onNodeSelect(null)}
            onNodesDelete={(deleted) => {
              if (deleted.some((n) => n.id === selectedNodeId)) {
                onNodeSelect(null);
              }
              const deletedIds = new Set(deleted.map((n) => n.id));
              const bridgeEdges: WorkflowEdge[] = [];
              for (const node of deleted) {
                const incoming = edges.filter(
                  (e) => e.target === node.id && e.id !== PROX_TEMP_EDGE_ID
                );
                const outgoing = edges.filter(
                  (e) => e.source === node.id && e.id !== PROX_TEMP_EDGE_ID
                );
                if (incoming.length === 1 && outgoing.length === 1) {
                  const [src, dst] = [incoming[0], outgoing[0]];
                  if (!deletedIds.has(src.source) && !deletedIds.has(dst.target)) {
                    bridgeEdges.push({
                      id: `e-${src.source}-${dst.target}-${Date.now()}`,
                      source: src.source,
                      sourceHandle: src.sourceHandle,
                      target: dst.target,
                      targetHandle: dst.targetHandle,
                      type: "button",
                      style: DEFAULT_EDGE_STYLE,
                    });
                  }
                }
              }
              if (bridgeEdges.length > 0) {
                setEdges((prev) => [...prev, ...bridgeEdges]);
              }
              toast(
                deleted.length === 1
                  ? "Step deleted"
                  : `${deleted.length} steps deleted`
              );
            }}
            onConnect={handleConnect}
            onNodeDrag={handleNodeDrag}
            onNodeDragStop={handleNodeDragStop}
            snapToGrid
            snapGrid={[8, 8]}
            fitView
            fitViewOptions={{ padding: 0.3, maxZoom: 1 }}
            minZoom={0.4}
            maxZoom={1.5}
            zoomOnScroll={false}
            zoomOnDoubleClick={false}
            preventScrolling={false}
            proOptions={{ hideAttribution: true }}
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={22}
              size={1.5}
              color="var(--border)"
            />
          </ReactFlow>

          <TooltipProvider>
            <div className="bg-card absolute bottom-3 left-3 z-10 flex items-center gap-0.5 rounded-lg border p-0.5 shadow-xs">
              <CanvasIconButton
                label="Zoom out"
                onClick={() => flow.zoomOut({ duration: 150 })}
              >
                <Minus />
              </CanvasIconButton>
              <CanvasIconButton
                label="Zoom in"
                onClick={() => flow.zoomIn({ duration: 150 })}
              >
                <Plus />
              </CanvasIconButton>
              <CanvasIconButton
                label="Fit to screen"
                onClick={() =>
                  flow.fitView({ padding: 0.3, maxZoom: 1, duration: 300 })
                }
              >
                <Maximize />
              </CanvasIconButton>
              <div className="bg-border mx-0.5 h-4 w-px" />
              <CanvasIconButton label="Auto layout" onClick={handleAutoLayout}>
                <Network />
              </CanvasIconButton>
              <CanvasIconButton
                label="Delete selected step"
                disabled={!selectedNodeId}
                className="hover:text-destructive"
                onClick={() => {
                  if (selectedNodeId) {
                    flow.deleteElements({ nodes: [{ id: selectedNodeId }] });
                  }
                }}
              >
                <Trash2 />
              </CanvasIconButton>
            </div>
          </TooltipProvider>
        </div>
      </div>

      <CommandDialog
        open={Boolean(addModal)}
        onOpenChange={(open) => {
          if (!open) setAddModal(null);
        }}
        title="Add step"
        description="Select a trigger or action to add to the workflow"
        showCloseButton={false}
      >
        <CommandInput placeholder="Search steps..." />
        <CommandList className="max-h-[360px]">
          <CommandEmpty>No steps found.</CommandEmpty>
          {(["trigger", "action"] as const).map((group, idx) => (
            <React.Fragment key={group}>
              {idx > 0 && <CommandSeparator />}
              <CommandGroup heading={group === "trigger" ? "Triggers" : "Actions"}>
                {STEP_CATALOG.filter((item) => item.group === group).map((item) => (
                  <CommandItem
                    key={item.kind}
                    value={`${item.name} ${item.description}`}
                    onSelect={() => handlePickModalStep(item)}
                    className="gap-3"
                  >
                    <StepBadge def={item} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-muted-foreground text-xs">
                        {item.description}
                      </p>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </React.Fragment>
          ))}
        </CommandList>
      </CommandDialog>
    </CanvasContext.Provider>
  );
}

function WorkflowInner() {
  const isTablet = useIsTablet();
  const [selectedNodeId, setSelectedNodeId] = React.useState<string | null>(null);
  const [inspectorOpen, setInspectorOpen] = React.useState(false);
  const [mobileStepsOpen, setMobileStepsOpen] = React.useState(false);
  const [favorites, setFavorites] = React.useState<string[]>(["slack", "chatgpt"]);
  const addHandlerRef = React.useRef<(kind: string) => void>(() => {});

  const handleNodeSelect = React.useCallback(
    (id: string | null) => {
      if (!id) {
        setSelectedNodeId(null);
        setInspectorOpen(false);
        return;
      }
      setInspectorOpen(!isTablet || selectedNodeId === id);
      setSelectedNodeId(id);
    },
    [isTablet, selectedNodeId]
  );

  const sidebarProps = {
    favorites,
    onToggleFavorite: (kind: string) =>
      setFavorites((prev) =>
        prev.includes(kind) ? prev.filter((item) => item !== kind) : [...prev, kind]
      ),
    onAdd: (kind: string) => {
      addHandlerRef.current(kind);
      setMobileStepsOpen(false);
    },
  };

  return (
    <div className="relative flex h-full overflow-hidden">
      <div className="hidden h-full shrink-0 lg:flex">
        <StepsSidebar {...sidebarProps} />
      </div>

      <WorkflowCanvas
        selectedNodeId={selectedNodeId}
        onNodeSelect={handleNodeSelect}
        addHandlerRef={addHandlerRef}
        toolbarSlot={
          <Sheet open={mobileStepsOpen} onOpenChange={setMobileStepsOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" className="lg:hidden">
                  <Blocks />
                  Steps
                </Button>
              }
            />
            <SheetContent side="left" className="w-[260px]! gap-0 p-0">
              <SheetTitle className="sr-only">Steps</SheetTitle>
              <StepsSidebar {...sidebarProps} />
            </SheetContent>
          </Sheet>
        }
      />

      {selectedNodeId && inspectorOpen && (
        <div className="flex h-full shrink-0 max-lg:absolute max-lg:inset-y-0 max-lg:right-0 max-lg:z-10 max-lg:shadow-xl">
          <StepInspector
            selectedNodeId={selectedNodeId}
            onClose={() => handleNodeSelect(null)}
          />
        </div>
      )}
    </div>
  );
}

export function WorkflowLayout() {
  return (
    <ReactFlowProvider>
      <WorkflowInner />
    </ReactFlowProvider>
  );
}

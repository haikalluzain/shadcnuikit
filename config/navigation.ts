import type { ComponentType } from "react";
import {
  Activity,
  ArchiveRestore,
  BadgeDollarSign,
  Bell,
  Brain,
  BrainCircuit,
  BrushCleaning,
  Building2,
  Calendar,
  ChartBarDecreasing,
  ChartPie,
  ClipboardCheck,
  ClipboardMinus,
  Component,
  Cookie,
  CreditCard,
  Fingerprint,
  Folder,
  FolderDot,
  Gauge,
  GraduationCap,
  Handshake,
  Images,
  Key,
  Mail,
  MessageSquare,
  MessageSquareHeart,
  Proportions,
  Puzzle,
  RedoDot,
  Settings,
  ShoppingBag,
  Speech,
  SquareCheck,
  SquareKanban,
  StickyNote,
  Truck,
  User,
  Users,
  WalletMinimal,
  Workflow,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/github-icon";

export interface NavSubItem {
  title: string;
  href: string;
  phase?: string;
}

export interface NavItem {
  title: string;
  href?: string;
  icon: ComponentType<{ className?: string }>;
  badge?: string;
  badgeVariant?: "new" | "count";
  external?: boolean;
  phase?: string;
  items?: NavSubItem[];
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const SIDEBAR_NAV_GROUPS: NavGroup[] = [
  {
    label: "Dashboards",
    items: [
      {
        title: "Classic Dashboard",
        href: "/dashboard/default",
        icon: ChartPie,
        phase: "Phase 1 (Live)",
      },
      {
        title: "E-commerce",
        icon: ShoppingBag,
        phase: "Phase 2A (Live)",
        items: [
          { title: "Dashboard", href: "/dashboard/ecommerce", phase: "Phase 2A (Live)" },
          { title: "Product List", href: "/dashboard/pages/products", phase: "Phase 2A (Live)" },
          { title: "Product Detail", href: "/dashboard/pages/products/1", phase: "Phase 2A (Live)" },
          { title: "Add Product", href: "/dashboard/pages/products/create", phase: "Phase 2A (Live)" },
          { title: "Order List", href: "/dashboard/pages/orders", phase: "Phase 2A (Live)" },
          { title: "Order Detail", href: "/dashboard/pages/orders/detail", phase: "Phase 2A (Live)" },
        ],
      },
      {
        title: "Payment Dashboard",
        icon: CreditCard,
        phase: "Phase 3A (Live)",
        items: [
          { title: "Dashboard", href: "/dashboard/payment", phase: "Phase 3A (Live)" },
          { title: "Transactions", href: "/dashboard/payment/transactions", phase: "Phase 3A (Live)" },
        ],
      },
      {
        title: "Hotel Dashboard",
        icon: Building2,
        phase: "Phase 3A (Live)",
        items: [
          { title: "Dashboard", href: "/dashboard/hotel", phase: "Phase 3A (Live)" },
          { title: "Bookings", href: "/dashboard/hotel/bookings", phase: "Phase 3A (Live)" },
        ],
      },
      {
        title: "Project Management",
        icon: FolderDot,
        phase: "Phase 3B (Live)",
        items: [
          { title: "Dashboard", href: "/dashboard/project-management", phase: "Phase 3B (Live)" },
          { title: "Reports", href: "/dashboard/project-management/reports", phase: "Phase 3B (Live)" },
          { title: "Project List", href: "/dashboard/project-list", phase: "Phase 3B (Live)" },
          { title: "Project Detail", href: "/dashboard/project-detail", phase: "Phase 3B (Live)" },
        ],
      },
      {
        title: "Real Estate",
        icon: Building2,
        phase: "Phase 3C (Live)",
        items: [
          { title: "Dashboard", href: "/dashboard/real-estate", phase: "Phase 3C (Live)" },
          { title: "Listings", href: "/dashboard/real-estate/list", phase: "Phase 3C (Live)" },
          { title: "Detail Page", href: "/dashboard/real-estate/detail", phase: "Phase 3C (Live)" },
          { title: "Filter", href: "/dashboard/real-estate/filter", phase: "Phase 3C (Live)" },
        ],
      },
      {
        title: "Sales",
        href: "/dashboard/sales",
        icon: BadgeDollarSign,
        phase: "Phase 2B (Live)",
      },
      {
        title: "HR",
        href: "/dashboard/hr",
        icon: Users,
        badge: "New",
        badgeVariant: "new",
        phase: "Phase 3A (Live)",
      },
      {
        title: "CRM",
        href: "/dashboard/crm",
        icon: ChartBarDecreasing,
        phase: "Phase 2B (Live)",
      },
      {
        title: "Website Analytics",
        href: "/dashboard/website-analytics",
        icon: Gauge,
        phase: "Phase 2B (Live)",
      },
      {
        title: "AI Analytics",
        href: "/dashboard/ai-analytics",
        icon: BrainCircuit,
        badge: "New",
        badgeVariant: "new",
        phase: "Phase 3B (Live)",
      },
      {
        title: "File Manager",
        href: "/dashboard/file-manager",
        icon: Folder,
        phase: "Phase 3B (Live)",
      },
      {
        title: "Crypto",
        href: "/dashboard/crypto",
        icon: WalletMinimal,
        phase: "Phase 3A (Live)",
      },
      {
        title: "Academy/School",
        icon: GraduationCap,
        phase: "Phase 3C (Live)",
        items: [
          { title: "Dashboard", href: "/dashboard/academy", phase: "Phase 3C (Live)" },
          { title: "Course List", href: "/dashboard/apps/courses", phase: "Phase 3C (Live)" },
          { title: "Course Detail", href: "/dashboard/apps/courses/course-detail", phase: "Phase 3C (Live)" },
        ],
      },
      {
        title: "Hospital Management",
        href: "/dashboard/hospital-management",
        icon: Activity,
        phase: "Phase 3D (Live)",
      },
      {
        title: "Finance Dashboard",
        href: "/dashboard/finance",
        icon: WalletMinimal,
        phase: "Phase 3D (Live)",
      },
      {
        title: "Logistics",
        icon: Truck,
        phase: "Phase 3D (Live)",
        items: [
          { title: "Overview", href: "/dashboard/logistics", phase: "Phase 3D (Live)" },
          { title: "Live Map", href: "/dashboard/logistics/live-map", phase: "Phase 3D (Live)" },
          { title: "Shipments", href: "/dashboard/logistics/shipments", phase: "Phase 3D (Live)" },
          { title: "Appointments", href: "/dashboard/logistics/appointments", phase: "Phase 3D (Live)" },
          { title: "Fleet", href: "/dashboard/logistics/fleet", phase: "Phase 3D (Live)" },
        ],
      },
      {
        title: "Affiliate",
        icon: Handshake,
        phase: "Phase 3E (Live)",
        items: [
          { title: "Overview", href: "/dashboard/affiliate", phase: "Phase 3E (Live)" },
          { title: "Campaigns", href: "/dashboard/affiliate/campaigns", phase: "Phase 3E (Live)" },
          { title: "Links", href: "/dashboard/affiliate/links", phase: "Phase 3E (Live)" },
          { title: "Conversions", href: "/dashboard/affiliate/conversions", phase: "Phase 3E (Live)" },
          { title: "Payouts", href: "/dashboard/affiliate/payouts", phase: "Phase 3E (Live)" },
        ],
      },
    ],
  },
  {
    label: "Apps",
    items: [
      {
        title: "Kanban",
        href: "/dashboard/apps/kanban",
        icon: SquareKanban,
        phase: "Phase 4A (Live)",
      },
      {
        title: "Notes",
        href: "/dashboard/apps/notes",
        icon: StickyNote,
        badge: "8",
        badgeVariant: "count",
        phase: "Phase 4B (Live)",
      },
      {
        title: "Chats",
        href: "/dashboard/apps/chat",
        icon: MessageSquare,
        badge: "5",
        badgeVariant: "count",
        phase: "Phase 4A (Live)",
      },
      {
        title: "Social Media",
        href: "/dashboard/apps/social-media",
        icon: MessageSquareHeart,
        phase: "Phase 4A (Live)",
      },
      {
        title: "Workflow Automation",
        href: "/dashboard/workflow-automation",
        icon: Workflow,
        badge: "New",
        badgeVariant: "new",
        phase: "Phase 4B (Live)",
      },
      {
        title: "Mail",
        href: "/dashboard/apps/mail",
        icon: Mail,
        phase: "Phase 4B (Live)",
      },
      {
        title: "Todo List App",
        href: "/dashboard/apps/todo-list-app",
        icon: SquareCheck,
        phase: "Phase 4",
      },
      {
        title: "Tasks",
        href: "/dashboard/apps/tasks",
        icon: ClipboardCheck,
        phase: "Phase 4",
      },
      {
        title: "Calendar",
        href: "/dashboard/apps/calendar",
        icon: Calendar,
        phase: "Phase 4",
      },
      {
        title: "File Manager",
        href: "/dashboard/apps/file-manager",
        icon: ArchiveRestore,
        phase: "Phase 4",
      },
      {
        title: "Api Keys",
        href: "/dashboard/apps/api-keys",
        icon: Key,
        phase: "Phase 4",
      },
      {
        title: "POS App",
        icon: Cookie,
        phase: "Phase 4",
        items: [
          { title: "Menu", href: "/dashboard/apps/pos-system", phase: "Phase 4" },
          { title: "Tables", href: "/dashboard/apps/pos-system/tables", phase: "Phase 4" },
        ],
      },
    ],
  },
  {
    label: "AI Apps",
    items: [
      {
        title: "AI Chat",
        href: "/dashboard/apps/ai-chat",
        icon: Brain,
        phase: "Phase 4",
      },
      {
        title: "AI Chat V2",
        href: "/dashboard/apps/ai-chat-v2",
        icon: BrainCircuit,
        phase: "Phase 4",
      },
      {
        title: "Image Generator",
        href: "/dashboard/apps/ai-image-generator",
        icon: Images,
        phase: "Phase 4",
      },
      {
        title: "Text to Speech",
        href: "/dashboard/apps/text-to-speech",
        icon: Speech,
        badge: "New",
        badgeVariant: "new",
        phase: "Phase 4",
      },
    ],
  },
  {
    label: "Pages",
    items: [
      {
        title: "Users List",
        href: "/dashboard/pages/users",
        icon: Users,
        phase: "Phase 5",
      },
      {
        title: "Profile V1",
        href: "/dashboard/pages/profile",
        icon: User,
        phase: "Phase 5",
      },
      {
        title: "Profile V2",
        href: "/dashboard/pages/user-profile",
        icon: User,
        phase: "Phase 5",
      },
      {
        title: "Onboarding Flow",
        href: "/dashboard/pages/onboarding-flow",
        icon: RedoDot,
        phase: "Phase 5",
      },
      {
        title: "Empty States",
        icon: BrushCleaning,
        phase: "Phase 5",
        items: [
          { title: "Empty States 01", href: "/dashboard/pages/empty-states/01", phase: "Phase 5" },
          { title: "Empty States 02", href: "/dashboard/pages/empty-states/02", phase: "Phase 5" },
          { title: "Empty States 03", href: "/dashboard/pages/empty-states/03", phase: "Phase 5" },
          { title: "Empty States 04", href: "/dashboard/pages/empty-states/04", phase: "Phase 5" },
        ],
      },
      {
        title: "Settings",
        icon: Settings,
        phase: "Phase 5",
        items: [
          { title: "Profile", href: "/dashboard/pages/settings", phase: "Phase 5" },
          { title: "Account", href: "/dashboard/pages/settings/account", phase: "Phase 5" },
          { title: "Billing", href: "/dashboard/pages/settings/billing", phase: "Phase 5" },
          { title: "Appearance", href: "/dashboard/pages/settings/appearance", phase: "Phase 5" },
          { title: "Notifications", href: "/dashboard/pages/settings/notifications", phase: "Phase 5" },
          { title: "Display", href: "/dashboard/pages/settings/display", phase: "Phase 5" },
        ],
      },
      {
        title: "Pricing",
        icon: BadgeDollarSign,
        phase: "Phase 5",
        items: [
          { title: "Column Pricing", href: "/dashboard/pages/pricing/column", phase: "Phase 5" },
          { title: "Table Pricing", href: "/dashboard/pages/pricing/table", phase: "Phase 5" },
          { title: "Single Pricing", href: "/dashboard/pages/pricing/single", phase: "Phase 5" },
        ],
      },
      {
        title: "Authentication",
        icon: Fingerprint,
        phase: "Phase 5",
        items: [
          { title: "Login v1", href: "/dashboard/login/v1", phase: "Phase 5" },
          { title: "Login v2", href: "/dashboard/login/v2", phase: "Phase 5" },
          { title: "Register v1", href: "/dashboard/register/v1", phase: "Phase 5" },
          { title: "Register v2", href: "/dashboard/register/v2", phase: "Phase 5" },
          { title: "Forgot Password", href: "/dashboard/forgot-password", phase: "Phase 5" },
        ],
      },
      {
        title: "Notifications Page",
        href: "/dashboard/pages/notifications",
        icon: Bell,
        phase: "Phase 5",
      },
      {
        title: "Error Pages",
        icon: Fingerprint,
        phase: "Phase 5",
        items: [
          { title: "404", href: "/dashboard/pages/error/404", phase: "Phase 5" },
          { title: "500", href: "/dashboard/pages/error/500", phase: "Phase 5" },
          { title: "403", href: "/dashboard/pages/error/403", phase: "Phase 5" },
        ],
      },
    ],
  },
  {
    label: "Others",
    items: [
      {
        title: "Widgets",
        icon: Puzzle,
        phase: "Phase 5",
        items: [
          { title: "Fitness", href: "/dashboard/widgets/fitness", phase: "Phase 5" },
          { title: "E-commerce", href: "/dashboard/widgets/ecommerce", phase: "Phase 5" },
          { title: "Analytics", href: "/dashboard/widgets/analytics", phase: "Phase 5" },
        ],
      },
      {
        title: "Get This Template",
        href: "/dashboard/pricing",
        icon: ClipboardMinus,
        phase: "Phase 5",
      },
      {
        title: "Components",
        href: "/dashboard/components",
        icon: Component,
        phase: "Phase 5",
      },
      {
        title: "Blocks",
        href: "/dashboard/blocks",
        icon: Component,
        phase: "Phase 5",
      },
      {
        title: "Examples",
        href: "/dashboard/examples",
        icon: Component,
        phase: "Phase 5",
      },
      {
        title: "WebsiteTemplates",
        href: "/dashboard/templates",
        icon: Proportions,
        phase: "Phase 5",
      },
      {
        title: "Illustrations",
        href: "/dashboard/illustrations",
        icon: Images,
        phase: "Phase 5",
      },
      {
        title: "Github",
        href: "https://github.com/bundui",
        icon: GitHubIcon,
        external: true,
        phase: "External",
      },
    ],
  },
];

export interface FlattenedNavEntry {
  title: string;
  parentTitle?: string;
  group: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  external?: boolean;
  phase: string;
}

export const FLATTENED_NAV_ITEMS: FlattenedNavEntry[] =
  SIDEBAR_NAV_GROUPS.flatMap((group) =>
    group.items.flatMap((item): FlattenedNavEntry[] => {
      if (item.items?.length) {
        return item.items.map((sub) => ({
          title: `${item.title} — ${sub.title}`,
          parentTitle: item.title,
          group: group.label,
          href: sub.href,
          icon: item.icon,
          phase: sub.phase ?? item.phase ?? "Phase 2",
        }));
      }
      if (!item.href) return [];
      return [
        {
          title: item.title,
          group: group.label,
          href: item.href,
          icon: item.icon,
          external: item.external,
          phase: item.phase ?? "Phase 2",
        },
      ];
    })
  );

export function findNavItemByPath(pathname: string): FlattenedNavEntry | null {
  return FLATTENED_NAV_ITEMS.find((entry) => entry.href === pathname) ?? null;
}

import {
  Activity, ArrowLeftRight, ArrowRight, Armchair, LoaderCircle, BadgeCheck, Bell, Building2, CalendarClock,
  ChartArea, ChartBar, ChartLine, ChartPie, CircleCheck, CircleX, ClipboardCheck, ClipboardList,
  Clock, Cloud, CloudRain, Compass, DoorOpen, Download, FileChartColumn, FileText, Filter, Flag,
  Fuel, Gauge, Hammer, Headset, Hourglass, Info, LayoutDashboard, Luggage, MapPin, Navigation,
  Plane, PlaneLanding, PlaneTakeoff, Printer, Radar, RadioTower, RefreshCw, Route, ScanBarcode,
  Search, Settings, Share2, ShieldAlert, ShieldCheck, Siren, Table, Thermometer, Ticket, Timer,
  TrendingDown, TrendingUp, TriangleAlert, Truck, UserCheck, Users, Wind, Wrench, BaggageClaim,
  type LucideIcon,
} from "lucide-react";

/**
 * Airport-operations icon registry. Icons come from lucide-react (ISC licence).
 * To add one: import it above and add it to a category below.
 */
export const iconCategories = {
  flights: {
    plane: Plane,
    departure: PlaneTakeoff,
    arrival: PlaneLanding,
    "flight-route": Route,
    "flight-schedule": CalendarClock,
    "seat": Armchair,
    ticket: Ticket,
    "boarding-check": BadgeCheck,
    "gate-transfer": ArrowLeftRight,
    "navigation": Navigation,
    "heading": Compass,
  },
  operations: {
    gate: DoorOpen,
    "control-tower": RadioTower,
    radar: Radar,
    "ground-vehicle": Truck,
    fuel: Fuel,
    "maintenance": Wrench,
    "repair": Hammer,
    "staff": Users,
    "check-in": UserCheck,
    "support-desk": Headset,
    "terminal": Building2,
    location: MapPin,
    delay: Hourglass,
    timer: Timer,
    clock: Clock,
    "turnaround": RefreshCw,
  },
  baggage: {
    luggage: Luggage,
    "baggage-claim": BaggageClaim,
    "scan-barcode": ScanBarcode,
  },
  safety: {
    "security-ok": ShieldCheck,
    "security-alert": ShieldAlert,
    alarm: Siren,
    warning: TriangleAlert,
    notification: Bell,
    "weather-cloud": Cloud,
    "weather-rain": CloudRain,
    "weather-wind": Wind,
    temperature: Thermometer,
  },
  analytics: {
    "bar-chart": ChartBar,
    "line-chart": ChartLine,
    "pie-chart": ChartPie,
    "area-chart": ChartArea,
    "trend-up": TrendingUp,
    "trend-down": TrendingDown,
    performance: Gauge,
    activity: Activity,
    dashboard: LayoutDashboard,
    table: Table,
  },
  reports: {
    report: FileText,
    "report-chart": FileChartColumn,
    checklist: ClipboardList,
    "checklist-done": ClipboardCheck,
    download: Download,
    print: Printer,
    share: Share2,
  },
  general: {
    search: Search,
    filter: Filter,
    settings: Settings,
    info: Info,
    success: CircleCheck,
    error: CircleX,
    flag: Flag,
    "arrow-right": ArrowRight,
    loading: LoaderCircle,
  },
} as const satisfies Record<string, Record<string, LucideIcon>>;

type Categories = typeof iconCategories;
export type IconCategory = keyof Categories;
export type IconName = { [C in IconCategory]: keyof Categories[C] }[IconCategory];

export const icons: Record<IconName, LucideIcon> = Object.assign(
  {},
  ...Object.values(iconCategories),
);

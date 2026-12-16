import {
  CodeXml, SearchCheck, ShoppingBag,
  Bot, MessagesSquare, BrainCircuit, ChartNoAxesCombined, Layers, Workflow, Plug, House, Wrench,
  Thermometer, Warehouse, Zap, Scissors, Flower2, Briefcase, PhoneCall, CalendarCheck, Funnel,
  Repeat, Headset, ClipboardCheck, Smile, Scale, Building2, Sparkles, CarFront, ShieldCheck, GraduationCap, type LucideProps,
} from "lucide-react";
import type { IconKey } from "@/content/types";

const map = {
  bot: Bot,
  chat: MessagesSquare,
  agent: BrainCircuit,
  crm: ChartNoAxesCombined,
  ghl: Layers,
  hubspot: Workflow,
  process: Workflow,
  plug: Plug,
  home: House,
  wrench: Wrench,
  thermo: Thermometer,
  roof: Warehouse,
  bolt: Zap,
  scissors: Scissors,
  spa: Flower2,
  briefcase: Briefcase,
  phone: PhoneCall,
  calendar: CalendarCheck,
  filter: Funnel,
  repeat: Repeat,
  headset: Headset,
  clipboard: ClipboardCheck,
  tooth: Smile,
  law: Scale,
  building: Building2,
  sparkle: Sparkles,
  car: CarFront,
  shield: ShieldCheck,
  school: GraduationCap,
  code: CodeXml,
  search: SearchCheck,
  cart: ShoppingBag,
} satisfies Record<IconKey, unknown>;

export function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const C = map[name];
  return <C aria-hidden {...props} />;
}

/** Glowing square icon tile used across cards. */
export function IconTile({ name, size = "md" }: { name: IconKey; size?: "sm" | "md" | "lg" }) {
  const dim = size === "lg" ? "size-14" : size === "sm" ? "size-9" : "size-12";
  const ic = size === "lg" ? "size-7" : size === "sm" ? "size-4" : "size-6";
  return (
    <span
      className={`relative grid ${dim} shrink-0 place-items-center rounded-xl border border-sky/30 bg-gradient-to-br from-electric/30 to-navy-700 text-sky shadow-[0_0_24px_-6px_rgba(40,123,255,0.7)]`}
    >
      <Icon name={name} className={ic} strokeWidth={1.8} />
    </span>
  );
}

import {
  Code2, Database, Server, Layers, Smartphone, Globe, Palette, Boxes, Flame,
} from "lucide-react";

// Lucide tidak punya logo brand, jadi dipetakan ke ikon yang paling mewakili.
export const techIcons = {
  React: Code2,
  "Next.js": Globe,
  Tailwind: Palette,
  Laravel: Server,
  PHP: Server,
  MySQL: Database,
  Supabase: Database,
  Firebase: Flame,
  Flutter: Smartphone,
  "Node.js": Boxes,
};

export const fallbackIcon = Layers;
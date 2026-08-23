import type { LucideIcon } from "lucide-react";
import {
  Blend,
  CircleDot,
  Droplets,
  Flower2,
  Focus,
  Footprints,
  Layers,
  Leaf,
  MapPin,
  Sparkles,
  Waves,
} from "lucide-react";
import type { TreatmentIconName } from "@/data/treatments";

export const treatmentIcons: Record<TreatmentIconName, LucideIcon> = {
  waves: Waves,
  focus: Focus,
  leaf: Leaf,
  flower: Flower2,
  droplets: Droplets,
  map: MapPin,
  circle: CircleDot,
  layers: Layers,
  sparkles: Sparkles,
  blend: Blend,
  footprints: Footprints,
};

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

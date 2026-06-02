import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { CourseStatus } from "@/lib/courses";

interface StatusBadgeProps {
  status: CourseStatus;
  className?: string;
}

/**
 * Muestra el estado de un curso con un color semántico.
 * - Activo      → verde
 * - En Progreso → ámbar
 * - Finalizado  → gris
 */
const STATUS_CONFIG: Record<CourseStatus, { label: string; classes: string }> =
  {
    activo: {
      label: "Activo",
      classes:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
    },
    "en-progreso": {
      label: "En Progreso",
      classes:
        "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
    },
    finalizado: {
      label: "Finalizado",
      classes:
        "bg-slate-200 text-slate-600 dark:bg-slate-500/20 dark:text-slate-300",
    },
  };

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { label, classes } = STATUS_CONFIG[status];

  return (
    <Badge className={cn(classes, className)} aria-label={`Estado: ${label}`}>
      {label}
    </Badge>
  );
}

"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ActionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Estilo visual del botón. */
  variant?: "primary" | "secondary";
  /** Muestra un spinner y deshabilita el botón. */
  loading?: boolean;
}

/**
 * Botón de acción reutilizable construido sobre shadcn/ui.
 * Soporta variante primaria/secundaria y estados disabled y loading.
 */
export function ActionButton({
  variant = "primary",
  loading = false,
  disabled,
  children,
  className,
  ...props
}: ActionButtonProps) {
  // Mapea nuestra API ("primary" | "secondary") a las variantes de shadcn.
  const shadcnVariant = variant === "primary" ? "default" : "secondary";

  return (
    <Button
      variant={shadcnVariant}
      disabled={disabled || loading}
      aria-busy={loading}
      className={cn(className)}
      {...props}
    >
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </Button>
  );
}

"use client";

import Image from "next/image";
import { Clock } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActionButton } from "@/components/ActionButton";
import { StatusBadge } from "@/components/StatusBadge";
import type { Course } from "@/lib/courses";

interface CourseCardProps {
  course: Course;
  /** Callback opcional al pulsar "Ver Detalles". */
  onViewDetails?: (course: Course) => void;
}

/**
 * Tarjeta de curso reutilizable: imagen, nombre, descripción,
 * categoría, estado y botón de acción.
 */
export function CourseCard({ course, onViewDetails }: CourseCardProps) {
  return (
    <Card className="overflow-hidden pt-0 transition-shadow hover:shadow-lg">
      <div className="relative h-44 w-full">
        <Image
          src={course.imagen}
          alt={`Imagen del curso ${course.nombre}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute right-3 top-3">
          <StatusBadge status={course.estado} />
        </div>
      </div>

      <CardHeader>
        <Badge variant="outline" className="mb-1">
          {course.categoria}
        </Badge>
        <CardTitle className="text-lg">{course.nombre}</CardTitle>
        <CardDescription className="line-clamp-2">
          {course.descripcion}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Clock className="size-4" aria-hidden />
        <span>{course.duracion} horas</span>
      </CardContent>

      <CardFooter>
        <ActionButton
          variant="primary"
          className="w-full"
          onClick={() => onViewDetails?.(course)}
        >
          Ver Detalles
        </ActionButton>
      </CardFooter>
    </Card>
  );
}

import { NextResponse } from "next/server";
import {
  addCourse,
  getCourses,
  type CourseStatus,
  type NewCourseInput,
} from "@/lib/courses";

const VALID_STATUS: CourseStatus[] = ["activo", "en-progreso", "finalizado"];

/**
 * GET /api/courses
 * Lista todos los cursos registrados.
 */
export async function GET() {
  const courses = getCourses();
  return NextResponse.json(
    { count: courses.length, data: courses },
    { status: 200 }
  );
}

/**
 * POST /api/courses
 * Registra un nuevo curso. Espera al menos: nombre, categoria, duracion.
 */
export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la petición debe ser JSON válido." },
      { status: 400 }
    );
  }

  const errors = validate(body);
  if (errors.length > 0) {
    return NextResponse.json(
      { error: "Datos inválidos.", detalles: errors },
      { status: 400 }
    );
  }

  const payload = body as Record<string, unknown>;
  const input: NewCourseInput = {
    nombre: String(payload.nombre),
    categoria: String(payload.categoria),
    duracion: Number(payload.duracion),
    descripcion:
      typeof payload.descripcion === "string" ? payload.descripcion : undefined,
    imagen: typeof payload.imagen === "string" ? payload.imagen : undefined,
    estado: VALID_STATUS.includes(payload.estado as CourseStatus)
      ? (payload.estado as CourseStatus)
      : undefined,
  };

  const created = addCourse(input);
  return NextResponse.json(
    { message: "Curso creado correctamente.", data: created },
    { status: 201 }
  );
}

/** Valida los campos obligatorios y devuelve la lista de errores. */
function validate(body: unknown): string[] {
  const errors: string[] = [];

  if (typeof body !== "object" || body === null) {
    return ["El cuerpo debe ser un objeto JSON."];
  }

  const b = body as Record<string, unknown>;

  if (typeof b.nombre !== "string" || b.nombre.trim() === "") {
    errors.push("'nombre' es obligatorio y debe ser texto.");
  }
  if (typeof b.categoria !== "string" || b.categoria.trim() === "") {
    errors.push("'categoria' es obligatorio y debe ser texto.");
  }
  if (
    b.duracion === undefined ||
    Number.isNaN(Number(b.duracion)) ||
    Number(b.duracion) <= 0
  ) {
    errors.push("'duracion' es obligatorio y debe ser un número mayor a 0.");
  }
  if (
    b.estado !== undefined &&
    !VALID_STATUS.includes(b.estado as CourseStatus)
  ) {
    errors.push(`'estado' debe ser uno de: ${VALID_STATUS.join(", ")}.`);
  }

  return errors;
}

/**
 * Capa de datos de cursos (in-memory).
 *
 * Para este laboratorio usamos un arreglo en memoria como "base de datos".
 * Tanto las API Routes (GET/POST) como las páginas del servidor importan
 * este mismo módulo, por lo que comparten el mismo estado durante la
 * ejecución del servidor de desarrollo.
 */

export type CourseStatus = "activo" | "en-progreso" | "finalizado";

export interface Course {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  /** Duración del curso en horas. */
  duracion: number;
  imagen: string;
  estado: CourseStatus;
}

/** Payload mínimo aceptado al crear un curso vía POST /api/courses. */
export interface NewCourseInput {
  nombre: string;
  categoria: string;
  duracion: number;
  descripcion?: string;
  imagen?: string;
  estado?: CourseStatus;
}

// Imágenes de placeholder (Unsplash) por temática.
const IMG = {
  frontend:
    "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=60",
  backend:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=60",
  data: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=60",
  devops:
    "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=800&q=60",
  mobile:
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=60",
  cloud:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=60",
};

/**
 * Dataset inicial. `let` porque el POST agrega elementos al mismo arreglo.
 * En una app real esto sería una consulta a PostgreSQL.
 */
const courses: Course[] = [
  {
    id: 1,
    nombre: "React Avanzado",
    descripcion:
      "Hooks personalizados, Context, performance y patrones de componentes en React 19.",
    categoria: "Frontend",
    duracion: 40,
    imagen: IMG.frontend,
    estado: "activo",
  },
  {
    id: 2,
    nombre: "Node.js y APIs REST",
    descripcion:
      "Construye APIs escalables con Express, autenticación JWT y buenas prácticas REST.",
    categoria: "Backend",
    duracion: 35,
    imagen: IMG.backend,
    estado: "en-progreso",
  },
  {
    id: 3,
    nombre: "Python para Data Science",
    descripcion:
      "Análisis de datos con Pandas, visualización y fundamentos de Machine Learning.",
    categoria: "Data",
    duracion: 50,
    imagen: IMG.data,
    estado: "activo",
  },
  {
    id: 4,
    nombre: "Docker y CI/CD",
    descripcion:
      "Contenedores, imágenes multi-stage y pipelines de despliegue continuo.",
    categoria: "DevOps",
    duracion: 30,
    imagen: IMG.devops,
    estado: "finalizado",
  },
  {
    id: 5,
    nombre: "React Native desde Cero",
    descripcion:
      "Desarrolla apps móviles nativas para iOS y Android con un solo código base.",
    categoria: "Mobile",
    duracion: 45,
    imagen: IMG.mobile,
    estado: "en-progreso",
  },
  {
    id: 6,
    nombre: "AWS Cloud Practitioner",
    descripcion:
      "Fundamentos de la nube: EC2, S3, IAM y arquitecturas bien diseñadas en AWS.",
    categoria: "Cloud",
    duracion: 38,
    imagen: IMG.cloud,
    estado: "finalizado",
  },
];

/** Devuelve todos los cursos (copia para no exponer el arreglo interno). */
export function getCourses(): Course[] {
  return [...courses];
}

/** Crea un curso nuevo a partir de un payload validado y lo persiste. */
export function addCourse(input: NewCourseInput): Course {
  const nextId = courses.reduce((max, c) => Math.max(max, c.id), 0) + 1;

  const course: Course = {
    id: nextId,
    nombre: input.nombre.trim(),
    categoria: input.categoria.trim(),
    duracion: input.duracion,
    descripcion: input.descripcion?.trim() || "Sin descripción.",
    imagen: input.imagen?.trim() || IMG.frontend,
    estado: input.estado ?? "activo",
  };

  courses.push(course);
  return course;
}

/** Estadísticas agregadas para el dashboard. */
export function getCourseStats(list: Course[] = courses) {
  return {
    total: list.length,
    activos: list.filter((c) => c.estado === "activo").length,
    enProgreso: list.filter((c) => c.estado === "en-progreso").length,
    finalizados: list.filter((c) => c.estado === "finalizado").length,
  };
}

import { Check } from "lucide-react";
import { ButtonLink, CtaBand, GroundButton, PageHeader, Section } from "@/components/ui";
import { ActionCard } from "@/components/ui";
import { pkg } from "@/data/packages";
import { mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Servicios",
  description:
    "Infraestructura propia de código abierto, IA local, revisión de seguridad de IA, ISO 27001, gobierno de la IA, formación para empresas, redacción técnica y conferencias.",
  path: "/es/servicios/",
  og: "es",
  locale: "es_ES",
});

type Servicio = {
  id: string; // id del paquete en src/data/packages.ts (para el precio)
  titulo: string;
  para: string;
  incluye: string[];
  duracion: string;
  accion: "llamada" | "propuesta" | "consulta";
};

const grupos: { id: string; titulo: string; intro: string; items: Servicio[] }[] = [
  {
    id: "infraestructura",
    titulo: "Infraestructura propia",
    intro:
      "Infraestructura de empresa local y respetuosa con la privacidad, sobre código abierto, con IA que funciona en sus propios servidores. El método procede de mi libro Open for Business.",
    items: [
      {
        id: "sovereign-assessment",
        titulo: "Evaluación de infraestructura propia",
        para: "Empresas de 20 a 300 personas que quieren reducir licencias, salir de servicios SaaS de riesgo o mantener sus datos y su IA bajo control por el RGPD, NIS2, el ENS o el RIA.",
        incluye: [
          "Inventario de software, servicios SaaS y flujos de datos",
          "Riesgos de cambio de licencia y de dependencia de proveedor",
          "Dónde están los datos y quién accede a ellos (transferencias según el RGPD)",
          "Mapa de alternativas de código abierto y comparación de costes a cinco años",
          "Plan de 90 días y taller de dos horas con la dirección",
        ],
        duracion: "2 a 3 semanas",
        accion: "llamada",
      },
      {
        id: "sovereign-pilot",
        titulo: "Piloto de infraestructura propia",
        para: "Un departamento o hasta 50 usuarios en una base autoalojada, en sus servidores o en un proveedor de la UE.",
        incluye: [
          "Identidad e inicio de sesión único, archivos y ofimática, chat y contraseñas",
          "Copias de seguridad con restauración probada",
          "Monitorización de seguridad y bastionado según CIS",
          "Manual de operación y dos días de formación para administradores",
        ],
        duracion: "4 a 8 semanas",
        accion: "propuesta",
      },
      {
        id: "private-ai",
        titulo: "IA local en sus servidores",
        para: "Equipos que quieren respuestas a partir de sus propios documentos sin enviarlos a un servicio de IA público.",
        incluye: [
          "Elección del modelo según su hardware y despliegue con Ollama o vLLM",
          "Búsqueda en sus documentos con respuestas citadas",
          "Control de acceso por equipo",
          "Conjunto de 50 a 100 preguntas reales para medir la calidad",
        ],
        duracion: "3 a 4 semanas",
        accion: "llamada",
      },
    ],
  },
  {
    id: "seguridad",
    titulo: "Seguridad y gobierno",
    intro: "Revisiones y preparación para sistemas de IA, la ISO 27001 y el Reglamento de IA.",
    items: [
      {
        id: "ai-security-review",
        titulo: "Revisión de seguridad de agentes de IA y LLM",
        para: "Equipos que despliegan agentes, chatbots o sistemas de búsqueda que tocan datos o sistemas reales.",
        incluye: [
          "Diagrama de flujos de datos y modelo de amenazas (STRIDE)",
          "Pruebas de inyección de instrucciones, abuso de herramientas y fuga de datos",
          "Mapa de controles y lista de correcciones priorizada",
        ],
        duracion: "1 a 3 semanas",
        accion: "llamada",
      },
      {
        id: "iso-gap",
        titulo: "Análisis de brechas ISO 27001",
        para: "Empresas que quieren saber cuánto les falta para la certificación y qué corregir primero.",
        incluye: ["Cláusulas 4 a 10 y Anexo A frente a la práctica real", "Visión de riesgos y plan priorizado"],
        duracion: "Una semana aproximadamente",
        accion: "llamada",
      },
      {
        id: "iso-readiness",
        titulo: "Preparación para la auditoría ISO 27001",
        para: "Empresas de 1 a 25 personas que van a certificarse.",
        incluye: ["Registro de riesgos y Declaración de Aplicabilidad", "Políticas propias", "Auditoría interna y dossier de evidencias"],
        duracion: "3 a 6 meses, a tiempo parcial",
        accion: "propuesta",
      },
      {
        id: "ai-governance",
        titulo: "Análisis de gobierno de la IA",
        para: "Empresas que usan o desarrollan IA y necesitan saber su posición ante el Reglamento de IA (RIA).",
        incluye: [
          "Inventario de sistemas de IA y clasificación de riesgo según el RIA",
          "Correspondencia con NIST AI RMF e ISO/IEC 42001",
          "Proceso de revisión y sesión informativa para la dirección",
        ],
        duracion: "2 a 3 semanas",
        accion: "llamada",
      },
    ],
  },
  {
    id: "formacion",
    titulo: "Formación",
    intro:
      "Cursos para empresas con laboratorios, presenciales o en línea, para grupos de hasta 15 personas. Muchas empresas pueden financiarlos con su crédito de FUNDAE.",
    items: [
      {
        id: "training-day",
        titulo: "Jornada de formación para empresas",
        para: "IA para jefes de proyecto; respuesta a incidentes y análisis forense; IA local; ISO 27001 y riesgo de proveedores; auditoría de sistemas de IA.",
        incluye: ["Impartición presencial o en línea", "Cuaderno de trabajo y laboratorios", "Certificado de asistencia"],
        duracion: "Por día; medias jornadas en línea",
        accion: "propuesta",
      },
    ],
  },
  {
    id: "contenidos",
    titulo: "Redacción y conferencias",
    intro: "Artículos con fuentes, guías técnicas y charlas sobre IA, seguridad y código abierto.",
    items: [
      {
        id: "article",
        titulo: "Artículo de opinión experta",
        para: "Empresas y medios que buscan un texto riguroso sobre IA, seguridad o código abierto.",
        incluye: ["1.500 a 2.500 palabras con fuentes", "Dos rondas de revisión; firmado o sin firma"],
        duracion: "Por artículo",
        accion: "consulta",
      },
      {
        id: "talk",
        titulo: "Conferencia o ponencia",
        para: "Congresos, empresas y universidades, en español o en inglés.",
        incluye: ["Charla adaptada al público", "Turno de preguntas o mesa redonda"],
        duracion: "Por charla",
        accion: "consulta",
      },
    ],
  },
];

function precio(id: string, accion: Servicio["accion"]) {
  const p = pkg(id);
  if (site.showPrices && p.from) {
    return `Desde EUR ${p.from.eur.toLocaleString("es-ES")}${p.from.unitEs ? ` ${p.from.unitEs}` : ""}, IVA no incluido`;
  }
  if (accion === "propuesta") return "Precio en propuesta escrita";
  return p.from ? "Precio cerrado, acordado antes de empezar" : "Precio a consultar";
}

function boton(s: Servicio) {
  if (s.accion === "llamada") return { href: site.calendly, label: "Reservar una llamada" };
  if (s.accion === "propuesta") return { href: mailto(`Solicitud de propuesta: ${s.titulo}`), label: "Propuesta" };
  return { href: mailto(`Consulta: ${s.titulo}`), label: "Consultar" };
}

export default function Servicios() {
  return (
    <div lang="es">
      <PageHeader
        kicker="Servicios"
        title="IA e infraestructura propias y de confianza"
        intro={
          <>
            <p>
              Ayudo a las empresas a usar IA privada e infraestructura de código abierto en sus propios
              términos, a protegerlas y a formar a sus equipos para mantenerlas. Cada paquete tiene un alcance, una duración
              y un resultado por escrito. ¿No sabe por dónde empezar? En una llamada breve de 20 minutos lo vemos juntos.
            </p>
            <p className="mt-3 text-white/70">Los precios no incluyen el IVA. Trabajo en español y en inglés.</p>
          </>
        }
      >
        <GroundButton href={site.calendly}>Reservar una llamada</GroundButton>
        <ButtonLink href={mailto("Solicitud de propuesta")} tone="ghost-light">
          Enviar un resumen
        </ButtonLink>
      </PageHeader>

      {grupos.map((g, i) => (
        <Section key={g.id} id={g.id} tint={i % 2 === 1} kicker="Servicios" title={g.titulo} intro={g.intro}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {g.items.map((s) => {
              const b = boton(s);
              return (
                <article key={s.id} className="flex h-full flex-col rounded-lg border border-panel-border bg-panel p-6">
                  <h3 className="text-lg font-bold leading-snug">{s.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.para}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {s.incluye.map((x) => (
                      <li key={x} className="flex gap-2">
                        <Check size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                      <dt className="font-semibold">Duración</dt>
                      <dd className="text-muted">{s.duracion}</dd>
                      <dt className="font-semibold">Precio</dt>
                      <dd className="text-muted">{precio(s.id, s.accion)}</dd>
                    </dl>
                    <div className="mt-5">
                      <ButtonLink href={b.href}>{b.label}</ButtonLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>
      ))}

      <Section tint>
        <ActionCard title="Integradores y proveedores de alojamiento" actions={[{ label: "Partners (en inglés)", href: "/partners/" }]}>
          Si vende Nextcloud, hardware o alojamiento, puedo aportar la capa de IA local, seguridad y cumplimiento a su
          proyecto, bajo su contrato.
        </ActionCard>
      </Section>

      <CtaBand
        title="Hablemos"
        text="Una llamada breve de 20 minutos para explorar sus problemas y buscar juntos cómo resolverlos, con lógica, buenos procedimientos y las tácticas, técnicas, herramientas y tecnología adecuadas."
        primary={{ href: site.calendly, label: "Reservar una llamada" }}
        secondary={{ href: "/es/contacto/", label: "Contacto" }}
      />
    </div>
  );
}

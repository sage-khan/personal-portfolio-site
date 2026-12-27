import { Card, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
import { links, mailto, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Contacto",
  description: "Contacte con Sage Khan para un proyecto, formación, conferencias o investigación.",
  path: "/es/contacto/",
  og: "es",
  locale: "es_ES",
});

const motivos = [
  {
    titulo: "Un proyecto",
    texto: "Infraestructura propia, IA local, revisión de seguridad, ISO 27001 o gobierno de la IA.",
    accion: { label: "Reservar una llamada", href: site.calendly },
  },
  {
    titulo: "Formación",
    texto: "Indique quién asistirá, cuántas personas y qué debería cambiar después del curso.",
    accion: { label: "Solicitar propuesta", href: mailto("Solicitud de formación") },
  },
  {
    titulo: "Conferencias y medios",
    texto: "Congresos, eventos de empresa, pódcast y entrevistas. Indique fecha, público y formato.",
    accion: { label: "Enviar consulta", href: mailto("Conferencia o medios") },
  },
  {
    titulo: "Partners e integradores",
    texto: "Vende hardware, alojamiento o plataformas de código abierto y necesita la capa de IA, seguridad y cumplimiento.",
    accion: { label: "Consulta de partner", href: mailto("Consulta de partner") },
  },
  {
    titulo: "Investigación",
    texto: "Colaboraciones sobre datos fiables, grafos de conocimiento e IA para la energía y la industria.",
    accion: { label: "Escribirme", href: mailto("Investigación") },
  },
  {
    titulo: "Otra cosa",
    texto: "Encargos de redacción, el pódcast, los libros o cualquier otra pregunta.",
    accion: { label: "Escribirme", href: mailto("Hola") },
  },
];

export default function Contacto() {
  return (
    <div lang="es">
      <PageHeader
        kicker="Contacto"
        title="Un mensaje, un lugar"
        intro={<p>Elija el motivo para que su mensaje llegue a la lista correcta. Leo todo personalmente.</p>}
      >
        <GroundButton href={site.calendly}>Reservar una llamada</GroundButton>
      </PageHeader>
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {motivos.map((m) => (
            <Card key={m.titulo} className="flex flex-col">
              <h2 className="text-lg font-bold">{m.titulo}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{m.texto}</p>
              <p className="mt-5 text-sm">
                <TextLink href={m.accion.href}>{m.accion.label}</TextLink>
              </p>
            </Card>
          ))}
        </div>
      </Section>
      <Section tint title="Directo">
        <dl className="grid max-w-3xl gap-4 sm:grid-cols-[10rem_1fr]">
          <dt className="font-semibold">Correo</dt>
          <dd>
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
          </dd>
          <dt className="font-semibold">LinkedIn</dt>
          <dd>
            <TextLink href={links.linkedin}>linkedin.com/in/sagekhan</TextLink>
          </dd>
          <dt className="font-semibold">Ubicación</dt>
          <dd>Granada, España. Trabajo en español, inglés y urdu.</dd>
        </dl>
        <p className="mt-6 max-w-3xl text-sm text-muted">
          Este sitio no tiene formulario ni cookies. Consulte el <TextLink href="/aviso-legal/">aviso legal</TextLink>.
        </p>
      </Section>
    </div>
  );
}

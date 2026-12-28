import { ActionCard, GroundButton, PageHeader, Section, TextLink } from "@/components/ui";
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
    accion: { label: "Propuesta", href: mailto("Solicitud de formación") },
  },
  {
    titulo: "Conferencias y medios",
    texto: "Congresos, eventos de empresa, pódcast y entrevistas. Indique fecha, público y formato.",
    accion: { label: "Consultar", href: mailto("Conferencia o medios") },
  },
  {
    titulo: "Partners e integradores",
    texto: "Vende hardware, alojamiento o plataformas de código abierto y necesita la capa de IA, seguridad y cumplimiento.",
    accion: { label: "Consultar", href: mailto("Consulta de partner") },
  },
  {
    titulo: "Investigación",
    texto: "Colaboraciones sobre datos fiables, grafos de conocimiento e IA para la energía y la industria.",
    accion: { label: "Escribir", href: mailto("Investigación") },
  },
  {
    titulo: "Otra cosa",
    texto: "Encargos de redacción, el pódcast, los libros o cualquier otra pregunta.",
    accion: { label: "Escribir", href: mailto("Hola") },
  },
];

export default function Contacto() {
  return (
    <div lang="es">
      <PageHeader
        kicker="Contacto"
        title="Conectemos"
        intro={<p>Comparta sus ideas, sus reflexiones y los problemas que tiene delante, y veamos juntos cómo colaborar.</p>}
      >
        <GroundButton href={site.calendly}>Reservar una llamada</GroundButton>
      </PageHeader>
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {motivos.map((m) => (
            <ActionCard key={m.titulo} title={m.titulo} actions={[m.accion]}>
              {m.texto}
            </ActionCard>
          ))}
        </div>
      </Section>
      <Section tint title="Directo">
        <div className="grid gap-6 md:grid-cols-3">
          <ActionCard title="Correo" actions={[{ label: "Escribir", href: `mailto:${site.email}` }]}>
            <span className="break-words">{site.email}</span>
          </ActionCard>
          <ActionCard title="LinkedIn" actions={[{ label: "LinkedIn", href: links.linkedin }]}>
            linkedin.com/in/sagekhan
          </ActionCard>
          <ActionCard title="Ubicación">Granada, España. Trabajo en español, inglés y urdu.</ActionCard>
        </div>
        <p className="mt-6 max-w-3xl text-sm text-muted">
          Este sitio no tiene formulario ni cookies. Consulte el <TextLink href="/aviso-legal/">aviso legal</TextLink>.
        </p>
      </Section>
    </div>
  );
}

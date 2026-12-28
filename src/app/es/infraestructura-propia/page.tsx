import { ButtonLink, Card, CtaBand, Faq, GroundButton, PageHeader, Section } from "@/components/ui";
import { ActionCard } from "@/components/ui";
import { StackDiagram } from "@/components/Diagrams";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Infraestructura propia e IA local",
  description:
    "Infraestructura de empresa sobre código abierto, en sus servidores o en la UE, con IA local. Evaluación, piloto, despliegue y soporte, según el libro Open for Business.",
  path: "/es/infraestructura-propia/",
  og: "es",
  locale: "es_ES",
});

const motivos = [
  {
    titulo: "Las licencias cambian",
    texto: "Los proveedores suben precios en la renovación, retiran planes y cambian condiciones. Si sus archivos, su chat y su identidad dependen de uno solo, acepta lo que le ofrezcan.",
  },
  {
    titulo: "No puede inspeccionar lo que alquila",
    texto: "Si un regulador, un cliente o su consejo pregunta dónde están los datos y quién accede a ellos, debería poder responder con sus propios registros.",
  },
  {
    titulo: "La IA lo agrava",
    texto: "Su personal ya pega contratos y datos de clientes en chatbots públicos. Un modelo en sus propios servidores les da un lugar seguro para hacerlo.",
  },
];

const pasos = [
  { nombre: "Evaluar", texto: "Dos o tres semanas. Inventario, costes, riesgos y un plan de 90 días que puede ejecutar conmigo o sin mí." },
  { nombre: "Piloto", texto: "Un departamento o hasta 50 usuarios en la nueva base, con copias probadas y administradores formados." },
  { nombre: "Despliegue", texto: "El resto de la empresa, en el orden que el piloto haya mostrado seguro." },
  { nombre: "Soporte", texto: "Parches, pruebas de restauración e informe mensual, el tiempo que lo necesite." },
];

export default function InfraestructuraPropia() {
  return (
    <div lang="es">
      <PageHeader
        kicker="Infraestructura propia"
        title="Su empresa sobre código abierto. Sus datos y su IA, en casa."
        intro={
          <p>
            Traslado empresas a herramientas de código abierto que alojan y controlan ellas mismas: identidad, archivos,
            ofimática, chat, contraseñas, ERP, monitorización de seguridad y copias de seguridad, con un modelo de IA local
            que responde a partir de sus propios documentos. Todo empieza con una evaluación de precio cerrado.
          </p>
        }
      >
        <GroundButton href={site.calendly}>Reservar una llamada</GroundButton>
        <ButtonLink href="/es/servicios/" tone="ghost-light">
          Ver los paquetes
        </ButtonLink>
      </PageHeader>

      <Section kicker="Por qué" title="Tres problemas">
        <div className="grid gap-6 md:grid-cols-3">
          {motivos.map((m) => (
            <Card key={m.titulo}>
              <h3 className="font-bold">{m.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{m.texto}</p>
            </Card>
          ))}
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed">
          No se trata de abandonar todo servicio de pago. Algunas herramientas valen lo que cuestan y se quedan. Se trata de
          decidirlo usted, con las cifras delante.
        </p>
      </Section>

      <Section tint kicker="El resultado" title="La infraestructura">
        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
          <StackDiagram lang="es" />
          <div className="grid gap-4">
            <ActionCard title="En su terreno">
              En sus servidores o en un proveedor de la UE que usted elige. Un solo inicio de sesión para archivos,
              documentos, chat y contraseñas, con código que se puede leer y datos que se pueden llevar a otro sitio.
            </ActionCard>
            <ActionCard title="IA local">
              Un modelo de lenguaje en su propio hardware busca en sus documentos, cita la página que usó y respeta los
              permisos del servidor de archivos. Nada sale hacia un servicio de IA público.
            </ActionCard>
            <ActionCard title="En manos de su equipo">
              Monitorización, bastionado y copias con restauración probada, con un manual de operación y dos días de
              formación.
            </ActionCard>
          </div>
        </div>
      </Section>

      <Section kicker="Cómo se trabaja" title="Cuatro pasos">
        <ol className="grid gap-4 md:grid-cols-4">
          {pasos.map((p, i) => (
            <li key={p.nombre} className="rounded-lg border border-panel-border bg-panel p-5">
              <p className="display text-3xl text-accent">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 font-bold">{p.nombre}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{p.texto}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tint kicker="Origen" title="Primero, un libro">
        <div className="grid gap-6 md:grid-cols-3">
          <ActionCard
            title="Open for Business"
            actions={[
              {
                label: "Ver el libro",
                href: "https://www.taylorfrancis.com/books/mono/10.1201/9781003536314/open-business-muhammad-danyal-khan-rahim-ali",
              },
            ]}
          >
            Escrito con mi mentor Rahim Ali para Taylor &amp; Francis. Explica cómo una empresa puede funcionar sobre código
            abierto y dónde ha fallado el control corporativo de proyectos abiertos.
          </ActionCard>
          <ActionCard title="Externalización de procesos, Pakistán">
            Un centro de operaciones de seguridad con Wazuh, un modelo de lenguaje sin conexión con búsqueda documental en
            Ollama, ERPNext, gestión de contraseñas y gestión remota de equipos, todo en sus propias máquinas.
          </ActionCard>
          <ActionCard
            title="Mis herramientas"
            actions={[
              { label: "Veritas AI DB", href: links.veritas },
              { label: "FaroCast", href: links.farocast },
            ]}
          >
            Siguen la misma idea, con los datos en equipos propios.
          </ActionCard>
        </div>
      </Section>

      <Section title="Preguntas">
        <Faq
          items={[
            {
              q: "¿Ayuda con el RGPD?",
              a: "Simplifica las respuestas. Si los datos están en servidores que usted controla, en la UE, puede mostrar dónde están, quién accede y cuánto tiempo se conservan. La evaluación recoge las transferencias que hace hoy.",
            },
            {
              q: "¿Y con NIS2, el ENS y el Reglamento de IA?",
              a: "Cada uno, a su manera, pide gestionar riesgos, documentar los sistemas y poder demostrarlo. Una infraestructura propia, con registros y un inventario escrito, aporta esa evidencia. El análisis de gobierno de la IA cubre el RIA en detalle.",
            },
            {
              q: "¿Hay que cambiarlo todo a la vez?",
              a: "No. El piloto traslada primero un departamento o hasta 50 usuarios. El resto solo sigue si el piloto funciona.",
            },
            {
              q: "¿Vende licencias o hardware?",
              a: "No. Usted compra suscripciones y equipos directamente al fabricante, así que mi recomendación no depende de un margen.",
            },
          ]}
        />
      </Section>

      <CtaBand
        title="Vea primero sus cifras"
        text="Una llamada breve de 20 minutos para repasar juntos sus sistemas y ver qué le aportaría una evaluación."
        primary={{ href: site.calendly, label: "Reservar una llamada" }}
        secondary={{ href: "/es/contacto/", label: "Contacto" }}
      />
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, Server, ShieldCheck, GraduationCap } from "lucide-react";
import { ButtonLink, Card, CtaBand, GroundButton, Section, TextLink } from "@/components/ui";
import { StackDiagram } from "@/components/Diagrams";
import { links, site } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { asset } from "@/lib/asset";

export const metadata = {
  ...pageMeta({
    title: "Ingeniero de IA y ciberseguridad",
    description:
      "Sistemas de IA y seguridad auditables, en infraestructura propia. Consultoría, formación y redacción técnica desde Granada.",
    path: "/es/",
    og: "es",
    locale: "es_ES",
  }),
  title: { absolute: "Sage Khan | Ingeniero de IA y ciberseguridad" },
};

const servicios = [
  {
    icon: Server,
    title: "Infraestructura propia",
    text: "Herramientas de código abierto en sus servidores o en un proveedor de la UE, con IA local que no envía datos fuera. Menos licencias y respuestas más claras ante el RGPD, NIS2 y el ENS.",
    href: "/es/infraestructura-propia/",
  },
  {
    icon: ShieldCheck,
    title: "Seguridad y gobierno de la IA",
    text: "Revisión de seguridad de agentes y chatbots, preparación para la ISO 27001 y un análisis de su posición ante el Reglamento de IA (RIA).",
    href: "/es/servicios/#seguridad",
  },
  {
    icon: GraduationCap,
    title: "Formación",
    text: "Cursos para empresas con laboratorios prácticos: IA para jefes de proyecto, respuesta a incidentes y análisis forense, IA local, ISO 27001.",
    href: "/es/servicios/#formacion",
  },
];

export default function InicioEs() {
  return (
    <div lang="es">
      <section className="ground ground-grain overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-5 pt-14 md:grid-cols-[1.35fr_1fr] md:pt-20">
          <div className="pb-14 md:pb-20">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-line">Ingeniero de IA y ciberseguridad</p>
            <h1 className="display mt-4 text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              IA y seguridad auditables, en infraestructura propia.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Ayudo a las empresas a usar la IA y sus herramientas de trabajo en sistemas que controlan, y compruebo que esos
              sistemas son seguros. Investigador doctoral Marie Sk&#322;odowska-Curie en{" "}
              <a className="text-line hover:underline" href={links.intelliwind} target="_blank" rel="noreferrer">
                IntelliWind
              </a>
              , en la{" "}
              <a className="text-line hover:underline" href={links.ugr} target="_blank" rel="noreferrer">
                Universidad de Granada
              </a>
              . Coautor de <em>Open for Business</em>{" "}(Taylor &amp; Francis).
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <GroundButton href={site.calendly}>Reservar una llamada</GroundButton>
              <ButtonLink href="/es/servicios/" tone="ghost-light">
                Ver servicios
              </ButtonLink>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/hero-portrait.webp")}
            alt="Sage Khan con americana negra, explicando"
            width={853}
            height={1100}
            className="mx-auto w-64 self-end rounded-t-xl border-x-4 border-t-4 border-line/50 object-cover sm:w-80 md:w-full md:max-w-sm"
          />
        </div>
      </section>

      <Section kicker="Servicios" title="Tres formas de ayudarle">
        <div className="grid gap-6 md:grid-cols-3">
          {servicios.map((s) => (
            <Card key={s.title} className="flex flex-col">
              <s.icon className="text-accent" size={28} aria-hidden />
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
              <Link href={s.href} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                M&aacute;s informaci&oacute;n <ArrowRight size={14} aria-hidden />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section tint kicker="Por dónde empezar" title="Evaluación de infraestructura propia">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="leading-relaxed">
              De dos a tres semanas. Reviso cada herramienta que paga, d&oacute;nde est&aacute;n sus datos y qui&eacute;n
              puede acceder a ellos. Recibe un mapa de alternativas de c&oacute;digo abierto, una comparaci&oacute;n de
              costes a cinco a&ntilde;os, los riesgos del cambio y un plan de 90 d&iacute;as, que presento a su equipo
              directivo en un taller de dos horas.
            </p>
            <p className="mt-4 leading-relaxed">
              Algunas herramientas valen lo que cuestan. La evaluaci&oacute;n dice cu&aacute;les, con cifras, para que no
              cambie por cambiar.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/es/infraestructura-propia/">C&oacute;mo funciona</ButtonLink>
              <ButtonLink href={site.calendly} tone="secondary">
                Reservar una llamada
              </ButtonLink>
            </div>
          </div>
          <StackDiagram lang="es" />
        </div>
      </Section>

      <Section kicker="Investigación" title="IA segura para parques eólicos">
        <p className="max-w-3xl leading-relaxed">
          Mi tesis doctoral desarrolla un marco de seguridad inform&aacute;tica para la operaci&oacute;n y el mantenimiento
          de parques e&oacute;licos aut&oacute;nomos, con IA, grafos de conocimiento descentralizados, blockchain y contratos
          inteligentes. Soy investigador Marie Sk&#322;odowska-Curie en la red{" "}
          <TextLink href={links.intelliwind}>IntelliWind</TextLink>, en la{" "}
          <TextLink href={links.ugr}>Universidad de Granada</TextLink>.
        </p>
      </Section>

      <CtaBand
        title="¿No sabe por dónde empezar?"
        text="Reserve una llamada gratuita de 20 minutos. Cuénteme qué sistemas usa y qué le preocupa. Le diré con franqueza si puedo ayudarle y qué miraría primero."
        primary={{ href: site.calendly, label: "Reservar una llamada" }}
        secondary={{ href: "/es/contacto/", label: "Contacto" }}
      />
    </div>
  );
}

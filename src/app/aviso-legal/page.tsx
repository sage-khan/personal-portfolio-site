import { PageHeader, Section, TextLink } from "@/components/ui";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = {
  ...pageMeta({
    title: "Aviso legal",
    description: "Aviso legal de este sitio web conforme al artículo 10 de la Ley 34/2002 (LSSI).",
    path: "/aviso-legal/",
    og: "es",
    locale: "es_ES",
  }),
  robots: { index: false },
};

/*
  PLANTILLA. Dan debe completar los campos marcados [POR COMPLETAR] con su gestor antes de publicar el sitio.
  No se rellenan aquí: domicilio y NIF son datos personales que Dan decide cómo publicar
  (una dirección profesional o de coworking evita publicar el domicilio particular).
*/
function Todo({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded bg-amber-200 px-1 font-semibold text-black">[POR COMPLETAR: {children}]</mark>
  );
}

export default function AvisoLegal() {
  return (
    <div lang="es">
      <PageHeader kicker="Legal" title="Aviso legal" />
      <Section>
        <div className="prose-site max-w-3xl">
          <p className="rounded-md border border-panel-border bg-soft p-4 text-sm">
            Esta página es una plantilla. Los campos marcados se completarán antes de la publicación del sitio.
          </p>

          <h2>Datos del titular</h2>
          <p>
            En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información
            y de comercio electrónico (LSSI), se informa de los siguientes datos:
          </p>
          <ul>
            <li>Titular: {site.fullName.replace(/[\u201c\u201d]/g, "\"")}</li>
            <li>
              Domicilio: <Todo>domicilio profesional en España</Todo>
            </li>
            <li>
              NIF / NIE: <Todo>número de identificación fiscal</Todo>
            </li>
            <li>
              Correo electrónico: <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
            </li>
            <li>
              Datos de inscripción registral, si procede: <Todo>registro o &ldquo;no aplica&rdquo;</Todo>
            </li>
          </ul>

          <h2>Objeto</h2>
          <p>
            Este sitio presenta los servicios profesionales de consultoría, formación, redacción y conferencias del titular,
            así como sus publicaciones y proyectos.
          </p>

          <h2>Precios</h2>
          <p>
            Los precios que se muestren en este sitio son orientativos y no incluyen el IVA ni otros impuestos aplicables, que
            se añadirán en la factura según corresponda. El precio definitivo se fija por escrito en cada propuesta.
          </p>

          <h2>Propiedad intelectual</h2>
          <p>
            Los textos, fotografías y gráficos de este sitio pertenecen al titular, salvo que se indique otra cosa. Los
            logotipos y marcas de terceros pertenecen a sus respectivos dueños y se citan solo a efectos informativos.
          </p>

          <h2>Enlaces</h2>
          <p>
            Este sitio enlaza con páginas de terceros (editoriales, plataformas y redes sociales). El titular no responde
            del contenido ni de las políticas de privacidad de esos sitios.
          </p>

          <h2>Protección de datos</h2>
          <p>
            Véase la <TextLink href="/privacy/">política de privacidad</TextLink>.
          </p>

          <h2>Legislación aplicable</h2>
          <p>
            Este aviso se rige por la legislación española. <Todo>fuero o jurisdicción, si se desea indicar</Todo>
          </p>
        </div>
      </Section>
    </div>
  );
}

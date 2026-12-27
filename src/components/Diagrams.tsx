import { ArrowRight, ArrowDown } from "lucide-react";

const tile = "rounded-md border border-line/50 bg-white/5 px-3 py-3 text-center";

/** The sovereign stack, drawn in the SageQuest palette. Example tools only; the assessment picks the real ones. */
export function StackDiagram({ lang = "en" }: { lang?: "en" | "es" }) {
  const t =
    lang === "es"
      ? {
          title: "Una pila propia, de c\u00f3digo abierto",
          people: "Personas y equipos, con un solo inicio de sesi\u00f3n",
          apps: "Aplicaciones de trabajo",
          ai: "IA privada",
          ops: "Seguridad y operaci\u00f3n",
          base: "Sus servidores o un proveedor en la UE",
          note: "Herramientas de ejemplo. La evaluaci\u00f3n decide cu\u00e1les encajan.",
        }
      : {
          title: "A company stack you own, built on open source",
          people: "People and teams, one sign-in",
          apps: "Everyday work",
          ai: "Private AI",
          ops: "Security and operations",
          base: "Your own servers or an EU host",
          note: "Example tools. The assessment decides which ones fit.",
        };
  const apps = [
    ["Identity and SSO", "Keycloak"],
    ["Files and office", "Nextcloud"],
    ["Chat", "Matrix / Element"],
    ["Passwords", "Passbolt"],
    ["ERP and HR", "ERPNext / Odoo CE"],
    ["Workflows", "n8n"],
  ];
  const ai = [
    ["Local models", "Ollama / vLLM"],
    ["Search your documents", "with cited answers"],
    ["Access per team", "and an audit log"],
  ];
  const ops = [
    ["Monitoring", "Wazuh"],
    ["Backups", "tested restores"],
    ["Hardening", "CIS benchmarks"],
  ];
  return (
    <figure className="ground rounded-xl p-5 sm:p-8" aria-label={t.title}>
      <figcaption className="display mb-5 text-xl text-white sm:text-2xl">{t.title}</figcaption>
      <div className="rounded-md bg-line px-4 py-2 text-center text-sm font-semibold text-caption">{t.people}</div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-line">{t.apps}</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {apps.map(([a, b]) => (
              <div key={a} className={tile}>
                <p className="text-sm font-semibold text-white">{a}</p>
                <p className="mt-0.5 text-xs text-white/70">{b}</p>
              </div>
            ))}
          </div>
          <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-line">{t.ai}</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {ai.map(([a, b]) => (
              <div key={a} className={`${tile} border-swirl bg-swirl/15`}>
                <p className="text-sm font-semibold text-white">{a}</p>
                <p className="mt-0.5 text-xs text-white/70">{b}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-line">{t.ops}</p>
          <div className="grid gap-2">
            {ops.map(([a, b]) => (
              <div key={a} className={tile}>
                <p className="text-sm font-semibold text-white">{a}</p>
                <p className="mt-0.5 text-xs text-white/70">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 rounded-md border-2 border-dashed border-line/70 px-4 py-3 text-center text-sm font-semibold text-white">
        {t.base}
      </div>
      <p className="mt-3 text-xs text-white/60">{t.note}</p>
    </figure>
  );
}

function Steps({ title, steps }: { title: string; steps: { name: string; text: string }[] }) {
  return (
    <figure className="ground rounded-xl p-5 sm:p-8" aria-label={title}>
      <figcaption className="display mb-6 text-xl text-white sm:text-2xl">{title}</figcaption>
      <ol className="grid gap-3 md:grid-flow-col md:auto-cols-fr">
        {steps.map((s, i) => (
          <li key={s.name} className="relative">
            <div className={`${tile} h-full text-left`}>
              <p className="display text-3xl text-line">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 font-semibold text-white">{s.name}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/75">{s.text}</p>
            </div>
            {i < steps.length - 1 && (
              <>
                <ArrowRight
                  aria-hidden
                  size={18}
                  className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-line md:block"
                />
                <ArrowDown aria-hidden size={18} className="mx-auto mt-1 text-line md:hidden" />
              </>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function ReviewDiagram() {
  return (
    <Steps
      title="How the review runs"
      steps={[
        { name: "Map", text: "Draw every data flow: users, models, tools, stores and the edges where trust changes." },
        { name: "Model threats", text: "STRIDE per element, plus the agent-specific ones: injected instructions, tool misuse, runaway loops." },
        { name: "Test", text: "Try prompt injection, data leakage and unsafe tool calls against a staging copy." },
        { name: "Map controls", text: "Agent identity, policy gates, secrets handling, logging and human approval points." },
        { name: "Fix and retest", text: "A ranked fix list your engineers can act on, and an optional retest once it is done." },
      ]}
    />
  );
}

export function IsoLadder() {
  return (
    <Steps
      title="The ISO 27001 ladder"
      steps={[
        { name: "Gap assessment", text: "About a week. Where you stand against clauses 4 to 10 and Annex A, and what to fix first." },
        { name: "Readiness", text: "Three to six months, part-time. Risks, Statement of Applicability, policies, records, training." },
        { name: "Internal audit", text: "An audit run the way the certification body will run it, so nothing surprises you." },
        { name: "Certification audit", text: "Done by an accredited certification body you choose. I help you prepare and answer findings." },
      ]}
    />
  );
}

export function EngagementPath() {
  return (
    <Steps
      title="How a stack project runs"
      steps={[
        { name: "Assess", text: "Two to three weeks. Inventory, costs, risks and a 90-day plan you can act on with or without me." },
        { name: "Pilot", text: "One department or up to 50 users on the new base, with backups tested and admins trained." },
        { name: "Roll out", text: "The rest of the company, in the order the pilot showed was safe." },
        { name: "Support", text: "Patches, restore tests and a monthly report, for as long as you want them." },
      ]}
    />
  );
}

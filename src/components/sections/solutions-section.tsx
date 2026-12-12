import { Building2 } from "lucide-react";
import { IndustryMark, type IndustryMarkKind } from "@/components/sections/industry-mark";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

type Sector = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  mark: IndustryMarkKind;
  wide?: boolean;
};

const sectors: Sector[] = [
  {
    number: "01",
    title: "Cleaning companies",
    description: "Residential, commercial and end-of-lease cleaning operations.",
    tags: ["Recurring", "Team-based", "Route-dense"],
    mark: "cleaning",
  },
  {
    number: "02",
    title: "Maintenance businesses",
    description: "Preventive maintenance, reactive repairs and scheduled site work.",
    tags: ["Scheduled", "Compliance", "Recurring"],
    mark: "maintenance",
  },
  {
    number: "03",
    title: "Plumbing & electrical",
    description: "Appointments, call-outs, assessments and compliance checks.",
    tags: ["Call-outs", "Urgent", "On-site"],
    mark: "plumbing",
  },
  {
    number: "04",
    title: "Landscaping",
    description: "Recurring grounds care, seasonal work and project crews.",
    tags: ["Recurring", "Weather-aware", "Crews"],
    mark: "landscaping",
  },
  {
    number: "05",
    title: "Home services",
    description: "Repairs, installations, inspections and on-site customer visits.",
    tags: ["Appointments", "Estimates", "Follow-ups"],
    mark: "home",
  },
  {
    number: "06",
    title: "Construction & trades",
    description: "Project crews, staged site work and subcontractor coordination.",
    tags: ["Projects", "Crews", "Site work"],
    mark: "construction",
  },
  {
    number: "07",
    title: "Other job-based services",
    description: "Any business run on coordinated appointments, people and jobs.",
    tags: ["Jobs", "People", "Payments"],
    mark: "network",
    wide: true,
  },
];

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-20 sm:py-24 lg:py-32">
      <div className="container-wide">
        <Reveal>
          <SectionLabel index="05">Who it’s for</SectionLabel>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <Reveal delay={0.04}>
            <h2 className="section-heading max-w-[760px] text-[clamp(2.35rem,5.3vw,4.35rem)] text-ink">
              Built for businesses that deliver real-world services.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-[440px] text-[15px] leading-7 text-muted lg:pb-1">
              These businesses share the same core problem: the work is physical, the coordination is
              complex, and the owner is still the operating system.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {sectors.map((sector, index) => {
            if (sector.wide) {
              return (
                <Reveal key={sector.title} delay={0.035 * index} className="lg:col-span-3">
                  <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-7">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-paper text-ink transition-[border-color,background-color] duration-300 group-hover:border-accent/25 group-hover:bg-accent-soft/60">
                        <IndustryMark
                          kind={sector.mark}
                          className="h-7 w-7 transition-transform duration-300 group-hover:scale-110"
                        />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-[19px] font-semibold tracking-[-0.03em] text-ink">{sector.title}</h3>
                          <span className="font-mono text-[8px] tracking-[0.1em] text-faint">{sector.number}</span>
                        </div>
                        <p className="mt-1.5 max-w-[520px] text-[13px] leading-6 text-muted">
                          {sector.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 sm:justify-end">
                      {sector.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-paper px-2 py-1 font-mono text-[7px] uppercase tracking-[0.06em] text-faint"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span
                      className="pointer-events-none absolute -bottom-16 -right-10 h-40 w-40 rounded-full bg-accent/[0.045] blur-2xl transition-opacity duration-300 group-hover:opacity-100 lg:opacity-0"
                      aria-hidden="true"
                    />
                  </article>
                </Reveal>
              );
            }

            return (
              <Reveal key={sector.title} delay={0.035 * index}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-soft sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-paper text-ink transition-[border-color,background-color] duration-300 group-hover:border-accent/25 group-hover:bg-accent-soft/60">
                      <IndustryMark
                        kind={sector.mark}
                        className="h-6 w-6 transition-transform duration-300 group-hover:scale-110"
                      />
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.1em] text-faint">{sector.number}</span>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-[19px] font-semibold tracking-[-0.03em] text-ink">{sector.title}</h3>
                    <p className="mt-2.5 text-[13px] leading-6 text-muted">{sector.description}</p>
                  </div>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-7">
                    {sector.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-paper px-2 py-1 font-mono text-[7px] uppercase tracking-[0.06em] text-faint"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span
                    className="pointer-events-none absolute -bottom-14 -right-12 h-32 w-32 rounded-full bg-accent/[0.045] blur-2xl transition-opacity duration-300 group-hover:opacity-100 lg:opacity-0"
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-4 grid gap-5 rounded-2xl border border-line bg-white p-6 sm:p-8 lg:grid-cols-[0.25fr_0.75fr] lg:items-center lg:gap-10">
            <div className="flex items-center gap-3">
              <Building2 className="h-4 w-4 text-accent" aria-hidden="true" />
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                Launch approach
              </span>
            </div>
            <div className="lg:flex lg:items-center lg:justify-between lg:gap-10">
              <p className="max-w-[640px] text-[13px] leading-6 text-muted">
                <span className="font-medium text-ink">Starting focused. Expanding deliberately.</span>{" "}
                Kloyya will begin with one segment of service businesses, learn the operational detail that
                matters, then extend the system into adjacent industries.
              </p>
              <span className="mt-3 inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-paper px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-faint lg:mt-0">
                <span className="h-1 w-1 rounded-full bg-accent" />
                Early access first
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

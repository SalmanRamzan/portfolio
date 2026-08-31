import SectionHeading from "../shared/SectionHeading";
import PageContainer from "../layout/PageContainer";
import AnimatedSection from "../shared/AnimatedSection";

const aiModels = [
  {
    name: "Planning",
    desc: "Scoping features, sequencing work, and de-risking builds before code.",
  },
  {
    name: "Reasoning",
    desc: "Working through architecture trade-offs and edge cases step by step.",
  },
  {
    name: "Architecture",
    desc: "Designing data models, boundaries, and multi-tenant system structure.",
  },
  {
    name: "Folder Structure",
    desc: "Laying out clean, scalable project organization from day one.",
  },
  {
    name: "Prompts",
    desc: "Crafting reusable prompts that keep output consistent and on-spec.",
  },
];

const agenticTools = [
  { name: "Claude Code", desc: "Agentic coding assistant for end-to-end implementation." },
  { name: "Roo Code", desc: "Autonomous coding agent with customizable modes." },
  { name: "Cline", desc: "AI pair programmer that plans and edits in the loop." },
  { name: "Kilo Code", desc: "Agentic coding extension for fast, structured builds." },
];

/**
 * "How I use AI" section: AI models for thinking + agentic coding tools.
 */
export default function AITools() {
  return (
    <section className="border-t border-border bg-gradient-soft py-20 sm:py-24">
      <PageContainer>
        <div className="flex flex-col gap-12">
          <AnimatedSection className="flex flex-col gap-4">
            <SectionHeading
              eyebrow="AI in my workflow"
              title="I build with AI, not around it."
              subtitle="AI models for thinking, and agentic coding tools for shipping — wired into how I plan, architect, and write every project."
            />
          </AnimatedSection>

          <AnimatedSection delay={0.05} className="flex flex-col gap-5">
            <h3 className="text-h3">AI models I use for</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {aiModels.map((item) => (
                <div
                  key={item.name}
                  className="gradient-border rounded-2xl border border-border bg-card p-5"
                >
                  <div className="text-sm font-semibold text-accent">
                    {item.name}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="flex flex-col gap-5">
            <h3 className="text-h3">Agentic coding tools</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {agenticTools.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-border bg-background p-5 shadow-card"
                >
                  <div className="text-sm font-semibold">{item.name}</div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </PageContainer>
    </section>
  );
}

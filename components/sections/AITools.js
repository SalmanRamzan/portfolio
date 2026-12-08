import PageContainer from "../layout/PageContainer";

const workflow = [
  {
    title: "Plan with context",
    description: "I use AI to explore requirements, challenge assumptions, and map the data model before implementation.",
  },
  {
    title: "Build with clear boundaries",
    description: "Agentic coding tools help me move through UI and API work while I keep architecture, security, and code review in the loop.",
  },
  {
    title: "Validate the result",
    description: "I inspect generated changes, test critical paths, and refine the product before it reaches users.",
  },
];

export default function AITools() {
  return (
    <section className="border-t border-border bg-gradient-soft py-20 sm:py-24">
      <PageContainer>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="max-w-md text-h1 text-foreground">AI is part of my engineering process.</h2>
            <p className="mt-5 max-w-md text-body-lg text-muted-foreground">
              I use models and coding agents to accelerate the work, with the system design and final decisions grounded in the product&apos;s needs.
            </p>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {workflow.map((step) => (
              <div key={step.title} className="grid gap-2 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <h3 className="font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

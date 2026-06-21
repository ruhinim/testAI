const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#solutions", label: "Solutions" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#contact", label: "Contact" },
];

const features = [
  {
    title: "Adaptive Models",
    description:
      "Fine-tuned foundation models that learn from your data and improve with every interaction.",
    icon: "◈",
  },
  {
    title: "Real-time Inference",
    description:
      "Sub-100ms response times at scale with globally distributed edge compute.",
    icon: "⚡",
  },
  {
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified with end-to-end encryption and role-based access controls.",
    icon: "⬡",
  },
  {
    title: "Seamless Integration",
    description:
      "Connect to 200+ tools via API, webhooks, and native plugins for your stack.",
    icon: "⟁",
  },
  {
    title: "Explainable AI",
    description:
      "Full audit trails and transparent reasoning so your team always knows why.",
    icon: "◎",
  },
  {
    title: "Human-in-the-Loop",
    description:
      "Built-in review workflows that keep humans in control of critical decisions.",
    icon: "◉",
  },
];

const solutions = [
  {
    title: "Document Intelligence",
    description:
      "Extract, classify, and summarize unstructured documents with 99.2% accuracy.",
    tag: "Operations",
  },
  {
    title: "Conversational Agents",
    description:
      "Deploy AI assistants that handle support, sales, and internal queries 24/7.",
    tag: "Customer Experience",
  },
  {
    title: "Predictive Analytics",
    description:
      "Forecast demand, detect anomalies, and surface actionable insights from your data.",
    tag: "Analytics",
  },
];

const steps = [
  {
    step: "01",
    title: "Connect your data",
    description:
      "Securely link your databases, documents, and tools in minutes — no engineering lift required.",
  },
  {
    step: "02",
    title: "Configure & train",
    description:
      "Use our no-code studio or APIs to tailor models to your domain and business rules.",
  },
  {
    step: "03",
    title: "Deploy & scale",
    description:
      "Go live in production with monitoring, versioning, and automatic scaling built in.",
  },
];

const stats = [
  { value: "10B+", label: "API calls processed" },
  { value: "500+", label: "Enterprise customers" },
  { value: "99.99%", label: "Platform uptime" },
  { value: "40%", label: "Avg. cost reduction" },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-[#050508] text-zinc-100">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 animate-pulse-glow"
      >
        <div className="absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-violet-500/10 blur-[100px]" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#050508]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 text-sm font-bold text-black">
              N
            </span>
            Nexus AI
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition hover:bg-zinc-200"
          >
            Get started
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative grid-bg px-6 pb-24 pt-20 md:pt-32">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                Now serving 500+ enterprises worldwide
              </p>
              <h1
                className="animate-fade-up text-4xl font-bold leading-tight tracking-tight md:text-6xl md:leading-[1.1]"
                style={{ animationDelay: "0.1s" }}
              >
                Intelligence that{" "}
                <span className="gradient-text">scales with you</span>
              </h1>
              <p
                className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl"
                style={{ animationDelay: "0.2s" }}
              >
                Nexus AI delivers production-ready AI systems that automate
                workflows, unlock insights, and help your team move faster —
                without compromising security or control.
              </p>
              <div
                className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
                style={{ animationDelay: "0.3s" }}
              >
                <a
                  href="#contact"
                  className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-8 py-3.5 text-center text-sm font-semibold text-black transition hover:opacity-90 sm:w-auto"
                >
                  Start free trial
                </a>
                <a
                  href="#how-it-works"
                  className="w-full rounded-full border border-white/15 px-8 py-3.5 text-center text-sm font-medium text-zinc-300 transition hover:border-white/30 hover:text-white sm:w-auto"
                >
                  See how it works
                </a>
              </div>
            </div>

            {/* Hero visual */}
            <div className="animate-float relative mx-auto mt-16 max-w-4xl">
              <div className="rounded-2xl border border-white/10 bg-[#111118]/80 p-1 shadow-2xl shadow-cyan-500/5 backdrop-blur">
                <div className="rounded-xl bg-[#0a0a10] p-6 md:p-8">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400/80" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                    <span className="h-3 w-3 rounded-full bg-green-400/80" />
                    <span className="ml-4 font-mono text-xs text-zinc-500">
                      nexus-ai / dashboard
                    </span>
                  </div>
                  <div className="grid gap-4 md:grid-cols-3">
                    {[
                      { label: "Queries today", value: "2.4M", change: "+12%" },
                      { label: "Avg latency", value: "47ms", change: "-8%" },
                      { label: "Accuracy", value: "99.2%", change: "+0.3%" },
                    ].map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-lg border border-white/5 bg-white/[0.02] p-4"
                      >
                        <p className="text-xs text-zinc-500">{metric.label}</p>
                        <p className="mt-1 text-2xl font-semibold">{metric.value}</p>
                        <p className="mt-1 text-xs text-emerald-400">{metric.change}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-lg border border-white/5 bg-white/[0.02] p-4">
                    <p className="font-mono text-xs text-cyan-400/80">
                      → Processing document batch… complete
                    </p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
                      <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-y border-white/5 bg-[#111118]/50 px-6 py-16">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold gradient-text md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Built for the real world
              </h2>
              <p className="mt-4 text-zinc-400">
                Everything you need to deploy, monitor, and scale AI — in one
                platform designed for enterprise teams.
              </p>
            </div>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-white/5 bg-[#111118]/50 p-6 transition hover:border-cyan-500/20 hover:bg-[#111118]"
                >
                  <span className="text-2xl text-cyan-400">{feature.icon}</span>
                  <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions */}
        <section id="solutions" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Solutions for every team
              </h2>
              <p className="mt-4 text-zinc-400">
                Pre-built modules you can deploy today, customized to your
                industry and workflows.
              </p>
            </div>
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {solutions.map((solution) => (
                <article
                  key={solution.title}
                  className="flex flex-col rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-8"
                >
                  <span className="w-fit rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                    {solution.tag}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">{solution.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                    {solution.description}
                  </p>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
                  >
                    Learn more
                    <span aria-hidden>→</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Up and running in days, not months
              </h2>
              <p className="mt-4 text-zinc-400">
                Our streamlined onboarding gets you from pilot to production
                faster than any alternative.
              </p>
            </div>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {steps.map((item) => (
                <div key={item.step} className="relative">
                  <span className="font-mono text-5xl font-bold text-white/5">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="px-6 py-24">
          <div className="mx-auto max-w-4xl">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-[#111118] to-violet-500/10 px-8 py-16 text-center md:px-16">
              <div
                aria-hidden
                className="absolute inset-0 grid-bg opacity-50"
              />
              <div className="relative">
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                  Ready to transform your business?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-zinc-400">
                  Join 500+ companies using Nexus AI to automate operations,
                  delight customers, and make smarter decisions.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <a
                    href="mailto:hello@nexusai.com"
                    className="w-full rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black transition hover:bg-zinc-200 sm:w-auto"
                  >
                    Contact sales
                  </a>
                  <a
                    href="mailto:hello@nexusai.com"
                    className="w-full rounded-full border border-white/20 px-8 py-3.5 text-sm font-medium text-zinc-300 transition hover:border-white/40 hover:text-white sm:w-auto"
                  >
                    hello@nexusai.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-gradient-to-br from-cyan-400 to-violet-500 text-xs font-bold text-black">
              N
            </span>
            © {new Date().getFullYear()} Nexus AI. All rights reserved.
          </div>
          <ul className="flex flex-wrap justify-center gap-6 text-sm text-zinc-500">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-zinc-300">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}

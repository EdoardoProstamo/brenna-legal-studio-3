import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    number: "01",
    title: "Ascolto",
    description: "Analizziamo la situazione con attenzione, comprendendo ogni sfumatura del caso e le vostre esigenze specifiche.",
  },
  {
    number: "02",
    title: "Analisi",
    description: "Studio approfondito del quadro normativo e giurisprudenziale per identificare la strategia più efficace.",
  },
  {
    number: "03",
    title: "Strategia",
    description: "Definiamo un piano d'azione chiaro, condiviso con il cliente, con obiettivi misurabili e tempistiche definite.",
  },
  {
    number: "04",
    title: "Azione",
    description: "Esecuzione precisa della strategia con monitoraggio costante e aggiornamenti puntuali.",
  },
];

const Metodo = () => {
  return (
    <section id="metodo" className="py-32 bg-secondary">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-16">
          {/* Left heading */}
          <div className="md:col-span-4">
            <ScrollReveal>
              <p className="section-label mb-4">03 — Metodo</p>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className="heading-lg md:sticky md:top-32">
                Il nostro<br />
                <span className="text-accent-gradient">processo</span>
              </h2>
            </ScrollReveal>
          </div>

          {/* Right timeline */}
          <div className="md:col-span-7 md:col-start-6">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />

              {steps.map((step, i) => (
                <ScrollReveal key={step.number} delay={i * 150}>
                  <div className="relative pl-10 pb-16 last:pb-0">
                    {/* Dot */}
                    <div className="absolute left-0 top-1 w-2 h-2 -translate-x-[3.5px] bg-primary" />
                    <span className="text-xs font-body font-500 text-primary">{step.number}</span>
                    <h3 className="heading-md mt-1 mb-3">{step.title}</h3>
                    <p className="body-text text-sm md:text-base max-w-md">{step.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Metodo;

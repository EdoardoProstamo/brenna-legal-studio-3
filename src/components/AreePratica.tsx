import ScrollReveal from "./ScrollReveal";

const areas = [
  {
    id: "01",
    title: "Diritto Civile",
    description: "Contratti, obbligazioni, responsabilità civile, risarcimento danni e tutela dei diritti reali.",
  },
  {
    id: "02",
    title: "Diritto Commerciale",
    description: "Assistenza societaria, operazioni straordinarie, contrattualistica d'impresa e compliance.",
  },
  {
    id: "03",
    title: "Diritto di Famiglia",
    description: "Separazioni, divorzi, affidamento, tutela dei minori, successioni e pianificazione patrimoniale.",
  },
  {
    id: "04",
    title: "Diritto del Lavoro",
    description: "Contenzioso giuslavoristico, licenziamenti, contratti di lavoro e tutela del lavoratore.",
  },
];

const AreePratica = () => {
  return (
    <section id="aree-pratica" className="py-32">
      <div className="container mx-auto px-6 md:px-12">
        <ScrollReveal>
          <p className="section-label mb-4">02 — Aree di Pratica</p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h2 className="heading-lg mb-16 max-w-2xl">
            Competenze<br />
            <span className="text-accent-gradient">specializzate</span>
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-0">
          {areas.map((area, i) => (
            <ScrollReveal key={area.id} delay={i * 100}>
              <div className="group border-t border-border py-10 px-6 md:px-8 hover:bg-secondary/50 transition-all duration-500 cursor-default">
                <div className="flex items-start gap-6">
                  <span className="text-xs font-body font-500 text-primary mt-1">{area.id}</span>
                  <div>
                    <h3 className="link-underline heading-md mb-3 inline-block">{area.title}</h3>
                    <p className="body-text text-sm md:text-base">{area.description}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreePratica;

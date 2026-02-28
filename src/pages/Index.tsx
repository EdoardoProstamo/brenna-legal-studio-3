import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import Layout from "@/components/Layout";

const pillars = [
  { number: "01", title: "Competenza", description: "Conoscenza giuridica approfondita e aggiornamento costante per affrontare ogni sfida con padronanza." },
  { number: "02", title: "Analisi", description: "Studio rigoroso di ogni caso, con attenzione ai dettagli e alle specificità della situazione." },
  { number: "03", title: "Risultato", description: "Orientamento concreto verso la soluzione più efficace, con strategia e determinazione." },
];

const areePreview = [
  "Diritto Civile",
  "Diritto Commerciale",
  "Recupero Crediti",
  "Contrattualistica",
];

const Index = () => {
  return (
    <Layout>
      <Helmet>
        <title>Avv. Marco Brenna — Studio Legale Saronno | Consulenza Legale</title>
        <meta name="description" content="Studio legale Avv. Marco Brenna a Saronno (Varese). Consulenza legale in diritto civile, commerciale, recupero crediti e contrattualistica. Approccio moderno e strategico." />
      </Helmet>

      {/* Hero */}
      <section className="min-h-[85vh] flex items-center pt-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <ScrollReveal>
              <p className="section-label mb-8">Studio Legale · Saronno</p>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h1 className="heading-xl mb-8">
                Tutelare interessi.<br />
                <span className="text-accent-gradient">Costruire soluzioni.</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="body-text max-w-lg mb-10">
                Precisione giuridica, visione strategica e un approccio contemporaneo alla tutela dei vostri diritti e interessi.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <div className="flex flex-wrap gap-4">
                <Link to="/contatti" className="cta-button">
                  Prenota un incontro
                  <ArrowRight size={16} />
                </Link>
                <Link to="/aree-attivita" className="cta-outline">
                  Aree di attività
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Identity */}
      <section className="page-section">
        <div className="container mx-auto px-6 md:px-12">
          <div className="divider mb-16" />
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <ScrollReveal>
                <p className="section-label mb-4">Identità</p>
                <h2 className="heading-lg">
                  Rigore e<br />visione<span className="text-primary">.</span>
                </h2>
              </ScrollReveal>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <ScrollReveal delay={100}>
                <p className="body-text mb-6">
                  Lo studio dell'Avvocato Marco Brenna opera nel panorama giuridico con un approccio che unisce competenza tecnica e visione strategica. Ogni caso è affrontato con rigore analitico e attenzione ai dettagli.
                </p>
                <p className="body-text">
                  Con sede a Saronno, lo studio offre consulenza legale personalizzata, costruendo con ogni cliente un rapporto fondato su trasparenza e fiducia reciproca.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="page-section bg-secondary">
        <div className="container mx-auto px-6 md:px-12">
          <ScrollReveal>
            <p className="section-label mb-4">I nostri pilastri</p>
            <h2 className="heading-lg mb-16">Cosa ci guida</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-12">
            {pillars.map((p, i) => (
              <ScrollReveal key={p.number} delay={i * 100}>
                <div className="border-t border-border pt-8">
                  <span className="text-xs font-body font-500 text-accent">{p.number}</span>
                  <h3 className="heading-md mt-2 mb-4">{p.title}</h3>
                  <p className="body-text text-sm md:text-base">{p.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Areas preview */}
      <section className="page-section">
        <div className="container mx-auto px-6 md:px-12">
          <div className="divider mb-16" />
          <ScrollReveal>
            <p className="section-label mb-4">Aree di attività</p>
            <h2 className="heading-lg mb-12">Competenze specializzate</h2>
          </ScrollReveal>
          <div className="space-y-0">
            {areePreview.map((area, i) => (
              <ScrollReveal key={area} delay={i * 80}>
                <Link
                  to="/aree-attivita"
                  className="group flex items-center justify-between border-t border-border py-6 md:py-8 hover:pl-4 transition-all duration-300"
                >
                  <span className="heading-md group-hover:text-primary transition-colors duration-300">{area}</span>
                  <ArrowRight size={20} className="text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                </Link>
              </ScrollReveal>
            ))}
            <div className="border-t border-border" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page-section bg-secondary">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <ScrollReveal>
            <h2 className="heading-lg mb-6">
              Parliamo del tuo caso<span className="text-primary">.</span>
            </h2>
            <p className="body-text max-w-md mx-auto mb-10">
              Il primo passo è una conversazione. Contattaci per una consulenza iniziale.
            </p>
            <Link to="/contatti" className="cta-button">
              Prenota un incontro
              <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;

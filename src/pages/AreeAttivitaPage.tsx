import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const aree = [
  {
    title: "Diritto Civile",
    description: "Assistenza completa in materia di contratti, obbligazioni, responsabilità civile, risarcimento danni e tutela dei diritti reali. Gestione stragiudiziale e giudiziale delle controversie.",
    ambiti: ["Contrattualistica", "Responsabilità civile", "Risarcimento danni", "Diritti reali", "Locazioni"],
  },
  {
    title: "Diritto Commerciale",
    description: "Consulenza societaria, operazioni straordinarie, contrattualistica d'impresa e compliance normativa. Supporto strategico per imprese e professionisti.",
    ambiti: ["Diritto societario", "Operazioni M&A", "Compliance", "Contratti d'impresa", "Governance"],
  },
  {
    title: "Recupero Crediti",
    description: "Gestione professionale del recupero crediti in fase stragiudiziale e giudiziale. Procedure monitorie, esecutive e concorsuali con approccio strategico.",
    ambiti: ["Decreti ingiuntivi", "Procedure esecutive", "Recupero stragiudiziale", "Piani di rientro", "Procedure concorsuali"],
  },
  {
    title: "Contrattualistica",
    description: "Redazione, revisione e negoziazione di contratti civili e commerciali. Analisi dei rischi e strutturazione di accordi su misura per le esigenze del cliente.",
    ambiti: ["Redazione contratti", "Due diligence", "Negoziazione", "Clausole speciali", "Accordi quadro"],
  },
];

const AreeAttivitaPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Aree di Attività — Avv. Marco Brenna | Studio Legale Saronno</title>
        <meta name="description" content="Aree di pratica dello studio legale Avv. Marco Brenna: diritto civile, commerciale, recupero crediti, contrattualistica a Saronno e Varese." />
      </Helmet>

      <PageHero label="Aree di Attività" title="Competenze specializzate." subtitle="Assistenza legale mirata in ambiti strategici del diritto civile e commerciale." />

      <section className="pb-32">
        <div className="container mx-auto px-6 md:px-12">
          {aree.map((area, i) => (
            <ScrollReveal key={area.title} delay={i * 80}>
              <div className="border-t border-border py-16 md:py-20">
                <div className="grid md:grid-cols-12 gap-8">
                  <div className="md:col-span-5">
                    <h2 className="heading-lg mb-6">{area.title}</h2>
                    <Link to="/contatti" className="cta-outline text-xs mt-4">
                      Richiedi consulenza
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                  <div className="md:col-span-6 md:col-start-7">
                    <p className="body-text mb-8">{area.description}</p>
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-4">Ambiti di intervento</p>
                      <div className="flex flex-wrap gap-2">
                        {area.ambiti.map((a) => (
                          <span key={a} className="text-xs font-body font-400 px-3 py-1.5 border border-border text-muted-foreground">
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
          <div className="border-t border-border" />
        </div>
      </section>
    </Layout>
  );
};

export default AreeAttivitaPage;

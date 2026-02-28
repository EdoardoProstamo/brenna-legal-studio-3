import { Helmet } from "react-helmet-async";
import { Search, Target, Scale, Eye } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const steps = [
  { number: "01", title: "Analisi Preliminare", description: "Ascolto attento e studio approfondito della documentazione. Ogni caso viene esaminato nel dettaglio per identificare criticità e opportunità.", icon: Search },
  { number: "02", title: "Strategia", description: "Definizione di un piano d'azione chiaro e condiviso con il cliente. Obiettivi misurabili, tempistiche definite e trasparenza sui costi.", icon: Target },
  { number: "03", title: "Azione Legale", description: "Esecuzione precisa della strategia concordata, sia in sede stragiudiziale che giudiziale, con aggiornamenti costanti al cliente.", icon: Scale },
  { number: "04", title: "Monitoraggio", description: "Verifica continua dei risultati e adattamento della strategia. Il rapporto professionale non si esaurisce con la conclusione del mandato.", icon: Eye },
];

const MetodoPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Metodo — Avv. Marco Brenna | Studio Legale Saronno</title>
        <meta name="description" content="Il metodo di lavoro dello studio legale Avv. Marco Brenna: analisi, strategia, azione e monitoraggio per una tutela legale efficace." />
      </Helmet>

      <PageHero label="Metodo" title="Il nostro processo." subtitle="Un approccio strutturato in quattro fasi per garantire trasparenza e risultati concreti." />

      <section className="pb-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="divider mb-16" />
          <div className="grid md:grid-cols-12 gap-16">
            <div className="md:col-span-4">
              <ScrollReveal>
                <p className="body-text md:sticky md:top-32">
                  Ogni caso segue un percorso chiaro e strutturato, dalla prima consulenza alla risoluzione. Nessuna improvvisazione, solo metodo.
                </p>
              </ScrollReveal>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <div className="relative">
                <div className="absolute left-[11px] top-4 bottom-4 w-px bg-border" />
                {steps.map((step, i) => (
                  <ScrollReveal key={step.number} delay={i * 120}>
                    <div className="relative pl-12 pb-16 last:pb-0">
                      <div className="absolute left-0 top-1 w-[23px] h-[23px] border border-border bg-background flex items-center justify-center">
                        <step.icon size={12} className="text-primary" />
                      </div>
                      <span className="text-xs font-body font-500 text-accent">{step.number}</span>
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
    </Layout>
  );
};

export default MetodoPage;

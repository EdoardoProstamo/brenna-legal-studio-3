import { Helmet } from "react-helmet-async";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import officeImage from "@/assets/office-modern.jpg";

const values = [
  { title: "Trasparenza", text: "Comunicazione chiara e costante sullo stato del caso e sulle prospettive realistiche." },
  { title: "Dedizione", text: "Ogni mandato è seguito con impegno personale e attenzione ai dettagli." },
  { title: "Integrità", text: "Etica professionale rigorosa come fondamento di ogni rapporto fiduciario." },
];

const ChiSonoPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Chi Sono — Avv. Marco Brenna | Studio Legale Saronno</title>
        <meta name="description" content="Avvocato Marco Brenna, studio legale a Saronno. Esperienza, rigore e visione strategica al servizio dei clienti." />
      </Helmet>

      <PageHero label="Chi Sono" title="Esperienza e visione." subtitle="Un approccio professionale fondato su competenza, rigore e attenzione alla persona." />

      <section className="page-section">
        <div className="container mx-auto px-6 md:px-12">
          <div className="divider mb-16" />
          <div className="grid md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-5">
              <ScrollReveal>
                <div className="aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={officeImage}
                    alt="Avvocato Marco Brenna - Studio legale Saronno"
                    className="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <ScrollReveal delay={100}>
                <p className="section-label mb-4">Biografia</p>
                <p className="body-text mb-6">
                  L'Avvocato Marco Brenna opera nel panorama giuridico con un approccio che unisce competenza tecnica e visione strategica. Con sede a Saronno, lo studio fornisce assistenza legale in molteplici ambiti del diritto civile e commerciale.
                </p>
                <p className="body-text mb-6">
                  La formazione giuridica solida e l'esperienza maturata negli anni consentono di affrontare le questioni più complesse con rigore metodologico e pragmatismo orientato al risultato.
                </p>
                <p className="body-text mb-8">
                  Ogni rapporto professionale si fonda sulla trasparenza e sulla costruzione di un dialogo costante con il cliente, elemento imprescindibile per una tutela efficace.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <div className="border-t border-border pt-6">
                  <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-1">Iscrizione Albo</p>
                  <p className="font-body font-500 text-foreground">Ordine degli Avvocati di Busto Arsizio</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="page-section bg-secondary">
        <div className="container mx-auto px-6 md:px-12">
          <ScrollReveal>
            <p className="section-label mb-4">Valori</p>
            <h2 className="heading-lg mb-16">Principi guida</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-12">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 100}>
                <div className="border-t border-border pt-8">
                  <h3 className="heading-md mb-4">{v.title}</h3>
                  <p className="body-text text-sm md:text-base">{v.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ChiSonoPage;

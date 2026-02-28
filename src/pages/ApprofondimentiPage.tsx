import { Helmet } from "react-helmet-async";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const articles = [
  {
    date: "15 Febbraio 2026",
    category: "Diritto Civile",
    title: "Le novità in materia di responsabilità contrattuale",
    excerpt: "Analisi delle recenti pronunce giurisprudenziali in tema di inadempimento contrattuale e risarcimento del danno.",
  },
  {
    date: "28 Gennaio 2026",
    category: "Recupero Crediti",
    title: "Procedure monitorie: tempi e strategie efficaci",
    excerpt: "Come ottimizzare i tempi di recupero attraverso una corretta impostazione della procedura monitoria.",
  },
  {
    date: "10 Gennaio 2026",
    category: "Contrattualistica",
    title: "Clausole vessatorie nei contratti B2B",
    excerpt: "Guida pratica all'identificazione e alla gestione delle clausole vessatorie nei rapporti tra imprese.",
  },
  {
    date: "18 Dicembre 2025",
    category: "Diritto Commerciale",
    title: "Compliance aziendale: obblighi e opportunità",
    excerpt: "Il quadro normativo aggiornato in materia di compliance e le implicazioni per le imprese italiane.",
  },
];

const ApprofondimentiPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Approfondimenti — Avv. Marco Brenna | Studio Legale Saronno</title>
        <meta name="description" content="Articoli e approfondimenti legali dello studio Avv. Marco Brenna su diritto civile, commerciale, recupero crediti e contrattualistica." />
      </Helmet>

      <PageHero label="Approfondimenti" title="Note legali." subtitle="Analisi, aggiornamenti e riflessioni sulle tematiche giuridiche più rilevanti." />

      <section className="pb-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="divider mb-0" />
          {articles.map((article, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <article className="border-b border-border py-12 md:py-16 group cursor-pointer hover:pl-4 transition-all duration-300">
                <div className="grid md:grid-cols-12 gap-4 md:gap-8">
                  <div className="md:col-span-3">
                    <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2">
                      <span className="text-xs font-body font-500 text-accent uppercase tracking-[0.15em]">{article.category}</span>
                      <span className="text-xs font-body text-muted-foreground">{article.date}</span>
                    </div>
                  </div>
                  <div className="md:col-span-8 md:col-start-5">
                    <h2 className="heading-md mb-3 group-hover:text-primary transition-colors duration-300">{article.title}</h2>
                    <p className="body-text text-sm md:text-base">{article.excerpt}</p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default ApprofondimentiPage;

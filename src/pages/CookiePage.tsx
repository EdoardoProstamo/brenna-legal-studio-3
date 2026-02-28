import { Helmet } from "react-helmet-async";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

const CookiePage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Cookie Policy — Avv. Marco Brenna | Studio Legale Saronno</title>
        <meta name="description" content="Informativa sui cookie dello studio legale Avv. Marco Brenna, Saronno." />
      </Helmet>

      <PageHero label="Cookie" title="Informativa sui Cookie" />

      <section className="pb-32">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <div className="divider mb-12" />
          <div className="space-y-8">
            <div>
              <h2 className="heading-md mb-4">Cosa sono i cookie</h2>
              <p className="body-text text-sm">
                I cookie sono piccoli file di testo che vengono memorizzati sul dispositivo dell'utente quando visita un sito web. Servono a migliorare l'esperienza di navigazione e a fornire informazioni al proprietario del sito.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-4">Cookie tecnici</h2>
              <p className="body-text text-sm">
                Il presente sito utilizza esclusivamente cookie tecnici necessari al corretto funzionamento del sito. Questi cookie non richiedono il consenso dell'utente in quanto indispensabili per la fornitura del servizio.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-4">Cookie di terze parti</h2>
              <p className="body-text text-sm">
                Il sito potrebbe integrare contenuti di terze parti (ad esempio mappe Google Maps) che possono installare cookie propri. Per informazioni sui cookie di terze parti, si rimanda alle rispettive informative privacy.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-4">Gestione dei cookie</h2>
              <p className="body-text text-sm">
                L'utente può gestire le preferenze relative ai cookie direttamente dal proprio browser. La disattivazione dei cookie tecnici potrebbe compromettere il corretto funzionamento del sito.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-4">Aggiornamenti</h2>
              <p className="body-text text-sm">
                La presente informativa può essere soggetta ad aggiornamenti. Si consiglia di consultarla periodicamente per eventuali modifiche.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CookiePage;

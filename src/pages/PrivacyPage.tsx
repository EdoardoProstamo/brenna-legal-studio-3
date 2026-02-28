import { Helmet } from "react-helmet-async";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

const PrivacyPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Privacy Policy — Avv. Marco Brenna | Studio Legale Saronno</title>
        <meta name="description" content="Informativa sulla privacy dello studio legale Avv. Marco Brenna, Saronno." />
      </Helmet>

      <PageHero label="Privacy" title="Informativa sulla Privacy" />

      <section className="pb-32">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <div className="divider mb-12" />
          <div className="prose-custom space-y-8">
            <div>
              <h2 className="heading-md mb-4">Titolare del trattamento</h2>
              <p className="body-text text-sm">
                Avv. Marco Brenna — Viale Rimembranze 16, 21047 Saronno (VA)<br />
                Email: avv.marcobrenna@studiolegalebpr.it<br />
                Telefono: +39 02 9622526
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-4">Tipologie di dati raccolti</h2>
              <p className="body-text text-sm">
                Il presente sito web non raccoglie dati personali in modo automatico, fatta eccezione per i dati di navigazione (log di sistema) necessari al funzionamento tecnico del sito. I dati eventualmente forniti dall'utente tramite comunicazioni dirette (email, telefono) saranno trattati esclusivamente per le finalità indicate.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-4">Finalità del trattamento</h2>
              <p className="body-text text-sm">
                I dati personali sono trattati per rispondere alle richieste dell'utente, per la gestione del rapporto professionale e per adempiere agli obblighi di legge. Il trattamento avviene nel rispetto del Regolamento UE 2016/679 (GDPR) e della normativa nazionale vigente.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-4">Diritti dell'interessato</h2>
              <p className="body-text text-sm">
                L'interessato ha diritto di accedere ai propri dati, chiederne la rettifica, la cancellazione, la limitazione del trattamento, la portabilità dei dati e di opporsi al trattamento. Per esercitare tali diritti è possibile contattare il titolare del trattamento ai recapiti sopra indicati.
              </p>
            </div>

            <div>
              <h2 className="heading-md mb-4">Conservazione dei dati</h2>
              <p className="body-text text-sm">
                I dati personali sono conservati per il tempo strettamente necessario al perseguimento delle finalità per le quali sono stati raccolti, nel rispetto dei termini di legge applicabili.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPage;

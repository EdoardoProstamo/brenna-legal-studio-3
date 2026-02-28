import { Helmet } from "react-helmet-async";
import { Phone, Mail, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";

const ContattiPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Contatti — Avv. Marco Brenna | Studio Legale Saronno</title>
        <meta name="description" content="Contatta lo studio legale Avv. Marco Brenna a Saronno. Telefono +39 02 9622526, Viale Rimembranze 16, 21047 Saronno (Varese)." />
      </Helmet>

      <PageHero label="Contatti" title="Parliamo." subtitle="Il primo passo è una conversazione. Contattateci per una consulenza iniziale." />

      <section className="pb-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="divider mb-16" />
          <div className="grid md:grid-cols-2 gap-16">
            {/* Left - Info */}
            <div>
              <ScrollReveal>
                <div className="space-y-10">
                  <div className="flex items-start gap-4">
                    <Phone size={18} className="text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-1">Telefono</p>
                      <a href="tel:+390292622526" className="link-underline font-body font-500 text-foreground text-lg">
                        +39 02 9622526
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail size={18} className="text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-1">Email</p>
                      <a href="mailto:avv.marcobrenna@studiolegalebpr.it" className="link-underline font-body font-500 text-foreground break-all">
                        avv.marcobrenna@studiolegalebpr.it
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-1">Studio</p>
                      <p className="font-body font-500 text-foreground">
                        Viale Rimembranze 16<br />
                        21047 — Saronno (VA)
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="mt-12">
                  <a href="tel:+390292622526" className="cta-button">
                    <Phone size={16} />
                    Chiama ora
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Right - Map */}
            <div>
              <ScrollReveal delay={100}>
                <div className="aspect-[4/3] bg-muted overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2789.5!2d9.0352!3d45.6234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sViale+Rimembranze+16%2C+21047+Saronno+VA!5e0!3m2!1sit!2sit!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Studio Legale Avv. Marco Brenna - Saronno"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContattiPage;

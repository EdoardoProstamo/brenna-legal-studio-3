import ScrollReveal from "./ScrollReveal";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";

const Contatti = () => {
  return (
    <section id="contatti" className="py-32 bg-secondary">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-16">
          <div className="md:col-span-6">
            <ScrollReveal>
              <p className="section-label mb-4">05 — Contatti</p>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className="heading-lg mb-8">
                Parliamo del<br />
                <span className="text-accent-gradient">tuo caso</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="body-text max-w-md mb-10">
                Il primo passo è una conversazione. Contattaci per una consulenza iniziale e scopri come possiamo aiutarti.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <a href="mailto:avv.marcobrenna@studiolegalebpr.it" className="cta-button">
                Scrivici ora
                <ArrowUpRight size={16} />
              </a>
            </ScrollReveal>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <div className="space-y-8">
              <ScrollReveal delay={200}>
                <div className="flex items-start gap-4">
                  <Phone size={18} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-1">Telefono</p>
                    <a href="tel:+390292622526" className="link-underline font-body font-500 text-foreground">
                      +39 02 9622526
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <div className="flex items-start gap-4">
                  <Mail size={18} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-1">Email</p>
                    <a href="mailto:avv.marcobrenna@studiolegalebpr.it" className="link-underline font-body font-500 text-foreground break-all">
                      avv.marcobrenna@studiolegalebpr.it
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={400}>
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
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contatti;

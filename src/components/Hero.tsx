import ScrollReveal from "./ScrollReveal";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-8 items-end">
          {/* Main content - asymmetric */}
          <div className="md:col-span-8 lg:col-span-7">
            <ScrollReveal>
              <p className="section-label mb-8">Studio Legale · Saronno</p>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h1 className="heading-xl mb-8">
                Difendiamo
                <br />
                ciò che
                <br />
                <span className="text-accent-gradient">conta.</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="body-text max-w-md mb-10">
                Precisione legale, strategia mirata e un approccio contemporaneo alla tutela dei vostri diritti.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <a href="#contatti" className="cta-button">
                Richiedi consulenza
                <ArrowRight size={16} />
              </a>
            </ScrollReveal>
          </div>

          {/* Right side - name block */}
          <div className="md:col-span-4 lg:col-span-5 md:text-right">
            <ScrollReveal delay={400}>
              <p className="section-label mb-2">Avvocato</p>
              <p className="font-display font-800 text-3xl md:text-4xl tracking-tight">
                Marco
                <br />
                Brenna
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

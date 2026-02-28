import ScrollReveal from "./ScrollReveal";
import officeImage from "@/assets/office-modern.jpg";

const ChiSono = () => {
  return (
    <section id="chi-sono" className="py-32 bg-secondary">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Image - asymmetric placement */}
          <div className="md:col-span-5 md:col-start-1">
            <ScrollReveal>
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={officeImage}
                  alt="Studio legale moderno"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Text */}
          <div className="md:col-span-6 md:col-start-7">
            <ScrollReveal>
              <p className="section-label mb-4">01 — Chi Sono</p>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className="heading-lg mb-8">
                Esperienza<span className="text-primary">.</span>
                <br />
                Rigore<span className="text-primary">.</span>
                <br />
                Visione<span className="text-primary">.</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="body-text mb-6">
                L'Avvocato Marco Brenna opera nel panorama giuridico con un approccio che unisce competenza tecnica e visione strategica. Ogni caso è affrontato con rigore analitico e attenzione ai dettagli.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p className="body-text">
                Lo studio, con sede a Saronno, offre consulenza legale personalizzata, costruendo con ogni cliente un rapporto fondato su trasparenza e fiducia reciproca.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChiSono;

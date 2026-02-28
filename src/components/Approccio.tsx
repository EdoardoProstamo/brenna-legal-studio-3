import ScrollReveal from "./ScrollReveal";
import deskImage from "@/assets/minimal-desk.jpg";

const Approccio = () => {
  return (
    <section id="approccio" className="py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Text - right-aligned asymmetry */}
          <div className="md:col-span-6 md:col-start-1 order-2 md:order-1">
            <ScrollReveal>
              <p className="section-label mb-4">04 — Approccio Strategico</p>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className="heading-lg mb-8">
                Ogni caso<br />
                merita una<br />
                <span className="text-accent-gradient">strategia unica</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="body-text mb-6">
                Non crediamo nelle soluzioni standardizzate. Ogni situazione giuridica presenta peculiarità che richiedono un'analisi dedicata e un approccio su misura.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p className="body-text">
                Il nostro obiettivo è trasformare la complessità in chiarezza, guidando i clienti verso la soluzione più efficace con trasparenza e determinazione.
              </p>
            </ScrollReveal>
          </div>

          {/* Image */}
          <div className="md:col-span-5 md:col-start-8 order-1 md:order-2">
            <ScrollReveal delay={200}>
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={deskImage}
                  alt="Dettaglio scrivania minimal"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Approccio;

import ScrollReveal from "./ScrollReveal";

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
}

const PageHero = ({ label, title, subtitle }: PageHeroProps) => {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="container mx-auto px-6 md:px-12">
        <ScrollReveal>
          <p className="section-label mb-6">{label}</p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h1 className="heading-xl max-w-3xl">{title}</h1>
        </ScrollReveal>
        {subtitle && (
          <ScrollReveal delay={200}>
            <p className="body-text max-w-xl mt-8">{subtitle}</p>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};

export default PageHero;

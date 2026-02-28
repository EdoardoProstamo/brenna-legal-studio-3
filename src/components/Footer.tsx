import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-footer py-16">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Col 1 - Brand */}
          <div>
            <p className="font-display font-700 text-lg text-footer-foreground">
              Avv. Marco Brenna
            </p>
            <p className="text-xs text-footer-foreground/50 mt-2 font-body">
              Studio Legale
            </p>
          </div>

          {/* Col 2 - Contact */}
          <div className="space-y-2">
            <p className="text-xs text-footer-foreground/50 font-body">
              <a href="https://www.google.com/maps/place/Viale+Rimembranze,+16,+21047+Saronno+VA,+Italia/@45.627267,9.029988,16z/data=!4m6!3m5!1s0x4786915e9a95231b:0xd26b276a5bb16259!8m2!3d45.6272665!4d9.0299884!16s%2Fg%2F11q2nhm9sb?hl=it&entry=ttu&g_ep=EgoyMDI2MDIyNS4wIKXMDSoASAFQAw%3D%3D" className="hover:text-footer-foreground transition-colors">Viale Rimembranze 16, 21047 Saronno (VA)</a>
            </p>
            <p className="text-xs text-footer-foreground/50 font-body">
              <a href="tel:+390292622526" className="hover:text-footer-foreground transition-colors">+39 02 9622526</a>
            </p>
            <p className="text-xs text-footer-foreground/50 font-body">
              <a href="mailto:avv.marcobrenna@studiolegalebpr.it" className="hover:text-footer-foreground transition-colors">avv.marcobrenna@studiolegalebpr.it</a>
            </p>
          </div>

          {/* Col 3 - Links */}
          <div>
            <ul className="space-y-2">
              {[
                { to: "/chi-sono", label: "Chi Sono" },
                { to: "/aree-attivita", label: "Aree di Attività" },
                { to: "/metodo", label: "Metodo" },
                { to: "/approfondimenti", label: "Approfondimenti" },
                { to: "/contatti", label: "Contatti" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-xs tracking-[0.12em] uppercase text-footer-foreground/50 hover:text-primary transition-colors font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-footer-foreground/10 mt-12 pt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-footer-foreground/30 font-body">
            © {new Date().getFullYear()} Avv. Marco Brenna — Tutti i diritti riservati
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-xs text-footer-foreground/30 hover:text-footer-foreground/60 transition-colors font-body">
              Privacy
            </Link>
            <Link to="/cookie" className="text-xs text-footer-foreground/30 hover:text-footer-foreground/60 transition-colors font-body">
              Cookie
            </Link>
            <span className="text-xs text-footer-foreground/20 font-body">P.IVA: 00000000000</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border/30">
      <div className="container-agency py-16 md:py-24">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-sm">A</span>
              </div>
              <span className="font-display font-semibold text-lg text-foreground tracking-tight">
                Atelier
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              An award-winning digital agency crafting products with precision, empathy, and bold creative vision.
            </p>
          </div>

          <div>
            <h4 className="tag-label mb-4">Navigation</h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="tag-label mb-4">Connect</h4>
            <ul className="space-y-3">
              {["Dribbble", "Behance", "LinkedIn", "Instagram"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border/20">
          <p className="text-xs text-muted-foreground">
            © 2025 Atelier Digital Agency. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Crafted with care in New York
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

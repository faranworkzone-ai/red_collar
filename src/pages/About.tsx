import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import { motion } from "framer-motion";

const values = [
  {
    title: "Courage",
    description: "We dare to look at products from new angles, challenging conventions to find breakthroughs.",
  },
  {
    title: "Expertise",
    description: "Deep technical mastery that keeps us ahead in the endless technological race.",
  },
  {
    title: "Empathy",
    description: "Communication skills that let us dig deeper into our client's world and uncover hidden needs.",
  },
  {
    title: "Craft",
    description: "Meticulous attention to detail in every pixel, interaction, and line of code we produce.",
  },
];

const stats = [
  { value: "200+", label: "Projects delivered" },
  { value: "12+", label: "Years of experience" },
  { value: "50+", label: "Team members" },
  { value: "15", label: "Countries served" },
];

const About = () => {
  return (
    <main className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="section-padding">
        <div className="container-agency">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="tag-label mb-4 block">About Us</span>
            <h1 className="text-hero text-foreground max-w-4xl mb-8">
              We create digital products with a human face
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Atelier is an award-winning digital agency with over a decade of expertise, delivering design and development services to market leaders across fintech, e-commerce, gaming, travel, and healthcare.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-t border-b border-border/20">
        <div className="container-agency">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <SectionReveal key={stat.label} delay={i * 0.1}>
                <div>
                  <span className="font-display text-4xl md:text-5xl font-semibold text-primary">{stat.value}</span>
                  <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding">
        <div className="container-agency">
          <SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <span className="tag-label mb-3 block">Our Philosophy</span>
                <h2 className="text-section-title text-foreground">
                  Working in digital is about people, not pixels
                </h2>
              </div>
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  We believe the best digital products come from understanding people — their needs, their frustrations, their aspirations. Technology is our tool, but empathy is our compass.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our multidisciplinary team of designers, developers, and strategists work together to transform complex challenges into elegant, intuitive solutions that people love to use.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding border-t border-border/20">
        <div className="container-agency">
          <SectionReveal>
            <span className="tag-label mb-3 block">Core Values</span>
            <h2 className="text-section-title text-foreground mb-16">What drives us</h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <SectionReveal key={v.title} delay={i * 0.1}>
                <div className="p-8 rounded-sm border border-border/20 hover:border-primary/30 transition-colors group">
                  <h3 className="font-display text-xl font-medium text-foreground mb-3 group-hover:text-primary transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{v.description}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding border-t border-border/20">
        <div className="container-agency text-center">
          <SectionReveal>
            <h2 className="text-section-title text-foreground mb-6">Ready to build something great?</h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-colors text-lg"
            >
              Get in touch <ArrowRight className="w-5 h-5" />
            </Link>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default About;

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import { motion } from "framer-motion";
import { services } from "@/data/projects";

const processSteps = [
  { step: "01", title: "Discovery", description: "We immerse ourselves in your business, audience, and goals to define the right strategy." },
  { step: "02", title: "Design", description: "From wireframes to polished interfaces, we craft experiences grounded in research." },
  { step: "03", title: "Development", description: "Clean, scalable code that brings designs to life with performance and accessibility." },
  { step: "04", title: "Launch & Support", description: "Seamless deployment followed by ongoing optimization and partnership." },
];

const Services = () => {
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
            <span className="tag-label mb-4 block">Our Services</span>
            <h1 className="text-hero text-foreground max-w-4xl mb-8">
              Full-spectrum digital craft
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              From concept to launch, we offer everything your digital product needs to succeed — strategy, design, development, and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services list */}
      <section className="pb-[var(--section-padding)] border-t border-border/20">
        <div className="container-agency">
          {services.map((service, i) => (
            <SectionReveal key={service.number} delay={i * 0.05}>
              <div className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-12 py-10 border-b border-border/20 hover:border-primary/40 transition-colors">
                <span className="text-sm text-primary font-display font-medium w-12">{service.number}</span>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-foreground group-hover:text-primary transition-colors flex-1">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground max-w-md leading-relaxed">{service.description}</p>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all hidden md:block" />
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="section-padding border-t border-border/20">
        <div className="container-agency">
          <SectionReveal>
            <span className="tag-label mb-3 block">Our Process</span>
            <h2 className="text-section-title text-foreground mb-16">How we work</h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <SectionReveal key={step.step} delay={i * 0.1}>
                <div className="relative">
                  <span className="font-display text-5xl font-bold text-primary/20 block mb-4">{step.step}</span>
                  <h3 className="font-display text-lg font-medium text-foreground mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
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
            <h2 className="text-section-title text-foreground mb-6">Let's build your next product</h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-colors text-lg"
            >
              Start a project <ArrowRight className="w-5 h-5" />
            </Link>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default Services;

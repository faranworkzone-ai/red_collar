import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import ProjectCard from "@/components/ProjectCard";
import { projects, services, awards } from "@/data/projects";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  return (
    <main>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </div>

        <div className="container-agency relative z-10 pt-[var(--nav-height)]">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-4xl"
          >
            <span className="tag-label mb-6 inline-block">Digital Design Agency</span>
            <h1 className="text-hero text-foreground mb-8">
              Creating digital products with a human face
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-10">
              We blend strategy, design, and technology to build digital experiences that connect brands with people.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-colors"
              >
                Start a project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-border text-foreground font-medium rounded-sm hover:bg-secondary transition-colors"
              >
                Our services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== WORK SHOWCASE ===== */}
      <section className="section-padding">
        <div className="container-agency">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
              <div>
                <span className="tag-label mb-3 block">Selected Work</span>
                <h2 className="text-section-title text-foreground">
                  Projects that define us
                </h2>
              </div>
              <Link
                to="/services"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors link-hover inline-flex items-center gap-2"
              >
                View all projects <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} {...project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES OVERVIEW ===== */}
      <section className="section-padding border-t border-border/20">
        <div className="container-agency">
          <SectionReveal>
            <div className="mb-16">
              <span className="tag-label mb-3 block">What We Do</span>
              <h2 className="text-section-title text-foreground max-w-2xl">
                Comprehensive design & development expertise
              </h2>
            </div>
          </SectionReveal>

          <div className="space-y-0">
            {services.map((service, i) => (
              <SectionReveal key={service.number} delay={i * 0.05}>
                <div className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-12 py-8 border-b border-border/20 hover:border-primary/40 transition-colors cursor-pointer">
                  <span className="text-sm text-primary font-display font-medium w-12">
                    {service.number}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-medium text-foreground group-hover:text-primary transition-colors flex-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
                    {service.description}
                  </p>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all hidden md:block" />
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AWARDS ===== */}
      <section className="section-padding border-t border-border/20">
        <div className="container-agency">
          <SectionReveal>
            <div className="mb-16">
              <span className="tag-label mb-3 block">Recognition</span>
              <h2 className="text-section-title text-foreground">Awards & Honors</h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4">
            {awards.map((award, i) => (
              <SectionReveal key={award.name} delay={i * 0.08}>
                <div className="text-center md:text-left">
                  <span className="font-display text-3xl md:text-4xl font-semibold text-primary block mb-2">
                    {award.count}
                  </span>
                  <h4 className="font-display font-medium text-foreground text-sm mb-1">{award.name}</h4>
                  <p className="text-xs text-muted-foreground">{award.detail}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="section-padding border-t border-border/20">
        <div className="container-agency text-center">
          <SectionReveal>
            <span className="tag-label mb-6 inline-block">Let's work together</span>
            <h2 className="text-section-title text-foreground mb-6 max-w-2xl mx-auto">
              Have a project in mind?
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
              We'd love to hear about your next big idea. Let's create something extraordinary together.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-colors text-lg"
            >
              Get in touch
              <ArrowRight className="w-5 h-5" />
            </Link>
          </SectionReveal>
        </div>
      </section>
    </main>
  );
};

export default Index;

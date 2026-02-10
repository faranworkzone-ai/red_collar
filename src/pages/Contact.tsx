import { useState } from "react";
import { motion } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent",
      description: "Thank you! We'll get back to you shortly.",
    });
    setForm({ name: "", email: "", phone: "", company: "", budget: "", message: "" });
  };

  const inputClasses =
    "w-full bg-transparent border-b border-border/40 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors font-body";

  return (
    <main className="pt-[var(--nav-height)]">
      <section className="section-padding">
        <div className="container-agency">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <span className="tag-label mb-4 block">Contact</span>
            <h1 className="text-hero text-foreground max-w-3xl mb-8">
              Tell us about your project
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Share the details of your project and we'll get back to you with a tailored approach.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              <SectionReveal>
                <form onSubmit={handleSubmit} className="space-y-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name *"
                      required
                      className={inputClasses}
                    />
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email address *"
                      required
                      className={inputClasses}
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone number"
                      className={inputClasses}
                    />
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Company name"
                      className={inputClasses}
                    />
                  </div>

                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className={`${inputClasses} appearance-none cursor-pointer`}
                  >
                    <option value="" className="bg-background">Project budget</option>
                    <option value="10k-25k" className="bg-background">$10,000 – $25,000</option>
                    <option value="25k-50k" className="bg-background">$25,000 – $50,000</option>
                    <option value="50k-100k" className="bg-background">$50,000 – $100,000</option>
                    <option value="100k+" className="bg-background">$100,000+</option>
                  </select>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project *"
                    required
                    rows={4}
                    className={`${inputClasses} resize-none`}
                  />

                  <div className="pt-8">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-colors"
                    >
                      Send message
                    </button>
                  </div>
                </form>
              </SectionReveal>
            </div>

            {/* Sidebar info */}
            <div>
              <SectionReveal delay={0.2}>
                <div className="space-y-10">
                  <div>
                    <h4 className="tag-label mb-3">Email</h4>
                    <a href="mailto:hello@atelier.agency" className="text-foreground hover:text-primary transition-colors text-sm">
                      hello@atelier.agency
                    </a>
                  </div>
                  <div>
                    <h4 className="tag-label mb-3">Location</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      New York, NY<br />United States
                    </p>
                  </div>
                  <div>
                    <h4 className="tag-label mb-3">Follow Us</h4>
                    <div className="flex flex-col gap-2">
                      {["Dribbble", "Behance", "LinkedIn", "Instagram"].map((s) => (
                        <a key={s} href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                          {s}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;

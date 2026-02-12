import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Bot, Search, Sliders, Brain, BarChart3, Layers } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "AI Tools",
    description: "Custom AI-powered tools tailored to your specific business needs and workflows.",
    href: "/services/ai-tools",
  },
  {
    icon: Brain,
    title: "AI Agents",
    description: "Autonomous agents and multi-agent systems that execute complex tasks independently.",
    href: "/services/ai-agents",
  },
  {
    icon: Search,
    title: "RAG Solutions",
    description: "Enterprise search and retrieval-augmented generation for your knowledge base.",
    href: "/services/rag",
  },
  {
    icon: Sliders,
    title: "Fine-Tuning",
    description: "Custom LLM fine-tuning to align models with your domain and terminology.",
    href: "/services/fine-tuning",
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    description: "AI-powered insights extracted from your company data for smarter decisions.",
    href: "/services/analytics",
  },
  {
    icon: Layers,
    title: "ML Applications",
    description: "Production ML/DL apps for marketing, prediction, and recommendation systems.",
    href: "/services/ml-apps",
  },
];

const ServicesSection = () => {
  return (
    <section className="section-padding bg-gradient-to-b from-background to-card/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
            AI Solutions That <span className="text-gradient">Drive Results</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From custom AI tools to enterprise-grade systems, we build solutions that transform how businesses operate.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                to={service.href}
                className="group block h-full p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-elevated hover:shadow-[0_8px_40px_hsl(199_89%_48%/0.15)]"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold font-display mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <div className="flex items-center gap-2 text-primary font-medium">
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-lg text-primary hover:text-primary/80 font-medium transition-colors"
          >
            View all services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

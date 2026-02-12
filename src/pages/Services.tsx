import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Search, Sliders, Brain, BarChart3, Layers, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "AI Tools",
    description: "Custom AI-powered tools tailored to your specific business needs and workflows. Automate repetitive tasks, enhance productivity, and unlock new capabilities.",
    href: "/services/ai-tools",
    features: ["Custom chatbots", "Document processing", "Content generation", "Data extraction"],
  },
  {
    icon: Brain,
    title: "AI Agents & Multi-Agent Systems",
    description: "Autonomous agents that execute complex tasks independently. Multi-agent systems that collaborate to solve sophisticated problems.",
    href: "/services/ai-agents",
    features: ["Task automation", "Decision making", "Multi-agent orchestration", "Tool integration"],
  },
  {
    icon: Search,
    title: "RAG / Enterprise Search",
    description: "Retrieval-augmented generation solutions that make your knowledge base instantly searchable and actionable.",
    href: "/services/rag",
    features: ["Semantic search", "Knowledge bases", "Document Q&A", "Source attribution"],
  },
  {
    icon: Sliders,
    title: "Personal Fine-Tuning of LLMs",
    description: "Custom model training to align large language models with your domain, terminology, and use cases.",
    href: "/services/fine-tuning",
    features: ["Domain adaptation", "Style matching", "Performance optimization", "Cost reduction"],
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    description: "AI-powered insights extracted from your company data. Turn raw data into actionable business intelligence.",
    href: "/services/analytics",
    features: ["Predictive analytics", "Trend analysis", "Automated reporting", "Data visualization"],
  },
  {
    icon: Layers,
    title: "ML/DL Applications",
    description: "Production-ready machine learning and deep learning applications for marketing, prediction, and recommendation.",
    href: "/services/ml-apps",
    features: ["Recommendation systems", "Fraud detection", "Demand forecasting", "Image recognition"],
  },
];

const Services = () => {
  return (
    <Layout>
      <Helmet>
        <title>AI Services - Nexus AI</title>
        <meta name="description" content="Explore our comprehensive AI services including AI agents, RAG solutions, fine-tuning, and ML applications." />
      </Helmet>

      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow" />
        <div className="container-custom relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Our Services
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
              AI Solutions for{" "}
              <span className="text-gradient">Every Challenge</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              From custom AI tools to enterprise-grade systems, we build solutions that deliver measurable business impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <div className="space-y-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-3xl p-8 md:p-12"
              >
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6">
                      <service.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold font-display mb-4">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    <Button asChild variant="gradient">
                      <Link to={service.href}>
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50"
                      >
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 md:p-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Not Sure Which Service Fits?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Book a free consultation and we'll help you identify the right AI solution for your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="gradient" size="lg">
                <Link to="/book">Book a Consultation</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;

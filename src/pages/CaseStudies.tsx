import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    id: 1,
    slug: "techflow-customer-service",
    title: "How TechFlow Reduced Response Times by 80%",
    industry: "SaaS",
    excerpt: "AI-powered customer service agents that handle 90% of inquiries automatically.",
    challenge: "TechFlow was struggling with growing support ticket volumes...",
    solution: "We implemented a multi-agent system with RAG capabilities...",
    results: ["80% faster response times", "90% ticket automation", "35% cost reduction"],
    image: null,
  },
  {
    id: 2,
    slug: "datascale-knowledge-management",
    title: "DataScale's Enterprise Knowledge Revolution",
    industry: "Enterprise",
    excerpt: "Transforming scattered documents into an intelligent, searchable knowledge base.",
    challenge: "DataScale had critical information scattered across thousands of documents...",
    solution: "We built a comprehensive RAG system that indexed all company documentation...",
    results: ["10x faster information retrieval", "95% accuracy on Q&A", "40% productivity boost"],
    image: null,
  },
  {
    id: 3,
    slug: "retailmax-demand-forecasting",
    title: "RetailMax's ML-Powered Demand Forecasting",
    industry: "Retail",
    excerpt: "Predicting inventory needs with 95% accuracy using advanced ML models.",
    challenge: "RetailMax was losing millions to overstocking and stockouts...",
    solution: "We developed a custom ML pipeline for demand forecasting...",
    results: ["95% forecast accuracy", "$2M inventory savings", "15% revenue increase"],
    image: null,
  },
];

const CaseStudies = () => {
  return (
    <Layout>
      <Helmet>
        <title>Case Studies - Nexus AI</title>
        <meta name="description" content="Explore how we've helped businesses transform with AI. Real results from real companies." />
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
              Case Studies
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
              Real Results,{" "}
              <span className="text-gradient">Real Impact</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Discover how we've helped businesses across industries achieve measurable results with AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <div className="space-y-8">
            {caseStudies.map((study, index) => (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-3xl overflow-hidden"
              >
                <div className="grid lg:grid-cols-2">
                  <div className="p-8 md:p-12">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                      {study.industry}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold font-display mb-4">
                      {study.title}
                    </h2>
                    <p className="text-muted-foreground mb-6">{study.excerpt}</p>
                    <div className="flex flex-wrap gap-4 mb-6">
                      {study.results.map((result, i) => (
                        <span
                          key={i}
                          className="px-4 py-2 rounded-full bg-secondary text-sm font-medium"
                        >
                          {result}
                        </span>
                      ))}
                    </div>
                    <Button asChild variant="gradient">
                      <Link to={`/case-studies/${study.slug}`}>
                        Read Full Story
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                  <div className="bg-secondary/50 min-h-[300px] flex items-center justify-center">
                    <div className="text-center p-8">
                      <ArrowUpRight className="w-16 h-16 text-primary mx-auto mb-4" />
                      <p className="text-muted-foreground">Case Study Visual</p>
                    </div>
                  </div>
                </div>
              </motion.article>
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
              Ready to Be Our Next Success Story?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve similar results for your business.
            </p>
            <Button asChild variant="gradient" size="xl">
              <Link to="/contact">Start Your Project</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudies;

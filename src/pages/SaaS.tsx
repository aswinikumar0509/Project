import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Sparkles, Zap, Shield, Users, BarChart, Puzzle } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant Deployment",
    description: "Go live in minutes, not months. Our platform handles all the infrastructure so you can focus on results.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II compliant with end-to-end encryption, SSO, and role-based access control.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Real-time collaboration features let your team work together seamlessly on AI projects.",
  },
  {
    icon: BarChart,
    title: "Advanced Analytics",
    description: "Deep insights into your AI workflows with comprehensive dashboards and reporting.",
  },
  {
    icon: Puzzle,
    title: "100+ Integrations",
    description: "Connect with your existing tools including Salesforce, Slack, HubSpot, and more.",
  },
  {
    icon: Sparkles,
    title: "No-Code Builder",
    description: "Build powerful AI workflows with our intuitive drag-and-drop interface.",
  },
];

const SaaS = () => {
  return (
    <Layout>
      <Helmet>
        <title>AI Platform - Nexus AI SaaS</title>
        <meta name="description" content="Build, deploy, and manage AI workflows without code. Our SaaS platform makes AI automation accessible to everyone." />
      </Helmet>

      {/* Hero */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                SaaS Platform
              </span>
              <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
                AI Automation{" "}
                <span className="text-gradient">Without Limits</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Our flagship platform empowers teams to build, deploy, and scale AI workflows without writing code. Perfect for businesses of all sizes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="gradient" size="xl">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button asChild variant="glass" size="xl">
                  <Link to="/saas/pricing">View Pricing</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="glass rounded-3xl p-8 relative">
                <div className="aspect-video bg-secondary rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <Sparkles className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Platform Demo Preview</p>
                  </div>
                </div>
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-gradient-primary text-primary-foreground text-sm font-medium shadow-lg">
                  ⚡ 10x Faster
                </div>
                <div className="absolute -bottom-4 -left-4 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium shadow-lg">
                  🔒 SOC 2 Compliant
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
              Everything You Need to{" "}
              <span className="text-gradient">Scale AI</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete platform with all the features you need to build and deploy AI at scale.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl p-8 hover:bg-card/70 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold font-display mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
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
            className="relative overflow-hidden rounded-3xl bg-gradient-primary p-8 md:p-16 text-center"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(255,255,255,0.2),transparent)]" />
            <div className="relative">
              <h2 className="text-3xl md:text-5xl font-bold font-display mb-4 text-primary-foreground">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Join thousands of teams using our platform to automate their AI workflows.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="xl" className="bg-background text-foreground hover:bg-background/90">
                  Start Free Trial
                </Button>
                <Button asChild variant="glass" size="xl" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link to="/book">Talk to Sales</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default SaaS;

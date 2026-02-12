import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import SaaSSection from "@/components/SaaSSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Nexus AI - AI Products, Agents & Data-Driven Automation</title>
        <meta
          name="description"
          content="Build intelligent AI systems that transform your business. Custom AI agents, RAG solutions, fine-tuned LLMs, and ML applications for real business impact."
        />
        <meta
          property="og:title"
          content="Nexus AI - AI Products, Agents & Data-Driven Automation"
        />
        <meta
          property="og:description"
          content="Build intelligent AI systems that transform your business. Custom AI agents, RAG solutions, fine-tuned LLMs, and ML applications."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://nexusai.dev" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <ServicesSection />
          <SaaSSection />
          <TestimonialsSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;

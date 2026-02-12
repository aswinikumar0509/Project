import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,hsl(199_89%_48%/0.15),transparent)]" />

      <div className="container-custom relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-display mb-6">
            Ready to Build Your{" "}
            <span className="text-gradient">AI Future?</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Let's discuss how AI can transform your business. Book a free consultation 
            with our team of experts.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="gradient" size="xl">
              <Link to="/book">
                <Calendar className="w-5 h-5" />
                Book a Call
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/contact">
                Send a Message
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-8">
            No commitment required. We'll discuss your needs and provide tailored recommendations.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

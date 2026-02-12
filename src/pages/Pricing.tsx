import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Perfect for individuals and small teams getting started with AI.",
    price: "$49",
    period: "/month",
    features: [
      { name: "Up to 5 AI workflows", included: true },
      { name: "1,000 API calls/month", included: true },
      { name: "Basic analytics", included: true },
      { name: "Email support", included: true },
      { name: "Community access", included: true },
      { name: "Custom integrations", included: false },
      { name: "Priority support", included: false },
      { name: "Custom model training", included: false },
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Professional",
    description: "For growing teams that need more power and flexibility.",
    price: "$199",
    period: "/month",
    features: [
      { name: "Unlimited AI workflows", included: true },
      { name: "50,000 API calls/month", included: true },
      { name: "Advanced analytics", included: true },
      { name: "Priority email support", included: true },
      { name: "Community access", included: true },
      { name: "Custom integrations", included: true },
      { name: "Priority support", included: true },
      { name: "Custom model training", included: false },
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations with custom requirements.",
    price: "Custom",
    period: "",
    features: [
      { name: "Unlimited everything", included: true },
      { name: "Unlimited API calls", included: true },
      { name: "Custom analytics", included: true },
      { name: "Dedicated support team", included: true },
      { name: "Private community", included: true },
      { name: "Custom integrations", included: true },
      { name: "24/7 priority support", included: true },
      { name: "Custom model training", included: true },
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const Pricing = () => {
  return (
    <Layout>
      <Helmet>
        <title>Pricing - Nexus AI SaaS</title>
        <meta name="description" content="Simple, transparent pricing for our AI platform. Start free and scale as you grow." />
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
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
              Simple, <span className="text-gradient">Transparent</span> Pricing
            </h1>
            <p className="text-lg text-muted-foreground">
              Start free and scale as you grow. No hidden fees, no surprises.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative rounded-3xl p-8 ${
                  plan.popular
                    ? "bg-gradient-primary text-primary-foreground"
                    : "glass"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-background text-foreground text-sm font-medium">
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-2xl font-bold font-display mb-2">{plan.name}</h3>
                  <p className={plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}>
                    {plan.description}
                  </p>
                </div>

                <div className="mb-8">
                  <span className="text-4xl md:text-5xl font-bold font-display">{plan.price}</span>
                  <span className={plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}>
                    {plan.period}
                  </span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature.name} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? "text-primary-foreground" : "text-primary"}`} />
                      ) : (
                        <X className={`w-5 h-5 flex-shrink-0 ${plan.popular ? "text-primary-foreground/40" : "text-muted-foreground/40"}`} />
                      )}
                      <span className={!feature.included ? (plan.popular ? "text-primary-foreground/60" : "text-muted-foreground") : ""}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  variant={plan.popular ? "secondary" : "gradient"}
                  size="lg"
                  className={`w-full ${plan.popular ? "bg-background text-foreground hover:bg-background/90" : ""}`}
                >
                  <Link to={plan.name === "Enterprise" ? "/contact" : "/signup"}>
                    {plan.cta}
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Questions? We've Got Answers
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our team is here to help. Reach out anytime.
            </p>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">Contact Support</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;

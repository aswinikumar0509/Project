import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Target, Users, Lightbulb, Award } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Impact First",
    description: "We measure success by the business outcomes we deliver, not just the technology we build.",
  },
  {
    icon: Users,
    title: "Partnership",
    description: "We work alongside your team as true partners, not just vendors.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We stay at the cutting edge, bringing the latest AI advances to practical applications.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We don't compromise on quality. Every solution is built to the highest standards.",
  },
];

const team = [
  {
    name: "Alex Chen",
    role: "Founder & CEO",
    bio: "Former ML lead at Google. 15+ years in AI/ML.",
  },
  {
    name: "Sarah Williams",
    role: "CTO",
    bio: "Ex-Amazon. Expert in distributed AI systems.",
  },
  {
    name: "Marcus Johnson",
    role: "Head of AI Research",
    bio: "PhD Stanford. Published 50+ papers on NLP.",
  },
  {
    name: "Elena Rodriguez",
    role: "VP of Engineering",
    bio: "Built AI teams at 3 unicorn startups.",
  },
];

const About = () => {
  return (
    <Layout>
      <Helmet>
        <title>About Us - Nexus AI</title>
        <meta name="description" content="Learn about Nexus AI, our mission to democratize AI, and the team behind our innovative solutions." />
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
              About Us
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
              Building the{" "}
              <span className="text-gradient">AI Future</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We're a team of AI researchers, engineers, and business strategists on a mission to make AI accessible and impactful for every organization.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We believe that AI should be a force multiplier for every business, not just tech giants. Our mission is to bridge the gap between cutting-edge AI research and real-world business applications.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Founded in 2020, we've helped over 100 companies across industries transform their operations with intelligent automation, predictive analytics, and custom AI solutions.
              </p>
              <Button asChild variant="gradient">
                <Link to="/contact">Work With Us</Link>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="glass rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold font-display text-gradient mb-2">100+</div>
                <div className="text-muted-foreground">Projects Delivered</div>
              </div>
              <div className="glass rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold font-display text-gradient mb-2">50+</div>
                <div className="text-muted-foreground">Team Members</div>
              </div>
              <div className="glass rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold font-display text-gradient mb-2">20+</div>
                <div className="text-muted-foreground">Countries Served</div>
              </div>
              <div className="glass rounded-2xl p-6 text-center">
                <div className="text-4xl font-bold font-display text-gradient mb-2">98%</div>
                <div className="text-muted-foreground">Client Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold font-display mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experienced leaders from the world's top AI organizations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-6 text-3xl font-bold text-primary-foreground">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-lg font-bold font-display mb-1">{member.name}</h3>
                <p className="text-primary text-sm mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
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
              Join Our Team
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              We're always looking for talented people who share our passion for AI.
            </p>
            <Button asChild variant="gradient" size="lg">
              <Link to="/careers">View Open Positions</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;

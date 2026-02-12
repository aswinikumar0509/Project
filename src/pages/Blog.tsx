import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

const posts = [
  {
    id: 1,
    slug: "future-of-ai-agents-2024",
    title: "The Future of AI Agents: What to Expect in 2024",
    excerpt: "AI agents are evolving rapidly. Here's what businesses need to know about the next generation of autonomous systems.",
    category: "AI Trends",
    date: "Dec 15, 2024",
    readTime: "8 min read",
  },
  {
    id: 2,
    slug: "rag-vs-fine-tuning",
    title: "RAG vs Fine-Tuning: When to Use Each",
    excerpt: "A comprehensive guide to choosing between retrieval-augmented generation and model fine-tuning for your use case.",
    category: "Technical",
    date: "Dec 10, 2024",
    readTime: "12 min read",
  },
  {
    id: 3,
    slug: "building-production-ml-pipelines",
    title: "Building Production ML Pipelines That Scale",
    excerpt: "Best practices for building machine learning pipelines that can handle millions of predictions per day.",
    category: "Engineering",
    date: "Dec 5, 2024",
    readTime: "10 min read",
  },
  {
    id: 4,
    slug: "multimodal-ai-business",
    title: "Multimodal AI: Beyond Text and Images",
    excerpt: "How businesses are leveraging multimodal AI to process documents, analyze videos, and understand complex data.",
    category: "AI Trends",
    date: "Dec 1, 2024",
    readTime: "7 min read",
  },
  {
    id: 5,
    slug: "enterprise-ai-security",
    title: "Enterprise AI Security Best Practices",
    excerpt: "A comprehensive guide to securing your AI systems, from data privacy to model protection.",
    category: "Security",
    date: "Nov 25, 2024",
    readTime: "9 min read",
  },
  {
    id: 6,
    slug: "measuring-ai-roi",
    title: "Measuring AI ROI: A Framework for Success",
    excerpt: "How to quantify the business impact of your AI investments and communicate value to stakeholders.",
    category: "Business",
    date: "Nov 20, 2024",
    readTime: "6 min read",
  },
];

const Blog = () => {
  return (
    <Layout>
      <Helmet>
        <title>Blog - Nexus AI</title>
        <meta name="description" content="Insights on AI, machine learning, and building intelligent systems. Stay updated with the latest trends and best practices." />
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
              Blog
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
              Insights & <span className="text-gradient">Ideas</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Deep dives into AI, machine learning, and building intelligent systems for the real world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Link
                  to={`/blog/${post.slug}`}
                  className="block glass rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300"
                >
                  <div className="aspect-video bg-secondary/50 flex items-center justify-center">
                    <span className="text-4xl">📝</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {post.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold font-display mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-primary font-medium">
                      Read more
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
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
              Stay in the Loop
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get the latest AI insights delivered to your inbox. No spam, just valuable content.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-xl bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button variant="gradient" size="lg">
                Subscribe
              </Button>
            </form>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;

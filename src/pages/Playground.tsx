import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Bot, Image, Send, Loader2 } from "lucide-react";

// Mock responses for demonstration
const mockRAGResponse = {
  answer: "Based on your enterprise documentation, the Q4 revenue target is $12.5M with a projected growth rate of 23% compared to Q3. Key initiatives include the new product launch in October and expansion into the APAC market.",
  sources: [
    { title: "Q4 Financial Projections", page: 12 },
    { title: "Growth Strategy 2024", page: 34 },
    { title: "Market Expansion Plan", page: 8 },
  ],
};

const mockAgentResponse = {
  goal: "Research competitor pricing and prepare analysis report",
  steps: [
    { step: 1, action: "Scrape competitor websites", status: "completed", tool: "WebScraper" },
    { step: 2, action: "Extract pricing data", status: "completed", tool: "DataExtractor" },
    { step: 3, action: "Analyze pricing trends", status: "completed", tool: "AnalyticsTool" },
    { step: 4, action: "Generate comparison report", status: "in_progress", tool: "ReportGenerator" },
    { step: 5, action: "Format and deliver results", status: "pending", tool: "OutputFormatter" },
  ],
};

const mockMultimodalResponse = {
  analysis: "This image shows a product dashboard with key performance metrics. I can identify:\n\n• **Revenue chart**: Upward trend over the past 6 months\n• **User metrics**: 45,234 active users with 12% growth\n• **Conversion rate**: 3.2% (above industry average)\n• **Top products**: Listed in the sidebar with stock indicators\n\nThe overall design follows material design principles with good visual hierarchy.",
  confidence: 0.94,
};

const Playground = () => {
  const [ragQuery, setRagQuery] = useState("");
  const [ragResponse, setRagResponse] = useState<typeof mockRAGResponse | null>(null);
  const [ragLoading, setRagLoading] = useState(false);

  const [agentGoal, setAgentGoal] = useState("");
  const [agentResponse, setAgentResponse] = useState<typeof mockAgentResponse | null>(null);
  const [agentLoading, setAgentLoading] = useState(false);

  const [multimodalText, setMultimodalText] = useState("");
  const [multimodalImageUrl, setMultimodalImageUrl] = useState("");
  const [multimodalResponse, setMultimodalResponse] = useState<typeof mockMultimodalResponse | null>(null);
  const [multimodalLoading, setMultimodalLoading] = useState(false);

  const handleRAGSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ragQuery.trim()) return;
    setRagLoading(true);
    setRagResponse(null);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setRagResponse(mockRAGResponse);
    setRagLoading(false);
  };

  const handleAgentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentGoal.trim()) return;
    setAgentLoading(true);
    setAgentResponse(null);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setAgentResponse(mockAgentResponse);
    setAgentLoading(false);
  };

  const handleMultimodalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!multimodalText.trim()) return;
    setMultimodalLoading(true);
    setMultimodalResponse(null);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setMultimodalResponse(mockMultimodalResponse);
    setMultimodalLoading(false);
  };

  return (
    <Layout>
      <Helmet>
        <title>AI Playground - Nexus AI</title>
        <meta name="description" content="Try our AI capabilities live. Explore RAG, AI agents, and multimodal analysis in action." />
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
              Interactive Demo
            </span>
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
              AI <span className="text-gradient">Playground</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Experience our AI capabilities firsthand. Try RAG queries, AI agents, and multimodal analysis.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Playground Tabs */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Tabs defaultValue="rag" className="w-full">
              <TabsList className="grid w-full max-w-lg mx-auto grid-cols-3 mb-8 bg-secondary/50">
                <TabsTrigger value="rag" className="gap-2">
                  <Search className="w-4 h-4" />
                  RAG
                </TabsTrigger>
                <TabsTrigger value="agent" className="gap-2">
                  <Bot className="w-4 h-4" />
                  Agent
                </TabsTrigger>
                <TabsTrigger value="multimodal" className="gap-2">
                  <Image className="w-4 h-4" />
                  Multimodal
                </TabsTrigger>
              </TabsList>

              {/* RAG Tab */}
              <TabsContent value="rag">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="glass rounded-3xl p-8">
                    <h2 className="text-2xl font-bold font-display mb-2">RAG Query</h2>
                    <p className="text-muted-foreground mb-6">
                      Ask questions about your enterprise documents and get accurate, sourced answers.
                    </p>
                    <form onSubmit={handleRAGSubmit} className="space-y-4">
                      <Textarea
                        value={ragQuery}
                        onChange={(e) => setRagQuery(e.target.value)}
                        placeholder="e.g., What are our Q4 revenue projections?"
                        rows={4}
                        className="bg-secondary border-border resize-none"
                      />
                      <Button
                        type="submit"
                        variant="gradient"
                        disabled={ragLoading || !ragQuery.trim()}
                        className="w-full"
                      >
                        {ragLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Searching...
                          </>
                        ) : (
                          <>
                            <Search className="w-4 h-4" />
                            Search Documents
                          </>
                        )}
                      </Button>
                    </form>
                  </div>

                  <div className="glass rounded-3xl p-8">
                    <h3 className="text-xl font-bold font-display mb-4">Response</h3>
                    {ragResponse ? (
                      <div className="space-y-6">
                        <div className="p-4 rounded-xl bg-secondary/50">
                          <p className="text-foreground">{ragResponse.answer}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-muted-foreground mb-3">Sources</h4>
                          <div className="space-y-2">
                            {ragResponse.sources.map((source, i) => (
                              <div key={i} className="flex items-center gap-3 text-sm">
                                <span className="w-6 h-6 rounded bg-primary/20 flex items-center justify-center text-primary text-xs">
                                  {i + 1}
                                </span>
                                <span>{source.title}</span>
                                <span className="text-muted-foreground">• Page {source.page}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="h-48 flex items-center justify-center text-muted-foreground">
                        Enter a query to see the response
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Agent Tab */}
              <TabsContent value="agent">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="glass rounded-3xl p-8">
                    <h2 className="text-2xl font-bold font-display mb-2">AI Agent</h2>
                    <p className="text-muted-foreground mb-6">
                      Define a goal and watch the agent plan and execute a multi-step workflow.
                    </p>
                    <form onSubmit={handleAgentSubmit} className="space-y-4">
                      <Textarea
                        value={agentGoal}
                        onChange={(e) => setAgentGoal(e.target.value)}
                        placeholder="e.g., Research competitor pricing and prepare analysis report"
                        rows={4}
                        className="bg-secondary border-border resize-none"
                      />
                      <Button
                        type="submit"
                        variant="gradient"
                        disabled={agentLoading || !agentGoal.trim()}
                        className="w-full"
                      >
                        {agentLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Planning...
                          </>
                        ) : (
                          <>
                            <Bot className="w-4 h-4" />
                            Start Agent
                          </>
                        )}
                      </Button>
                    </form>
                  </div>

                  <div className="glass rounded-3xl p-8">
                    <h3 className="text-xl font-bold font-display mb-4">Execution Plan</h3>
                    {agentResponse ? (
                      <div className="space-y-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary text-sm">
                          Goal: {agentResponse.goal}
                        </div>
                        <div className="space-y-3">
                          {agentResponse.steps.map((step) => (
                            <div
                              key={step.step}
                              className={`flex items-center gap-4 p-4 rounded-xl ${
                                step.status === "completed"
                                  ? "bg-green-500/10"
                                  : step.status === "in_progress"
                                  ? "bg-primary/10"
                                  : "bg-secondary/50"
                              }`}
                            >
                              <span
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                                  step.status === "completed"
                                    ? "bg-green-500 text-white"
                                    : step.status === "in_progress"
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-secondary text-muted-foreground"
                                }`}
                              >
                                {step.step}
                              </span>
                              <div className="flex-1">
                                <p className="font-medium">{step.action}</p>
                                <p className="text-xs text-muted-foreground">Tool: {step.tool}</p>
                              </div>
                              <span
                                className={`text-xs px-2 py-1 rounded-full ${
                                  step.status === "completed"
                                    ? "bg-green-500/20 text-green-400"
                                    : step.status === "in_progress"
                                    ? "bg-primary/20 text-primary"
                                    : "bg-secondary text-muted-foreground"
                                }`}
                              >
                                {step.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="h-48 flex items-center justify-center text-muted-foreground">
                        Define a goal to see the execution plan
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Multimodal Tab */}
              <TabsContent value="multimodal">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="glass rounded-3xl p-8">
                    <h2 className="text-2xl font-bold font-display mb-2">Multimodal Analysis</h2>
                    <p className="text-muted-foreground mb-6">
                      Combine text prompts with images for comprehensive AI analysis.
                    </p>
                    <form onSubmit={handleMultimodalSubmit} className="space-y-4">
                      <Input
                        value={multimodalImageUrl}
                        onChange={(e) => setMultimodalImageUrl(e.target.value)}
                        placeholder="Image URL (optional)"
                        className="bg-secondary border-border"
                      />
                      <Textarea
                        value={multimodalText}
                        onChange={(e) => setMultimodalText(e.target.value)}
                        placeholder="e.g., Analyze this dashboard screenshot and identify key metrics"
                        rows={4}
                        className="bg-secondary border-border resize-none"
                      />
                      <Button
                        type="submit"
                        variant="gradient"
                        disabled={multimodalLoading || !multimodalText.trim()}
                        className="w-full"
                      >
                        {multimodalLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Analyze
                          </>
                        )}
                      </Button>
                    </form>
                  </div>

                  <div className="glass rounded-3xl p-8">
                    <h3 className="text-xl font-bold font-display mb-4">Analysis Result</h3>
                    {multimodalResponse ? (
                      <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-secondary/50">
                          <pre className="whitespace-pre-wrap text-sm text-foreground font-body">
                            {multimodalResponse.analysis}
                          </pre>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Confidence:</span>
                          <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-primary"
                              style={{ width: `${multimodalResponse.confidence * 100}%` }}
                            />
                          </div>
                          <span className="font-medium">{(multimodalResponse.confidence * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                    ) : (
                      <div className="h-48 flex items-center justify-center text-muted-foreground">
                        Submit a prompt to see the analysis
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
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
              Ready for Production AI?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              These demos show just a fraction of what's possible. Let's build custom AI solutions for your business.
            </p>
            <Button asChild variant="gradient" size="xl">
              <a href="/contact">Get Started</a>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Playground;

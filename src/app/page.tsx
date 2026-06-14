"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Globe,
  FileText,
  Sparkles,
  Download,
  CheckCircle2,
  TrendingUp,
  Target,
  Users,
  Info,
  ShieldCheck,
  Calendar,
  ArrowRight,
  ChevronRight
} from "lucide-react";
import { jsPDF } from "jspdf";

interface Competitor {
  name: string;
  strengths: string;
  weaknesses: string;
}

interface AnalysisData {
  executive_summary: string;
  trends: string[];
  competitors: Competitor[];
  opportunities: string[];
}

interface GTMWeek {
  week_number: number;
  theme: string;
  actions: string[];
}

interface StrategyData {
  strategy_title: string;
  weeks: GTMWeek[];
}

export default function Home() {
  // Search & Settings Form State
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("Global");
  const [searchType, setSearchType] = useState<"industry" | "company" | "product">("industry");
  const [language, setLanguage] = useState<"english" | "hindi" | "tamil">("english");

  // Developer Configuration panel states
  const [showConfig, setShowConfig] = useState(false);
  const [foundryToken, setFoundryToken] = useState("");
  const [foundryKbId, setFoundryKbId] = useState("");
  const [llmProvider, setLlmProvider] = useState<"openai" | "azure">("openai");
  const [llmApiKey, setLlmApiKey] = useState("");
  const [azureEndpoint, setAzureEndpoint] = useState("");
  const [azureDeployment, setAzureDeployment] = useState("");

  // Loading Steps State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  // Results & Strategy State
  const [analysisResult, setAnalysisResult] = useState<AnalysisData | null>(null);
  const [strategyResult, setStrategyResult] = useState<StrategyData | null>(null);
  const [isGeneratingStrategy, setIsGeneratingStrategy] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  // Active tooltips mapping (for touch support)
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  // Load custom credentials from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      setFoundryToken(localStorage.getItem("mm_foundry_token") || "");
      setFoundryKbId(localStorage.getItem("mm_foundry_kbid") || "");
      setLlmProvider((localStorage.getItem("mm_llm_provider") as any) || "openai");
      setLlmApiKey(localStorage.getItem("mm_llm_apikey") || "");
      setAzureEndpoint(localStorage.getItem("mm_azure_endpoint") || "");
      setAzureDeployment(localStorage.getItem("mm_azure_deployment") || "");
    }
  }, []);

  const handleSaveKeys = () => {
    localStorage.setItem("mm_foundry_token", foundryToken);
    localStorage.setItem("mm_foundry_kbid", foundryKbId);
    localStorage.setItem("mm_llm_provider", llmProvider);
    localStorage.setItem("mm_llm_apikey", llmApiKey);
    localStorage.setItem("mm_azure_endpoint", azureEndpoint);
    localStorage.setItem("mm_azure_deployment", azureDeployment);
    alert("API Configuration Saved Successfully!");
  };

  const handleClearKeys = () => {
    localStorage.removeItem("mm_foundry_token");
    localStorage.removeItem("mm_foundry_kbid");
    localStorage.removeItem("mm_llm_provider");
    localStorage.removeItem("mm_llm_apikey");
    localStorage.removeItem("mm_azure_endpoint");
    localStorage.removeItem("mm_azure_deployment");
    setFoundryToken("");
    setFoundryKbId("");
    setLlmProvider("openai");
    setLlmApiKey("");
    setAzureEndpoint("");
    setAzureDeployment("");
    alert("API Configuration Cleared.");
  };

  // Loading Checklist Steps
  const steps = [
    { id: 0, text: "Discovering Data from Foundry IQ Knowledge Base..." },
    { id: 1, text: "Analyzing Competitor Landscapes & SWOT Matrix..." },
    { id: 2, text: "Identifying Opportunities & Future Trends..." },
    { id: 3, text: "Translating and Formatting Final Report..." }
  ];

  // Run loading animations in sequence
  useEffect(() => {
    if (!isAnalyzing) return;

    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isAnalyzing, steps.length]);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsAnalyzing(true);
    setLoadingStep(0);
    setAnalysisResult(null);
    setStrategyResult(null);
    setShowDashboard(false);

    // Build payload custom keys if available
    const customKeysObj = (foundryToken || llmApiKey) ? {
      foundryToken,
      foundryKbId: foundryKbId || "default",
      llmProvider,
      llmApiKey,
      azureEndpoint,
      azureDeployment
    } : undefined;

    try {
      const res = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query,
          type: searchType,
          language: language,
          region: region,
          customKeys: customKeysObj
        })
      });

      if (!res.ok) throw new Error("Analysis failed");

      const responseData = await res.json();
      
      // Delay final show state slightly to finish checklist animation gracefully
      setTimeout(() => {
        setAnalysisResult(responseData.data);
        setIsAnalyzing(false);
        setShowDashboard(true);
      }, 500);

    } catch (error) {
      console.error(error);
      alert("Analysis failed. Please check your developer tokens if they are enabled.");
      setIsAnalyzing(false);
    }
  };

  const handleGenerateStrategy = async () => {
    if (!analysisResult) return;

    setIsGeneratingStrategy(true);
    setStrategyResult(null);

    const customKeysObj = (foundryToken || llmApiKey) ? {
      foundryToken,
      foundryKbId: foundryKbId || "default",
      llmProvider,
      llmApiKey,
      azureEndpoint,
      azureDeployment
    } : undefined;

    try {
      const res = await fetch("/api/strategy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query,
          trends: analysisResult.trends,
          competitors: analysisResult.competitors,
          opportunities: analysisResult.opportunities,
          language: language,
          region: region,
          customKeys: customKeysObj
        })
      });

      if (!res.ok) throw new Error("Strategy generation failed");

      const responseData = await res.json();
      setStrategyResult(responseData.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGeneratingStrategy(false);
    }
  };

  // Safe PDF exporter that converts the structured data to a clean printable layout
  const handleExportPDF = () => {
    if (!analysisResult) return;
    const doc = new jsPDF();

    // Border Frame for Premium Enterprise Look
    doc.setDrawColor(99, 102, 241); // Indigo border
    doc.setLineWidth(1);
    doc.rect(10, 10, 190, 277);

    // Title
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(17, 24, 39); // Gray 900
    doc.text("MarketMind AI - Executive Intelligence Report", 20, 28);

    doc.setFontSize(9);
    doc.setFont("Helvetica", "normal");
    doc.setTextColor(107, 114, 128); // Gray 500
    doc.text(`Generated on: ${new Date().toLocaleDateString()} | Target Region: ${region.toUpperCase()}`, 20, 35);
    doc.text(`Language Context: ${language.toUpperCase()}`, 150, 35);

    // Divider Line
    doc.setDrawColor(229, 231, 235); // Gray 200
    doc.line(20, 39, 190, 39);

    // Target Query Summary
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(79, 70, 229); // Indigo 600
    doc.text(`TARGET PROFILE: ${query.toUpperCase()} (${searchType.toUpperCase()})`, 20, 48);

    // Section: Executive Summary
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(17, 24, 39);
    doc.text("EXECUTIVE SUMMARY", 20, 58);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(55, 65, 81); // Gray 700
    const summaryLines = doc.splitTextToSize(analysisResult.executive_summary, 170);
    doc.text(summaryLines, 20, 64);

    let y = 64 + (summaryLines.length * 5) + 10;

    // Section: SWOT & Competitor Matrix
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(17, 24, 39);
    doc.text("COMPETITOR ANALYSIS MATRIX", 20, y);
    y += 6;

    analysisResult.competitors.forEach((comp, index) => {
      if (y > 255) {
        doc.addPage();
        // Redraw frame
        doc.setDrawColor(99, 102, 241);
        doc.rect(10, 10, 190, 277);
        y = 25;
      }

      doc.setFont("Helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(99, 102, 241); // Indigo 500
      doc.text(`${index + 1}. ${comp.name}`, 20, y);
      y += 5;

      doc.setFont("Helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(75, 85, 99); // Gray 600
      const strengthText = doc.splitTextToSize(`Strengths: ${comp.strengths}`, 160);
      const weaknessText = doc.splitTextToSize(`Weaknesses: ${comp.weaknesses}`, 160);

      doc.text(strengthText, 25, y);
      y += (strengthText.length * 4.5);
      doc.text(weaknessText, 25, y);
      y += (weaknessText.length * 4.5) + 4;
    });

    y += 4;

    // Section: Trends
    if (y > 240) {
      doc.addPage();
      doc.setDrawColor(99, 102, 241);
      doc.rect(10, 10, 190, 277);
      y = 25;
    }

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(17, 24, 39);
    doc.text("KEY MARKET TRENDS", 20, y);
    y += 6;

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(55, 65, 81);
    analysisResult.trends.forEach((trend) => {
      const lines = doc.splitTextToSize(`• ${trend}`, 165);
      doc.text(lines, 20, y);
      y += (lines.length * 4.5);
    });

    y += 8;

    // Section: Opportunities
    if (y > 240) {
      doc.addPage();
      doc.setDrawColor(99, 102, 241);
      doc.rect(10, 10, 190, 277);
      y = 25;
    }

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(17, 24, 39);
    doc.text("STRATEGIC OPPORTUNITIES", 20, y);
    y += 6;

    analysisResult.opportunities.forEach((opp) => {
      const lines = doc.splitTextToSize(`• ${opp}`, 165);
      doc.text(lines, 20, y);
      y += (lines.length * 4.5);
    });

    // 30-Day Strategy Appendix
    if (strategyResult) {
      doc.addPage();
      doc.setDrawColor(99, 102, 241);
      doc.rect(10, 10, 190, 277);
      y = 25;

      doc.setFont("Helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(147, 51, 234); // Purple 600
      doc.text(strategyResult.strategy_title, 20, y);
      y += 10;

      strategyResult.weeks.forEach((w) => {
        doc.setFont("Helvetica", "bold");
        doc.setFontSize(9.5);
        doc.setTextColor(17, 24, 39);
        doc.text(`Week ${w.week_number}: ${w.theme}`, 20, y);
        y += 5;

        doc.setFont("Helvetica", "normal");
        doc.setFontSize(8.5);
        doc.setTextColor(75, 85, 99);
        w.actions.forEach((act) => {
          const actLines = doc.splitTextToSize(`- ${act}`, 160);
          doc.text(actLines, 25, y);
          y += (actLines.length * 4.5);
        });
        y += 5;
      });
    }

    // Footers on all pages
    const totalPages = doc.internal.pages.length - 1;
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFont("Helvetica", "italic");
      doc.setFontSize(8);
      doc.setTextColor(156, 163, 175);
      doc.text("Generated by MarketMind AI & Foundry IQ | Confidential Enterprise Intelligence", 20, 282);
      doc.text(`Page ${i} of ${totalPages}`, 170, 282);
    }

    doc.save(`MarketMind_Report_${query.replace(/\s+/g, "_")}.pdf`);
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 py-8 md:py-16 flex-1 flex flex-col justify-start z-10">
      {/* Decorative blurred backdrop glow */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 md:w-96 md:h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute top-1/2 right-1/4 w-72 h-72 md:w-96 md:h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none z-0"></div>

      {/* Hero Header Section */}
      <header className="text-center mb-10 md:mb-16 animate-spring-in">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-300 mb-4 tracking-wide uppercase">
          <Sparkles className="w-3 h-3 text-purple-400" /> Powered by Microsoft Foundry IQ
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-purple-300 bg-clip-text text-transparent">
          MarketMind AI
        </h1>
        <p className="mt-3 text-base md:text-lg text-slate-400 max-w-xl mx-auto">
          Next-generation market intelligence pipelines. Search any company, industry, or product to extract verified strategies instantly.
        </p>
      </header>

      {/* Main Search Hero Card */}
      <section className="w-full max-w-2xl mx-auto mb-10 md:mb-16 liquid-glass p-6 md:p-8 rounded-2xl animate-spring-in delay-100 z-10 relative">
        <form onSubmit={handleAnalyze} className="space-y-6">
          {/* Search Type Picker */}
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">
              I want to analyze a:
            </label>
            <div className="grid grid-cols-3 gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
              {(["industry", "company", "product"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSearchType(type)}
                  className={`py-2 px-3 text-xs md:text-sm font-semibold rounded-md transition-all uppercase tracking-wide cursor-pointer ${
                    searchType === type
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/20"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Search & Location Inputs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Query Search */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Enter Search Term:
              </label>
              <div className="relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  required
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    searchType === "industry"
                      ? "e.g., Electric Vehicles"
                      : searchType === "company"
                      ? "e.g., Microsoft, Tesla"
                      : "e.g., ChatGPT, iPhone"
                  }
                  className="block w-full pl-9 pr-3 py-3 bg-black/30 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-xs md:text-sm transition-all"
                />
              </div>
            </div>

            {/* Target Location / Place */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Target Region / Place:
              </label>
              <div className="relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Globe className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="e.g., Global, United States, India"
                  className="block w-full pl-9 pr-3 py-3 bg-black/30 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-xs md:text-sm transition-all"
                />
              </div>
            </div>
          </div>

          {/* Action Row: Language Picker & Search Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
            {/* Language Selector */}
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-slate-400" />
              <label htmlFor="language-select" className="sr-only">Select Output Language</label>
              <select
                id="language-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="bg-black/40 text-slate-300 border border-white/10 rounded-lg px-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
              >
                <option value="english" className="bg-slate-900 text-white">English (Default)</option>
                <option value="hindi" className="bg-slate-900 text-white">Hindi (हिन्दी)</option>
                <option value="tamil" className="bg-slate-900 text-white">Tamil (தமிழ்)</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isAnalyzing || !query.trim()}
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 text-white text-xs md:text-sm font-bold rounded-xl shadow-lg hover:shadow-indigo-500/20 hover:from-indigo-600 hover:to-purple-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              Analyze Market
            </button>
          </div>

          {/* Developer Configuration Toggle */}
          <div className="border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => setShowConfig(!showConfig)}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold uppercase tracking-wider flex items-center gap-1.5 focus:outline-none cursor-pointer"
            >
              <span>⚙️ {showConfig ? "Hide" : "Show"} Developer Live API Keys (Real Data)</span>
            </button>
            {showConfig && (
              <div className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10 space-y-4 text-xs animate-spring-in">
                <p className="text-slate-400">
                  Enter your credentials below to bypass mock fallbacks and query real live data.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Foundry Bearer Token:</label>
                    <input
                      type="password"
                      value={foundryToken}
                      onChange={(e) => setFoundryToken(e.target.value)}
                      placeholder="Bearer token"
                      className="w-full p-2 bg-black/30 border border-white/10 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">Foundry KB ID:</label>
                    <input
                      type="text"
                      value={foundryKbId}
                      onChange={(e) => setFoundryKbId(e.target.value)}
                      placeholder="marketmind-kb-01"
                      className="w-full p-2 bg-black/30 border border-white/10 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">LLM Provider:</label>
                    <select
                      value={llmProvider}
                      onChange={(e) => setLlmProvider(e.target.value as any)}
                      className="w-full p-2 bg-slate-900 border border-white/10 rounded text-white cursor-pointer"
                    >
                      <option value="openai">OpenAI</option>
                      <option value="azure">Azure OpenAI</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium">LLM API Key:</label>
                    <input
                      type="password"
                      value={llmApiKey}
                      onChange={(e) => setLlmApiKey(e.target.value)}
                      placeholder="sk-..."
                      className="w-full p-2 bg-black/30 border border-white/10 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>
                {llmProvider === "azure" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/5 pt-3">
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">Azure Endpoint:</label>
                      <input
                        type="text"
                        value={azureEndpoint}
                        onChange={(e) => setAzureEndpoint(e.target.value)}
                        placeholder="https://resource.openai.azure.com"
                        className="w-full p-2 bg-black/30 border border-white/10 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-slate-400 font-medium">Azure Deployment:</label>
                      <input
                        type="text"
                        value={azureDeployment}
                        onChange={(e) => setAzureDeployment(e.target.value)}
                        placeholder="gpt-4o"
                        className="w-full p-2 bg-black/30 border border-white/10 rounded text-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>
                  </div>
                )}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleClearKeys}
                    className="px-3 py-1.5 bg-rose-900/40 hover:bg-rose-900/60 border border-rose-500/20 text-rose-200 rounded font-semibold transition-all cursor-pointer"
                  >
                    Clear Keys
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveKeys}
                    className="px-3 py-1.5 bg-indigo-900/60 hover:bg-indigo-900/80 border border-indigo-500/30 text-indigo-200 rounded font-semibold transition-all cursor-pointer"
                  >
                    Save Configuration
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>
      </section>

      {/* Loading Checklist State */}
      {isAnalyzing && (
        <section className="w-full max-w-md mx-auto mb-16 liquid-glass p-6 rounded-2xl animate-spring-in z-10">
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            Processing Pipeline
          </h3>
          <div className="space-y-4">
            {steps.map((step) => {
              const isDone = loadingStep > step.id;
              const isCurrent = loadingStep === step.id;
              return (
                <div
                  key={step.id}
                  className={`flex items-start gap-3 transition-opacity duration-300 ${
                    isDone || isCurrent ? "opacity-100" : "opacity-35"
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : isCurrent ? (
                    <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin shrink-0 mt-0.5" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border border-slate-600 shrink-0 mt-0.5" />
                  )}
                  <span
                    className={`text-xs md:text-sm font-medium ${
                      isCurrent ? "text-indigo-200" : isDone ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {step.text}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Results Dashboard Area */}
      {showDashboard && analysisResult && (
        <main className="w-full space-y-8 z-10">
          {/* Grounding Header Badge */}
          <div className="flex justify-center animate-spring-in">
            <div className="glowing-badge bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 border border-indigo-500/40 rounded-full px-5 py-2 text-xs md:text-sm font-semibold text-indigo-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-400 animate-pulse" />
              <span>🛡️ Grounded by Microsoft Foundry IQ ({region})</span>
            </div>
          </div>

          {/* Results Grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1: Executive Summary */}
            <div className="liquid-glass p-6 rounded-2xl animate-spring-in delay-100 md:col-span-2 lg:col-span-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-wider text-xs md:text-sm mb-3">
                  <FileText className="w-4 h-4" /> Executive Summary
                </div>
                <p className="text-slate-200 text-sm md:text-base leading-relaxed font-normal">
                  {analysisResult.executive_summary}
                </p>
              </div>
            </div>

            {/* Card 2: Market Trends */}
            <div className="liquid-glass p-6 rounded-2xl animate-spring-in delay-200 flex flex-col">
              <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-wider text-xs md:text-sm mb-4">
                <TrendingUp className="w-4 h-4" /> Market Trends
              </div>
              <ul className="space-y-4 flex-1">
                {analysisResult.trends.map((trend, i) => (
                  <li key={i} className="text-xs md:text-sm text-slate-300 leading-relaxed flex items-start gap-2">
                    <span className="text-indigo-400 font-bold mt-0.5">•</span>
                    <span className="flex-1">
                      {trend}
                      {/* Tooltip trigger */}
                      <span className="inline-block ml-1 relative group vertical-align-middle">
                        <button
                          type="button"
                          aria-label="Verified Source Info"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveTooltip(activeTooltip === `trend-${i}` ? null : `trend-${i}`);
                          }}
                          className="text-indigo-400 hover:text-indigo-300 focus:outline-none p-0.5 inline-flex align-middle cursor-pointer"
                        >
                          <Info className="w-3.5 h-3.5" />
                        </button>
                        
                        {/* Tooltip contents */}
                        <span className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 border border-slate-700 text-[10px] font-semibold text-slate-300 rounded shadow-xl pointer-events-none transition-all duration-200 z-50 ${
                          activeTooltip === `trend-${i}`
                            ? "opacity-100 visible translate-y-0"
                            : "opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0"
                        }`}>
                          Source verified via Foundry IQ Knowledge Base.
                        </span>
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3: SWOT / Competitor Matrix */}
            <div className="liquid-glass p-6 rounded-2xl animate-spring-in delay-300 md:col-span-1 lg:col-span-2 flex flex-col">
              <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-wider text-xs md:text-sm mb-4">
                <Users className="w-4 h-4" /> Competitor & SWOT Matrix
              </div>
              
              {/* SWOT List / Table */}
              <div className="space-y-4 flex-1">
                {analysisResult.competitors.map((comp, i) => (
                  <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-4 space-y-2">
                    <h4 className="text-xs md:text-sm font-bold text-indigo-300">{comp.name}</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="font-semibold text-emerald-400 uppercase tracking-wider text-[10px] block mb-1">Strengths</span>
                        <p className="text-slate-300 font-normal">{comp.strengths}</p>
                      </div>
                      <div>
                        <span className="font-semibold text-rose-400 uppercase tracking-wider text-[10px] block mb-1">Weaknesses</span>
                        <p className="text-slate-300 font-normal">{comp.weaknesses}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 4: Opportunities */}
            <div className="liquid-glass p-6 rounded-2xl animate-spring-in delay-400 lg:col-span-3 flex flex-col">
              <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-wider text-xs md:text-sm mb-4">
                <Target className="w-4 h-4" /> Strategic Opportunities
              </div>
              <ul className="space-y-4 flex-1">
                {analysisResult.opportunities.map((opp, i) => (
                  <li key={i} className="text-xs md:text-sm text-slate-300 leading-relaxed flex items-start gap-2">
                    <span className="text-indigo-400 font-bold mt-0.5">•</span>
                    <span className="flex-1">
                      {opp}
                      {/* Tooltip trigger */}
                      <span className="inline-block ml-1 relative group vertical-align-middle">
                        <button
                          type="button"
                          aria-label="Verified Source Info"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveTooltip(activeTooltip === `opp-${i}` ? null : `opp-${i}`);
                          }}
                          className="text-indigo-400 hover:text-indigo-300 focus:outline-none p-0.5 inline-flex align-middle cursor-pointer"
                        >
                          <Info className="w-3.5 h-3.5" />
                        </button>
                        
                        {/* Tooltip contents */}
                        <span className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-900 border border-slate-700 text-[10px] font-semibold text-slate-300 rounded shadow-xl pointer-events-none transition-all duration-200 z-50 ${
                          activeTooltip === `opp-${i}`
                            ? "opacity-100 visible translate-y-0"
                            : "opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0"
                        }`}>
                          Source verified via Foundry IQ Knowledge Base.
                        </span>
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Control Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 animate-spring-in delay-500">
            {/* Generate Strategy Button */}
            <button
              onClick={handleGenerateStrategy}
              disabled={isGeneratingStrategy}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 text-white font-extrabold rounded-xl shadow-lg hover:shadow-indigo-500/20 hover:from-indigo-600 hover:to-purple-700 transition-all flex items-center justify-center gap-3 text-sm tracking-wide cursor-pointer uppercase"
            >
              <Calendar className="w-5 h-5 text-indigo-200" />
              {isGeneratingStrategy ? "Generating Strategic Roadmap..." : "Generate 30-Day Business Strategy"}
            </button>

            {/* Export PDF Button */}
            <button
              onClick={handleExportPDF}
              className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 font-extrabold rounded-xl transition-all flex items-center justify-center gap-3 text-sm tracking-wide cursor-pointer uppercase"
            >
              <Download className="w-5 h-5 text-slate-400" />
              Export Executive Report (PDF)
            </button>
          </div>

          {/* 30-Day Roadmap Section */}
          {isGeneratingStrategy && (
            <div className="w-full max-w-xl mx-auto py-12 flex flex-col items-center justify-center text-center animate-spring-in">
              <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider">
                Aligning business milestones & week-by-week actions...
              </p>
            </div>
          )}

          {strategyResult && (
            <section className="w-full max-w-3xl mx-auto mt-16 space-y-8 animate-spring-in">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-semibold text-purple-400 mb-3 tracking-wide uppercase">
                  <Calendar className="w-3.5 h-3.5" /> GTM Growth Strategy
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                  {strategyResult.strategy_title}
                </h2>
                <p className="text-xs md:text-sm text-slate-400 mt-1">
                  Week-by-week blueprint aligned to trends, opportunities, and SWOT weaknesses.
                </p>
              </div>

              {/* Timeline Component */}
              <div className="relative border-l border-indigo-500/30 ml-4 md:ml-6 space-y-12">
                {strategyResult.weeks.map((week, idx) => (
                  <div key={idx} className="relative pl-8 md:pl-10 group">
                    
                    {/* Timeline Node Icon */}
                    <div className="absolute -left-3.5 top-1.5 w-7 h-7 rounded-full bg-indigo-950 border-2 border-indigo-500 flex items-center justify-center group-hover:border-purple-500 transition-colors">
                      <span className="text-[10px] font-extrabold text-indigo-400 group-hover:text-purple-400">
                        {week.week_number}
                      </span>
                    </div>

                    {/* Timeline Card */}
                    <div className="liquid-glass p-5 rounded-2xl hover:border-purple-500/30">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                          Week {week.week_number}
                        </span>
                        <span className="text-sm font-extrabold text-slate-200">
                          {week.theme}
                        </span>
                      </div>
                      
                      {/* Action Items */}
                      <ul className="space-y-3">
                        {week.actions.map((action, actionIdx) => (
                          <li key={actionIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300 leading-relaxed font-normal">
                            <ArrowRight className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      )}

      {/* Footer info */}
      <footer className="text-center py-12 text-xs text-slate-500 font-medium z-10">
        © {new Date().getFullYear()} MarketMind AI. Powered by Microsoft Foundry IQ Knowledge base.
      </footer>
    </div>
  );
}

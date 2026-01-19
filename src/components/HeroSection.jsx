"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  SendHorizonal,
  Sparkles,
  BookOpen,
  Award,
  Users,
  Brain,
  Heart,
  Pill,
  Activity,
  Loader2,
} from "lucide-react";
import Link from "next/link";

function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState(null);
  const [showResponse, setShowResponse] = useState(false);

  const suggestions = [
    { label: "Cardiology guidelines", icon: Heart },
    { label: "AI diagnostics", icon: Brain },
    { label: "Treatment protocols", icon: Pill },
    { label: "Surgical updates", icon: Activity },
  ];

  const handleAIQuery = async () => {
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setShowResponse(false);

    try {
      // Your Google Gemini API Key
      const API_KEY = "AIzaSyA1Khbmmb5DCEZjeGf6bILZNT4kafXVh-g"; // Replace with your actual key

      console.log("Sending query:", searchQuery);

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are a medical AI assistant for GCIMS (Global Council of Integrative Medical Sciences). 

IMPORTANT: Keep your response SHORT and CONCISE (maximum 3-4 sentences or 80-100 words).

Context: GCIMS offers Fellowship programs in Cardiology, Critical Care, Emergency Medicine, Diabetes, Gastroenterology with AI-powered learning and CME/CPD accreditation.

Provide accurate, brief medical information. If relevant, mention 1-2 GCIMS courses at the end.

Question: ${searchQuery}`,
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 200,
              topP: 0.8,
              topK: 10,
            },
          }),
        },
      );

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error("API Error:", errorData);
        throw new Error(
          `API Error: ${errorData.error?.message || "Unknown error"}`,
        );
      }

      const data = await response.json();
      console.log("Full API Response:", data);

      // Check multiple possible response structures
      let aiText = null;

      if (data.candidates && data.candidates.length > 0) {
        const candidate = data.candidates[0];

        if (
          candidate.content &&
          candidate.content.parts &&
          candidate.content.parts.length > 0
        ) {
          aiText = candidate.content.parts[0].text;
        }
      }

      if (!aiText) {
        console.error("Unexpected response structure:", data);
        throw new Error("Could not extract text from response");
      }

      setAiResponse(aiText);
      setShowResponse(true);
    } catch (error) {
      console.error("AI Error:", error);

      // Better error messages
      let errorMessage = "Sorry, I couldn't process your request. ";

      if (error.message.includes("API_KEY")) {
        errorMessage += "Please check your API key.";
      } else if (error.message.includes("quota")) {
        errorMessage += "API quota exceeded. Please try again later.";
      } else if (error.message.includes("blocked")) {
        errorMessage += "Content was blocked. Try rephrasing your question.";
      } else {
        errorMessage += "Please try again.";
      }

      setAiResponse(errorMessage);
      setShowResponse(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (label) => {
    setSearchQuery(label);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAIQuery();
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 gradient-mesh noise overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[15%] left-[10%] w-80 sm:w-100 md:w-125 h-80 sm:h-100 md:h-125 bg-primary/8 rounded-full blur-[80px] sm:blur-[100px] md:blur-[120px] animate-float-slow" />
        <div
          className="absolute bottom-[20%] right-[5%] w-64 sm:w-80 md:w-100 h-64 sm:h-80 md:h-100 bg-violet-500/6 rounded-full blur-[70px] sm:blur-[90px] md:blur-[100px] animate-float-slow"
          style={{ animationDelay: "-4s" }}
        />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-120 sm:w-160 md:w-200 h-120 sm:h-160 md:h-200 bg-cyan-500/4 rounded-full blur-[100px] sm:blur-[130px] md:blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full glass-light mb-6 sm:mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-muted-foreground tracking-wide">
              Welcome Doctor - AI Assistant Active
            </span>
          </motion.div>

          <h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-6 sm:mb-8 leading-[0.95]"
            data-testid="text-headline"
          >
            <span className="text-gradient-subtle">Continue Your</span>
            <br />
            <span className="text-gradient animate-gradient">
              Learning Journey
            </span>
          </h1>

          <p
            className="text-sm sm:text-lg md:text-xl text-muted-foreground/80 max-w-2xl mx-auto mb-10 sm:mb-12 md:mb-14 sm:leading-relaxed leading-tight font-light px-4 sm:px-0"
            data-testid="text-subheadline"
          >
            <span className="font-medium text-muted-foreground">
              AI-powered medical education
            </span>{" "}
            designed for the modern healthcare professional. Unlock your
            potential with personalized, cutting-edge knowledge.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-2xl mx-auto"
        >
          <div
            className={`relative transition-all duration-500 rounded-xl sm:rounded-2xl ${
              isFocused ? "glow-cyan-lg" : ""
            }`}
          >
            <div className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 flex items-center gap-2 z-10">
              <div
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(to bottom right, hsl(192 85% 55% / 0.2), transparent)",
                }}
              >
                <Sparkles
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400"
                  strokeWidth={2}
                />
              </div>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyPress={handleKeyPress}
              placeholder="Ask anything about treatments, protocols, or research..."
              className="w-full pl-12 sm:pl-16 pr-14 sm:pr-16 py-4 sm:py-5 rounded-xl sm:rounded-2xl glass-card text-foreground placeholder:text-muted-foreground/60 focus:outline-none transition-all text-sm sm:text-base"
              data-testid="input-search"
            />
            <button
              onClick={handleAIQuery}
              disabled={isLoading || !searchQuery.trim()}
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-linear-to-r from-primary to-cyan-400 text-primary-foreground hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-search"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
              ) : (
                <SendHorizonal
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  strokeWidth={2}
                />
              )}
            </button>
          </div>
        </motion.div>

        {/* AI Response Box */}
        {showResponse && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto mt-8 mb-8"
          >
            <div className="rounded-xl sm:rounded-2xl backdrop-blur-xl bg-linear-to-br from-primary/10 to-cyan-500/10 border border-primary/30 p-5 sm:p-6 md:p-8 text-left shadow-2xl">
              <div className="flex items-start gap-3 sm:gap-4 mb-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-linear-to-br from-primary to-cyan-400 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-1">
                    GCIMS AI Assistant
                  </h3>
                  <p className="text-xs text-primary/80">Powered by GCIMS AI</p>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground/90 leading-relaxed whitespace-pre-wrap">
                  {aiResponse}
                </p>
              </div>

              <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/10">
                <p className="text-xs text-muted-foreground/60 mb-3 sm:mb-4">
                  Explore Related Courses
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href={"/courses"}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 transition-all text-xs sm:text-sm text-primary font-semibold"
                  >
                    Courses →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-6 sm:mt-8 px-2 sm:px-0"
        >
          {suggestions.map((suggestion, i) => {
            const Icon = suggestion.icon;
            return (
              <button
                key={i}
                onClick={() => handleSuggestionClick(suggestion.label)}
                className="group inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl glass-light hover:bg-white/5 hover:border-primary/30 transition-all duration-300"
                data-testid={`chip-suggestion-${i}`}
              >
                <Icon
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary/70 group-hover:text-primary transition-colors"
                  strokeWidth={2}
                />
                <span className="text-xs sm:text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {suggestion.label}
                </span>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 md:gap-x-10 gap-y-3 sm:gap-y-4 mt-12 sm:mt-16 md:mt-20"
        >
          {[
            { icon: Users, value: "50K+", label: "Doctors" },
            { icon: BookOpen, value: "500+", label: "Courses" },
            { icon: Award, value: "100%", label: "CME Accredited" },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-2 sm:gap-3 text-sm">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center">
                <stat.icon
                  className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-primary"
                  strokeWidth={1.5}
                />
              </div>
              <div className="text-left">
                <p className="font-display font-semibold text-foreground text-sm sm:text-base">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-linear-to-t from-background to-transparent" />
    </section>
  );
}

export default HeroSection;

// const API_KEY = "AIzaSyXXXXXXXXXXXXXXX"; // real Gemini key

// const response = await fetch(
//   `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
//   {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       contents: [
//         {
//           parts: [{ text: searchQuery }],
//         },
//       ],
//     }),
//   }
// );

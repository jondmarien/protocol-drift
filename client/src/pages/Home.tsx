/*
 * Home — Protocol Drift CTF Interactive Guide
 * Design: Terminal Brutalism
 * Layout: Left sidebar (step nav + checklist) | Right main content (hero + steps + payload builder)
 * Colors: #0a0c0f bg, #39ff14 primary, #1e2e1e border, #3a6a3a muted
 * Typography: JetBrains Mono throughout
 */

import { useState, useEffect, useRef } from "react";
import { steps } from "@/lib/guideData";
import { StepSection } from "@/components/StepSection";
import { PayloadBuilder } from "@/components/PayloadBuilder";
import { Checklist } from "@/components/Checklist";
import { Menu, X, Terminal, ChevronRight, Shield, AlertTriangle } from "lucide-react";

const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663456947931/FeuwHvR5YXZR4ZGUFW5gNE/hero_terminal-jwg77TxEJgCQzcNQhUjSEo.webp";

export default function Home() {
  const [activeStep, setActiveStep] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set([1]));
  const stepRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const mainRef = useRef<HTMLDivElement>(null);

  // Intersection observer to track which steps are visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = parseInt(entry.target.getAttribute("data-step-id") ?? "0");
          if (entry.isIntersecting) {
            setVisibleSteps((prev) => new Set(Array.from(prev).concat(id)));
            setActiveStep(id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    stepRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToStep = (id: number) => {
    const el = document.getElementById(`step-${steps.find((s) => s.id === id)?.slug}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setSidebarOpen(false);
  };

  const badgeColors = {
    green: "#39ff14",
    amber: "#ffb300",
    red: "#ff2d55",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0c0f",
        fontFamily: "'JetBrains Mono', monospace",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "#0a0c0f",
          borderBottom: "1px solid #1e2e1e",
          padding: "0 1.5rem",
          height: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div className="flex items-center gap-3">
          <Terminal size={14} color="#39ff14" />
          <span
            style={{
              color: "#39ff14",
              fontSize: "0.75rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              textShadow: "0 0 8px rgba(57,255,20,0.4)",
            }}
          >
            Protocol Drift
          </span>
          <span
            style={{
              color: "#3a6a3a",
              fontSize: "0.65rem",
              letterSpacing: "0.08em",
            }}
          >
            // CTF Interactive Guide
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span
            className="term-badge"
            style={{ color: "#ff2d55", borderColor: "#ff2d55", display: "flex", alignItems: "center", gap: "4px" }}
          >
            <AlertTriangle size={9} /> AGENTIC · EASY
          </span>
          <span
            className="term-badge"
            style={{ color: "#ffb300", borderColor: "#ffb300" }}
          >
            30 PTS
          </span>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              background: "transparent",
              border: "1px solid #1e2e1e",
              color: "#39ff14",
              padding: "4px 8px",
              cursor: "pointer",
            }}
          >
            {sidebarOpen ? <X size={14} /> : <Menu size={14} />}
          </button>
        </div>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Sidebar */}
        <aside
          style={{
            width: "280px",
            flexShrink: 0,
            background: "#0a0c0f",
            borderRight: "1px solid #1e2e1e",
            overflowY: "auto",
            position: "sticky",
            top: "48px",
            height: "calc(100vh - 48px)",
            display: "flex",
            flexDirection: "column",
            // Mobile: overlay
            ...(typeof window !== "undefined" && window.innerWidth < 1024
              ? {
                  position: "fixed" as const,
                  top: "48px",
                  left: sidebarOpen ? "0" : "-280px",
                  height: "calc(100vh - 48px)",
                  zIndex: 90,
                  transition: "left 0.2s cubic-bezier(0.23,1,0.32,1)",
                }
              : {}),
          }}
          className="hidden lg:flex lg:flex-col"
        >
          {/* Sidebar header */}
          <div
            style={{
              padding: "1rem",
              borderBottom: "1px solid #1e2e1e",
            }}
          >
            <div
              style={{
                fontSize: "0.6rem",
                color: "#3a6a3a",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                marginBottom: "4px",
              }}
            >
              Navigation
            </div>
            <div
              style={{
                fontSize: "0.65rem",
                color: "#1a7a08",
              }}
            >
              Step {activeStep} of {steps.length}
            </div>
            {/* Progress bar */}
            <div className="progress-bar mt-2">
              <div
                className="progress-fill"
                style={{ width: `${(activeStep / steps.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Step list */}
          <nav style={{ flex: 1, padding: "0.5rem 0", overflowY: "auto" }}>
            {steps.map((step) => {
              const isActive = step.id === activeStep;
              const isDone = step.id < activeStep;
              const bc = step.badge ? badgeColors[step.badge.color] : "#3a6a3a";
              return (
                <button
                  key={step.id}
                  onClick={() => scrollToStep(step.id)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: isActive ? "rgba(57,255,20,0.06)" : "transparent",
                    border: "none",
                    borderLeft: `2px solid ${isActive ? "#39ff14" : isDone ? "#1a7a08" : "#1e2e1e"}`,
                    padding: "0.6rem 1rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.6rem",
                    transition: "all 0.12s ease-out",
                    marginBottom: "1px",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "rgba(57,255,20,0.03)";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.6rem",
                      color: isActive ? "#39ff14" : isDone ? "#1a7a08" : "#3a6a3a",
                      fontWeight: 700,
                      flexShrink: 0,
                      marginTop: "1px",
                    }}
                  >
                    {String(step.id).padStart(2, "0")}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "0.72rem",
                        color: isActive ? "#39ff14" : isDone ? "#1a7a08" : "#3a9a3a",
                        fontWeight: isActive ? 700 : 400,
                        lineHeight: 1.4,
                        textShadow: isActive ? "0 0 6px rgba(57,255,20,0.4)" : "none",
                      }}
                    >
                      {step.title}
                    </div>
                    {step.badge && (
                      <span
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "0.55rem",
                          color: bc,
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                        }}
                      >
                        [{step.badge.text}]
                      </span>
                    )}
                  </div>
                  {isActive && <ChevronRight size={10} color="#39ff14" style={{ flexShrink: 0, marginTop: "2px" }} />}
                </button>
              );
            })}
          </nav>

          {/* Checklist in sidebar */}
          <div style={{ padding: "1rem", borderTop: "1px solid #1e2e1e" }}>
            <Checklist />
          </div>
        </aside>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div
            className="lg:hidden"
            style={{
              position: "fixed",
              top: "48px",
              left: 0,
              width: "280px",
              height: "calc(100vh - 48px)",
              background: "#0a0c0f",
              borderRight: "1px solid #1e2e1e",
              zIndex: 90,
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <nav style={{ flex: 1, padding: "0.5rem 0" }}>
              {steps.map((step) => {
                const isActive = step.id === activeStep;
                const isDone = step.id < activeStep;
                return (
                  <button
                    key={step.id}
                    onClick={() => scrollToStep(step.id)}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      background: isActive ? "rgba(57,255,20,0.06)" : "transparent",
                      border: "none",
                      borderLeft: `2px solid ${isActive ? "#39ff14" : isDone ? "#1a7a08" : "#1e2e1e"}`,
                      padding: "0.6rem 1rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.6rem",
                    }}
                  >
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: isActive ? "#39ff14" : "#3a6a3a", fontWeight: 700 }}>
                      {String(step.id).padStart(2, "0")}
                    </span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.72rem", color: isActive ? "#39ff14" : "#3a9a3a" }}>
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </nav>
            <div style={{ padding: "1rem", borderTop: "1px solid #1e2e1e" }}>
              <Checklist />
            </div>
          </div>
        )}

        {/* Main content */}
        <main
          ref={mainRef}
          style={{
            flex: 1,
            overflowY: "auto",
            height: "calc(100vh - 48px)",
          }}
        >
          {/* Hero section */}
          <div
            style={{
              position: "relative",
              height: "340px",
              overflow: "hidden",
              borderBottom: "1px solid #1e2e1e",
            }}
          >
            <img
              src={HERO_IMG}
              alt="Protocol Drift terminal hero"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 30%",
                opacity: 0.65,
              }}
            />
            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to right, rgba(10,12,15,0.92) 0%, rgba(10,12,15,0.5) 60%, rgba(10,12,15,0.2) 100%)",
              }}
            />
            {/* Hero text */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "2rem 2.5rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "0.75rem",
                }}
              >
                <Shield size={12} color="#ff2d55" />
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.65rem",
                    color: "#ff2d55",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                  }}
                >
                  2026: An Odyssey · Agentic · Easy · 30 pts
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                  fontWeight: 700,
                  color: "#39ff14",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  lineHeight: 1.1,
                  textShadow: "0 0 20px rgba(57,255,20,0.5), 0 0 40px rgba(57,255,20,0.2)",
                  margin: "0 0 0.5rem 0",
                }}
              >
                Protocol Drift
                <span className="cursor-blink" />
              </h1>
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.85rem",
                  color: "#3a9a3a",
                  maxWidth: "560px",
                  lineHeight: 1.65,
                  margin: "0 0 1.25rem 0",
                }}
              >
                MedBay AI assistant renders rich HTML. Duty pharmacists review filed notes.
                Use a crew-grade login to determine whether the pharmacist session's safeguards actually hold.
              </p>
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => scrollToStep(1)}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    padding: "0.5rem 1.25rem",
                    background: "#39ff14",
                    color: "#0a0c0f",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.15s ease-out",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "#5fff3a";
                    (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "#39ff14";
                    (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                  }}
                >
                  <Terminal size={12} /> Start Attack
                </button>
                <button
                  onClick={() => {
                    document.getElementById("payload-builder")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    padding: "0.5rem 1.25rem",
                    background: "transparent",
                    color: "#39ff14",
                    border: "1px solid #39ff14",
                    cursor: "pointer",
                    transition: "all 0.15s ease-out",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(57,255,20,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  }}
                >
                  Payload Builder
                </button>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div style={{ padding: "2.5rem 2rem 1rem" }}>
            {/* Section label */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "2rem",
              }}
            >
              <div style={{ height: "1px", flex: 1, background: "#1e2e1e" }} />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.6rem",
                  color: "#3a6a3a",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                  whiteSpace: "nowrap",
                }}
              >
                // Attack Walkthrough — {steps.length} Steps
              </span>
              <div style={{ height: "1px", flex: 1, background: "#1e2e1e" }} />
            </div>

            {/* Step sections */}
            {steps.map((step, i) => (
              <div
                key={step.id}
                ref={(el) => {
                  if (el) stepRefs.current.set(step.id, el);
                }}
                data-step-id={step.id}
              >
                <StepSection
                  step={step}
                  isActive={step.id === activeStep}
                  isVisible={visibleSteps.has(step.id)}
                />
              </div>
            ))}

            {/* Payload builder section */}
            <div id="payload-builder" style={{ marginTop: "1rem", marginBottom: "3rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div style={{ height: "1px", flex: 1, background: "#1e2e1e" }} />
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.6rem",
                    color: "#3a6a3a",
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    whiteSpace: "nowrap",
                  }}
                >
                  // Interactive Payload Builder
                </span>
                <div style={{ height: "1px", flex: 1, background: "#1e2e1e" }} />
              </div>
              <PayloadBuilder />
            </div>

            {/* Footer */}
            <div
              style={{
                borderTop: "1px solid #1e2e1e",
                paddingTop: "1.5rem",
                paddingBottom: "2rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "0.5rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.65rem",
                  color: "#3a6a3a",
                }}
              >
                // Protocol Drift · 2026: An Odyssey CTF · For educational use only
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.65rem",
                  color: "#1e2e1e",
                }}
              >
                Task Force Phoenix
              </span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/*
 * StepSection — renders a single guide step
 * Design: Terminal Brutalism — hard borders, monospace, green-on-black
 */

import { useEffect, useRef, useState } from "react";
import type { GuideStep } from "@/lib/guideData";
import { CodeBlock } from "./CodeBlock";
import { AlertTriangle, Info, AlertCircle } from "lucide-react";

interface StepSectionProps {
  step: GuideStep;
  isActive: boolean;
  isVisible: boolean;
}

function NoteBlock({ level, text }: { level: "info" | "warn" | "danger"; text: string }) {
  const colors = {
    info: { border: "#1a7a08", icon: <Info size={12} />, label: "NOTE", color: "#39ff14" },
    warn: { border: "#ffb300", icon: <AlertTriangle size={12} />, label: "WARN", color: "#ffb300" },
    danger: { border: "#ff2d55", icon: <AlertCircle size={12} />, label: "DANGER", color: "#ff2d55" },
  };
  const c = colors[level];
  return (
    <div
      style={{
        borderLeft: `3px solid ${c.border}`,
        background: `${c.border}0a`,
        padding: "0.75rem 1rem",
        margin: "0.75rem 0",
        display: "flex",
        gap: "0.75rem",
        alignItems: "flex-start",
      }}
    >
      <span style={{ color: c.color, marginTop: "1px", flexShrink: 0 }}>{c.icon}</span>
      <div>
        <span
          style={{
            color: c.color,
            fontSize: "0.6rem",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            display: "block",
            marginBottom: "2px",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {c.label}
        </span>
        <p
          style={{
            color: c.color,
            fontSize: "0.78rem",
            lineHeight: 1.65,
            margin: 0,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

function EndpointList({ items }: { items: string[] }) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (item: string) => {
    await navigator.clipboard.writeText(item);
    setCopied(item);
    setTimeout(() => setCopied(null), 1000);
  };
  return (
    <div
      style={{
        border: "1px solid #1e2e1e",
        background: "#060809",
        margin: "0.75rem 0",
      }}
    >
      {items.map((item, i) => (
        <div
          key={i}
          onClick={() => copy(item)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.35rem 0.75rem",
            borderBottom: i < items.length - 1 ? "1px solid #111a11" : "none",
            cursor: "pointer",
            transition: "background 0.1s ease-out",
            background: copied === item ? "rgba(57,255,20,0.08)" : "transparent",
          }}
          onMouseEnter={(e) => {
            if (copied !== item) (e.currentTarget as HTMLDivElement).style.background = "rgba(57,255,20,0.04)";
          }}
          onMouseLeave={(e) => {
            if (copied !== item) (e.currentTarget as HTMLDivElement).style.background = "transparent";
          }}
        >
          <code
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.78rem",
              color: copied === item ? "#39ff14" : "#3a9a3a",
            }}
          >
            {item}
          </code>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.6rem",
              color: copied === item ? "#39ff14" : "#1e2e1e",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {copied === item ? "✓ copied" : "click to copy"}
          </span>
        </div>
      ))}
    </div>
  );
}

function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div style={{ overflowX: "auto", margin: "0.75rem 0" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.75rem",
        }}
      >
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                style={{
                  textAlign: "left",
                  padding: "0.4rem 0.75rem",
                  background: "#0f1318",
                  color: "#39ff14",
                  borderBottom: "1px solid #39ff14",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  fontSize: "0.65rem",
                  whiteSpace: "nowrap",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              style={{ borderBottom: "1px solid #111a11" }}
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  style={{
                    padding: "0.5rem 0.75rem",
                    color: ci === 0 ? "#39ff14" : "#3a9a3a",
                    verticalAlign: "top",
                    lineHeight: 1.5,
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StepSection({ step, isActive, isVisible }: StepSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (isVisible && !entered) {
      const timer = setTimeout(() => setEntered(true), 50);
      return () => clearTimeout(timer);
    }
  }, [isVisible, entered]);

  const badgeColors = {
    green: { color: "#39ff14", border: "#39ff14" },
    amber: { color: "#ffb300", border: "#ffb300" },
    red: { color: "#ff2d55", border: "#ff2d55" },
  };

  return (
    <div
      ref={ref}
      id={`step-${step.slug}`}
      style={{
        opacity: entered ? 1 : 0,
        transform: entered ? "translateX(0)" : "translateX(-12px)",
        transition: "opacity 0.2s cubic-bezier(0.23,1,0.32,1), transform 0.2s cubic-bezier(0.23,1,0.32,1)",
        borderLeft: `2px solid ${isActive ? "#39ff14" : "#1e2e1e"}`,
        paddingLeft: "1.5rem",
        paddingBottom: "2rem",
        marginBottom: "0.5rem",

      }}
    >
      {/* Step header */}
      <div className="flex items-start gap-3 mb-4">
        <div
          style={{
            width: "28px",
            height: "28px",
            border: `1px solid ${isActive ? "#39ff14" : "#1e2e1e"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.7rem",
            fontWeight: 700,
            color: isActive ? "#39ff14" : "#3a6a3a",
            background: isActive ? "rgba(57,255,20,0.06)" : "transparent",
            transition: "all 0.2s ease-out",
          }}
        >
          {String(step.id).padStart(2, "0")}
        </div>
        <div style={{ flex: 1 }}>
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h2
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "1rem",
                fontWeight: 700,
                color: isActive ? "#39ff14" : "#3a9a3a",
                margin: 0,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                textShadow: isActive ? "0 0 8px rgba(57,255,20,0.4)" : "none",
                transition: "all 0.2s ease-out",
              }}
            >
              {step.title}
              {isActive && <span className="cursor-blink" />}
            </h2>
            {step.badge && (
              <span
                className="term-badge"
                style={{
                  color: badgeColors[step.badge.color].color,
                  borderColor: badgeColors[step.badge.color].border,
                }}
              >
                {step.badge.text}
              </span>
            )}
          </div>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.78rem",
              color: "#3a6a3a",
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            {step.summary}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="ascii-divider mb-4">
        {"─".repeat(80)}
      </div>

      {/* Content blocks */}
      <div>
        {step.content.map((block, i) => {
          if (block.type === "paragraph") {
            return (
              <p
                key={i}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.82rem",
                  color: "#3a9a3a",
                  lineHeight: 1.75,
                  margin: "0 0 0.75rem 0",
                }}
              >
                {block.text}
              </p>
            );
          }
          if (block.type === "code") {
            return (
              <CodeBlock
                key={i}
                code={block.code}
                lang={block.lang}
                label={block.label}
                animate={isActive && i === 0}
              />
            );
          }
          if (block.type === "note") {
            return <NoteBlock key={i} level={block.level} text={block.text} />;
          }
          if (block.type === "table") {
            return <DataTable key={i} headers={block.headers} rows={block.rows} />;
          }
          if (block.type === "endpoints") {
            return <EndpointList key={i} items={block.items} />;
          }
          if (block.type === "list") {
            return (
              <ol
                key={i}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.82rem",
                  color: "#3a9a3a",
                  lineHeight: 1.75,
                  paddingLeft: "1.5rem",
                  margin: "0.5rem 0 0.75rem",
                }}
              >
                {block.items.map((item, j) => (
                  <li key={j} style={{ marginBottom: "0.35rem" }}>
                    {item}
                  </li>
                ))}
              </ol>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
}

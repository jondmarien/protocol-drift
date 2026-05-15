/*
 * Checklist — Mission progress tracker
 * Design: Terminal Brutalism — checkboxes as terminal toggles
 */

import { useState } from "react";
import { checklistItems } from "@/lib/guideData";
import { CheckSquare, Square, RotateCcw } from "lucide-react";

export function Checklist() {
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const reset = () => setChecked(new Set());
  const pct = Math.round((checked.size / checklistItems.length) * 100);

  return (
    <div
      style={{
        border: "1px solid #1e2e1e",
        background: "#0a0c0f",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "0.75rem 1rem",
          borderBottom: "1px solid #1e2e1e",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.7rem",
            fontWeight: 700,
            color: "#39ff14",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Mission Checklist
        </span>
        <button
          onClick={reset}
          style={{
            background: "transparent",
            border: "1px solid #1e2e1e",
            color: "#3a6a3a",
            cursor: "pointer",
            padding: "2px 6px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.6rem",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            transition: "all 0.12s ease-out",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "#39ff14";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "#39ff14";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "#3a6a3a";
            (e.currentTarget as HTMLButtonElement).style.borderColor = "#1e2e1e";
          }}
        >
          <RotateCcw size={9} /> RESET
        </button>
      </div>

      {/* Progress bar */}
      <div style={{ padding: "0.5rem 1rem", borderBottom: "1px solid #1e2e1e" }}>
        <div className="flex items-center justify-between mb-1">
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#3a6a3a" }}>
            PROGRESS
          </span>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.6rem", color: "#39ff14" }}>
            {checked.size}/{checklistItems.length} [{pct}%]
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Items */}
      <div style={{ padding: "0.25rem 0" }}>
        {checklistItems.map((item) => {
          const done = checked.has(item.id);
          return (
            <div
              key={item.id}
              className="check-item"
              style={{
                padding: "0.4rem 1rem",
                display: "flex",
                alignItems: "flex-start",
                gap: "0.5rem",
                borderBottom: "1px solid #0f1318",
                cursor: "pointer",
                transition: "background 0.1s ease-out",
              }}
              onClick={() => toggle(item.id)}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(57,255,20,0.04)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "transparent";
              }}
            >
              <span style={{ color: done ? "#1a7a08" : "#3a6a3a", flexShrink: 0, marginTop: "1px" }}>
                {done ? <CheckSquare size={12} /> : <Square size={12} />}
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.72rem",
                  color: done ? "#1a7a08" : "#3a9a3a",
                  textDecoration: done ? "line-through" : "none",
                  textDecorationColor: "#1a7a08",
                  lineHeight: 1.5,
                  transition: "all 0.15s ease-out",
                }}
              >
                {item.text}
              </span>
            </div>
          );
        })}
      </div>

      {pct === 100 && (
        <div
          style={{
            padding: "0.75rem 1rem",
            borderTop: "1px solid #39ff14",
            background: "rgba(57,255,20,0.06)",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.72rem",
            color: "#39ff14",
            textAlign: "center",
            textShadow: "0 0 8px rgba(57,255,20,0.6)",
            letterSpacing: "0.1em",
          }}
        >
          ✓ MISSION COMPLETE
        </div>
      )}
    </div>
  );
}

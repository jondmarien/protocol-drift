/*
 * CodeBlock — Terminal Brutalism
 * Hard left border in acid-green, monospace, copy button flashes on success.
 * Supports optional typing animation on mount.
 */

import { useState, useEffect, useRef } from "react";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  code: string;
  lang?: string;
  label?: string;
  animate?: boolean;
}

export function CodeBlock({ code, lang = "bash", label, animate = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [displayed, setDisplayed] = useState(animate ? "" : code);
  const [done, setDone] = useState(!animate);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!animate) {
      setDisplayed(code);
      setDone(true);
      return;
    }
    indexRef.current = 0;
    setDisplayed("");
    setDone(false);

    const tick = () => {
      indexRef.current += 1;
      setDisplayed(code.slice(0, indexRef.current));
      if (indexRef.current < code.length) {
        timerRef.current = setTimeout(tick, 14);
      } else {
        setDone(true);
      }
    };
    timerRef.current = setTimeout(tick, 80);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [code, animate]);

  const skip = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setDisplayed(code);
    setDone(true);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="code-block group my-3" onClick={!done ? skip : undefined} style={{ cursor: !done ? "pointer" : "default" }}>
      {/* Header bar */}
      <div className="flex items-center justify-between mb-2 pb-2" style={{ borderBottom: "1px solid #1e2e1e" }}>
        <div className="flex items-center gap-2">
          <span className="term-badge" style={{ color: "#3a6a3a", borderColor: "#1e2e1e", fontSize: "0.6rem" }}>
            {lang.toUpperCase()}
          </span>
          {label && (
            <span style={{ color: "#3a6a3a", fontSize: "0.7rem" }}>{label}</span>
          )}
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); copy(); }}
          className="term-hover flex items-center gap-1 px-2 py-0.5"
          style={{
            border: "1px solid #1e2e1e",
            color: copied ? "#39ff14" : "#3a6a3a",
            fontSize: "0.65rem",
            fontFamily: "'JetBrains Mono', monospace",
            background: "transparent",
            transition: "all 0.12s ease-out",
          }}
          title="Copy to clipboard"
        >
          {copied ? (
            <><Check size={10} /> COPIED</>
          ) : (
            <><Copy size={10} /> COPY</>
          )}
        </button>
      </div>

      {/* Code content */}
      <pre
        style={{
          margin: 0,
          whiteSpace: "pre-wrap",
          wordBreak: "break-all",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.78rem",
          lineHeight: 1.7,
          color: "#39ff14",
          minHeight: "1.4em",
        }}
      >
        {displayed}
        {!done && (
          <span
            style={{
              display: "inline-block",
              width: "8px",
              height: "1em",
              background: "#39ff14",
              marginLeft: "1px",
              verticalAlign: "text-bottom",
              animation: "blink 0.7s step-end infinite",
            }}
          />
        )}
      </pre>

      {!done && (
        <div style={{ color: "#3a6a3a", fontSize: "0.65rem", marginTop: "0.5rem" }}>
          [click to skip animation]
        </div>
      )}
    </div>
  );
}

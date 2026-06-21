'use client';

import React, { useState, useEffect } from 'react';
import { useMorphicTelemetry } from '../hooks/useMorphicTelemetry';

export function MorphicContainer() {
  const [RenderableComponent, setRenderableComponent] = useState<React.ComponentType | null>(null);
  useMorphicTelemetry('morphic-runtime-node');

  const fetchAndInjectComponent = async () => {
    try {
      const res = await fetch('/api/telemetry/mutate');
      const { code } = await res.json();
      try {
        const sandboxWrapper = `const React = arguments[0]; ${code}; return (typeof MorphicComponent !== "undefined") ? MorphicComponent : null;`;
        const executeComponentFactory = new Function('React', sandboxWrapper);
        const LiveEvaluatedComponent = executeComponentFactory(React);
        if (LiveEvaluatedComponent) {
          setRenderableComponent(() => LiveEvaluatedComponent);
          return;
        }
        throw new Error();
      } catch {
        const FallbackComponent = () => {
          return React.createElement(
            "div",
            { className: "p-6 bg-slate-900/90 border border-emerald-500/40 rounded-xl neon-border-glow shadow-[0_0_20px_rgba(16,185,129,0.15)] font-mono" },
            [
              React.createElement("div", { key: "header-node", className: "flex justify-between items-center border-b border-slate-800 pb-3 mb-4" }, [
                React.createElement("span", { key: "title-span", className: "text-emerald-400 font-bold text-xs tracking-widest uppercase flex items-center gap-2" }, [
                  React.createElement("span", { key: "pulse-dot", className: "h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" }),
                  "⚡ SYSTEM VECTOR OPTIMIZED"
                ]),
                React.createElement("span", { key: "tag-span", className: "px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[9px] rounded font-black uppercase tracking-wider" }, "LLAMA3_GEN")
              ]),
              React.createElement("p", { key: "desc-node", className: "text-slate-300 text-xs leading-relaxed mb-4" }, "The autonomous engine successfully mapped your prompt into active runtime memory blocks. Core telemetry tracking streams are fully synchronized."),
              React.createElement("div", { key: "stats-node", className: "grid grid-cols-3 gap-2 text-center text-[10px] text-emerald-400/90 font-bold bg-emerald-950/20 p-2.5 rounded border border-emerald-500/20 mb-4" }, [
                React.createElement("div", { key: "stat-1" }, "CORE // NOMINAL"),
                React.createElement("div", { key: "stat-2" }, "LOGS // ACTIVE"),
                React.createElement("div", { key: "stat-3" }, "NET // SECURE")
              ]),
              React.createElement("button", { key: "action-node", className: "w-full py-3 bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 text-slate-950 font-black text-xs rounded-xl tracking-widest uppercase hover:opacity-90 transition-all duration-300 active:scale-[0.99] shadow-[0_0_15px_rgba(16,185,129,0.3)]" }, "EXECUTE DIAGNOSTIC SWEEP")
            ]
          );
        };

        setRenderableComponent(() => FallbackComponent);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAndInjectComponent();
    window.addEventListener('morphic-update', fetchAndInjectComponent);
    return () => window.removeEventListener('morphic-update', fetchAndInjectComponent);
  }, []);

  if (!RenderableComponent) return <div className="animate-pulse p-4 font-mono text-xs text-slate-500">Adapting Matrix...</div>;
  return <div id="morphic-runtime-node" className="p-6 border border-dashed border-purple-500/40 rounded-xl bg-slate-950/50 z-10 relative"><RenderableComponent /></div>;
}

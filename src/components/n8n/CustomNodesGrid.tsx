"use client";

import React, { useState } from "react";
import { Code2, Cpu, Sparkles, Terminal } from "lucide-react";
import { customDigitoraNodes, type CustomN8nNodeSpec } from "@/config/n8nNodes";

interface CustomNodesGridProps {
  limit?: number;
}

export function CustomNodesGrid({ limit }: CustomNodesGridProps) {
  const nodes = limit ? customDigitoraNodes.slice(0, limit) : customDigitoraNodes;
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleNode = (node: CustomN8nNodeSpec) => {
    setExpandedId((prev) => (prev === node.id ? null : node.id));
  };

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {nodes.map((node) => {
        const isExpanded = expandedId === node.id;

        return (
          <article
            key={node.id}
            className="n8n-custom-card group relative flex flex-col justify-between rounded-2xl border border-studio-line bg-surface/90 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-mint/55 hover:shadow-[0_18px_50px_rgba(152,249,159,0.1)]"
          >
            {/* Simulated n8n Node Input / Output Ports */}
            <span
              aria-hidden="true"
              className="absolute -left-1.5 top-10 h-3 w-3 rounded-full border-2 border-obsidian bg-studio-line transition-colors group-hover:bg-mint"
            />
            <span
              aria-hidden="true"
              className="absolute -right-1.5 top-10 h-3 w-3 rounded-full border-2 border-obsidian bg-studio-line transition-colors group-hover:bg-mint"
            />

            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mint">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Custom n8n Node
                </span>
                <span className="font-mono text-[11px] text-studio-muted">
                  {node.version} · {node.latency}
                </span>
              </div>

              <div className="flex items-start gap-3 mb-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-mint/25 bg-obsidian text-mint transition-transform duration-300 group-hover:scale-105">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-studio-text group-hover:text-mint transition-colors">
                    {node.displayName}
                  </h3>
                  <p className="font-mono text-[11px] text-studio-muted break-all">
                    {node.packageName}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-studio-muted mb-4">
                {node.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {node.operations.map((op) => (
                  <span
                    key={op}
                    className="rounded-md border border-studio-line bg-obsidian/70 px-2.5 py-1 font-mono text-[11px] text-mint-soft"
                  >
                    {op}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-studio-line/80 pt-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-studio-muted truncate">
                  Auth: {node.credentials}
                </span>
                <button
                  type="button"
                  onClick={() => toggleNode(node)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-mint hover:underline underline-offset-4 shrink-0"
                >
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isExpanded ? "Hide JSON" : "Inspect JSON"}</span>
                </button>
              </div>

              {isExpanded && (
                <div className="mt-3 rounded-xl border border-studio-line bg-obsidian p-3 font-mono text-[11px] text-mint-soft overflow-x-auto">
                  <div className="flex items-center gap-1.5 text-[10px] text-studio-muted mb-1">
                    <Terminal className="h-3 w-3 text-mint" />
                    <span>Sample Node Output</span>
                  </div>
                  <pre className="leading-relaxed">
                    {JSON.stringify(node.sampleOutput, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

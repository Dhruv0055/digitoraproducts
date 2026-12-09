"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  Webhook,
  Workflow,
} from "lucide-react";
import {
  n8nWorkflowPresets,
  type N8nWorkflowPreset,
  type WorkflowNodeItem,
} from "@/config/n8nNodes";

interface N8nWorkflowCanvasProps {
  allowPresetSwitch?: boolean;
  defaultPresetId?: string;
}

function getNodeIcon(type: WorkflowNodeItem["type"]) {
  switch (type) {
    case "trigger":
      return Webhook;
    case "ai":
      return Bot;
    case "logic":
      return GitBranch;
    case "custom":
      return Sparkles;
    case "action":
      return Database;
    default:
      return Cpu;
  }
}

function getNodeAccent(type: WorkflowNodeItem["type"]) {
  switch (type) {
    case "trigger":
      return {
        badge: "bg-amber-400/15 text-amber-300 border-amber-400/30",
        ring: "border-amber-400/50",
        dot: "bg-amber-300",
      };
    case "custom":
      return {
        badge: "bg-mint/15 text-mint border-mint/40",
        ring: "border-mint/60",
        dot: "bg-mint",
      };
    case "logic":
      return {
        badge: "bg-sky-400/15 text-sky-300 border-sky-400/30",
        ring: "border-sky-400/50",
        dot: "bg-sky-300",
      };
    default:
      return {
        badge: "bg-emerald-400/15 text-emerald-300 border-emerald-400/30",
        ring: "border-emerald-400/50",
        dot: "bg-emerald-300",
      };
  }
}

export function N8nWorkflowCanvas({
  allowPresetSwitch = false,
  defaultPresetId = "ai-lead-pipeline",
}: N8nWorkflowCanvasProps) {
  const [presetId, setPresetId] = useState(defaultPresetId);
  const preset: N8nWorkflowPreset = useMemo(
    () =>
      n8nWorkflowPresets.find((p) => p.id === presetId) ??
      n8nWorkflowPresets[0],
    [presetId]
  );

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    preset.nodes[1]?.id ?? preset.nodes[0].id
  );
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const hasAutoPlayedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedNodeId(preset.nodes[1]?.id ?? preset.nodes[0].id);
    setActiveStep(-1);
    setCompletedIds([]);
    setIsRunning(false);
  }, [preset]);

  const runExecution = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCompletedIds([]);
    setActiveStep(0);
  };

  useEffect(() => {
    if (!isRunning) return;
    if (activeStep < 0 || activeStep >= preset.nodes.length) {
      setIsRunning(false);
      return;
    }

    const currentNode = preset.nodes[activeStep];
    setSelectedNodeId(currentNode.id);

    const timer = window.setTimeout(() => {
      setCompletedIds((prev) =>
        prev.includes(currentNode.id) ? prev : [...prev, currentNode.id]
      );
      if (activeStep + 1 < preset.nodes.length) {
        setActiveStep((s) => s + 1);
      } else {
        setActiveStep(-1);
        setIsRunning(false);
      }
    }, 680);

    return () => window.clearTimeout(timer);
  }, [activeStep, isRunning, preset]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAutoPlayedRef.current) {
          hasAutoPlayedRef.current = true;
          runExecution();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedNode =
    preset.nodes.find((n) => n.id === selectedNodeId) ?? preset.nodes[0];

  const nodeMap = useMemo(() => {
    const map = new Map<string, WorkflowNodeItem>();
    for (const n of preset.nodes) {
      map.set(n.id, n);
    }
    return map;
  }, [preset]);

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-studio-line bg-surface/95 shadow-[0_24px_80px_rgba(0,0,0,0.55)] overflow-hidden"
    >
      {/* Top n8n Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-studio-line bg-[#111514] px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-mint/15 border border-mint/30 text-mint">
            <Workflow className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-studio-text">
                {preset.title}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/10 border border-mint/30 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mint">
                <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse" />
                Active
              </span>
            </div>
            <p className="font-mono text-[11px] text-studio-muted">
              Execution {preset.executionId} · n8n Engine v1.x
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {allowPresetSwitch && (
            <div className="flex flex-wrap items-center gap-1.5 mr-1">
              {n8nWorkflowPresets.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPresetId(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                    item.id === preset.id
                      ? "bg-mint text-obsidian"
                      : "border border-studio-line bg-obsidian/70 text-studio-muted hover:text-studio-text hover:border-mint/40"
                  }`}
                >
                  {item.tag}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={runExecution}
            disabled={isRunning}
            className="inline-flex items-center gap-2 rounded-lg bg-mint px-3.5 py-2 text-xs font-semibold text-obsidian transition-all hover:bg-mint-bright disabled:opacity-60"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Executing...</span>
              </>
            ) : completedIds.length > 0 ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Execution</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Execute Workflow</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* n8n Dot-Grid Interactive Canvas */}
      <div className="n8n-canvas-grid relative p-4 sm:p-6">
        {/* Desktop Bezier Node Graph */}
        <div className="hidden md:block relative h-[310px] w-full">
          <svg
            viewBox="0 0 1000 310"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <filter id="n8n-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {preset.edges.map((edge) => {
              const fromNode = nodeMap.get(edge.from);
              const toNode = nodeMap.get(edge.to);
              if (!fromNode || !toNode) return null;

              const x1 = (fromNode.xPercent / 100) * 1000 + 78;
              const y1 = (fromNode.yPercent / 100) * 310;
              const x2 = (toNode.xPercent / 100) * 1000 - 78;
              const y2 = (toNode.yPercent / 100) * 310;
              const cx = (x1 + x2) / 2;
              const d = `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`;

              const isLit =
                completedIds.includes(fromNode.id) ||
                preset.nodes[activeStep]?.id === toNode.id;

              return (
                <g key={edge.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isLit ? "rgba(152, 249, 159, 0.45)" : "rgba(255,255,255,0.14)"}
                    strokeWidth="2.5"
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke="#98f99f"
                    strokeWidth="2.5"
                    className="animate-n8n-wire"
                    style={{ opacity: isLit ? 0.95 : 0.25 }}
                    filter={isLit ? "url(#n8n-glow)" : undefined}
                  />
                </g>
              );
            })}
          </svg>

          {preset.nodes.map((node, index) => {
            const Icon = getNodeIcon(node.type);
            const accent = getNodeAccent(node.type);
            const isActive = activeStep === index;
            const isDone = completedIds.includes(node.id);
            const isSelected = selectedNode.id === node.id;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                style={{
                  left: `${node.xPercent}%`,
                  top: `${node.yPercent}%`,
                }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 w-[172px] rounded-xl border bg-[#151a18]/95 p-3 text-left transition-all duration-300 ${
                  isActive
                    ? "border-mint shadow-[0_0_28px_rgba(152,249,159,0.28)] scale-[1.04]"
                    : isSelected
                    ? "border-mint/70 shadow-[0_0_20px_rgba(152,249,159,0.16)]"
                    : isDone
                    ? "border-mint/45"
                    : "border-studio-line hover:border-mint/40"
                }`}
              >
                {/* Left Input Port */}
                {node.type !== "trigger" && (
                  <span
                    className={`absolute -left-[6px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border border-obsidian ${
                      isDone || isActive ? "bg-mint" : "bg-studio-muted"
                    }`}
                  />
                )}
                {/* Right Output Port */}
                <span
                  className={`absolute -right-[6px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border border-obsidian ${
                    isDone ? "bg-mint" : "bg-studio-muted"
                  }`}
                />

                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${accent.badge}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>

                  {isActive ? (
                    <Loader2 className="h-3.5 w-3.5 text-mint animate-spin" />
                  ) : isDone ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-mint">
                      <CheckCircle2 className="h-3 w-3" />
                      {node.durationMs}ms
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-studio-muted">
                      ready
                    </span>
                  )}
                </div>

                <p className="text-xs font-semibold text-studio-text leading-tight truncate">
                  {node.name}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-studio-muted truncate">
                  {node.subLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Mobile Vertical Node Flow */}
        <div className="md:hidden space-y-3">
          {preset.nodes.map((node, index) => {
            const Icon = getNodeIcon(node.type);
            const accent = getNodeAccent(node.type);
            const isActive = activeStep === index;
            const isDone = completedIds.includes(node.id);
            const isSelected = selectedNode.id === node.id;

            return (
              <div key={node.id} className="relative">
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`w-full rounded-xl border bg-[#151a18] p-3.5 text-left transition-all ${
                    isActive || isSelected
                      ? "border-mint shadow-[0_0_20px_rgba(152,249,159,0.2)]"
                      : "border-studio-line"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${accent.badge}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-studio-text">
                          {node.name}
                        </p>
                        <p className="font-mono text-[11px] text-studio-muted">
                          {node.subLabel}
                        </p>
                      </div>
                    </div>

                    {isActive ? (
                      <Loader2 className="h-4 w-4 text-mint animate-spin" />
                    ) : isDone ? (
                      <span className="font-mono text-xs text-mint">
                        ✓ {node.durationMs}ms
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-studio-muted">
                        Inspect
                      </span>
                    )}
                  </div>
                </button>
                {index < preset.nodes.length - 1 && (
                  <div className="mx-auto h-4 w-[2px] bg-mint/40" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Node Inspector Bar */}
      <div className="border-t border-studio-line bg-[#111514] px-4 py-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-mint">
                Node Inspector
              </span>
              <span className="rounded bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-studio-muted">
                {selectedNode.packageLabel}
              </span>
            </div>
            <h4 className="text-base font-semibold text-studio-text">
              {selectedNode.name}
            </h4>
            <div className="pt-1 flex flex-wrap gap-1.5">
              {Object.entries(selectedNode.parameters).map(([k, v]) => (
                <span
                  key={k}
                  className="rounded-md border border-studio-line bg-obsidian px-2 py-1 font-mono text-[11px] text-studio-muted"
                >
                  <span className="text-studio-text">{k}:</span> {v}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-studio-line bg-obsidian/90 p-3 font-mono text-xs text-mint-soft overflow-x-auto">
              <div className="mb-1 flex items-center justify-between text-[10px] uppercase tracking-wider text-studio-muted">
                <span>Output JSON Payload</span>
                <span className="text-mint">{selectedNode.durationMs}ms</span>
              </div>
              <pre className="leading-relaxed">
                {JSON.stringify(selectedNode.outputJson, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

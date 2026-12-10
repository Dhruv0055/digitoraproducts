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
    case "action":
      return Database;
    default:
      return Cpu;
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

  const [activeStep, setActiveStep] = useState<number>(-1);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const hasAutoPlayedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
    }, 650);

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
      className="font-retro w-full overflow-hidden"
    >
      {/* Clean n8n Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-studio-line/70 pb-4 mb-2">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-studio-line bg-obsidian text-mint">
            <Workflow className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="font-retro text-base tracking-wide text-studio-text">
            {preset.title}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {allowPresetSwitch && (
            <div className="flex flex-wrap items-center gap-1.5 mr-1">
              {n8nWorkflowPresets.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPresetId(item.id)}
                  className={`min-h-[44px] sm:min-h-0 rounded-lg px-3 py-1.5 font-mono text-xs transition-all ${
                    item.id === preset.id
                      ? "bg-mint text-obsidian font-bold"
                      : "border border-studio-line bg-obsidian/70 text-studio-muted hover:text-studio-text"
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
            className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-lg bg-mint px-3.5 py-2 font-mono text-xs font-bold text-obsidian transition-all hover:bg-mint-bright disabled:opacity-60"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Running</span>
              </>
            ) : completedIds.length > 0 ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Execute</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* n8n Dot-Grid Interactive Canvas */}
      <div className="n8n-canvas-grid relative py-6 px-2 sm:px-4 rounded-xl">
        {/* Desktop Bezier Node Graph */}
        <div className="hidden md:block relative h-[300px] w-full">
          <svg
            viewBox="0 0 1000 300"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {preset.edges.map((edge) => {
              const fromNode = nodeMap.get(edge.from);
              const toNode = nodeMap.get(edge.to);
              if (!fromNode || !toNode) return null;

              const x1 = (fromNode.xPercent / 100) * 1000 + 82;
              const y1 = (fromNode.yPercent / 100) * 300;
              const x2 = (toNode.xPercent / 100) * 1000 - 82;
              const y2 = (toNode.yPercent / 100) * 300;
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
                    stroke={
                      isLit
                        ? "rgba(152, 249, 159, 0.45)"
                        : "rgba(255,255,255,0.14)"
                    }
                    strokeWidth="2.5"
                  />
                  <path
                    d={d}
                    fill="none"
                    stroke="#98f99f"
                    strokeWidth="2.5"
                    className="animate-n8n-wire"
                    style={{ opacity: isLit ? 0.95 : 0.25 }}
                  />
                </g>
              );
            })}
          </svg>

          {preset.nodes.map((node, index) => {
            const Icon = getNodeIcon(node.type);
            const isActive = activeStep === index;
            const isDone = completedIds.includes(node.id);

            return (
              <div
                key={node.id}
                style={{
                  left: `${node.xPercent}%`,
                  top: `${node.yPercent}%`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-[176px] rounded-xl border bg-[#151a18]/95 p-3.5 text-left transition-all duration-300 ${
                  isActive
                    ? "border-mint scale-[1.04]"
                    : isDone
                    ? "border-mint/55"
                    : "border-studio-line"
                }`}
              >
                {node.type !== "trigger" && (
                  <span
                    className={`absolute -left-[6px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border border-obsidian ${
                      isDone || isActive ? "bg-mint" : "bg-studio-muted"
                    }`}
                  />
                )}
                <span
                  className={`absolute -right-[6px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border border-obsidian ${
                    isDone ? "bg-mint" : "bg-studio-muted"
                  }`}
                />

                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-studio-line bg-obsidian text-mint">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>

                  {isActive ? (
                    <Loader2 className="h-3.5 w-3.5 text-mint animate-spin" />
                  ) : isDone ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-mint" />
                  ) : null}
                </div>

                <p className="font-retro text-sm tracking-wide text-studio-text leading-tight truncate">
                  {node.name}
                </p>
                <p className="mt-1 font-retro text-xs text-studio-muted truncate">
                  {node.subLabel}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Node Flow */}
        <div className="md:hidden space-y-2">
          {preset.nodes.map((node, index) => {
            const Icon = getNodeIcon(node.type);
            const isActive = activeStep === index;
            const isDone = completedIds.includes(node.id);

            return (
              <div key={node.id} className="relative">
                <div
                  className={`w-full rounded-xl border bg-[#151a18] p-2.5 text-left transition-all ${
                    isActive ? "border-mint" : "border-studio-line"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-studio-line bg-obsidian text-mint">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-studio-text">
                          {node.name}
                        </p>
                        <p className="font-mono text-[10px] text-studio-muted">
                          {node.subLabel}
                        </p>
                      </div>
                    </div>

                    {isActive ? (
                      <Loader2 className="h-3.5 w-3.5 text-mint animate-spin" />
                    ) : isDone ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-mint" />
                    ) : null}
                  </div>
                </div>
                {index < preset.nodes.length - 1 && (
                  <div className="mx-auto h-2.5 w-[2px] bg-mint/40" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

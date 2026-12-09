/*
From Uiverse.io by arshshaikh06 - https://uiverse.io/arshshaikh06/hard-cobra-69
MIT License, Copyright (c) https://codepen.io/arsh-shaikh/pen/ZELZwWq?editors=1100, arshshaikh06 (Arsh Shaikh)
*/
"use client";

import React from "react";
import { customDigitoraNodes } from "@/config/n8nNodes";

interface CustomNodesGridProps {
  limit?: number;
}

export function CustomNodesGrid({ limit }: CustomNodesGridProps) {
  const nodes = limit ? customDigitoraNodes.slice(0, limit) : customDigitoraNodes;

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {nodes.map((node) => {
        const strips = [
          node.displayName,
          node.packageName,
          node.operations[0] ?? node.category,
          node.operations[1] ?? node.credentials,
          node.latency,
        ];

        return (
          <div key={node.id} className="n8n-custom-card digitora-cobra-card">
            <div className="digitora-cobra-palette">
              {strips.map((label, idx) => (
                <div key={idx} className="digitora-cobra-strip">
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="digitora-cobra-stats">
              <span className="truncate">
                {node.displayName} · {node.version}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                aria-hidden="true"
              >
                <path d="M4 7.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5S5.5 9.83 5.5 9 4.83 7.5 4 7.5zm10 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm-5 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5S9.83 7.5 9 7.5z" />
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
}

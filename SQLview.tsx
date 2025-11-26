import React, { useEffect, useRef } from "react";
import cytoscape from "cytoscape";
import dagre from "cytoscape-dagre";
import "dagre/dist/dagre.min.js";

cytoscape.use(dagre);

interface LineageProps {
  lineage: Record<string, string[]>;
}

const LineageGraph: React.FC<LineageProps> = ({ lineage }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements: any[] = [];

    // 转换成 Cytoscape format
    for (const target in lineage) {
      elements.push({ data: { id: target, label: target } });

      lineage[target].forEach((source) => {
        elements.push({ data: { id: source, label: source } });
        elements.push({ data: { source: source, target: target } });
      });
    }

    const cy = cytoscape({
      container: containerRef.current,
      elements,
      layout: {
        name: "dagre",
        rankDir: "LR", // 从左到右，也可以 TB（上下）
        nodeSep: 60,
        edgeSep: 40,
        rankSep: 80,
      },
      style: [
        {
          selector: "node",
          style: {
            "background-color": "#4f46e5",
            "border-width": 2,
            "border-color": "#312e81",
            label: "data(label)",
            color: "#fff",
            "font-size": "12px",
            padding: "8px",
            shape: "round-rectangle",
            "text-valign": "center",
            "text-halign": "center",
            "overlay-opacity": 0,
          },
        },
        {
          selector: "edge",
          style: {
            width: 2,
            "line-color": "#9ca3af",
            "target-arrow-color": "#9ca3af",
            "target-arrow-shape": "triangle",
            "curve-style": "bezier",
          },
        },
        {
          selector: ":selected",
          style: {
            "background-color": "#fbbf24",
            "line-color": "#fbbf24",
            "target-arrow-color": "#fbbf24",
            "source-arrow-color": "#fbbf24",
          },
        },
      ],
    });

    // 图可缩放、可拖拽
    cy.userZoomingEnabled(true);
    cy.userPanningEnabled(true);

    return () => {
      cy.destroy();
    };
  }, [lineage]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "600px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    />
  );
};

export default LineageGraph;

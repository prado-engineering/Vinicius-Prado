"use client";

import { useState } from "react";
import ClientMermaidDiagram from "./ClientMermaidDiagram";

export default function PortfolioDiagram({ chart, label }: { chart: string; label: string }) {
  const [requested, setRequested] = useState(false);
  return (
    <details className="diagram-toggle" onToggle={(event) => {
      if (event.currentTarget.open) setRequested(true);
    }}>
      <summary>{label}</summary>
      {requested && <ClientMermaidDiagram chart={chart} />}
    </details>
  );
}

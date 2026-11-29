import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import type { ArchNode, DivisionAccent } from '../data/divisionsData';
import './DivisionComponents.css';

interface ArchitectureBlueprintProps {
  accent: DivisionAccent;
  title: string;
  subtitle: string;
  nodes: ArchNode[];
}

export default function ArchitectureBlueprint({
  accent,
  title,
  subtitle,
  nodes,
}: ArchitectureBlueprintProps) {
  const [activeId, setActiveId] = useState<string>(nodes[0]?.id ?? '');
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  return (
    <div className={`sol-card arch-blueprint accent-${accent}`}>
      <div className="arch-header">
        <div>
          <span className="mono-badge">INTERACTIVE SYSTEM BLUEPRINT</span>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="arch-nodes-row" role="tablist" aria-label={title}>
        {nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            role="tab"
            aria-selected={node.id === activeId}
            onClick={() => setActiveId(node.id)}
            className={`arch-node-btn${node.id === activeId ? ' active' : ''}`}
          >
            <span className="arch-node-stage">{node.stage}</span>
            <span className="arch-node-title">{node.title}</span>
          </button>
        ))}
      </div>

      {activeNode && (
        <div className="arch-detail-panel" role="tabpanel">
          <div className="arch-detail-main">
            <div className="arch-detail-stage">{activeNode.stage} SPECIFICATION</div>
            <h4>{activeNode.title}</h4>
            <p>{activeNode.description}</p>
            <div className="arch-tech-pills">
              {activeNode.technologies.map((tech) => (
                <span key={tech} className="arch-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="arch-control-box">
            <div className="arch-control-label">
              <ShieldCheck size={15} />
              <span>ENFORCED CONTROL</span>
            </div>
            <p>{activeNode.securityControl}</p>
          </div>
        </div>
      )}
    </div>
  );
}

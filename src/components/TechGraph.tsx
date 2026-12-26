import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  EXTRA_TOOLS,
  PROJECTS,
  TECH_COLUMNS,
  TECH_CONNECTIONS,
  TECH_NODES,
  type TechNode,
} from '../data/portfolio';

interface TechGraphProps {
  onNavigate: (id: string) => void;
}

function getPos(colKey: string, row: number) {
  const col = TECH_COLUMNS.find((c) => c.key === colKey);
  const x = col ? col.x : 50;
  const rowsY = [19, 41, 63, 85];
  return { x, y: rowsY[row] ?? 50 };
}

export function TechGraph({ onNavigate }: TechGraphProps) {
  const prefersReduced = useReducedMotion();
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  const activeNode: TechNode | null = useMemo(
    () => TECH_NODES.find((n) => n.id === activeNodeId) ?? null,
    [activeNodeId]
  );

  // Connected neighbor IDs for crisp graph focus
  const connectedIds = useMemo(() => {
    const set = new Set<string>();
    if (!activeNodeId) return set;
    set.add(activeNodeId);
    TECH_CONNECTIONS.forEach(([a, b]) => {
      if (a === activeNodeId) set.add(b);
      if (b === activeNodeId) set.add(a);
    });
    return set;
  }, [activeNodeId]);

  const edges = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>();
    TECH_NODES.forEach((n) => map.set(n.id, getPos(n.column, n.row)));

    return TECH_CONNECTIONS.map(([fromId, toId]) => {
      const a = map.get(fromId);
      const b = map.get(toId);
      if (!a || !b) return null;
      const midX = (a.x + b.x) / 2;
      const d = `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`;
      return { id: `${fromId}-${toId}`, fromId, toId, d };
    }).filter((e): e is { id: string; fromId: string; toId: string; d: string } => e !== null);
  }, []);

  const usedProjectIds = useMemo(() => {
    if (!activeNode) return new Set<string>();
    return new Set(activeNode.projectIds);
  }, [activeNode]);

  return (
    <section
      id="tech"
      className="relative z-10 border-b border-[#E4E4DD] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#E4E4DD] pb-6"
        >
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#7C3AED]">
              04 / Interactive Ecosystem
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#0B0D12]">
              Tech Stack{' '}
              <span className="font-serif-editorial italic font-normal text-[#2F4BFF]">
                graph.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#525866]">
            Hover or focus any technology node to highlight connected tools and the real projects
            that use it.
          </p>
        </motion.div>

        {/* Graph Frame */}
        <div
          onMouseLeave={() => setActiveNodeId(null)}
          className="rounded-2xl border border-[#E4E4DD] bg-white p-4 sm:p-6 lg:p-8 product-shadow"
        >
          {/* Desktop / Tablet (md+) Connected SVG Graph */}
          <div className="hidden md:block">
            {/* Column labels */}
            <div className="relative mb-3 h-5">
              {TECH_COLUMNS.map((col) => (
                <span
                  key={col.key}
                  style={{ left: `${col.x}%` }}
                  className="absolute -translate-x-1/2 whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#687080]"
                >
                  {col.label}
                </span>
              ))}
            </div>

            <div className="relative h-[380px] w-full">
              {/* Self-drawing SVG Bezier edges */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {edges.map((edge, idx) => {
                  const isEdgeHighlighted =
                    activeNodeId !== null &&
                    (edge.fromId === activeNodeId || edge.toId === activeNodeId);
                  const dimmed = activeNodeId !== null && !isEdgeHighlighted;

                  return (
                    <motion.path
                      key={edge.id}
                      d={edge.d}
                      fill="none"
                      stroke={isEdgeHighlighted ? '#2F4BFF' : '#CFCFC5'}
                      strokeWidth={isEdgeHighlighted ? 0.52 : 0.24}
                      strokeOpacity={dimmed ? 0.25 : isEdgeHighlighted ? 0.95 : 0.85}
                      initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.75,
                        delay: (idx % 6) * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  );
                })}
              </svg>

              {/* 20 interactive node pills */}
              {TECH_NODES.map((node) => {
                const pos = getPos(node.column, node.row);
                const isSelected = activeNodeId === node.id;
                const isConnected = connectedIds.has(node.id);
                const dimmed = activeNodeId !== null && !isConnected;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    onFocus={() => setActiveNodeId(node.id)}
                    onClick={() =>
                      setActiveNodeId((prev) => (prev === node.id ? null : node.id))
                    }
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                    }}
                    className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'scale-[1.06] border-[#2F4BFF] bg-[#2F4BFF] text-white product-shadow'
                        : isConnected && activeNodeId !== null
                          ? 'border-[#2F4BFF]/50 bg-[#2F4BFF]/[0.06] text-[#0B0D12]'
                          : 'border-[#E4E4DD] bg-[#FAFAF7] text-[#0B0D12] hover:border-[#2F4BFF]'
                    } ${dimmed ? 'opacity-35' : 'opacity-100'}`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-[9.5px] font-semibold ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-white text-[#2F4BFF] border border-[#E4E4DD]'
                      }`}
                    >
                      {node.shortIcon}
                    </span>
                    <span className="whitespace-nowrap text-xs font-medium">{node.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile (< md) Clean 2-Column Tappable Grid */}
          <div className="grid grid-cols-2 gap-2 md:hidden">
            {TECH_NODES.map((node) => {
              const isSelected = activeNodeId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() =>
                    setActiveNodeId((prev) => (prev === node.id ? null : node.id))
                  }
                  className={`flex items-center gap-2 rounded-lg border px-2.5 py-2.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#2F4BFF] bg-[#2F4BFF] text-white'
                      : 'border-[#E4E4DD] bg-[#FAFAF7] text-[#0B0D12]'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded font-mono text-[9.5px] font-semibold ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'border border-[#E4E4DD] bg-white text-[#2F4BFF]'
                    }`}
                  >
                    {node.shortIcon}
                  </span>
                  <span className="truncate text-xs font-medium">{node.label}</span>
                </button>
              );
            })}
          </div>

          {/* Linked Projects Cross-Highlight Strip */}
          <div className="mt-6 border-t border-[#E4E4DD] pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#687080]">
                {activeNode
                  ? activeNode.projectIds.length > 0
                    ? `Projects using ${activeNode.label}`
                    : `${activeNode.label} — Core toolkit / active focus`
                  : 'Select or hover a node to inspect project usage'}
              </p>
              {activeNodeId && (
                <button
                  type="button"
                  onClick={() => setActiveNodeId(null)}
                  className="font-mono text-[10px] uppercase tracking-wider text-[#2F4BFF] hover:underline cursor-pointer"
                >
                  Clear selection
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PROJECTS.map((project) => {
                const isUsed = usedProjectIds.has(project.id);
                const hasSelection = activeNode !== null;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onNavigate(`project-${project.id}`)}
                    className={`group flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 cursor-pointer ${
                      isUsed
                        ? 'border-[#2F4BFF] bg-[#2F4BFF]/[0.06] text-[#0B0D12]'
                        : hasSelection
                          ? 'border-[#E4E4DD] bg-[#FAFAF7] opacity-40'
                          : 'border-[#E4E4DD] bg-[#FAFAF7] hover:border-[#0B0D12]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#687080]">
                        {project.number} · {isUsed ? 'Used here' : project.duration}
                      </p>
                      <p className="truncate font-display text-sm font-semibold text-[#0B0D12]">
                        {project.title}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className={`shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isUsed ? 'text-[#2F4BFF]' : 'text-[#687080]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Daily tools bar */}
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E4E4DD] pt-4">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#687080]">
              Daily Tools:
            </span>
            {EXTRA_TOOLS.map((tool) => (
              <span
                key={tool}
                className="rounded border border-[#E4E4DD] bg-[#FAFAF7] px-2.5 py-1 font-mono text-[10.5px] text-[#424856]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef, useEffect, useCallback, useState } from "react";
import { graphViews, accounts, flowInfo, type GraphNode } from "@/data/fraudData";

interface Particle {
  x: number; y: number;
  tx: number; ty: number;
  t: number;
  color: string;
  speed: number;
}

interface GraphCanvasProps {
  currentView: string;
  onSetView: (view: string) => void;
  onSelectAccount: (index: number) => void;
  onToast: (msg: string) => void;
}

const GraphCanvas = ({ currentView, onSetView, onSelectAccount, onToast }: GraphCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const timeRef = useRef(0);
  const hoveredNodeRef = useRef<GraphNode | null>(null);
  const selectedNodeRef = useRef<GraphNode | null>(null);
  const animRef = useRef<number>(0);

  const [tooltip, setTooltip] = useState<{ visible: boolean; x: number; y: number; node: GraphNode | null }>({ visible: false, x: 0, y: 0, node: null });

  const flow = flowInfo[currentView];

  const getNodePos = useCallback((node: GraphNode, canvas: HTMLCanvasElement) => {
    const pad = 80;
    return {
      x: pad + node.x * (canvas.width - pad * 2),
      y: 60 + node.y * (canvas.height - 120),
    };
  }, []);

  const renderGraph = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const view = graphViews[currentView];
    timeRef.current++;
    const time = timeRef.current;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const grad = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, canvas.width * 0.7);
    grad.addColorStop(0, "rgba(0,60,120,0.06)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Edges
    view.edges.forEach((edge) => {
      const a = getNodePos(view.nodes[edge.from], canvas);
      const b = getNodePos(view.nodes[edge.to], canvas);

      if (edge.fraud) {
        ctx.save();
        ctx.strokeStyle = edge.isReturn ? "rgba(255,184,0,0.5)" : "rgba(255,45,85,0.45)";
        ctx.lineWidth = edge.isReturn ? 2 : 1.5;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = -(time * 0.6);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.restore();

        if (time % 18 === 0 && Math.random() > 0.5) {
          particlesRef.current.push({
            x: a.x, y: a.y, tx: b.x, ty: b.y, t: 0,
            color: edge.isReturn ? "#FFB800" : "#FF2D55",
            speed: 0.008 + Math.random() * 0.006,
          });
        }

        if (edge.amount) {
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          ctx.save();
          ctx.fillStyle = "rgba(10,17,32,0.85)";
          ctx.fillRect(mx - 18, my - 9, 36, 16);
          ctx.font = "9px Share Tech Mono";
          ctx.fillStyle = edge.isReturn ? "#FFB800" : "#FF4466";
          ctx.textAlign = "center";
          ctx.fillText(edge.amount, mx, my + 3);
          ctx.restore();
        }
      } else {
        ctx.save();
        ctx.strokeStyle = "rgba(74,96,128,0.3)";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 8]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.restore();
      }
    });

    // Particles
    particlesRef.current = particlesRef.current.filter((p) => {
      p.t = Math.min(1, p.t + p.speed);
      p.x = p.x + (p.tx - p.x) * p.speed * 4;
      p.y = p.y + (p.ty - p.y) * p.speed * 4;
      if (p.t < 1) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      return p.t < 1;
    });

    // Nodes
    const hovered = hoveredNodeRef.current;
    const selected = selectedNodeRef.current;
    view.nodes.forEach((node) => {
      const { x, y } = getNodePos(node, canvas);
      const isHovered = hovered === node;
      const isSelected = selected === node;
      const r = node.r + (isHovered ? 4 : 0);

      if (node.glow || node.isShell) {
        const pulse = Math.sin(time * 0.05) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(x, y, r + 18 * pulse, 0, Math.PI * 2);
        const glowGrad = ctx.createRadialGradient(x, y, r, x, y, r + 20);
        glowGrad.addColorStop(0, node.color + "40");
        glowGrad.addColorStop(1, "transparent");
        ctx.fillStyle = glowGrad;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      const nodeGrad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
      nodeGrad.addColorStop(0, node.color + "80");
      nodeGrad.addColorStop(1, node.color + "20");
      ctx.fillStyle = nodeGrad;
      ctx.fill();

      ctx.strokeStyle = isSelected ? "#FFFFFF" : isHovered ? node.color + "FF" : node.color + "AA";
      ctx.lineWidth = isSelected ? 2.5 : isHovered ? 2 : 1.5;
      if (node.isShell) ctx.setLineDash([5, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      if (node.isShell) {
        ctx.font = `${r * 0.8}px Arial`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = node.color;
        ctx.fillText("⚠", x, y);
      }

      const lines = node.label.split("\n");
      ctx.font = "10px Exo 2";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillStyle = node.color;
      ctx.shadowColor = node.color;
      ctx.shadowBlur = 6;
      ctx.fillText(lines[0], x, y + r + 6);
      ctx.shadowBlur = 0;
      if (lines[1]) {
        ctx.font = "9px Share Tech Mono";
        ctx.fillStyle = "rgba(200,216,238,0.7)";
        ctx.fillText(lines[1], x, y + r + 20);
      }
    });

    animRef.current = requestAnimationFrame(renderGraph);
  }, [currentView, getNodePos]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    particlesRef.current = [];
    animRef.current = requestAnimationFrame(renderGraph);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [renderGraph]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    const view = graphViews[currentView];
    hoveredNodeRef.current = null;

    for (const node of view.nodes) {
      const pos = getNodePos(node, canvas);
      const dist = Math.hypot(mx - pos.x, my - pos.y);
      if (dist < node.r + 8) {
        hoveredNodeRef.current = node;
        setTooltip({ visible: true, x: e.clientX + 14, y: e.clientY - 20, node });
        canvas.style.cursor = "pointer";
        return;
      }
    }
    setTooltip({ visible: false, x: 0, y: 0, node: null });
    canvas.style.cursor = "default";
  };

  const handleClick = () => {
    const node = hoveredNodeRef.current;
    if (node) {
      selectedNodeRef.current = node;
      const idx = accounts.findIndex((a) => a.id === node.id);
      if (idx >= 0) onSelectAccount(idx);
      onToast(`Selected: ${node.id}`);
    }
  };

  const views = ["ring", "layering", "dormant"];
  const viewLabels: Record<string, string> = { ring: "FRAUD RING", layering: "LAYERING", dormant: "DORMANT" };

  const tooltipNode = tooltip.node;
  const tooltipAcct = tooltipNode ? accounts.find((a) => a.id === tooltipNode.id) : null;

  return (
    <div className="relative overflow-hidden" style={{ background: "#060C18" }}>
      {/* Toolbar */}
      <div className="absolute top-[14px] left-[14px] right-[14px] flex items-center justify-between z-10">
        <div className="font-mono text-[11px] text-ft-cyan tracking-[2px]">FUND FLOW GRAPH  •  REAL-TIME</div>
        <div className="flex gap-2">
          {views.map((v) => (
            <button key={v} onClick={() => onSetView(v)}
              className="font-mono text-[10px] tracking-[1px] px-3 py-[5px] rounded-sm cursor-pointer transition-all duration-200"
              style={{
                background: currentView === v ? "rgba(0,229,255,0.25)" : "rgba(0,229,255,0.08)",
                border: currentView === v ? "1px solid #00E5FF" : "1px solid rgba(0,229,255,0.25)",
                color: "#00E5FF",
              }}>
              {viewLabels[v]}
            </button>
          ))}
        </div>
      </div>

      <canvas ref={canvasRef} className="w-full h-full block" onMouseMove={handleMouseMove} onClick={handleClick} />

      {/* Path info */}
      <div className="absolute bottom-[14px] left-[14px] right-[14px] flex items-center gap-5 px-4 py-3"
        style={{ background: "rgba(10,17,32,0.92)", border: "1px solid rgba(0,229,255,0.15)", backdropFilter: "blur(8px)" }}>
        <div>
          <div className="font-mono text-[10px] tracking-[1px]" style={{ color: "#4A6080" }}>ACTIVE TRACE</div>
          <div className="font-mono text-[12px] text-ft-cyan">{flow.flow}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] tracking-[1px]" style={{ color: "#4A6080" }}>TOTAL MOVED</div>
          <div className="font-rajdhani text-[18px] font-bold text-ft-red">{flow.amount}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] tracking-[1px]" style={{ color: "#4A6080" }}>DURATION</div>
          <div className="font-mono text-[10px] text-ft-amber">{flow.time}</div>
        </div>
      </div>

      {/* Tooltip */}
      {tooltip.visible && tooltipNode && (
        <div className="fixed z-[150] font-mono text-[11px] min-w-[160px] p-[10px_14px] rounded-[3px] pointer-events-none"
          style={{ left: tooltip.x, top: tooltip.y, background: "rgba(10,17,32,0.97)", border: "1px solid rgba(0,229,255,0.15)" }}>
          <div className="text-ft-cyan text-[12px] mb-1">{tooltipNode.id}</div>
          <div className="flex justify-between gap-4 mb-[2px]" style={{ color: "#4A6080" }}>
            <span>Balance</span>
            <span className="text-white">{tooltipAcct?.balance ?? tooltipNode.label.replace("\n", " ")}</span>
          </div>
          <div className="flex justify-between gap-4 mb-[2px]" style={{ color: "#4A6080" }}>
            <span>Type</span>
            <span className="text-white">{tooltipAcct?.type ?? "Unknown"}</span>
          </div>
          <div className="flex justify-between gap-4 mb-[2px]" style={{ color: "#4A6080" }}>
            <span>Txns Today</span>
            <span className="text-white">{tooltipAcct?.txns ?? "—"}</span>
          </div>
          <div className="mt-[6px] text-[10px]" style={{
            color: tooltipNode.isShell ? "#FF2D55" : tooltipNode.color === "#FFB800" ? "#FFB800" : tooltipNode.color === "#BF5FFF" ? "#BF5FFF" : "#00FF9D"
          }}>
            {tooltipNode.isShell ? "⚠ SHELL / CRITICAL" : tooltipNode.color === "#FFB800" ? "⚡ HIGH RISK" : tooltipNode.color === "#BF5FFF" ? "⚠ MEDIUM RISK" : "✓ NORMAL"}
          </div>
        </div>
      )}
    </div>
  );
};

export default GraphCanvas;

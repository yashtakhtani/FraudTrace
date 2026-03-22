import { useState } from "react";
import { alertsData } from "@/data/fraudData";

interface RightPanelProps {
  onToast: (msg: string) => void;
  onOpenFIU: () => void;
}

const RightPanel = ({ onToast, onOpenFIU }: RightPanelProps) => {
  const [filter, setFilter] = useState("all");
  const tabs = [
    { id: "all", label: "ALL (7)" },
    { id: "critical", label: "CRITICAL" },
    { id: "high", label: "HIGH" },
  ];

  const filtered = filter === "all" ? alertsData : alertsData.filter((a) => a.category === filter);

  return (
    <div className="flex flex-col overflow-hidden" style={{ background: "#0A1120", borderLeft: "1px solid rgba(0,229,255,0.15)" }}>
      <div className="px-4 pt-[14px] pb-[10px] font-mono text-[10px] tracking-[2px] uppercase text-ft-cyan"
        style={{ borderBottom: "1px solid rgba(0,229,255,0.15)" }}>
        FRAUD ALERTS
      </div>

      {/* Tabs */}
      <div className="flex" style={{ borderBottom: "1px solid rgba(0,229,255,0.15)" }}>
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setFilter(tab.id)}
            className="flex-1 py-3 px-2 font-mono text-[9px] tracking-[1px] uppercase text-center cursor-pointer transition-all duration-200"
            style={{
              color: filter === tab.id ? "#00E5FF" : "#4A6080",
              borderBottom: filter === tab.id ? "2px solid #00E5FF" : "2px solid transparent",
              background: "none", border: "none",
              borderBottomWidth: "2px",
              borderBottomStyle: "solid",
              borderBottomColor: filter === tab.id ? "#00E5FF" : "transparent",
            }}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Alerts */}
      <div className="flex-1 overflow-y-auto ft-scrollbar">
        {filtered.map((a, i) => (
          <div key={`${a.acct}-${i}`}
            className="mx-3 my-[10px] rounded-[3px] overflow-hidden cursor-pointer animate-slide-in"
            style={{
              background: "#0D1628",
              border: "1px solid rgba(255,255,255,0.04)",
              animationDelay: `${i * 0.08}s`,
              animationFillMode: "forwards",
            }}
            onClick={() => onToast(`Alert ${a.title} — Score: ${a.score}`)}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(0,229,255,0.2)"; e.currentTarget.style.transform = "translateX(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.04)"; e.currentTarget.style.transform = "translateX(0)"; }}
          >
            <div className="flex items-center gap-2 px-3 pt-[9px] pb-[6px]">
              <div className="font-mono text-[8px] tracking-[1px] px-[7px] py-[2px] rounded-sm font-bold"
                style={{ background: a.lBg, color: a.lColor }}>{a.level}</div>
              <div className="ml-auto font-rajdhani text-[22px] font-extrabold" style={{ color: a.lColor }}>{a.score}</div>
            </div>
            <div className="px-3 pb-[5px] font-rajdhani text-[14px] font-bold text-white">{a.title}</div>
            <div className="px-3 pb-[9px] text-[11px] leading-[1.5]" style={{ color: "#4A6080" }}>{a.detail}</div>
            <div className="flex items-center gap-2 px-3 py-[7px]"
              style={{ background: "rgba(0,0,0,0.2)", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
              <div className="font-mono text-[9px]" style={{ color: a.lColor }}>{a.acct}</div>
              <div className="ml-auto font-mono text-[9px]" style={{ color: "#4A6080" }}>{a.time}</div>
              <button
                className="font-mono text-[9px] tracking-[1px] px-2 py-[3px] rounded-sm cursor-pointer transition-colors duration-200"
                style={{ color: "#00E5FF", background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.2)" }}
                onClick={(e) => { e.stopPropagation(); onToast(`Opening investigation workbench for ${a.acct}`); }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(0,229,255,0.2)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(0,229,255,0.08)"; }}
              >
                INVESTIGATE
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* FIU Panel */}
      <div className="px-[14px] py-3" style={{ borderTop: "1px solid rgba(0,229,255,0.15)", background: "rgba(0,0,0,0.2)" }}>
        <div className="font-mono text-[9px] tracking-[2px] mb-[10px]" style={{ color: "#4A6080" }}>FIU REPORTING</div>
        <button onClick={onOpenFIU}
          className="w-full py-[10px] font-rajdhani text-[14px] font-bold tracking-[2px] uppercase cursor-pointer rounded-[3px] transition-all duration-200 text-ft-red"
          style={{ background: "linear-gradient(90deg, rgba(255,45,85,0.15), rgba(255,45,85,0.08))", border: "1px solid rgba(255,45,85,0.4)" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "linear-gradient(90deg, rgba(255,45,85,0.3), rgba(255,45,85,0.15))"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "linear-gradient(90deg, rgba(255,45,85,0.15), rgba(255,45,85,0.08))"; }}
        >
          ⚑ GENERATE FIU REPORT
        </button>
      </div>
    </div>
  );
};

export default RightPanel;

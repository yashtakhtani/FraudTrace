import { useState } from "react";
import { accounts } from "@/data/fraudData";

interface LeftPanelProps {
  onSelectAccount: (index: number) => void;
  selectedAccount: number;
}

const LeftPanel = ({ onSelectAccount, selectedAccount }: LeftPanelProps) => {
  const riskBars = [
    { label: "Velocity", value: 91, color: "#FF2D55" },
    { label: "Structuring", value: 84, color: "#FFB800" },
    { label: "Layering", value: 78, color: "#FFB800" },
    { label: "Round-trip", value: 95, color: "#FF2D55" },
  ];

  return (
    <div className="flex flex-col overflow-hidden" style={{ background: "#0A1120", borderRight: "1px solid rgba(0,229,255,0.15)" }}>
      <div className="px-4 pt-[14px] pb-[10px] font-mono text-[10px] tracking-[2px] uppercase text-ft-cyan"
        style={{ borderBottom: "1px solid rgba(0,229,255,0.15)" }}>
        NETWORK RISK SCORE
      </div>

      {/* Risk Meter */}
      <div className="p-4" style={{ borderBottom: "1px solid rgba(0,229,255,0.15)" }}>
        <div className="flex items-center gap-[14px] mb-3">
          <div className="relative w-[72px] h-[72px] shrink-0">
            <svg width="72" height="72" viewBox="0 0 72 72" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
              <circle cx="36" cy="36" r="30" fill="none" stroke="#FF2D55" strokeWidth="6"
                strokeDasharray="188.5" strokeDashoffset="47" strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center font-rajdhani text-[26px] font-bold text-ft-red">
              97
            </div>
          </div>
          <div>
            <div className="font-rajdhani text-[20px] font-bold text-ft-red">CRITICAL</div>
            <div className="text-[11px] mt-[2px]" style={{ color: "#4A6080" }}>Shell account ring detected</div>
            <div className="text-[11px] mt-1 text-ft-amber">8 accounts flagged</div>
          </div>
        </div>

        <div className="flex flex-col gap-[7px]">
          {riskBars.map((bar) => (
            <div key={bar.label} className="flex items-center gap-2">
              <div className="text-[10px] w-[80px] shrink-0" style={{ color: "#4A6080" }}>{bar.label}</div>
              <div className="flex-1 h-1 rounded-sm overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                <div className="h-full rounded-sm transition-[width] duration-1000" style={{ width: `${bar.value}%`, background: bar.color }} />
              </div>
              <div className="font-mono text-[10px] w-7 text-right" style={{ color: bar.color }}>{bar.value}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 pt-[14px] pb-[10px] font-mono text-[10px] tracking-[2px] uppercase text-ft-cyan"
        style={{ borderBottom: "1px solid rgba(0,229,255,0.15)" }}>
        FLAGGED ACCOUNTS
      </div>

      {/* Account List */}
      <div className="flex-1 overflow-y-auto ft-scrollbar">
        {accounts.map((a, i) => (
          <div
            key={a.id}
            className="flex items-center gap-[10px] px-4 py-[10px] cursor-pointer transition-colors duration-200"
            style={{
              borderBottom: "1px solid rgba(255,255,255,0.03)",
              background: selectedAccount === i ? "rgba(0,229,255,0.08)" : undefined,
              borderLeft: selectedAccount === i ? "2px solid #00E5FF" : "2px solid transparent",
            }}
            onClick={() => onSelectAccount(i)}
            onMouseEnter={(e) => { if (selectedAccount !== i) e.currentTarget.style.background = "rgba(0,229,255,0.05)"; }}
            onMouseLeave={(e) => { if (selectedAccount !== i) e.currentTarget.style.background = ""; }}
          >
            <div className="w-2 h-2 rounded-full shrink-0" style={{ background: a.riskColor, boxShadow: `0 0 6px ${a.riskColor}66` }} />
            <div className="flex-1">
              <div className="font-mono text-[11px] text-white">{a.id}</div>
              <div className="text-[10px]" style={{ color: "#4A6080" }}>{a.type}</div>
            </div>
            <div>
              <div className="font-mono text-[11px] text-right" style={{ color: a.riskColor }}>{a.amount}</div>
              <div className="text-[9px] font-mono tracking-[1px] text-center mt-[3px] px-[6px] py-[2px] rounded-sm"
                style={{ background: `${a.riskColor}20`, color: a.riskColor }}>
                {a.risk}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeftPanel;

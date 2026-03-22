interface FIUModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string) => void;
}

const FIUModal = ({ isOpen, onClose, onToast }: FIUModalProps) => {
  if (!isOpen) return null;

  const handleGenerate = () => {
    onClose();
    onToast("FIU Report generated — FT-2024-09471.pdf");
  };

  const rows = [
    { key: "Case ID", val: "FT-2024-09471", color: "#00E5FF" },
    { key: "Detection Time", val: new Date().toLocaleString("en-IN"), color: undefined },
    { key: "Fraud Type", val: "Shell Account Ring + Round-Trip", color: "#FF2D55" },
    { key: "Accounts Involved", val: "8 accounts, 3 branches", color: undefined },
    { key: "Total Amount", val: "₹39,40,000", color: "#FF2D55" },
    { key: "Risk Score", val: "97 / 100 (CRITICAL)", color: "#FF2D55" },
  ];

  const patterns = [
    { key: "Round-Tripping", val: "✓ Confirmed — 3 hop cycle", color: "#FF2D55" },
    { key: "Structuring", val: "✓ 12 txns below ₹10L threshold", color: "#FFB800" },
    { key: "Dormant Activation", val: "✓ ACC-7731 inactive 9 months", color: "#FFB800" },
    { key: "Profile Mismatch", val: "✓ Salary ₹32K vs txns ₹39.4L", color: "#FF2D55" },
  ];

  const chain = [
    { label: "ACC-2291", sub: "₹15L origin", style: {} },
    { label: "ACC-4477", sub: "₹12L", style: {} },
    { label: "ACC-8832", sub: "₹11L", style: {} },
    { label: "ACC-7731", sub: "SHELL ⚠", style: { borderColor: "#FF2D55", color: "#FF2D55" } },
    { label: "ACC-2291", sub: "RETURN", style: { borderColor: "#FFB800", color: "#FFB800" } },
  ];
  const arrows = ["→", "→", "→", "↩"];

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center"
      style={{ background: "rgba(6,12,24,0.92)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="animate-modal-in overflow-y-auto rounded" style={{ background: "#0A1120", border: "1px solid rgba(0,229,255,0.15)", width: 500, maxHeight: "80vh" }}>
        {/* Header */}
        <div className="flex items-center justify-between px-[22px] py-[18px]" style={{ borderBottom: "1px solid rgba(0,229,255,0.15)" }}>
          <div className="font-rajdhani text-[20px] font-bold text-white">FIU Evidence Report</div>
          <button onClick={onClose} className="font-mono text-[14px] cursor-pointer bg-transparent border-none transition-colors duration-200"
            style={{ color: "#4A6080" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#FF2D55"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#4A6080"; }}>
            ✕ CLOSE
          </button>
        </div>

        <div className="px-[22px] py-[18px]">
          {/* Case Summary */}
          <div className="mb-[18px]">
            <div className="font-mono text-[9px] tracking-[2px] uppercase text-ft-cyan mb-2">Case Summary</div>
            {rows.map((r) => (
              <div key={r.key} className="flex gap-[10px] mb-[6px] px-3 py-2" style={{ background: "rgba(0,0,0,0.2)", borderLeft: "2px solid rgba(0,229,255,0.15)" }}>
                <div className="text-[11px] w-[120px] shrink-0" style={{ color: "#4A6080" }}>{r.key}</div>
                <div className="font-mono text-[11px]" style={{ color: r.color ?? "white" }}>{r.val}</div>
              </div>
            ))}
          </div>

          {/* Transaction Chain */}
          <div className="mb-[18px]">
            <div className="font-mono text-[9px] tracking-[2px] uppercase text-ft-cyan mb-2">Transaction Chain</div>
            <div className="flex flex-wrap items-center gap-[6px] p-3 rounded-[3px]" style={{ background: "rgba(0,0,0,0.2)" }}>
              {chain.map((hop, i) => (
                <div key={i} className="contents">
                  <div className="font-mono text-[10px] px-[10px] py-[5px] rounded-sm"
                    style={{ background: "#0D1628", border: "1px solid rgba(0,229,255,0.15)", ...hop.style }}>
                    {hop.label}<br />
                    <span className="text-[9px]" style={{ color: hop.style.color ?? "#4A6080" }}>{hop.sub}</span>
                  </div>
                  {i < arrows.length && <span style={{ color: "#4A6080", fontSize: 14 }}>{arrows[i]}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Patterns */}
          <div className="mb-[18px]">
            <div className="font-mono text-[9px] tracking-[2px] uppercase text-ft-cyan mb-2">Detected Patterns</div>
            {patterns.map((p) => (
              <div key={p.key} className="flex gap-[10px] mb-[6px] px-3 py-2" style={{ background: "rgba(0,0,0,0.2)", borderLeft: "2px solid rgba(0,229,255,0.15)" }}>
                <div className="text-[11px] w-[120px] shrink-0" style={{ color: "#4A6080" }}>{p.key}</div>
                <div className="font-mono text-[11px]" style={{ color: p.color }}>{p.val}</div>
              </div>
            ))}
          </div>

          <button onClick={handleGenerate}
            className="w-full py-3 font-rajdhani text-[15px] font-bold tracking-[2px] uppercase cursor-pointer rounded-[3px] transition-all duration-200"
            style={{ background: "linear-gradient(90deg, rgba(0,229,255,0.15), rgba(0,229,255,0.08))", border: "1px solid rgba(0,229,255,0.4)", color: "#00E5FF" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(0,229,255,0.25)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "linear-gradient(90deg, rgba(0,229,255,0.15), rgba(0,229,255,0.08))"; }}>
            ⇓ DOWNLOAD FIU REPORT (PDF)
          </button>
        </div>
      </div>
    </div>
  );
};

export default FIUModal;

import { useEffect, useState } from "react";

const TopBar = () => {
  const [txn, setTxn] = useState("1,284");
  const [amount, setAmount] = useState("₹2.3Cr");

  useEffect(() => {
    const interval = setInterval(() => {
      const val = 1200 + Math.floor(Math.random() * 200);
      setTxn(val.toLocaleString("en-IN"));
      const amounts = ["₹2.1Cr", "₹2.3Cr", "₹2.5Cr", "₹2.7Cr", "₹2.4Cr"];
      setAmount(amounts[Math.floor(Math.random() * amounts.length)]);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[52px] flex items-center justify-between px-5 z-[100]"
      style={{ background: "linear-gradient(90deg, #060C18 0%, #0A1829 50%, #060C18 100%)", borderBottom: "1px solid rgba(0,229,255,0.15)" }}>
      <div>
        <div className="font-rajdhani text-[22px] font-bold tracking-[3px] uppercase text-white">
          Fraud<span className="text-ft-cyan">Trace</span>
        </div>
        <div className="font-mono text-[9px] tracking-[2px] -mt-1" style={{ color: "#4A6080" }}>
          AI FUND FLOW DETECTION SYSTEM
        </div>
      </div>
      <div className="flex gap-[30px]">
        <div className="text-center">
          <div className="font-mono text-[16px] text-ft-cyan">{txn}</div>
          <div className="text-[9px] tracking-[1px] uppercase" style={{ color: "#4A6080" }}>Txns / min</div>
        </div>
        <div className="text-center">
          <div className="font-mono text-[16px] text-ft-red">7</div>
          <div className="text-[9px] tracking-[1px] uppercase" style={{ color: "#4A6080" }}>Active Alerts</div>
        </div>
        <div className="text-center">
          <div className="font-mono text-[16px] text-ft-green">94.2%</div>
          <div className="text-[9px] tracking-[1px] uppercase" style={{ color: "#4A6080" }}>Detection Rate</div>
        </div>
        <div className="text-center">
          <div className="font-mono text-[16px] text-ft-amber">{amount}</div>
          <div className="text-[9px] tracking-[1px] uppercase" style={{ color: "#4A6080" }}>Flagged Today</div>
        </div>
      </div>
      <div className="flex items-center gap-[7px] px-[14px] py-[5px] rounded-[3px] font-mono text-[11px] tracking-[2px] text-ft-green"
        style={{ background: "rgba(0,255,157,0.08)", border: "1px solid rgba(0,255,157,0.3)" }}>
        <div className="w-[7px] h-[7px] rounded-full bg-ft-green animate-pulse-g" />
        LIVE MONITORING
      </div>
    </div>
  );
};

export default TopBar;

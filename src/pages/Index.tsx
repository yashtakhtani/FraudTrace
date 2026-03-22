import { useState, useEffect, useCallback } from "react";
import TopBar from "@/components/TopBar";
import LeftPanel from "@/components/LeftPanel";
import GraphCanvas from "@/components/GraphCanvas";
import RightPanel from "@/components/RightPanel";
import FIUModal from "@/components/FIUModal";

const Index = () => {
  const [selectedAccount, setSelectedAccount] = useState(0);
  const [currentView, setCurrentView] = useState("ring");
  const [fiuOpen, setFiuOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string; visible: boolean }>({ msg: "", visible: false });

  const showToast = useCallback((msg: string) => {
    setToast({ msg, visible: true });
    setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 2500);
  }, []);

  return (
    <>
      {/* Grid background */}
      <div className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: "linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <TopBar />

      {/* Layout */}
      <div className="fixed top-[52px] left-0 right-0 bottom-0 z-[1]"
        style={{ display: "grid", gridTemplateColumns: "260px 1fr 280px" }}>
        <LeftPanel selectedAccount={selectedAccount} onSelectAccount={setSelectedAccount} />
        <GraphCanvas
          currentView={currentView}
          onSetView={setCurrentView}
          onSelectAccount={setSelectedAccount}
          onToast={showToast}
        />
        <RightPanel onToast={showToast} onOpenFIU={() => setFiuOpen(true)} />
      </div>

      <FIUModal isOpen={fiuOpen} onClose={() => setFiuOpen(false)} onToast={showToast} />

      {/* Toast */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 font-mono text-[12px] tracking-[1px] px-6 py-[10px] rounded-[3px] z-[300] pointer-events-none transition-opacity duration-300"
        style={{
          background: "rgba(10,17,32,0.97)",
          border: "1px solid #00E5FF",
          color: "#00E5FF",
          opacity: toast.visible ? 1 : 0,
        }}>
        {toast.msg}
      </div>
    </>
  );
};

export default Index;

import { useEffect } from 'react';
import { useStore } from './store';
import { Topbar } from './components/Layout/Topbar';
import { Sidebar } from './components/Layout/Sidebar';
import { BottomNavigation } from './components/Layout/BottomNavigation';
import { SectionRenderer } from './components/Sections/SectionRenderer';
import { FloatingCalculator } from './components/UI/FloatingCalculator';
import { ComplianceQuiz } from './components/UI/ComplianceQuiz';
import clsx from 'clsx';

function App() {
  const { mode } = useStore();

  // Prevent default scrolling on body in present mode to keep sidebar sticky
  useEffect(() => {
    if (mode === 'present') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [mode]);

  return (
    <div className="flex flex-col min-h-screen relative font-sans text-textDark">
      {/* Persistent Topbar */}
      <Topbar />

      <div className={clsx(
        "flex-1 flex max-w-[1600px] mx-auto w-full",
        mode === 'present' ? "h-[calc(100vh-4rem)]" : "flex-col pb-20"
      )}>
        {/* Left Sidebar (Only in Present Mode) */}
        {mode === 'present' && <Sidebar />}

        {/* Main Content Area */}
        <main className={clsx(
          "flex-1 relative bg-background",
          mode === 'present' ? "overflow-y-auto p-8" : "w-full mx-auto"
        )}>
          {mode === 'explore' && (
            <div className="bg-primary text-white text-center py-8 px-4 border-b border-primaryHover">
              <h1 className="font-display font-black text-3xl md:text-5xl mb-3 tracking-tight">GST Explainer</h1>
              <p className="text-primary/60 font-medium">OIDAR & Startups — 2026</p>
            </div>
          )}

          <div className={clsx(
            "w-full max-w-5xl mx-auto",
            mode === 'explore' && "p-4 md:p-8" // Add padding for mobile/explore
          )}>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 min-h-[600px] p-8 md:p-12 mb-10 overflow-hidden relative">
              <SectionRenderer />
            </div>
          </div>
        </main>
      </div>

      {/* Bottom Navigation (Only in Explore Mode) */}
      {mode === 'explore' && <BottomNavigation />}

      {/* Global UI Overlays */}
      <FloatingCalculator />
      <ComplianceQuiz />
    </div>
  );
}

export default App;

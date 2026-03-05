import { GraduationCap, LayoutDashboard, Calculator } from 'lucide-react';
import { useStore } from '../../store';
import clsx from 'clsx';

export function Topbar() {
    const { mode, setMode, currentSection, toggleCalculator } = useStore();

    return (
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 sticky top-0 z-50 shadow-sm flex-shrink-0">
            <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-xl border border-primary/20">
                    <GraduationCap className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <h1 className="font-display font-bold text-lg leading-tight text-textDark">GST Explainer</h1>
                    <p className="text-xs font-semibold text-textLight uppercase tracking-wider">OIDAR & Startups — 2026</p>
                </div>
            </div>

            <div className="flex items-center gap-6">
                {/* Mode Toggle */}
                <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200 shadow-inner">
                    <button
                        onClick={() => setMode('present')}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all",
                            mode === 'present'
                                ? "bg-white text-primary shadow-sm border border-slate-200"
                                : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
                        )}
                    >
                        <LayoutDashboard className="w-4 h-4" />
                        Present
                    </button>
                    <button
                        onClick={() => setMode('explore')}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all",
                            mode === 'explore'
                                ? "bg-white text-primary shadow-sm border border-slate-200"
                                : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
                        )}
                    >
                        Explore
                    </button>
                </div>

                <div className="h-8 w-px bg-slate-200 hidden md:block"></div>

                <div className="hidden md:flex flex-col items-end">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Progress</span>
                    <span className="text-sm font-bold text-primary">Section {currentSection + 1} of 8</span>
                </div>

                {/* Mobile Calculator Toggle (Mainly for narrow screens if floating pill is hidden) */}
                <button
                    onClick={toggleCalculator}
                    className="md:hidden p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors"
                >
                    <Calculator className="w-5 h-5" />
                </button>
            </div>
        </header>
    );
}

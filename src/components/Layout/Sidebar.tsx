import { useStore } from '../../store';
import { SECTIONS } from '../../data/content';
import { CheckCircle2, Circle } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

export function Sidebar() {
    const { currentSection, setSection, visitedSections, mode, quizUnlocked } = useStore();

    if (mode === 'explore') return null;

    return (
        <aside className="w-72 bg-white border-r border-slate-200 h-[calc(100vh-4rem)] flex-shrink-0 flex flex-col pt-6 z-40 relative">
            <div className="px-6 mb-4">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Curriculum</h2>
                <div className="h-1 w-12 bg-primary rounded-full"></div>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 space-y-1 pb-24 relative">
                {/* Connecting Line */}
                <div className="absolute left-9 top-4 bottom-10 w-px bg-slate-100 -z-10"></div>

                {SECTIONS.map((section, idx) => {
                    const isActive = currentSection === idx;
                    const isVisited = visitedSections.has(idx);

                    return (
                        <button
                            key={idx}
                            onClick={() => setSection(idx)}
                            className={clsx(
                                "w-full flex items-start gap-4 p-3 rounded-xl text-left transition-all relative z-10 group",
                                isActive
                                    ? "bg-primary/5 hover:bg-primary/10"
                                    : "hover:bg-slate-50"
                            )}
                        >
                            <div className="mt-0.5 relative">
                                <div className={clsx(
                                    "absolute -inset-1 rounded-full blur-sm transition-all duration-300",
                                    isActive ? "bg-primary/30 opacity-100" : "opacity-0"
                                )}></div>
                                {isVisited ? (
                                    <CheckCircle2 className={clsx(
                                        "w-5 h-5 relative z-10",
                                        isActive ? "text-primary" : "text-secondary"
                                    )} />
                                ) : (
                                    <Circle className="w-5 h-5 text-slate-300 relative z-10 group-hover:text-slate-400" />
                                )}
                            </div>

                            <div>
                                <div className="text-xs font-bold text-slate-400 mb-0.5">Section {idx + 1}</div>
                                <div className={clsx(
                                    "text-sm font-semibold transition-colors",
                                    isActive ? "text-primary" : isVisited ? "text-slate-700" : "text-slate-500 group-hover:text-textDark"
                                )}>
                                    {section.title}
                                </div>
                            </div>
                        </button>
                    );
                })}

                <div className="mt-8 px-3">
                    <AnimatePresence>
                        {quizUnlocked ? (
                            <motion.button
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="w-full bg-slate-900 text-white font-bold py-3 px-4 rounded-xl shadow-md hover:bg-black transition-colors flex items-center justify-between"
                            >
                                <span>Take Final Quiz</span>
                                <span className="bg-white/20 px-2 py-0.5 rounded text-xs">Unlock →</span>
                            </motion.button>
                        ) : (
                            <div className="w-full border-2 border-dashed border-slate-200 text-slate-400 font-bold py-3 px-4 rounded-xl flex items-center justify-center text-sm opacity-60">
                                Quiz Locked
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </nav>
        </aside>
    );
}

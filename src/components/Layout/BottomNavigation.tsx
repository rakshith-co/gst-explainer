import { useStore } from '../../store';
import { SECTIONS } from '../../data/content';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

export function BottomNavigation() {
    const { currentSection, nextSection, prevSection, mode, quizUnlocked } = useStore();

    if (mode === 'present') return null;

    const progressPercentage = ((currentSection + 1) / SECTIONS.length) * 100;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50 pb-safe">
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-slate-100">
                <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                ></div>
            </div>

            <div className="px-4 py-3 flex items-center justify-between max-w-lg mx-auto w-full">
                <button
                    onClick={prevSection}
                    disabled={currentSection === 0}
                    className="p-3 text-slate-500 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 rounded-xl transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>

                <div className="flex-1 text-center font-bold text-sm text-slate-800 px-4 whitespace-nowrap overflow-hidden text-ellipsis">
                    {SECTIONS[currentSection].title}
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={nextSection}
                        disabled={currentSection === SECTIONS.length - 1}
                        className={clsx(
                            "py-2.5 px-4 rounded-xl flex items-center gap-1.5 font-bold text-sm transition-all",
                            currentSection === SECTIONS.length - 1
                                ? "bg-slate-100 text-slate-400"
                                : "bg-primary text-white shadow-sm hover:bg-primaryHover"
                        )}
                    >
                        Next <ChevronRight className="w-4 h-4 ml-0.5" />
                    </button>

                    <AnimatePresence>
                        {quizUnlocked && currentSection === SECTIONS.length - 1 && (
                            <motion.button
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-textDark text-white font-bold py-2.5 px-4 rounded-xl shadow-md absolute right-4 whitespace-nowrap"
                            >
                                Final Quiz →
                            </motion.button>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

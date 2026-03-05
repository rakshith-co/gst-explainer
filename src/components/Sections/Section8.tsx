import { useState } from 'react';
import { CHECKLIST_ITEMS } from '../../data/content';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, AlertTriangle, FileCheck, Info } from 'lucide-react';
import clsx from 'clsx';
import { useStore } from '../../store';

export function Section8() {
    const { setQuizUnlocked } = useStore();
    const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
    const [showWarning, setShowWarning] = useState<string | null>(null);

    const toggleItem = (id: string) => {
        const newChecked = new Set(checkedItems);
        if (newChecked.has(id)) {
            newChecked.delete(id);
        } else {
            newChecked.add(id);
        }
        setCheckedItems(newChecked);

        // Unlock Final Quiz if 100% checked
        if (newChecked.size === CHECKLIST_ITEMS.length) {
            setQuizUnlocked(true);
        } else {
            setQuizUnlocked(false);
        }
    };

    const progressPercentage = Math.round((checkedItems.size / CHECKLIST_ITEMS.length) * 100);

    return (
        <div className="flex flex-col xl:flex-row gap-8 h-full">

            {/* The Interactive Checklist */}
            <div className="flex-[3] flex flex-col gap-6">
                <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col">

                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-slate-100 pb-6">
                        <div>
                            <h3 className="font-display font-bold text-2xl text-textDark flex items-center gap-2">
                                <FileCheck className="w-6 h-6 text-primary" />
                                Continuous Compliance Checklist
                            </h3>
                            <p className="text-sm text-slate-500 mt-1">Select items to mark them as integrated in your workflows.</p>
                        </div>

                        {/* Progress Indicator */}
                        <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200 min-w-48">
                            <div className="font-display font-black text-3xl text-primary">{progressPercentage}%</div>
                            <div className="flex-1">
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Audit Score</div>
                                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                                    <motion.div
                                        className="h-full bg-primary"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progressPercentage}%` }}
                                        transition={{ duration: 0.5, ease: "easeOut" }}
                                    ></motion.div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {CHECKLIST_ITEMS.map((item, idx) => {
                            const isChecked = checkedItems.has(item.id);
                            const isWarningVisible = showWarning === item.id;

                            return (
                                <div
                                    key={item.id}
                                    className={clsx(
                                        "rounded-xl border transition-all overflow-hidden",
                                        isChecked ? "bg-primary/5 border-primary/20 shadow-sm" : "bg-white border-slate-200 hover:border-slate-300"
                                    )}
                                >
                                    <div className="flex items-center p-3 md:p-4 gap-4">
                                        <button
                                            onClick={() => toggleItem(item.id)}
                                            className={clsx(
                                                "w-6 h-6 shrink-0 rounded-md border-2 flex items-center justify-center transition-all",
                                                isChecked ? "bg-primary border-primary text-white" : "border-slate-300 text-transparent hover:border-primary"
                                            )}
                                        >
                                            <Check className="w-4 h-4" />
                                        </button>

                                        <div
                                            className="flex-1 cursor-pointer font-medium text-slate-700 text-sm md:text-base leading-tight select-none"
                                            onClick={() => toggleItem(item.id)}
                                        >
                                            {idx + 1}. {item.label}
                                        </div>

                                        <button
                                            onClick={() => setShowWarning(isWarningVisible ? null : item.id)}
                                            className={clsx(
                                                "p-1.5 rounded-lg shrink-0 transition-colors",
                                                isWarningVisible ? "bg-warning/10 text-warning" : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                                            )}
                                            aria-label="View consequences"
                                        >
                                            <AlertTriangle className="w-5 h-5" />
                                        </button>
                                    </div>

                                    {/* Expandable Warning Drawer */}
                                    <AnimatePresence>
                                        {isWarningVisible && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="bg-warning/5 border-t border-warning/10 px-4 md:px-14 py-3"
                                            >
                                                <div className="flex items-start gap-2">
                                                    <Info className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                                                    <p className="text-sm text-slate-700 leading-relaxed">
                                                        <strong className="text-warning mr-1">Consequence:</strong>
                                                        {item.warning}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Context Sidebar */}
            <div className="flex-[2] flex flex-col gap-6">

                {progressPercentage === 100 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-gradient-to-br from-primary to-primaryHover text-white p-8 rounded-2xl shadow-lg border border-primary/20 flex flex-col items-center justify-center text-center h-full"
                    >
                        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-6">
                            <Check className="w-10 h-10 text-white" />
                        </div>
                        <h4 className="font-display font-bold text-2xl mb-2">Audit Passed</h4>
                        <p className="text-white/80 text-sm leading-relaxed mb-8">
                            You've reviewed the 10 pillars of continuous compliance. You are ready to take the final knowledge check.
                        </p>

                        <div className="bg-white/10 border border-white/20 rounded-xl p-4 w-full">
                            <span className="text-xs font-bold text-white/50 uppercase tracking-widest block mb-1">Next Step Unlocked</span>
                            <span className="font-bold">Final Compliance Quiz</span>
                        </div>
                    </motion.div>
                ) : (
                    <div className="bg-slate-800 text-white p-8 rounded-2xl shadow-xl border border-slate-700 flex flex-col h-full relative overflow-hidden">
                        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>

                        <div className="mb-auto z-10">
                            <div className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Why Audit?</div>
                            <h4 className="font-display font-bold text-2xl md:text-3xl mb-4 leading-tight">
                                Tax Compliance is not a one-time setup.
                            </h4>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                With API-driven reconciliation, the GST portal matches your GSTR-1, your bank accounts, your PAN data, and your vendors' filings autonomously.
                            </p>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                A single systemic mismatch can lead to automatic registration suspension within 30 days under the new Section 29 rules.
                            </p>
                        </div>

                        <div className="mt-8 bg-black/40 rounded-xl p-5 border border-white/5 z-10 flex gap-4 items-start">
                            <AlertTriangle className="w-5 h-5 text-warning shrink-0" />
                            <p className="text-xs text-slate-300 leading-relaxed">
                                Complete this checklist to unlock the Final Quiz and receive your completion certificate.
                            </p>
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
}

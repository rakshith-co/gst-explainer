import { useState, useMemo } from 'react';
import { useStore } from '../../store';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

export function FloatingCalculator() {
    const { isCalculatorOpen, toggleCalculator } = useStore();

    // Calculator State
    const [revenue, setRevenue] = useState(5000000); // 50L
    const [isDomestic, setIsDomestic] = useState(true);
    const [isB2b, setIsB2b] = useState(false);
    const [isComposition, setIsComposition] = useState(false);

    // Cloud IT Costs for ITC
    const [cloudCosts, setCloudCosts] = useState(500000); // 5L

    const calculation = useMemo(() => {
        let taxLiability = 0;
        let itcAvailable = 0;
        let netPayable = 0;
        let requiresRegistration = false;
        let message = "";

        const threshold = 2000000; // 20L

        if (!isDomestic && revenue > 0) {
            requiresRegistration = true; // Foreign OIDAR triggers at ₹1
            taxLiability = revenue * 0.18;
            itcAvailable = 0; // Foreign OIDAR cannot claim ITC
            message = "Foreign OIDAR triggers registration at ₹1 on B2C. No ITC available. Pay 18% via simplified scheme.";
        } else if (isDomestic) {
            if (isComposition) {
                if (isB2b) {
                    message = "Composition scheme cannot claim or pass on ITC. 6% flat rate applies but is usually bad for B2B.";
                } else {
                    message = "Composition scheme active. Output tax is 6%. No ITC allowed. You bear the tax cost entirely.";
                }
                requiresRegistration = revenue > threshold;
                taxLiability = revenue * 0.06;
                itcAvailable = 0;
            } else {
                requiresRegistration = revenue > threshold;
                taxLiability = revenue * 0.18;
                // Regular scheme can claim ITC on IT infra
                if (requiresRegistration) {
                    itcAvailable = cloudCosts * 0.18;
                }
                message = "Standard 18% rate. You can offset your cloud/SaaS GST against your output liability.";
            }
        }

        netPayable = Math.max(0, taxLiability - itcAvailable);

        return {
            requiresRegistration,
            taxLiability,
            itcAvailable,
            netPayable,
            message
        };

    }, [revenue, isDomestic, isB2b, isComposition, cloudCosts]);

    const formatINR = (val: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.round(val));
    };

    return (
        <AnimatePresence>
            {isCalculatorOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCalculator}
                        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                    ></motion.div>

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden border border-slate-200"
                    >
                        {/* Header */}
                        <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white border-b border-primary/20">
                            <div className="flex items-center gap-3">
                                <div className="bg-primary/20 p-2 rounded-lg">
                                    <Calculator className="w-5 h-5 text-primary" />
                                </div>
                                <h3 className="font-display font-bold text-lg">OIDAR Liability Estimator</h3>
                            </div>
                            <button
                                onClick={toggleCalculator}
                                className="text-slate-400 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-lg"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2">
                            {/* Controls */}
                            <div className="p-6 md:border-r border-slate-200">
                                <div className="space-y-6">

                                    <div>
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-1">Total Annual Revenue</label>
                                        <div className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 font-mono font-bold text-lg text-primary mb-2">
                                            {formatINR(revenue)}
                                        </div>
                                        <input
                                            type="range"
                                            min="0" max="50000000" step="500000" // Up to 5Cr
                                            value={revenue} onChange={(e) => setRevenue(parseInt(e.target.value))}
                                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                                        />
                                    </div>

                                    {!isComposition && isDomestic && (
                                        <div>
                                            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-1">Annual IT/Cloud Expenses (ITC)</label>
                                            <div className="bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 font-mono font-bold text-lg text-secondary mb-2">
                                                {formatINR(cloudCosts)}
                                            </div>
                                            <input
                                                type="range"
                                                min="0" max={revenue} step="100000"
                                                value={cloudCosts} onChange={(e) => setCloudCosts(parseInt(e.target.value))}
                                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-secondary"
                                            />
                                        </div>
                                    )}

                                    <div className="space-y-3 pt-4 border-t border-slate-100">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-bold text-textDark">Foreign Supplier?</span>
                                            <button
                                                onClick={() => { setIsDomestic(false); setIsComposition(false); setIsB2b(false); }}
                                                className={clsx("px-3 py-1 rounded text-xs font-bold transition-colors", !isDomestic ? "bg-primary text-white" : "bg-slate-100 text-slate-500")}
                                            >
                                                Yes (Foreign)
                                            </button>
                                            <button
                                                onClick={() => setIsDomestic(true)}
                                                className={clsx("px-3 py-1 rounded text-xs font-bold transition-colors", isDomestic ? "bg-primary text-white" : "bg-slate-100 text-slate-500")}
                                            >
                                                No (Indian)
                                            </button>
                                        </div>

                                        {isDomestic && (
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-bold text-textDark">Composition Scheme?</span>
                                                <button
                                                    onClick={() => setIsComposition(!isComposition)}
                                                    className={clsx("w-12 h-6 rounded-full transition-colors relative", isComposition ? "bg-primary" : "bg-slate-200")}
                                                >
                                                    <div className={clsx("absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform", isComposition ? "translate-x-6" : "")}></div>
                                                </button>
                                            </div>
                                        )}

                                        {isDomestic && isComposition && (
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-bold text-textDark">B2B Customers?</span>
                                                <button
                                                    onClick={() => setIsB2b(!isB2b)}
                                                    className={clsx("w-12 h-6 rounded-full transition-colors relative", isB2b ? "bg-primary" : "bg-slate-200")}
                                                >
                                                    <div className={clsx("absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform", isB2b ? "translate-x-6" : "")}></div>
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                </div>
                            </div>

                            {/* Output */}
                            <div className="bg-slate-50 p-6 flex flex-col justify-between">
                                <div>
                                    <h4 className="font-display font-bold text-lg mb-4 text-textDark">Tax Summary</h4>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                                            <span className="text-sm text-slate-500">Reg. Required?</span>
                                            <span className={clsx("font-bold px-2 py-0.5 rounded text-xs", calculation.requiresRegistration ? "bg-danger/10 text-danger" : "bg-secondary/10 text-secondary")}>
                                                {calculation.requiresRegistration ? 'YES' : 'NO'}
                                            </span>
                                        </div>

                                        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                                            <span className="text-sm text-slate-500">Gross Output Tax</span>
                                            <span className="font-mono font-bold text-textDark">{formatINR(calculation.taxLiability)}</span>
                                        </div>

                                        <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                                            <span className="text-sm text-secondary font-bold">Less: Eligible ITC</span>
                                            <span className="font-mono font-bold text-secondary">-{formatINR(calculation.itcAvailable)}</span>
                                        </div>
                                    </div>

                                    <div className="mt-6 bg-slate-900 text-white rounded-xl p-4 shadow-inner relative overflow-hidden">
                                        <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/30 rounded-full blur-2xl"></div>
                                        <span className="text-[10px] uppercase tracking-widest text-slate-400 block mb-1">Net Cash Payable</span>
                                        <span className={clsx("font-display font-black text-3xl", calculation.netPayable > 0 ? "text-primary text-white" : "text-white")}>
                                            {formatINR(calculation.netPayable)}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 bg-primary/5 border border-primary/20 p-3 rounded-xl text-xs text-primary/80 font-medium leading-relaxed">
                                    {calculation.message}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

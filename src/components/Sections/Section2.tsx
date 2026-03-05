import { useState, useMemo } from 'react';
import { PENALTY_RULES } from '../../data/content';
import { AlertCircle, FileText, ToggleLeft, ToggleRight, Info } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

export function Section2() {
    const [returnType, setReturnType] = useState<'standard' | 'nil'>('standard');
    const [taxDue, setTaxDue] = useState<number>(200000);
    const [daysLate, setDaysLate] = useState<number>(45);
    const [isEvasion, setIsEvasion] = useState<boolean>(false);

    const calculations = useMemo(() => {
        const lateFeeRate = returnType === 'nil' ? PENALTY_RULES.nilReturnLateFeePerDay : PENALTY_RULES.lateFeePerDay;
        const maxLateFeePerReturn = 5000; // Cap
        const rawLateFee = daysLate * lateFeeRate;
        const lateFee = Math.min(rawLateFee, maxLateFeePerReturn);

        const interest = (taxDue * PENALTY_RULES.interestRatePerAnnum * daysLate) / 365;

        const evasionPenalty = isEvasion ? (taxDue * PENALTY_RULES.evasionPenaltyMultiplier) : 0;

        const totalPenalty = lateFee + interest + evasionPenalty;
        const totalLiability = taxDue + totalPenalty;

        return { lateFee, interest, evasionPenalty, totalPenalty, totalLiability };
    }, [returnType, taxDue, daysLate, isEvasion]);

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.round(val));
    };

    return (
        <div className="flex flex-col h-full gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">General States</div>
                    <div className="font-display font-bold text-2xl text-primary">₹20 Lakhs</div>
                    <div className="text-sm font-semibold text-slate-500">Annual turnover threshold</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">North-East States</div>
                    <div className="font-display font-bold text-2xl text-primary">₹10 Lakhs</div>
                    <div className="text-sm font-semibold text-slate-500">Annual turnover threshold</div>
                </div>
            </div>

            {/* Filing Deadlines Timeline */}
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between text-sm overflow-x-auto gap-4">
                <div className="flex items-center gap-2 whitespace-nowrap min-w-max">
                    <FileText className="w-4 h-4 text-slate-400" />
                    <span className="font-bold text-textDark">GSTR-1</span>
                    <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-xs text-slate-600 font-semibold">11th of month</span>
                </div>
                <div className="w-8 h-px bg-slate-200"></div>
                <div className="flex items-center gap-2 whitespace-nowrap min-w-max">
                    <FileText className="w-4 h-4 text-slate-400" />
                    <span className="font-bold text-textDark">GSTR-3B</span>
                    <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-xs text-slate-600 font-semibold">20th of month</span>
                </div>
                <div className="w-8 h-px bg-slate-200"></div>
                <div className="flex items-center gap-2 whitespace-nowrap min-w-max">
                    <FileText className="w-4 h-4 text-slate-400" />
                    <span className="font-bold text-textDark">QRMP (Quarterly)</span>
                    <span className="bg-white border border-slate-200 px-2 py-0.5 rounded text-xs text-slate-600 font-semibold">If eligible</span>
                </div>
            </div>

            {/* Penalty Simulator Area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

                {/* Controls */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col gap-6">
                    <div>
                        <h3 className="font-display font-bold text-lg text-textDark mb-1">Penalty Simulator</h3>
                        <p className="text-sm text-textLight">Adjust the sliders to see how quickly costs compound.</p>
                    </div>

                    {/* Return Type Toggle */}
                    <div className="flex items-center justify-between bg-slate-50 p-2 rounded-xl border border-slate-200">
                        <button
                            onClick={() => setReturnType('standard')}
                            className={clsx("flex-1 py-1.5 px-3 rounded-lg text-sm font-bold transition-all", returnType === 'standard' ? "bg-white text-primary shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-700")}
                        >
                            GSTR-3B
                        </button>
                        <button
                            onClick={() => setReturnType('nil')}
                            className={clsx("flex-1 py-1.5 px-3 rounded-lg text-sm font-bold transition-all", returnType === 'nil' ? "bg-white text-primary shadow-sm border border-slate-200" : "text-slate-500 hover:text-slate-700")}
                        >
                            Nil Return
                        </button>
                    </div>

                    {/* Tax Due Slider */}
                    {returnType === 'standard' && (
                        <div>
                            <div className="flex justify-between items-end mb-2">
                                <label className="text-sm font-bold text-textDark">Tax Amount Due</label>
                                <span className="font-bold text-primary">{formatCurrency(taxDue)}</span>
                            </div>
                            <input
                                type="range"
                                min="0" max="1000000" step="10000"
                                value={taxDue} onChange={(e) => setTaxDue(parseInt(e.target.value))}
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                            />
                        </div>
                    )}

                    {/* Days Late Slider */}
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <label className="text-sm font-bold text-textDark">Days Late</label>
                            <span className="font-bold text-warning">{daysLate} days</span>
                        </div>
                        <input
                            type="range"
                            min="1" max="180" step="1"
                            value={daysLate} onChange={(e) => setDaysLate(parseInt(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-warning"
                        />
                    </div>

                    {/* Evasion Toggle */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <div>
                            <label className="text-sm font-bold text-textDark">Deliberate Evasion?</label>
                            <p className="text-xs text-textLight mt-0.5">Triggers up to 100% penalty</p>
                        </div>
                        <button onClick={() => setIsEvasion(!isEvasion)} className={clsx("transition-colors", isEvasion ? "text-danger" : "text-slate-300 pointer-events-auto")}>
                            {isEvasion ? <ToggleRight className="w-10 h-10" /> : <ToggleLeft className="w-10 h-10" />}
                        </button>
                    </div>
                </div>

                {/* Live Output Panel */}
                <div className="bg-textDark rounded-2xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>

                    <h3 className="font-bold text-slate-300 text-sm tracking-widest uppercase mb-6">Live Output</h3>

                    <div className="space-y-4 mb-8">
                        {returnType === 'standard' && (
                            <div className="flex justify-between items-end border-b border-slate-600/50 pb-2">
                                <span className="text-slate-400 text-sm">Base Tax Due</span>
                                <span className="font-mono">{formatCurrency(taxDue)}</span>
                            </div>
                        )}
                        <div className="flex justify-between items-end border-b border-slate-600/50 pb-2">
                            <span className="text-slate-400 text-sm">Late Fee (₹{returnType === 'nil' ? PENALTY_RULES.nilReturnLateFeePerDay : PENALTY_RULES.lateFeePerDay}/day) {calculations.lateFee >= 5000 && <span className="text-xs text-warning ml-1">(Capped)</span>}</span>
                            <span className="font-mono text-warning">+{formatCurrency(calculations.lateFee)}</span>
                        </div>
                        {returnType === 'standard' && (
                            <div className="flex justify-between items-end border-b border-slate-600/50 pb-2">
                                <span className="text-slate-400 text-sm">Interest (18% p.a.)</span>
                                <span className="font-mono text-warning">+{formatCurrency(calculations.interest)}</span>
                            </div>
                        )}
                        {isEvasion && returnType === 'standard' && (
                            <div className="flex justify-between items-end border-b border-danger/50 pb-2">
                                <span className="text-danger font-bold text-sm">Evasion Penalty (100%)</span>
                                <span className="font-mono text-danger font-bold">+{formatCurrency(calculations.evasionPenalty)}</span>
                            </div>
                        )}
                    </div>

                    <div className="bg-black/20 rounded-xl p-4 border border-white/10 relative z-10">
                        <div className="text-xs text-slate-400 uppercase tracking-widest mb-1">Total Liability</div>
                        <motion.div
                            key={calculations.totalLiability} // Remount specifically for animation trigger
                            initial={{ scale: 0.95, opacity: 0.8 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className={clsx("font-display font-black text-4xl md:text-5xl tracking-tight", isEvasion ? "text-danger" : "text-white")}
                        >
                            {formatCurrency(calculations.totalLiability)}
                        </motion.div>

                        <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                            Filing {returnType === 'nil' ? 'a Nil Return' : 'GSTR-3B'} <strong className="text-white">{daysLate} days late</strong> {returnType === 'standard' ? `on ₹${(taxDue / 100000).toFixed(1)}L tax` : ''}
                            costs you <strong className="text-warning">{formatCurrency(calculations.totalPenalty)} extra</strong> in penalties{returnType === 'standard' ? ' and interest' : ''}.
                        </p>
                    </div>
                </div>
            </div>

            {/* 2026 Update Banner */}
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex gap-4 items-start mt-4">
                <div className="bg-primary flex items-center justify-center p-2 rounded-lg shrink-0">
                    <AlertCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                    <h4 className="font-bold text-primary text-sm mb-1">From January 1, 2026 — Automatic AATO Validation</h4>
                    <p className="text-xs md:text-sm text-primary/80 leading-relaxed">
                        The GST portal will automerge and block registration if your declared Annual Aggregate Turnover (AATO) doesn't match PAN-linked data. Reconcile early to avoid auto-suspension.
                    </p>
                </div>
            </div>
        </div>
    );
}

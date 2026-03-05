import { useState, useMemo } from 'react';
import { RATE_GAME_CARDS } from '../../data/content';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, TrendingDown, Percent } from 'lucide-react';
import clsx from 'clsx';

export function Section7() {
    const [currentCardIdx, setCurrentCardIdx] = useState(0);
    const [answers, setAnswers] = useState<Record<string, number>>({});

    // Calculator state
    const [revenue, setRevenue] = useState(10000000); // 1 Crore
    const [marginPercent, setMarginPercent] = useState(15);

    const isGameComplete = Object.keys(answers).length === RATE_GAME_CARDS.length;

    const currentCard = RATE_GAME_CARDS[currentCardIdx];

    const handleAnswer = (rate: number) => {
        const updatedAnswers = { ...answers, [currentCard.id]: rate };
        setAnswers(updatedAnswers);

        if (currentCardIdx < RATE_GAME_CARDS.length - 1) {
            setCurrentCardIdx(prev => prev + 1);
        }
    };

    const score = Object.keys(answers).filter(id => {
        const card = RATE_GAME_CARDS.find(c => c.id === id);
        return card?.rate === answers[id];
    }).length;

    const calcImpact = useMemo(() => {
        const grossMargin = revenue * (marginPercent / 100);

        // At 18% (Old / Other digital)
        const tax18 = revenue * 0.18;
        const netMargin18 = grossMargin - tax18; // Overly simplistic for illustration

        // At 28% (Real Money Gaming)
        const tax28 = revenue * 0.28;
        const netMargin28 = grossMargin - tax28;

        const taxDifference = tax28 - tax18;

        return { tax18, netMargin18, tax28, netMargin28, taxDifference };
    }, [revenue, marginPercent]);

    const formatCurrencyCompact = (val: number) => {
        return new Intl.NumberFormat('en-IN', { notation: "compact", compactDisplay: "short", maximumFractionDigits: 1 }).format(val);
    };

    return (
        <div className="flex flex-col xl:flex-row gap-8 h-full">

            {/* The 28% Impact Calculator */}
            <div className="flex-1 flex flex-col gap-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col gap-6">
                    <div>
                        <h3 className="font-display font-bold text-xl text-textDark flex items-center gap-2">
                            <TrendingDown className="w-5 h-5 text-danger" />
                            Business Model Impact Model
                        </h3>
                        <p className="text-sm text-textLight mt-1">See how a 10% rate jump destroys thin-margin platforms.</p>
                    </div>

                    <div className="space-y-6">
                        {/* Sliders */}
                        <div>
                            <div className="flex justify-between items-end mb-2">
                                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Monthly Entry Revenue</label>
                                <span className="font-bold text-textDark bg-slate-100 px-2 py-1 rounded">₹{formatCurrencyCompact(revenue)}</span>
                            </div>
                            <input
                                type="range"
                                min="100000" max="100000000" step="100000"
                                value={revenue} onChange={(e) => setRevenue(parseInt(e.target.value))}
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-textDark"
                            />
                        </div>
                        <div>
                            <div className="flex justify-between items-end mb-2">
                                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Platform Gross Margin</label>
                                <span className="font-bold text-textDark bg-slate-100 px-2 py-1 rounded">{marginPercent}%</span>
                            </div>
                            <input
                                type="range"
                                min="5" max="40" step="1"
                                value={marginPercent} onChange={(e) => setMarginPercent(parseInt(e.target.value))}
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-textDark"
                            />
                        </div>
                    </div>

                    {/* Results Panel */}
                    <div className="grid grid-cols-2 gap-4 mt-2">
                        <div className="bg-secondary/10 border border-secondary/20 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                            <span className="text-xs font-bold text-secondary uppercase tracking-widest mb-2 border-b border-secondary/20 pb-1 px-4">At 18% GST</span>
                            <span className="font-display font-bold text-2xl text-secondary">
                                ₹{formatCurrencyCompact(calcImpact.netMargin18)}
                            </span>
                            <span className="text-[10px] text-slate-500 mt-1 uppercase">Post-tax Margin</span>
                        </div>
                        <div className="bg-danger/10 border border-danger/20 p-4 rounded-xl flex flex-col items-center justify-center text-center">
                            <span className="text-xs font-bold text-danger uppercase tracking-widest mb-2 border-b border-danger/20 pb-1 px-4">At 28% GST</span>
                            <span className="font-display font-bold text-2xl text-danger">
                                ₹{formatCurrencyCompact(calcImpact.netMargin28)}
                            </span>
                            <span className="text-[10px] text-slate-500 mt-1 uppercase">Post-tax Margin</span>
                        </div>
                    </div>

                    <div className="bg-slate-800 text-white p-4 rounded-xl text-center text-sm">
                        The 28% rate costs this business <strong className="text-warning">₹{formatCurrencyCompact(calcImpact.taxDifference)}</strong> extra in tax, completely wiping out profitability at thin margins.
                    </div>
                </div>
            </div>

            {/* Rate Classification Game */}
            <div className="flex-1 bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col items-center justify-center min-h-[400px] relative">
                {!isGameComplete ? (
                    <>
                        <div className="text-center mb-8 w-full">
                            <h3 className="font-display font-bold text-2xl text-textDark flex items-center justify-center gap-2">
                                <Target className="w-6 h-6 text-primary" /> Rate Target Game
                            </h3>
                            <div className="mt-4 flex gap-1 justify-center">
                                {RATE_GAME_CARDS.map((_, idx) => (
                                    <div key={idx} className={clsx(
                                        "w-8 h-1.5 rounded-full transition-colors",
                                        idx < currentCardIdx ? "bg-primary" : idx === currentCardIdx ? "bg-primary/50 animate-pulse" : "bg-slate-200"
                                    )}></div>
                                ))}
                            </div>
                        </div>

                        <div className="w-full max-w-sm relative h-40">
                            <AnimatePresence mode="popLayout">
                                {RATE_GAME_CARDS.map((card, idx) => {
                                    if (idx !== currentCardIdx) return null;
                                    return (
                                        <motion.div
                                            key={card.id}
                                            initial={{ x: 50, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            exit={{ x: -50, opacity: 0 }}
                                            className="absolute inset-0 bg-white border border-slate-200 shadow-md rounded-2xl p-6 flex items-center justify-center text-center z-10"
                                        >
                                            <h4 className="font-bold text-xl text-textDark leading-snug">{card.name}</h4>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        <div className="flex gap-4 mt-8 w-full max-w-sm">
                            <button
                                onClick={() => handleAnswer(18)}
                                className="flex-1 py-4 bg-white border-2 border-slate-200 rounded-xl hover:border-secondary hover:bg-secondary/5 transition-all font-display font-bold text-2xl text-slate-700 shadow-sm"
                            >
                                18%
                            </button>
                            <button
                                onClick={() => handleAnswer(28)}
                                className="flex-1 py-4 bg-white border-2 border-slate-200 rounded-xl hover:border-danger hover:bg-danger/5 transition-all font-display font-bold text-2xl text-slate-700 shadow-sm"
                            >
                                28%
                            </button>
                        </div>
                    </>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="w-full h-full flex flex-col"
                    >
                        <div className="text-center mb-6">
                            <div className="inline-block bg-primary text-white font-display font-black text-2xl px-6 py-2 rounded-xl shadow-sm mb-2">
                                Score: {score}/{RATE_GAME_CARDS.length}
                            </div>
                            <h3 className="font-bold text-slate-600">Review the real logic</h3>
                        </div>

                        <div className="flex-1 overflow-y-auto pr-2 space-y-3">
                            {RATE_GAME_CARDS.map(card => {
                                const userAnswer = answers[card.id];
                                const isCorrect = userAnswer === card.rate;

                                return (
                                    <div key={card.id} className={clsx(
                                        "bg-white p-4 rounded-xl border relative flex flex-col gap-2",
                                        isCorrect ? "border-slate-200" : "border-danger/40"
                                    )}>
                                        <div className="flex justify-between items-start gap-4">
                                            <span className="font-bold text-textDark text-sm">{card.name}</span>
                                            <span className={clsx(
                                                "shrink-0 font-display font-bold px-2 py-0.5 rounded text-sm",
                                                card.rate === 28 ? "bg-danger/10 text-danger border border-danger/20" : "bg-slate-100 text-slate-600 border border-slate-200"
                                            )}>
                                                {card.rate}%
                                            </span>
                                        </div>
                                        <p className="text-xs text-textLight border-t border-slate-100 pt-2 leading-relaxed">
                                            {card.reason}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <button
                            onClick={() => { setAnswers({}); setCurrentCardIdx(0); }}
                            className="mt-6 w-full text-sm font-bold text-slate-500 hover:text-slate-800 bg-white border border-slate-200 py-3 rounded-xl transition-colors shadow-sm"
                        >
                            Play Again
                        </button>
                    </motion.div>
                )}
            </div>

        </div>
    );
}

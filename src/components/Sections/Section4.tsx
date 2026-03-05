import { useState } from 'react';
import { DEEP_DIVE_CARDS } from '../../data/content';
import { motion, AnimatePresence } from 'framer-motion';
import { Repeat } from 'lucide-react';

export function Section4() {
    const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());

    const toggleFlip = (id: string) => {
        const newFlipped = new Set(flippedCards);
        if (newFlipped.has(id)) {
            newFlipped.delete(id);
        } else {
            newFlipped.add(id);
        }
        setFlippedCards(newFlipped);
    };

    return (
        <div className="flex flex-col h-full gap-8">

            {/* The 3 Characteristics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {DEEP_DIVE_CARDS.map((card, idx) => {
                    const isFlipped = flippedCards.has(card.id);

                    return (
                        <div
                            key={card.id}
                            className="perspective-1000 w-full h-64 md:h-80 cursor-pointer group"
                            onClick={() => toggleFlip(card.id)}
                        >
                            <motion.div
                                className="w-full h-full relative transform-style-3d transition-all duration-700 ease-in-out"
                                animate={{ rotateY: isFlipped ? 180 : 0 }}
                                transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
                            >
                                {/* Front */}
                                <div className="absolute inset-0 backface-hidden bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col items-center justify-center p-6 text-center group-hover:border-primary/50 group-hover:shadow-md transition-all">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6 font-display font-bold text-xl">
                                        {idx + 1}
                                    </div>
                                    <h3 className="font-display font-bold text-xl text-textDark mb-4">{card.front}</h3>
                                    <div className="mt-auto flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                                        <Repeat className="w-3 h-3" /> Tap to Flip
                                    </div>
                                </div>

                                {/* Back */}
                                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-primary border border-primary text-white rounded-2xl shadow-lg flex flex-col p-6 overflow-y-auto">
                                    <div className="mb-4">
                                        <span className="text-xs font-bold text-primary/40 bg-white px-2 py-0.5 rounded uppercase tracking-widest inline-block mb-2">Example</span>
                                        <p className="font-semibold leading-relaxed text-sm md:text-base">{card.example}</p>
                                    </div>
                                    <div className="mt-auto pt-4 border-t border-white/20">
                                        <span className="text-xs font-bold text-warning uppercase tracking-widest flex items-center gap-1 mb-2">
                                            Test Case
                                        </span>
                                        <p className="text-sm font-medium text-white/90 leading-relaxed">
                                            {card.testCase}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    );
                })}
            </div>

            {/* Visual Flow Diagram Space */}
            <div className="bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-200 flex-1 flex flex-col items-center justify-center relative overflow-hidden mt-4">
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl mix-blend-multiply"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl mix-blend-multiply"></div>

                <div className="relative z-10 w-full max-w-2xl mx-auto">
                    <h4 className="font-display font-bold text-xl text-center text-textDark mb-8">The B2C Money Flow</h4>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 w-full bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative">

                        {/* Flow Arrows Background (CSS simulated) */}
                        <div className="hidden md:block absolute top-1/2 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-slate-200 via-primary to-slate-200 -translate-y-1/2 z-0"></div>

                        <div className="flex flex-col items-center text-center z-10 w-32 shrink-0">
                            <div className="w-16 h-16 bg-white border-2 border-slate-200 rounded-2xl shadow-sm flex items-center justify-center text-2xl mb-3">
                                🇮🇪
                            </div>
                            <span className="text-sm font-bold text-textDark">Foreign Supplier</span>
                            <span className="text-xs text-slate-500">e.g. Netflix Ireland</span>
                        </div>

                        <div className="flex flex-col items-center text-center z-10 md:mt-0 my-4 bg-primary/10 border border-primary/20 px-4 py-2 rounded-xl backdrop-blur-sm">
                            <span className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Delivered Digitally</span>
                            <span className="text-sm font-medium text-slate-600">No physical border crossed</span>
                        </div>

                        <div className="flex flex-col items-center text-center z-10 w-32 shrink-0">
                            <div className="w-16 h-16 bg-white border-2 border-secondary rounded-2xl shadow-sm flex items-center justify-center text-2xl mb-3">
                                🇮🇳
                            </div>
                            <span className="text-sm font-bold text-textDark">Indian Consumer</span>
                            <span className="text-xs font-bold text-secondary bg-secondary/10 px-2 py-0.5 rounded mt-1">Place of Supply</span>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col md:flex-row gap-4">
                        <div className="flex-1 bg-white p-4 rounded-xl border border-slate-200 text-sm">
                            <strong className="text-danger block mb-1">Before OIDAR:</strong>
                            <span className="text-slate-600">Foreign companies collected nothing. Indian companies at a 18% price disadvantage.</span>
                        </div>
                        <div className="flex-1 bg-white p-4 rounded-xl border border-slate-200 text-sm">
                            <strong className="text-secondary block mb-1">After OIDAR:</strong>
                            <span className="text-slate-600">Foreign company (or intermediary) must register and pay 18% on B2C subs.</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

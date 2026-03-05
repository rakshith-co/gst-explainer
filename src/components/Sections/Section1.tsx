import { useState } from 'react';
import { CLASSIFIER_CARDS } from '../../data/content';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, ShieldAlert } from 'lucide-react';
import clsx from 'clsx';

export function Section1() {
    const [cards, setCards] = useState(CLASSIFIER_CARDS);
    const [classified, setClassified] = useState<{ id: string, choice: 'oidar' | 'not_oidar' }[]>([]);

    // Derived state
    const currentCardIdx = classified.length;
    const isComplete = classified.length === CLASSIFIER_CARDS.length;
    const score = classified.filter(c => {
        const card = CLASSIFIER_CARDS.find(dc => dc.id === c.id);
        const isActuallyOidar = card?.correct;
        return (isActuallyOidar && c.choice === 'oidar') || (!isActuallyOidar && c.choice === 'not_oidar');
    }).length;

    const handleClassify = (choice: 'oidar' | 'not_oidar') => {
        if (currentCardIdx >= CLASSIFIER_CARDS.length) return;
        setClassified([...classified, { id: CLASSIFIER_CARDS[currentCardIdx].id, choice }]);
    };

    return (
        <div className="flex flex-col h-full gap-8">
            <div className="bg-white p-6 rounded-xl border border-primary/20 shadow-sm flex flex-col md:flex-row gap-6 md:items-center">
                <div className="flex-1">
                    <h4 className="font-bold text-primary mb-2 flex items-center gap-2">
                        <ShieldAlert className="w-5 h-5 text-warning" />
                        The Regulatory Reason
                    </h4>
                    <p className="text-sm text-textDark leading-relaxed">
                        Why does India tax OIDAR? A Mumbai student paying Netflix (Ireland) ₹649/month was previously untaxed. OIDAR rules ensure the ₹117 GST stays in India — not Dublin. <strong className="text-primary">Place of Supply = where the consumer is.</strong>
                    </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 min-w-48">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 border-b border-slate-200 pb-2">The OIDAR Formula</div>
                    <ul className="space-y-1.5 text-sm font-semibold">
                        <li className="flex items-center gap-2 text-secondary"><Check className="w-4 h-4" /> Delivered via internet</li>
                        <li className="flex items-center gap-2 text-secondary"><Check className="w-4 h-4" /> Automated (low touch)</li>
                        <li className="flex items-center gap-2 text-secondary"><Check className="w-4 h-4" /> Cannot exist without IT</li>
                    </ul>
                </div>
            </div>

            {/* Interactive Classifier Area */}
            <div className="bg-slate-50 rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center min-h-[400px] relative border border-slate-200">
                {!isComplete ? (
                    <>
                        <div className="text-center mb-8">
                            <h3 className="font-bold text-xl text-textDark">Is this OIDAR?</h3>
                            <p className="text-sm text-slate-500">Classify the service using the 3 rules above.</p>
                            <div className="text-xs font-bold bg-white px-3 py-1 rounded-full border border-slate-200 inline-block mt-3 text-primary">
                                {currentCardIdx + 1} / {CLASSIFIER_CARDS.length}
                            </div>
                        </div>

                        <div className="relative w-full max-w-sm h-48 flex items-center justify-center">
                            <AnimatePresence mode="popLayout">
                                {cards.map((card, idx) => {
                                    if (idx !== currentCardIdx) return null;
                                    return (
                                        <motion.div
                                            key={card.id}
                                            initial={{ scale: 0.8, opacity: 0, y: 20 }}
                                            animate={{ scale: 1, opacity: 1, y: 0 }}
                                            exit={{ scale: 0.8, opacity: 0, y: -20, rotate: classified[classified.length - 1]?.choice === 'oidar' ? 15 : -15 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                            className="absolute inset-0 bg-white rounded-2xl shadow-lg border-2 border-slate-200 flex flex-col items-center justify-center p-6 text-center z-10"
                                        >
                                            <div className="text-5xl mb-4 bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center border border-slate-100">{card.logo}</div>
                                            <h4 className="font-display font-bold text-xl text-textDark">{card.name}</h4>
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        <div className="flex gap-4 mt-8 w-full max-w-sm">
                            <button
                                onClick={() => handleClassify('not_oidar')}
                                className="flex-1 py-4 bg-white border-2 border-slate-200 rounded-xl hover:border-textLight hover:bg-slate-50 transition-all font-bold text-slate-600 shadow-sm flex items-center justify-center gap-2"
                            >
                                <X className="w-5 h-5" /> Not OIDAR
                            </button>
                            <button
                                onClick={() => handleClassify('oidar')}
                                className="flex-1 py-4 bg-primary border-2 border-primary rounded-xl hover:bg-primaryHover transition-all font-bold text-white shadow-sm flex items-center justify-center gap-2"
                            >
                                <Check className="w-5 h-5" /> OIDAR
                            </button>
                        </div>
                    </>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="w-full flex flex-col items-center"
                    >
                        <div className="text-center mb-8">
                            <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-4 border border-secondary/20">
                                <span className="font-display font-black text-3xl">{score}/{CLASSIFIER_CARDS.length}</span>
                            </div>
                            <h3 className="font-display font-bold text-2xl text-textDark">Classification Complete</h3>
                            <p className="text-slate-500 mt-1">Here is how the GST portal actually sees them.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                            {CLASSIFIER_CARDS.map(card => {
                                const userChoice = classified.find(c => c.id === card.id)?.choice;
                                const isUserCorrect = (card.correct && userChoice === 'oidar') || (!card.correct && userChoice === 'not_oidar');

                                return (
                                    <div key={card.id} className={clsx(
                                        "bg-white p-4 rounded-xl border flex flex-col gap-2 relative overflow-hidden",
                                        isUserCorrect ? "border-slate-200" : "border-danger/30"
                                    )}>
                                        {!isUserCorrect && <div className="absolute top-0 right-0 w-2 h-full bg-danger"></div>}

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <span className="text-2xl">{card.logo}</span>
                                                <span className="font-bold text-textDark">{card.name}</span>
                                            </div>
                                            <span className={clsx(
                                                "text-xs font-bold px-2 py-1 rounded",
                                                card.correct ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-500"
                                            )}>
                                                {card.correct ? 'OIDAR' : 'NOT OIDAR'}
                                            </span>
                                        </div>
                                        <p className="text-xs text-textLight leading-relaxed pt-2 border-t border-slate-100">
                                            {card.reason}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        <button
                            onClick={() => setClassified([])}
                            className="mt-8 text-sm font-bold text-slate-400 hover:text-slate-600 border border-slate-200 hover:border-slate-300 py-2 px-6 rounded-lg transition-colors"
                        >
                            Try Again
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

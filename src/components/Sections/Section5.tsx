import { useState } from 'react';
import { DEEMED_SUPPLIER_QUIZ } from '../../data/content';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Building2, HelpCircle } from 'lucide-react';
import clsx from 'clsx';

export function Section5() {
    const [currentQuiz, setCurrentQuiz] = useState(0);
    const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

    const activeQuiz = DEEMED_SUPPLIER_QUIZ[currentQuiz];
    const hasAnsweredCurrent = !!quizAnswers[activeQuiz.id];
    const isCurrentCorrect = quizAnswers[activeQuiz.id] === activeQuiz.answer;
    const isQuizComplete = Object.keys(quizAnswers).length === DEEMED_SUPPLIER_QUIZ.length;

    const handleAnswer = (option: string) => {
        if (hasAnsweredCurrent) return;
        setQuizAnswers({ ...quizAnswers, [activeQuiz.id]: option });
    };

    return (
        <div className="flex flex-col xl:flex-row gap-8 h-full">

            {/* Registration Matrix */}
            <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                <div className="bg-slate-50 p-6 border-b border-slate-200">
                    <h3 className="font-display font-bold text-xl text-textDark">Registration Rules Matrix</h3>
                    <p className="text-sm text-slate-500 mt-1">Domestic vs Foreign requirements.</p>
                </div>

                <div className="p-0 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-widest">
                                <th className="p-4 w-1/3">Criteria</th>
                                <th className="p-4 border-l border-slate-200 bg-white w-1/3">
                                    <div className="flex items-center gap-2 text-primary">
                                        <Building2 className="w-4 h-4" /> Domestic OIDAR
                                    </div>
                                </th>
                                <th className="p-4 border-l border-slate-200 bg-slate-50 w-1/3">
                                    <div className="flex items-center gap-2 text-textDark">
                                        <Globe className="w-4 h-4" /> Foreign OIDAR
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            <tr className="border-b border-slate-100">
                                <td className="p-4 font-bold text-slate-700">Threshold</td>
                                <td className="p-4 border-l border-slate-100 bg-white">₹20 Lakhs (₹10L NE)</td>
                                <td className="p-4 border-l border-slate-100 bg-slate-50 font-bold text-danger">No threshold (₹1 of revenue triggers it)</td>
                            </tr>
                            <tr className="border-b border-slate-100">
                                <td className="p-4 font-bold text-slate-700">Form</td>
                                <td className="p-4 border-l border-slate-100 bg-white">Standard GST Reg</td>
                                <td className="p-4 border-l border-slate-100 bg-slate-50">Form GST REG-10 (Simplified)</td>
                            </tr>
                            <tr className="border-b border-slate-100">
                                <td className="p-4 font-bold text-slate-700">Returns</td>
                                <td className="p-4 border-l border-slate-100 bg-white">GSTR-1 + GSTR-3B</td>
                                <td className="p-4 border-l border-slate-100 bg-slate-50">GSTR-5A (by 20th of month)</td>
                            </tr>
                            <tr className="border-b border-slate-100">
                                <td className="p-4 font-bold text-slate-700">Can Claim ITC?</td>
                                <td className="p-4 border-l border-slate-100 bg-white"><span className="text-secondary font-bold">Yes</span> (on Indian purchases)</td>
                                <td className="p-4 border-l border-slate-100 bg-slate-50"><span className="text-danger font-bold">No</span></td>
                            </tr>
                            <tr>
                                <td className="p-4 font-bold text-slate-700">Deemed Supplier Rule</td>
                                <td className="p-4 border-l border-slate-100 bg-white text-slate-500">Not typically applicable</td>
                                <td className="p-4 border-l border-slate-100 bg-warning/10 font-medium text-warning">Intermediary controlling delivery/payment bears the tax liability.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Deemed Supplier Interactive Quiz */}
            <div className="flex-1 bg-slate-50 rounded-2xl border border-slate-200 p-6 md:p-8 flex flex-col relative overflow-hidden">
                <div className="mb-6 flex justify-between items-start">
                    <div>
                        <h3 className="font-display font-bold text-xl text-textDark flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-primary" /> Deemed Supplier Quiz
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">Who is legally responsible for paying the GST?</p>
                    </div>
                    <div className="text-xs font-bold bg-white text-primary border border-slate-200 px-3 py-1 rounded-full">
                        {currentQuiz + 1} / {DEEMED_SUPPLIER_QUIZ.length}
                    </div>
                </div>

                <div className="flex-1 flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeQuiz.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full"
                        >
                            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mb-6 relative">
                                <div className="absolute -top-3 -left-3 w-8 h-8 bg-slate-800 text-white rounded-lg flex items-center justify-center font-display font-bold text-lg shadow-sm">
                                    Q{currentQuiz + 1}
                                </div>
                                <p className="text-lg font-medium text-slate-700 leading-relaxed text-center py-4">
                                    "{activeQuiz.scenario}"
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {activeQuiz.options.map(option => {
                                    const isSelected = quizAnswers[activeQuiz.id] === option;
                                    const isCorrectOpt = activeQuiz.answer === option;

                                    let btnStateClasses = "bg-white border-slate-200 hover:border-primary text-slate-700";

                                    if (hasAnsweredCurrent) {
                                        if (isCorrectOpt) {
                                            btnStateClasses = "bg-secondary text-white border-secondary";
                                        } else if (isSelected && !isCorrectOpt) {
                                            btnStateClasses = "bg-danger text-white border-danger opacity-80";
                                        } else {
                                            btnStateClasses = "bg-white border-slate-200 text-slate-400 opacity-50";
                                        }
                                    }

                                    return (
                                        <button
                                            key={option}
                                            onClick={() => handleAnswer(option)}
                                            disabled={hasAnsweredCurrent}
                                            className={clsx(
                                                "py-4 px-6 rounded-xl border-2 font-bold transition-all text-center",
                                                btnStateClasses
                                            )}
                                        >
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Result Animation */}
                            <AnimatePresence>
                                {hasAnsweredCurrent && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                        animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                                        className={clsx(
                                            "p-5 rounded-xl border",
                                            isCurrentCorrect ? "bg-secondary/10 border-secondary/20" : "bg-danger/10 border-danger/20"
                                        )}
                                    >
                                        <h5 className={clsx("font-bold mb-1", isCurrentCorrect ? "text-secondary" : "text-danger")}>
                                            {isCurrentCorrect ? "Correct!" : "Incorrect."}
                                        </h5>
                                        <p className="text-sm font-medium text-slate-700 leading-relaxed">
                                            {activeQuiz.reason}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {hasAnsweredCurrent && (
                    <div className="mt-8 pt-6 border-t border-slate-200 flex justify-end">
                        {currentQuiz < DEEMED_SUPPLIER_QUIZ.length - 1 ? (
                            <button
                                onClick={() => setCurrentQuiz(prev => prev + 1)}
                                className="bg-primary text-white font-bold py-2.5 px-6 rounded-xl hover:bg-primaryHover transition-colors shadow-sm"
                            >
                                Next Scenario →
                            </button>
                        ) : (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-bold text-slate-500">Quiz Complete</span>
                                <button
                                    onClick={() => { setQuizAnswers({}); setCurrentQuiz(0); }}
                                    className="text-sm font-bold text-primary bg-primary/10 hover:bg-primary/20 py-2 px-4 rounded-lg transition-colors"
                                >
                                    Reset
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

        </div>
    );
}

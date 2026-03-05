import { useState } from 'react';
import { useStore } from '../../store';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Award, ChevronRight, RefreshCw } from 'lucide-react';
import clsx from 'clsx';

const QUIZ_QUESTIONS = [
    {
        q: "What defines an OIDAR service in India?",
        options: ["Delivered physically", "Delivered over internet with minimal human intervention", "Requires a live human consultant"],
        ans: 1
    },
    {
        q: "Which of the following falls under OIDAR?",
        options: ["An online grocery delivery app", "A live 1-on-1 language tutoring session via Zoom", "A self-serve PDF software subscription"],
        ans: 2
    },
    {
        q: "What is the standard GST rate for OIDAR services?",
        options: ["18%", "28%", "6%"],
        ans: 0
    },
    {
        q: "When must a foreign OIDAR supplier register for GST in India?",
        options: ["When B2B revenue exceeds ₹20 Lakhs", "They never have to register", "Immediately on their first ₹1 of B2C sales in India"],
        ans: 2
    },
    {
        q: "What happens if you fail to file GSTR-1?",
        options: ["Nothing, wait for annual return", "₹50 per day late fee and GSTR-3B is blocked", "Only an interest penalty applies"],
        ans: 1
    }
];

export function ComplianceQuiz() {
    const { isQuizOpen, toggleQuiz } = useStore();

    const [currentIdx, setCurrentIdx] = useState(0);
    const [answers, setAnswers] = useState<number[]>([]);
    const [showResults, setShowResults] = useState(false);

    const handleAnswer = (optIdx: number) => {
        const newAnswers = [...answers, optIdx];
        setAnswers(newAnswers);

        if (currentIdx < QUIZ_QUESTIONS.length - 1) {
            setTimeout(() => setCurrentIdx(prev => prev + 1), 300); // Small delay for UX
        } else {
            setTimeout(() => setShowResults(true), 300);
        }
    };

    const resetQuiz = () => {
        setCurrentIdx(0);
        setAnswers([]);
        setShowResults(false);
    };

    const score = answers.reduce((acc, ans, idx) => {
        return acc + (ans === QUIZ_QUESTIONS[idx].ans ? 1 : 0);
    }, 0);

    const passPercentage = (score / QUIZ_QUESTIONS.length) * 100;
    const isPassed = passPercentage >= 80;

    return (
        <AnimatePresence>
            {isQuizOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
                        onClick={toggleQuiz}
                    ></motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="bg-white rounded-3xl shadow-2xl w-full max-w-xl relative z-10 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-primary px-6 py-4 flex items-center justify-between text-white border-b border-primaryHover">
                            <h3 className="font-display font-bold text-lg flex items-center gap-2">
                                <Award className="w-5 h-5" /> Final Knowledge Verification
                            </h3>
                            <button onClick={toggleQuiz} className="text-white/60 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {!showResults ? (
                            <div className="p-8">
                                <div className="mb-6 flex justify-between items-center text-sm font-bold text-slate-400">
                                    <span>Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}</span>
                                    <span>{Math.round((answers.length / QUIZ_QUESTIONS.length) * 100)}% Complete</span>
                                </div>

                                <div className="mb-8">
                                    <h4 className="text-xl md:text-2xl font-display font-bold text-textDark leading-snug">
                                        {QUIZ_QUESTIONS[currentIdx].q}
                                    </h4>
                                </div>

                                <div className="space-y-3">
                                    {QUIZ_QUESTIONS[currentIdx].options.map((opt, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleAnswer(idx)}
                                            className="w-full text-left p-4 rounded-xl border-2 border-slate-200 hover:border-primary hover:bg-primary/5 transition-all text-slate-700 font-medium group flex justify-between items-center"
                                        >
                                            <span>{opt}</span>
                                            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                                {isPassed ? (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", bounce: 0.5 }}
                                    >
                                        <div className="w-24 h-24 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                                            <Award className="w-12 h-12" />
                                        </div>
                                        <h2 className="font-display font-black text-3xl text-textDark mb-2">Certification Earned</h2>
                                        <p className="text-slate-500 mb-6">You passed with a score of {score}/{QUIZ_QUESTIONS.length}.</p>

                                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left w-full mb-8">
                                            <p className="text-sm text-slate-600 leading-relaxed font-medium">
                                                You now understand the <strong className="text-primary">OIDAR classification</strong>, the <strong className="text-secondary">ITC benefit</strong>, the drastic penalties of <strong className="text-warning">late filing</strong>, and the strict new <strong className="text-danger">2026 automated suspension</strong> rules.
                                            </p>
                                        </div>

                                        <button
                                            onClick={toggleQuiz}
                                            className="bg-primary text-white font-bold py-3 px-8 rounded-xl hover:bg-primaryHover transition-colors w-full shadow-sm"
                                        >
                                            Close and Return to App
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    >
                                        <div className="w-24 h-24 bg-danger/10 text-danger rounded-full flex items-center justify-center mx-auto mb-6">
                                            <X className="w-12 h-12" />
                                        </div>
                                        <h2 className="font-display font-black text-3xl text-textDark mb-2">Compliance Failed</h2>
                                        <p className="text-slate-500 mb-6">You scored {score}/{QUIZ_QUESTIONS.length}. You need at least 4/5 to pass.</p>

                                        <p className="text-sm text-slate-600 leading-relaxed mb-8 max-w-sm mx-auto">
                                            Misunderstanding these rules in the real world leads to massive liabilities. Review the sections and try again.
                                        </p>

                                        <button
                                            onClick={resetQuiz}
                                            className="bg-slate-800 text-white font-bold py-3 px-8 rounded-xl hover:bg-slate-900 transition-colors w-full shadow-sm flex items-center justify-center gap-2"
                                        >
                                            <RefreshCw className="w-4 h-4" /> Retake Quiz
                                        </button>
                                    </motion.div>
                                )}
                            </div>
                        )}

                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';

const WIZARD_STEPS = [
    {
        id: 1,
        question: "Is your annual turnover below ₹50L (services) or ₹1.5Cr (goods)?",
        successText: "Proceed to Step 2",
        failureText: "Not eligible. Turnover exceeds composition limits."
    },
    {
        id: 2,
        question: "Do you make inter-state supplies?",
        successText: "Proceed to Step 3",
        failureText: "Not eligible. Composition scheme prohibits inter-state supplies — this excludes most digital/SaaS startups."
    },
    {
        id: 3,
        question: "Do you need to claim Input Tax Credit on your purchases?",
        successText: "Proceed to Step 4",
        failureText: "Not eligible. ITC is not available under composition. If your cloud costs and software tools are significant, this is a deal-breaker."
    },
    {
        id: 4,
        question: "Are you comfortable NOT charging GST on your invoices to customers?",
        successText: "You may be eligible. Rate: 6% for services (3% CGST + 3% SGST), 1% for goods/manufacturing.",
        failureText: "Not suitable. You cannot collect GST from customers under composition."
    }
];

export function Section3() {
    const [currentStep, setCurrentStep] = useState(0);
    const [status, setStatus] = useState<'idle' | 'failed' | 'success'>('idle');
    const [failureReason, setFailureReason] = useState("");

    const handleAnswer = (answer: boolean) => {
        const step = WIZARD_STEPS[currentStep];

        // Logic for success: 
        // Q1: Below turnover? Yes -> Proceed
        // Q2: Inter-state? No -> Proceed
        // Q3: Need ITC? No -> Proceed
        // Q4: Comfortable not charging? Yes -> Success

        const isCorrectPath =
            (currentStep === 0 && answer === true) ||
            (currentStep === 1 && answer === false) ||
            (currentStep === 2 && answer === false) ||
            (currentStep === 3 && answer === true);

        if (!isCorrectPath) {
            setStatus('failed');
            setFailureReason(step.failureText);
            return;
        }

        if (currentStep === WIZARD_STEPS.length - 1) {
            setStatus('success');
        } else {
            setCurrentStep(prev => prev + 1);
        }
    };

    const resetWizard = () => {
        setCurrentStep(0);
        setStatus('idle');
        setFailureReason("");
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8 h-full">

            {/* Eligibility Wizard */}
            <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col items-center justify-center p-8 min-h-[400px] relative">
                <AnimatePresence mode="wait">
                    {status === 'idle' ? (
                        <motion.div
                            key={`step-${currentStep}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="w-full max-w-sm"
                        >
                            <div className="mb-8 text-center">
                                <span className="text-xs font-bold bg-primary/10 text-primary px-3 py-1 rounded-full uppercase tracking-wider">
                                    Step {currentStep + 1} of 4
                                </span>
                                <h3 className="font-display font-bold text-2xl text-textDark mt-6">
                                    {WIZARD_STEPS[currentStep].question}
                                </h3>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => handleAnswer(true)}
                                    className="flex-1 py-4 rounded-xl border-2 border-slate-200 hover:border-primary hover:bg-primary/5 font-bold text-slate-700 transition-all text-lg"
                                >
                                    Yes
                                </button>
                                <button
                                    onClick={() => handleAnswer(false)}
                                    className="flex-1 py-4 rounded-xl border-2 border-slate-200 hover:border-primary hover:bg-primary/5 font-bold text-slate-700 transition-all text-lg"
                                >
                                    No
                                </button>
                            </div>
                        </motion.div>
                    ) : status === 'failed' ? (
                        <motion.div
                            key="failed"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center w-full max-w-sm"
                        >
                            <div className="w-20 h-20 bg-danger/10 text-danger rounded-full flex items-center justify-center mx-auto mb-6">
                                <XCircle className="w-10 h-10" />
                            </div>
                            <h3 className="font-display font-bold text-2xl text-textDark mb-3">Not Eligible</h3>
                            <p className="text-slate-600 leading-relaxed mb-8">{failureReason}</p>

                            <button
                                onClick={resetWizard}
                                className="flex items-center gap-2 mx-auto font-bold text-slate-500 hover:text-textDark transition-colors"
                            >
                                <RotateCcw className="w-4 h-4" /> Start Over
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center w-full max-w-sm"
                        >
                            <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle2 className="w-10 h-10" />
                            </div>
                            <h3 className="font-display font-bold text-2xl text-textDark mb-3">You May Be Eligible</h3>
                            <p className="text-slate-600 leading-relaxed mb-8">
                                However, be aware: paying 6% flat out of pocket without being able to pass it to B2B customers or claim ITC on software/cloud costs is usually a bad deal for digital startups.
                            </p>

                            <button
                                onClick={resetWizard}
                                className="flex items-center gap-2 mx-auto font-bold text-slate-500 hover:text-textDark transition-colors"
                            >
                                <RotateCcw className="w-4 h-4" /> Start Over
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Information Column */}
            <div className="flex-1 flex flex-col gap-6">
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
                    <h4 className="font-display font-bold text-lg mb-4 text-textDark">Composition vs Regular GST</h4>

                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="w-1/3 text-xs font-bold text-slate-400 uppercase">Rate</div>
                            <div className="w-2/3">
                                <div className="text-sm border-b border-slate-200 pb-2 mb-2"><strong className="text-primary font-bold">Comp:</strong> 1% - 6% Fixed</div>
                                <div className="text-sm"><strong className="text-slate-700 font-bold">Reg:</strong> 18% standard</div>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-1/3 text-xs font-bold text-slate-400 uppercase">ITC Claim</div>
                            <div className="w-2/3">
                                <div className="text-sm border-b border-slate-200 pb-2 mb-2"><strong className="text-danger font-bold">Comp:</strong> Not Allowed</div>
                                <div className="text-sm"><strong className="text-secondary font-bold">Reg:</strong> Allowed (Reduces cost)</div>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-1/3 text-xs font-bold text-slate-400 uppercase">Inter-state</div>
                            <div className="w-2/3">
                                <div className="text-sm border-b border-slate-200 pb-2 mb-2"><strong className="text-danger font-bold">Comp:</strong> Prohibited</div>
                                <div className="text-sm"><strong className="text-secondary font-bold">Reg:</strong> Allowed globally</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Target Audience Hint */}
                <div className="bg-white rounded-xl p-5 border-l-4 border-l-warning shadow-sm border border-slate-200 flex gap-4">
                    <AlertTriangle className="w-6 h-6 text-warning shrink-0" />
                    <div>
                        <h5 className="font-bold text-sm text-textDark mb-1">Target Audience Mismatch</h5>
                        <p className="text-xs text-textLight leading-relaxed">
                            Composition is designed for local cafes, salons, and small B2C manufacturing. For any SaaS, EdTech, or digital service relying on offshore servers and national customers, <strong className="text-primary">Regular GST is required</strong>.
                        </p>
                    </div>
                </div>
            </div>

        </div>
    );
}

import { useState } from 'react';
import { RATE_GRID } from '../../data/content';
import { motion } from 'framer-motion';
import { Check, Info, Repeat } from 'lucide-react';
import clsx from 'clsx';

export function Section6() {
    const [flippedTiles, setFlippedTiles] = useState<Set<string>>(new Set());

    const toggleFlip = (id: string) => {
        const newFlipped = new Set(flippedTiles);
        if (newFlipped.has(id)) {
            newFlipped.delete(id);
        } else {
            newFlipped.add(id);
        }
        setFlippedTiles(newFlipped);
    };

    return (
        <div className="flex flex-col h-full gap-8">

            {/* ITC Benefit Highlight */}
            <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-5 flex gap-4 items-start shadow-sm">
                <div className="bg-secondary flex items-center justify-center p-2.5 rounded-xl shrink-0">
                    <Check className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h4 className="font-bold text-secondary text-sm md:text-base mb-1">
                        The Core Startup Benefit: Input Tax Credit (ITC)
                    </h4>
                    <p className="text-xs md:text-sm text-slate-700 leading-relaxed max-w-4xl">
                        Every rupee of GST you pay on AWS, Google Ads, and SaaS tools is recoverable as Input Tax Credit — if you're GST registered and using it for taxable output.
                        A startup paying ₹1L/month on cloud + tools can offset <strong className="text-secondary font-bold">₹18,000/month in ITC.</strong> Over a year: ₹2.16 Lakhs back.
                    </p>
                </div>
            </div>

            {/* Interactive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {RATE_GRID.map((service) => {
                    const isFlipped = flippedTiles.has(service.id);

                    return (
                        <div
                            key={service.id}
                            className="perspective-1000 w-full h-48 cursor-pointer group"
                            onClick={() => toggleFlip(service.id)}
                        >
                            <motion.div
                                className="w-full h-full relative transform-style-3d transition-all duration-700 ease-in-out"
                                animate={{ rotateY: isFlipped ? 180 : 0 }}
                                transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
                            >
                                {/* Front */}
                                <div className="absolute inset-0 backface-hidden bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col p-5 group-hover:border-primary/50 group-hover:shadow-md transition-all">
                                    <div className="flex-1 flex items-center justify-center">
                                        <h4 className="font-bold text-lg text-center text-textDark px-4">{service.name}</h4>
                                    </div>
                                    <div className="mt-auto flex items-center gap-2 justify-center text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                                        <Repeat className="w-3 h-3" /> Tap to Reveal
                                    </div>
                                </div>

                                {/* Back */}
                                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-800 border border-slate-900 text-white rounded-2xl shadow-lg flex flex-col p-5 overflow-y-auto">
                                    <div className="flex items-start justify-between mb-3 border-b border-white/10 pb-3">
                                        <div>
                                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">SAC Code</div>
                                            <div className="font-mono text-lg text-slate-200">{service.sac}</div>
                                        </div>

                                        <div className="flex flex-col items-end gap-2">
                                            <span className="font-display font-black text-2xl text-secondary bg-secondary/20 px-3 py-0.5 rounded-lg border border-secondary/30">
                                                {service.rate}%
                                            </span>
                                            {service.itc && (
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/20 px-2 py-0.5 rounded flex items-center gap-1 border border-primary/30">
                                                    <Check className="w-3 h-3" /> ITC
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-auto text-sm text-slate-300 leading-snug flex items-start gap-2">
                                        <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                                        <p>{service.note}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    );
                })}
            </div>

        </div>
    );
}

import { useState } from 'react';
import { useStore } from '../../store';
import { SECTIONS } from '../../data/content';
import { Section1 } from './Section1';
import { Section2 } from './Section2';
import { Section3 } from './Section3';
import { Section4 } from './Section4';
import { Section5 } from './Section5';
import { Section6 } from './Section6';
import { Section7 } from './Section7';
import { Section8 } from './Section8';

export function SectionRenderer() {
    const { currentSection } = useStore();
    const sectionData = SECTIONS[currentSection];

    return (
        <div className="animate-in fade-in duration-500 h-full flex flex-col">
            <div className="mb-8">
                <span className="text-secondary font-bold text-sm tracking-widest uppercase mb-2 block">Section {currentSection + 1}</span>
                <h2 className="font-display font-black text-3xl md:text-4xl text-primary mb-3">{sectionData.title}</h2>
                <h3 className="text-xl md:text-2xl font-bold text-slate-800 leading-snug">{sectionData.heading}</h3>
                <p className="text-slate-500 mt-2">{sectionData.content}</p>
            </div>

            <div className="flex-1">
                {currentSection === 0 && <Section1 />}
                {currentSection === 1 && <Section2 />}
                {currentSection === 2 && <Section3 />}
                {currentSection === 3 && <Section4 />}
                {currentSection === 4 && <Section5 />}
                {currentSection === 5 && <Section6 />}
                {currentSection === 6 && <Section7 />}
                {currentSection === 7 && <Section8 />}
            </div>
        </div>
    );
}

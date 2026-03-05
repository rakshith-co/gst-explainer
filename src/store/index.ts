import { create } from 'zustand';

interface AppState {
    currentSection: number;
    mode: 'present' | 'explore';
    visitedSections: Set<number>;
    isCalculatorOpen: boolean;
    isQuizOpen: boolean;
    quizUnlocked: boolean;
    setSection: (section: number) => void;
    nextSection: () => void;
    prevSection: () => void;
    setMode: (mode: 'present' | 'explore') => void;
    toggleCalculator: () => void;
    toggleQuiz: () => void;
    setQuizUnlocked: (unlocked: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
    currentSection: 0,
    mode: 'present',
    visitedSections: new Set([0]),
    isCalculatorOpen: false,
    isQuizOpen: false,
    quizUnlocked: false,

    setSection: (section) => set((state) => {
        const newVisited = new Set(state.visitedSections);
        newVisited.add(section);
        return {
            currentSection: section,
            visitedSections: newVisited,
            quizUnlocked: newVisited.size === 8
        };
    }),

    nextSection: () => set((state) => {
        if (state.currentSection < 7) {
            const newSection = state.currentSection + 1;
            const newVisited = new Set(state.visitedSections);
            newVisited.add(newSection);
            return {
                currentSection: newSection,
                visitedSections: newVisited,
                quizUnlocked: newVisited.size === 8
            }
        }
        return state;
    }),

    prevSection: () => set((state) => {
        if (state.currentSection > 0) {
            return { currentSection: state.currentSection - 1 }
        }
        return state;
    }),

    setMode: (mode) => set({ mode }),
    toggleCalculator: () => set((state) => ({ isCalculatorOpen: !state.isCalculatorOpen })),
    toggleQuiz: () => set((state) => ({ isQuizOpen: !state.isQuizOpen })),
    setQuizUnlocked: (unlocked) => set({ quizUnlocked: unlocked }),
}));

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Exercise, TenseType } from './types';
import { EXERCISES } from './exercises';
import { soundManager } from './audio';
import {
  Languages,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Search,
  BookOpen,
  Filter,
  Check,
  Eye,
  EyeOff
} from 'lucide-react';

interface ExercisesViewProps {
  onExerciseCompleted?: (exerciseId: number, isCorrect: boolean) => void;
  solvedExerciseIds: Set<number>;
  userAnswers: Record<number, number>;
  onSelectOption: (exerciseId: number, optionIndex: number) => void;
}

export const ExercisesView: React.FC<ExercisesViewProps> = ({
  onExerciseCompleted,
  solvedExerciseIds,
  userAnswers,
  onSelectOption,
}) => {
  const [selectedTense, setSelectedTense] = useState<TenseType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openTranslationMap, setOpenTranslationMap] = useState<Record<number, boolean>>({});
  const [revealAllTranslations, setRevealAllTranslations] = useState<boolean>(false);
  const [showExplanationMap, setShowExplanationMap] = useState<Record<number, boolean>>({});

  // Filtered exercises
  const filteredExercises = useMemo(() => {
    return EXERCISES.filter((ex) => {
      const matchesTense = selectedTense === 'all' || ex.tense === selectedTense;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        ex.question.toLowerCase().includes(q) ||
        ex.translationArm.toLowerCase().includes(q) ||
        ex.triggerKeyword.toLowerCase().includes(q) ||
        ex.id.toString() === q;
      return matchesTense && matchesSearch;
    });
  }, [selectedTense, searchQuery]);

  const toggleTranslation = (id: number) => {
    setOpenTranslationMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleExplanation = (id: number) => {
    setShowExplanationMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleOptionClick = (ex: Exercise, optIndex: number) => {
    if (solvedExerciseIds.has(ex.id)) return; // already solved

    onSelectOption(ex.id, optIndex);
    const isCorrect = optIndex === ex.correctOptionIndex;

    if (isCorrect) {
      soundManager.playLetterFound();
    } else {
      soundManager.playWrong();
    }

    if (onExerciseCompleted) {
      onExerciseCompleted(ex.id, isCorrect);
    }
  };

  const getTenseBadge = (tense: TenseType) => {
    switch (tense) {
      case 'perfecto':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-yellow-400 text-indigo-950 border border-yellow-300 shadow-sm">
            Pretérito Perfecto
          </span>
        );
      case 'indefinido':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-sky-400 text-indigo-950 border border-sky-300 shadow-sm">
            Pretérito Indefinido
          </span>
        );
      case 'imperfecto':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-400 text-indigo-950 border border-emerald-300 shadow-sm">
            Pretérito Imperfecto
          </span>
        );
    }
  };

  const solvedCount = solvedExerciseIds.size;
  const correctCount = Object.entries(userAnswers).filter(
    ([id, ans]) => EXERCISES.find((e) => e.id === Number(id))?.correctOptionIndex === ans
  ).length;

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Header Overview Card */}
      <div className="bg-indigo-900/80 border-2 border-indigo-400/30 rounded-3xl p-5 sm:p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-2 rounded-xl bg-yellow-400 text-indigo-950 font-black">
                <BookOpen className="w-5 h-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                50 Իսպաներեն Վարժություններ (50 Упражнений)
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-yellow-200">
              Սեղմեք ցանկացած հարցի վրա՝ <strong className="text-white">հայերեն թարգմանությունը</strong> տեսնելու համար: Ընտրեք ճիշտ տարբերակը (Pretérito Perfecto / Indefinido / Imperfecto):
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="px-4 py-2 rounded-2xl bg-indigo-950/90 border border-indigo-700 text-xs shadow-inner">
              <div className="text-yellow-300 font-semibold">Լուծված է:</div>
              <div className="text-base font-black text-white">
                {solvedCount} / {EXERCISES.length}
              </div>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-indigo-950/90 border border-indigo-700 text-xs shadow-inner">
              <div className="text-yellow-300 font-semibold">Ճիշտ պատասխաններ:</div>
              <div className="text-base font-black text-emerald-400">
                {correctCount} ({solvedCount > 0 ? Math.round((correctCount / solvedCount) * 100) : 0}%)
              </div>
            </div>
            <button
              onClick={() => setRevealAllTranslations(!revealAllTranslations)}
              className="px-4 py-2 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-indigo-950 text-xs font-black flex items-center gap-2 transition shadow-md border-b-2 border-yellow-600 active:translate-y-0.5"
            >
              {revealAllTranslations ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{revealAllTranslations ? 'Թաքցնել թարգմանությունները' : 'Բացել բոլոր թարգմանությունները'}</span>
            </button>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="mt-5 pt-4 border-t border-indigo-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Tense Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <span className="text-xs text-yellow-300 font-bold flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" /> Ժամանակ:
            </span>
            <button
              onClick={() => setSelectedTense('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition ${
                selectedTense === 'all'
                  ? 'bg-yellow-400 text-indigo-950 shadow-md scale-105'
                  : 'bg-indigo-950 text-indigo-200 hover:text-white border border-indigo-700'
              }`}
            >
              Բոլորը (50)
            </button>
            <button
              onClick={() => setSelectedTense('perfecto')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition ${
                selectedTense === 'perfecto'
                  ? 'bg-yellow-400 text-indigo-950 shadow-md scale-105'
                  : 'bg-indigo-950 text-indigo-200 hover:text-white border border-indigo-700'
              }`}
            >
              Perfecto (18)
            </button>
            <button
              onClick={() => setSelectedTense('indefinido')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition ${
                selectedTense === 'indefinido'
                  ? 'bg-sky-400 text-indigo-950 shadow-md scale-105'
                  : 'bg-indigo-950 text-indigo-200 hover:text-white border border-indigo-700'
              }`}
            >
              Indefinido (17)
            </button>
            <button
              onClick={() => setSelectedTense('imperfecto')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition ${
                selectedTense === 'imperfecto'
                  ? 'bg-emerald-400 text-indigo-950 shadow-md scale-105'
                  : 'bg-indigo-950 text-indigo-200 hover:text-white border border-indigo-700'
              }`}
            >
              Imperfecto (15)
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-yellow-300 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Փնտրել բառ կամ թիվ..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-indigo-950 border border-indigo-700 text-xs text-white placeholder-indigo-400 focus:outline-none focus:border-yellow-400 shadow-inner"
            />
          </div>
        </div>
      </div>

      {/* Exercises List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredExercises.map((ex) => {
          const isSolved = solvedExerciseIds.has(ex.id);
          const userAnswer = userAnswers[ex.id];
          const isUserCorrect = isSolved && userAnswer === ex.correctOptionIndex;
          const isTranslationOpen = revealAllTranslations || !!openTranslationMap[ex.id];
          const isExplanationOpen = !!showExplanationMap[ex.id];

          return (
            <motion.div
              key={ex.id}
              layout
              className={`rounded-2xl p-5 border-2 transition-all duration-200 shadow-lg ${
                isSolved
                  ? isUserCorrect
                    ? 'bg-emerald-950/80 border-emerald-400 shadow-emerald-950/30'
                    : 'bg-rose-950/80 border-rose-400 shadow-rose-950/30'
                  : 'bg-indigo-900/60 border-indigo-400/30 hover:border-yellow-400/60'
              }`}
            >
              {/* Top Meta Bar */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-indigo-950 border border-yellow-400/40 text-xs font-mono font-black flex items-center justify-center text-yellow-300">
                    {ex.id}
                  </span>
                  {getTenseBadge(ex.tense)}
                </div>

                <div className="flex items-center gap-2">
                  {isSolved && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-black px-2.5 py-0.5 rounded-md ${
                        isUserCorrect
                          ? 'bg-emerald-500 text-indigo-950'
                          : 'bg-rose-500 text-white'
                      }`}
                    >
                      {isUserCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" /> Ճիշտ
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5 stroke-[2.5]" /> Սխալ
                        </>
                      )}
                    </span>
                  )}

                  {/* Click to reveal Armenian translation button in Vibrant Palette style */}
                  <button
                    onClick={() => toggleTranslation(ex.id)}
                    title="Սեղմեք հայերեն թարգմանությունը տեսնելու համար"
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition flex items-center gap-1.5 ${
                      isTranslationOpen
                        ? 'bg-yellow-400 text-indigo-950 border-yellow-300 shadow-sm'
                        : 'bg-yellow-500 hover:bg-yellow-400 text-indigo-950 border-yellow-600'
                    }`}
                  >
                    <Languages className="w-3.5 h-3.5" />
                    <span>Հայերեն</span>
                    {isTranslationOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Spanish Question Sentence (clickable to toggle translation too) */}
              <div
                onClick={() => toggleTranslation(ex.id)}
                className="cursor-pointer group p-3 -mx-2 rounded-xl hover:bg-indigo-950/50 transition mb-3"
                title="Սեղմեք հարցի վրա թարգմանությունը բացելու համար"
              >
                <div className="text-base font-bold text-white group-hover:text-yellow-300 transition leading-relaxed">
                  {ex.question}
                </div>
                <div className="text-xs text-yellow-200/80 mt-1 flex items-center gap-1">
                  <span className="font-semibold text-yellow-300">Հուշող բառ (Маркер):</span>
                  <span className="text-white font-bold">{ex.triggerKeyword}</span>
                </div>
              </div>

              {/* Armenian Translation Box (Revealed on click) */}
              <AnimatePresence>
                {isTranslationOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-4 overflow-hidden"
                  >
                    <div className="p-3.5 rounded-xl bg-indigo-950/90 border-2 border-yellow-400/40 text-yellow-200 text-xs sm:text-sm font-medium italic leading-relaxed flex items-start gap-2 shadow-inner">
                      <span className="text-yellow-400 font-black not-italic">🇦🇲:</span>
                      <span>{ex.translationArm}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Options Grid (a, b, c, d) */}
              <div className="grid grid-cols-2 gap-2.5 mb-3">
                {ex.options.map((option, optIdx) => {
                  const letters = ['a', 'b', 'c', 'd'];
                  const isSelected = userAnswer === optIdx;
                  const isCorrect = optIdx === ex.correctOptionIndex;

                  let optClass = 'bg-indigo-950/80 text-white border-2 border-indigo-700/70 hover:bg-indigo-800 hover:border-yellow-400/60';

                  if (isSolved) {
                    if (isCorrect) {
                      optClass = 'bg-emerald-600 text-white border-2 border-emerald-300 font-bold shadow-md';
                    } else if (isSelected && !isCorrect) {
                      optClass = 'bg-rose-600 text-white border-2 border-rose-300 font-bold opacity-90 shadow-md';
                    } else {
                      optClass = 'bg-indigo-950/40 text-indigo-400 border-indigo-900 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      id={`ex-${ex.id}-opt-${optIdx}`}
                      disabled={isSolved}
                      onClick={() => handleOptionClick(ex, optIdx)}
                      className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-bold transition flex items-center justify-between shadow ${optClass}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs opacity-75">
                          {letters[optIdx]})
                        </span>
                        <span>{option}</span>
                      </div>
                      {isSolved && isCorrect && (
                        <Check className="w-4 h-4 text-white shrink-0 stroke-[3]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Grammar Explanation Toggle */}
              {isSolved && (
                <div className="pt-2 border-t border-indigo-800/80">
                  <button
                    onClick={() => toggleExplanation(ex.id)}
                    className="text-xs text-yellow-300 hover:text-yellow-200 font-bold flex items-center gap-1.5"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-yellow-400" />
                    <span>
                      {isExplanationOpen ? 'Թաքցնել կանոնը' : 'Ինչո՞ւ է այս ժամանակը (Կանոն)'}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isExplanationOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 p-3 rounded-xl bg-indigo-950/90 border border-yellow-400/30 text-xs text-yellow-100 space-y-1"
                      >
                        <p className="text-yellow-200 font-semibold">🇦🇲 {ex.explanation.arm}</p>
                        <p className="text-indigo-300 italic text-[11px]">🇪🇸 {ex.explanation.es}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

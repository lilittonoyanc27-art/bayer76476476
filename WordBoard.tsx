import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Check, KeyRound, Sparkles } from 'lucide-react';
import { MAIN_SECRET_WORD } from './exercises';

interface WordBoardProps {
  revealedLetters: string[];
  guessedLetters: string[];
  onGuessLetter: (letter: string) => void;
  onGuessWholeWord: (word: string) => void;
  canGuess: boolean;
  freeLetterMode?: boolean;
}

const ALPHABET = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'Ñ', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'
];

export const WordBoard: React.FC<WordBoardProps> = ({
  revealedLetters,
  guessedLetters,
  onGuessLetter,
  onGuessWholeWord,
  canGuess,
  freeLetterMode = false,
}) => {
  const [showFullWordInput, setShowFullWordInput] = useState<boolean>(false);
  const [typedFullWord, setTypedFullWord] = useState<string>('');
  const [showClue, setShowClue] = useState<boolean>(true);

  const wordLetters = MAIN_SECRET_WORD.split('');

  const handleFullWordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedFullWord.trim()) return;
    onGuessWholeWord(typedFullWord.trim().toUpperCase());
    setTypedFullWord('');
    setShowFullWordInput(false);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      {/* Board Header & Clue */}
      <div className="w-full max-w-4xl bg-indigo-900/80 border-2 border-indigo-400/30 rounded-2xl p-4 shadow-xl backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-indigo-800 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center p-2 rounded-xl bg-yellow-400 text-indigo-950 font-black">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg font-black text-white">
                Գլխավոր Բառը Դաշտում (Главное слово)
              </h2>
              <p className="text-xs text-yellow-200">
                15 տառ • Իսպաներեն մակբայ (Испанское наречие)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-toggle-clue"
              onClick={() => setShowClue(!showClue)}
              className="px-3.5 py-2 text-xs font-bold rounded-xl bg-indigo-950 text-yellow-200 hover:text-white hover:bg-indigo-800 transition flex items-center gap-1.5 border border-indigo-700"
            >
              <HelpCircle className="w-4 h-4 text-yellow-400" />
              <span>{showClue ? 'Թաքցնել հուշումը' : 'Տեսնել հուշումը (Подсказка)'}</span>
            </button>

            <button
              id="btn-open-whole-word-modal"
              onClick={() => setShowFullWordInput(true)}
              className="px-4 py-2 text-xs font-black rounded-xl bg-yellow-400 hover:bg-yellow-300 text-indigo-950 shadow-md transition flex items-center gap-1.5 border-b-2 border-yellow-600 active:translate-y-0.5"
            >
              <KeyRound className="w-4 h-4" />
              <span>Ասել ամբողջ բառը (Назвать всё слово)</span>
            </button>
          </div>
        </div>

        {/* Clue box */}
        <AnimatePresence>
          {showClue && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 p-3.5 rounded-xl bg-indigo-950/90 border border-yellow-400/30 text-xs text-yellow-200 leading-relaxed flex items-start gap-2.5"
            >
              <span className="font-bold text-yellow-300 text-sm">💡 Հուշում:</span>
              <div>
                Իսպաներեն բառ, որը նշանակում է <strong className="text-white">«մոտավորապես / գրեթե»</strong> (հայերեն՝ <em>մոտավորապես</em>, ռուսերեն՝ <em>«примерно, приблизительно»</em>):
                Բառը կազմված է 15 տառից:
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3D Flip Letter Tiles on Board in Vibrant Palette (indigo-800 with yellow-500 border & white crisp tiles) */}
      <div className="w-full max-w-5xl bg-indigo-800 p-6 sm:p-8 rounded-3xl border-4 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.25)] relative overflow-hidden">
        {freeLetterMode && (
          <div className="mb-4 text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-400 text-indigo-950 text-xs font-black animate-pulse shadow-md">
              ✨ Ընտրեք ցանկացած տառ բացելու համար (Սեկտոր +)!
            </span>
          </div>
        )}

        {/* Letter Cards Grid */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-2">
          {wordLetters.map((char, index) => {
            const isRevealed = revealedLetters.includes(char);
            return (
              <div
                key={index}
                className="flex flex-col items-center gap-1.5"
              >
                <div
                  className="w-10 h-14 sm:w-12 sm:h-16 md:w-14 md:h-18 rounded-lg relative perspective-1000 select-none shadow-lg cursor-default"
                >
                  <motion.div
                    className={`w-full h-full rounded-lg flex items-center justify-center font-black text-2xl sm:text-3xl transition-all duration-500 shadow-inner ${
                      isRevealed
                        ? 'bg-white text-indigo-950 border-2 border-yellow-400 shadow-md'
                        : 'bg-indigo-950 text-yellow-400 border-2 border-indigo-700/80 hover:border-yellow-400/50'
                    }`}
                    animate={{
                      rotateY: isRevealed ? 0 : 180,
                    }}
                    transition={{ duration: 0.6, type: 'spring' }}
                  >
                    {isRevealed ? (
                      <span className="drop-shadow-sm">{char}</span>
                    ) : (
                      <span className="text-yellow-400/70 text-lg font-serif">?</span>
                    )}
                  </motion.div>
                </div>
                <span className="text-[10px] text-yellow-300 font-mono font-bold">
                  {index + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal / Dialog for Guessing Full Word */}
      <AnimatePresence>
        {showFullWordInput && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-indigo-900 border-4 border-yellow-400 rounded-3xl p-6 shadow-2xl text-white"
            >
              <h3 className="text-xl font-black text-yellow-300 mb-2 flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-yellow-400" />
                <span>Ասել ամբողջ բառը (Назвать слово)</span>
              </h3>
              <p className="text-xs text-yellow-100 mb-4">
                Գրեք 15 տառանոց իսպաներեն բառը: Եթե ճիշտ կռահեք, կհաղթեք խաղը!
              </p>

              <form onSubmit={handleFullWordSubmit} className="space-y-4">
                <input
                  type="text"
                  value={typedFullWord}
                  onChange={(e) => setTypedFullWord(e.target.value.toUpperCase())}
                  placeholder="Օրինակ՝ APROXIMADAMENTE"
                  autoFocus
                  maxLength={25}
                  className="w-full px-4 py-3 bg-indigo-950 border-2 border-indigo-600 rounded-xl text-center text-lg font-mono tracking-widest text-yellow-300 font-bold uppercase focus:outline-none focus:border-yellow-400 shadow-inner"
                />

                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowFullWordInput(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-800 text-yellow-200 hover:bg-indigo-700"
                  >
                    Չեղարկել (Отмена)
                  </button>
                  <button
                    type="submit"
                    disabled={!typedFullWord.trim()}
                    className="px-5 py-2 rounded-xl text-xs font-black bg-yellow-400 hover:bg-yellow-300 text-indigo-950 transition disabled:opacity-50 border-b-2 border-yellow-600 active:translate-y-0.5"
                  >
                    Հաստատել (Проверить)
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Virtual Keyboard for Guessing Letters in Vibrant Style */}
      <div className="w-full max-w-4xl bg-indigo-900/80 border-2 border-indigo-400/30 rounded-2xl p-4 sm:p-5 shadow-xl">
        <div className="flex items-center justify-between mb-3 text-xs">
          <span className="font-bold text-yellow-200">
            {freeLetterMode
              ? '✨ Ընտրեք ցանկացած տառ (Սեկտոր + ակտիվ է)'
              : canGuess
              ? '🎯 Ընտրեք տառը (Բարաբանը պտտված է)'
              : '🔒 Պտտեք բարաբանը տառ ընտրելու համար'}
          </span>
          <span className="text-yellow-300 font-medium">
            Բացված տառեր: <strong className="text-white font-black">{revealedLetters.length}</strong> / {new Set(wordLetters).size}
          </span>
        </div>

        <div className="grid grid-cols-7 sm:grid-cols-9 md:grid-cols-10 gap-2">
          {ALPHABET.map((char) => {
            const isGuessed = guessedLetters.includes(char);
            const isInWord = wordLetters.includes(char);
            const isRevealed = revealedLetters.includes(char);

            let btnStyle = 'bg-white/10 hover:bg-white/20 text-white border-white/10 hover:border-yellow-400/60';

            if (isRevealed) {
              btnStyle = 'bg-emerald-500 text-indigo-950 font-black border-emerald-400 shadow-md cursor-default';
            } else if (isGuessed && !isInWord) {
              btnStyle = 'bg-indigo-950/60 text-indigo-400 border-indigo-800 line-through cursor-not-allowed opacity-40';
            } else if (!canGuess && !freeLetterMode) {
              btnStyle = 'bg-indigo-950/60 text-indigo-300 border-indigo-800/80 cursor-not-allowed opacity-75';
            }

            return (
              <button
                key={char}
                id={`btn-letter-${char}`}
                disabled={(!canGuess && !freeLetterMode) || isGuessed}
                onClick={() => onGuessLetter(char)}
                className={`h-11 sm:h-12 rounded-lg font-black text-sm sm:text-base border transition-all flex items-center justify-center relative active:scale-95 shadow ${btnStyle}`}
              >
                <span>{char}</span>
                {isRevealed && (
                  <Check className="w-3.5 h-3.5 text-indigo-950 absolute top-1 right-1 stroke-[3]" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

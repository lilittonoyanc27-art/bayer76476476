import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Wheel } from './Wheel';
import { WordBoard } from './WordBoard';
import { GrammarGuide } from './GrammarGuide';
import { EXERCISES, MAIN_SECRET_WORD } from './exercises';
import { WheelSector } from './types';
import { soundManager } from './audio';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  Trophy,
  BookOpen,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Languages,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Play,
  Lightbulb,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type QuestionTurnState =
  | 'need_spin' // Waiting for user to spin wheel
  | 'answering_question' // Wheel spun, landed on sector, question is displayed
  | 'can_guess_letter' // Question answered correctly, player can now guess a letter on board
  | 'round_failed'; // Question answered incorrectly, user must spin again

export default function App() {
  // Sound state
  const [soundOn, setSoundOn] = useState<boolean>(true);

  // Field of Wonders Word Board state
  const [revealedLetters, setRevealedLetters] = useState<string[]>([]);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [score, setScore] = useState<number>(0);
  const [wordGuessed, setWordGuessed] = useState<boolean>(false);

  // Wheel & Question Progression state
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [currentSector, setCurrentSector] = useState<WheelSector | null>(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showArmenianTranslation, setShowArmenianTranslation] = useState<boolean>(false);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [turnState, setTurnState] = useState<QuestionTurnState>('need_spin');
  const [freeLetterMode, setFreeLetterMode] = useState<boolean>(false);

  // Solved tracking
  const [solvedCount, setSolvedCount] = useState<number>(0);
  const [showGrammarModal, setShowGrammarModal] = useState<boolean>(false);

  // Banner message
  const [gameMessage, setGameMessage] = useState<{ text: string; type: 'info' | 'success' | 'warn' }>({
    text: 'Պտտեք թափանիվը՝ հարց բացելու և միավորներ շահելու համար! (Крутите барабан)',
    type: 'info'
  });

  const currentExercise = EXERCISES[currentExerciseIndex % EXERCISES.length];

  // Toggle sound
  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundManager.setEnabled(next);
  };

  // Check if all unique letters in APROXIMADAMENTE are revealed
  useEffect(() => {
    const uniqueWordLetters = Array.from(new Set(MAIN_SECRET_WORD.split('')));
    const allFound = uniqueWordLetters.every((l) => revealedLetters.includes(l));

    if (allFound && !wordGuessed) {
      handleGameWin();
    }
  }, [revealedLetters, wordGuessed]);

  // Win handling
  const handleGameWin = () => {
    setWordGuessed(true);
    soundManager.playFanfare();
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });

    setGameMessage({
      text: '🎉 ՇՆՈՐՀԱՎՈՐՈՒՄ ԵՆՔ! Դուք բացեցիք «APROXIMADAMENTE» գլխավոր բառը!',
      type: 'success'
    });
  };

  // Trigger wheel spin
  const handleSpinClick = () => {
    if (isSpinning || wordGuessed) return;
    const spinBtn = document.getElementById('btn-spin-wheel');
    if (spinBtn) {
      spinBtn.click();
    }
  };

  // Wheel stop callback: triggers when wheel finishes spinning
  const handleSectorSelected = (sector: WheelSector) => {
    setCurrentSector(sector);
    setShowArmenianTranslation(false);
    setShowExplanation(false);
    setSelectedOption(null);

    let sectorNote = '';
    if (sector.type === 'plus') {
      setFreeLetterMode(true);
      sectorNote = 'Սեկտոր «+» (Բացել ցանկացած տառ)!';
    } else if (sector.type === 'double') {
      sectorNote = 'Սեկտոր «x2» (Կրկնապատկում)!';
    } else if (sector.type === 'prize') {
      sectorNote = 'Սեկտոր «🎁 ԲՈՆՈՒՍ» (+1000 միավոր)!';
    } else {
      sectorNote = `Սեկտոր ${sector.label} միավոր!`;
    }

    setTurnState('answering_question');
    setGameMessage({
      text: `🎡 ${sectorNote} Պատասխանեք հարցին միավորները ստանալու և տառ բացելու համար:`,
      type: 'info'
    });
  };

  // User answers the current question
  const handleAnswerQuestion = (optionIndex: number) => {
    if (turnState !== 'answering_question' || selectedOption !== null) return;

    setSelectedOption(optionIndex);
    const isCorrect = optionIndex === currentExercise.correctOptionIndex;

    if (isCorrect) {
      soundManager.playLetterFound();
      setSolvedCount((prev) => prev + 1);

      // Compute score reward based on sector
      let pointsEarned = 100;
      if (currentSector) {
        if (currentSector.type === 'double') {
          setScore((prev) => (prev === 0 ? 500 : prev * 2));
          pointsEarned = score || 500;
        } else if (currentSector.type === 'prize') {
          setScore((prev) => prev + 1000);
          pointsEarned = 1000;
        } else if (currentSector.type === 'plus') {
          setFreeLetterMode(true);
          pointsEarned = 500;
          setScore((prev) => prev + 500);
        } else {
          setScore((prev) => prev + currentSector.value);
          pointsEarned = currentSector.value;
        }
      } else {
        setScore((prev) => prev + 250);
      }

      setTurnState('can_guess_letter');
      setGameMessage({
        text: `👏 ՃԻՇՏ Է (+${pointsEarned} միավոր)! Այժմ ընտրեք տառը տախտակից (տառերի ցանկից):`,
        type: 'success'
      });
    } else {
      soundManager.playWrong();
      setTurnState('round_failed');
      setShowExplanation(true);
      setGameMessage({
        text: '❌ Սխալ պատասխան: Ծանոթացեք կանոնին և կրկին պտտեք թափանիվը:',
        type: 'warn'
      });
    }
  };

  // Guessing a letter on the main word board
  const handleGuessLetter = (letter: string) => {
    if (turnState !== 'can_guess_letter' && !freeLetterMode) {
      return;
    }
    if (guessedLetters.includes(letter)) return;

    setGuessedLetters((prev) => [...prev, letter]);
    const wordLetters = MAIN_SECRET_WORD.split('');
    const countInWord = wordLetters.filter((l) => l === letter).length;

    if (countInWord > 0) {
      soundManager.playLetterFound();
      setRevealedLetters((prev) => [...prev, letter]);

      const letterPoints = 250 * countInWord;
      setScore((prev) => prev + letterPoints);

      setGameMessage({
        text: `🎉 ՀԻԱՆԱԼԻ Է! «${letter}» տառը կա բառում (${countInWord} հատ)! +${letterPoints} միավոր:`,
        type: 'success'
      });
    } else {
      soundManager.playWrong();
      setGameMessage({
        text: `❌ «${letter}» տառը չկա «APROXIMADAMENTE» բառում: Պտտեք թափանիվը հաջորդ փուլի համար:`,
        type: 'warn'
      });
    }

    // Advance to next exercise question for the next spin
    setCurrentExerciseIndex((prev) => (prev + 1) % EXERCISES.length);
    setTurnState('need_spin');
    setFreeLetterMode(false);
    setSelectedOption(null);
  };

  // Guess whole word
  const handleGuessWholeWord = (typedWord: string) => {
    const clean = typedWord.trim().toUpperCase();
    if (clean === MAIN_SECRET_WORD) {
      const allUnique = Array.from(new Set(MAIN_SECRET_WORD.split('')));
      setRevealedLetters(allUnique);
      setScore((prev) => prev + 5000);
      handleGameWin();
    } else {
      soundManager.playWrong();
      setGameMessage({
        text: `❌ «${typedWord}» ճիշտ բառը չէ: Շարունակեք խաղը!`,
        type: 'warn'
      });
    }
  };

  // Reset Game
  const resetGame = () => {
    setRevealedLetters([]);
    setGuessedLetters([]);
    setScore(0);
    setWordGuessed(false);
    setCurrentSector(null);
    setCurrentExerciseIndex(0);
    setSelectedOption(null);
    setShowArmenianTranslation(false);
    setShowExplanation(false);
    setTurnState('need_spin');
    setFreeLetterMode(false);
    setSolvedCount(0);
    setGameMessage({
      text: 'Խաղը վերագործարկվեց: Պտտեք թափանիվը!',
      type: 'info'
    });
  };

  return (
    <div className="min-h-screen bg-indigo-950 text-white font-sans selection:bg-yellow-400 selection:text-indigo-950 flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-indigo-900/95 border-b-2 border-yellow-400 shadow-xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 text-indigo-950 font-black px-4 py-1.5 rounded-full text-base sm:text-lg shadow-md tracking-wider flex items-center gap-1.5">
              <span>🎡</span>
              <span>ՀՐԱՇՔՆԵՐԻ ԴԱՇՏ</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-xs uppercase tracking-widest text-yellow-200 font-black">
                ԻՍՊԱՆԵՐԵՆԻ ՈՒՍՈՒՑՈՒՄ
              </div>
              <p className="text-[11px] text-indigo-200">
                Առանց ժամանակի սահմանափակման • 50 Քերականական Հարցեր
              </p>
            </div>
          </div>

          {/* Center / Right Stats & Tools */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Score & Stage pills */}
            <div className="flex items-center gap-4 bg-indigo-950/80 px-4 py-1.5 rounded-2xl border border-indigo-700/60 shadow-inner">
              <div className="text-center">
                <p className="text-[10px] text-yellow-300 uppercase tracking-wider font-semibold">Միավորներ</p>
                <p className="text-xl sm:text-2xl font-black text-white leading-tight">{score}</p>
              </div>
              <div className="w-[1px] h-7 bg-indigo-700/60" />
              <div className="text-center">
                <p className="text-[10px] text-yellow-300 uppercase tracking-wider font-semibold">Փուլ</p>
                <p className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {Math.min(solvedCount + 1, 50)} / 50
                </p>
              </div>
            </div>

            {/* Grammar Guide Button */}
            <button
              id="btn-grammar-modal"
              onClick={() => setShowGrammarModal(true)}
              className="px-3.5 py-2 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-yellow-300 hover:text-white border border-indigo-600 transition shadow flex items-center gap-1.5 text-xs font-bold"
            >
              <Lightbulb className="w-4 h-4 text-yellow-400" />
              <span className="hidden md:inline">Կանոններ</span>
            </button>

            {/* Sound Toggle */}
            <button
              id="btn-toggle-sound"
              onClick={toggleSound}
              title={soundOn ? 'Անջատել ձայնը' : 'Միացնել ձայնը'}
              className="p-2.5 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-yellow-300 hover:text-white border border-indigo-600 transition shadow"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-indigo-400" />}
            </button>

            {/* Reset */}
            <button
              id="btn-reset-game"
              onClick={resetGame}
              title="Վերսկսել խաղը"
              className="p-2.5 rounded-xl bg-indigo-800 hover:bg-indigo-700 text-yellow-300 hover:text-white border border-indigo-600 transition shadow"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Game Stage */}
      <main className="max-w-7xl mx-auto w-full p-4 sm:p-6 flex-1 flex flex-col gap-6">
        {/* Status Message Banner */}
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-semibold flex items-center justify-between gap-3 shadow-lg transition-all ${
            gameMessage.type === 'success'
              ? 'bg-emerald-900/80 border-emerald-400 text-emerald-100 shadow-emerald-950/50'
              : gameMessage.type === 'warn'
              ? 'bg-rose-900/80 border-rose-400 text-rose-100 shadow-rose-950/50'
              : 'bg-indigo-900/80 border-yellow-400/50 text-yellow-100 shadow-indigo-950/50'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">
              {gameMessage.type === 'success' ? '🎉' : gameMessage.type === 'warn' ? '⚠️' : '📢'}
            </span>
            <span className="leading-snug">{gameMessage.text}</span>
          </div>

          {currentSector && (
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-indigo-950 border border-yellow-400/40 text-xs font-bold shadow-inner shrink-0">
              <span className="text-yellow-300">Ընթացիկ սեկտոր:</span>
              <strong className="text-white text-sm">{currentSector.label}</strong>
            </div>
          )}
        </div>

        {/* Main Grid: Left is Question & Word Board, Right is Wheel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column (8 cols): Active Question Box + Word Board + Keyboard */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* ACTIVE QUESTION BOX (Opens upon spinning wheel) */}
            <div className="bg-indigo-900/60 p-6 sm:p-7 rounded-3xl border-2 border-indigo-400/30 shadow-2xl flex flex-col items-center justify-center min-h-[220px] relative overflow-hidden backdrop-blur-md">
              <div className="w-full flex items-center justify-between mb-3 border-b border-indigo-800/80 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-yellow-400 text-indigo-950 text-xs font-black shadow-sm">
                    Հարց #{currentExercise.id} / 50
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-indigo-950 text-yellow-300 border border-yellow-400/30">
                    {currentExercise.tense === 'perfecto'
                      ? 'Pretérito Perfecto'
                      : currentExercise.tense === 'indefinido'
                      ? 'Pretérito Indefinido'
                      : 'Pretérito Imperfecto'}
                  </span>
                </div>

                <span className="text-xs text-yellow-300 font-bold hidden sm:inline">
                  Մարտահրավեր՝ {currentSector ? currentSector.label : 'Պտտեք թափանիվը'}
                </span>
              </div>

              {/* Spanish Question Sentence */}
              <p className="text-xl sm:text-2xl mb-4 text-center leading-relaxed font-bold text-white max-w-2xl">
                {currentExercise.question}
              </p>

              {/* Armenian Translation Toggle Button */}
              <button
                id="btn-toggle-armenian-translation"
                onClick={() => setShowArmenianTranslation(!showArmenianTranslation)}
                className="bg-yellow-500 hover:bg-yellow-400 text-indigo-950 font-black py-2 px-6 rounded-xl text-xs sm:text-sm transition-all mb-4 shadow-md flex items-center gap-2 border-b-2 border-yellow-600 active:translate-y-0.5"
              >
                <Languages className="w-4 h-4" />
                <span>{showArmenianTranslation ? 'ԹԱՔՑՆԵԼ ԹԱՐԳՄԱՆՈՒԹՅՈՒՆԸ' : 'ՏԵՍՆԵԼ ԹԱՐԳՄԱՆՈՒԹՅՈՒՆԸ'}</span>
              </button>

              {/* Armenian Translation Text */}
              <AnimatePresence>
                {showArmenianTranslation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-4 w-full text-center overflow-hidden"
                  >
                    <p className="text-lg text-yellow-200 italic font-medium bg-indigo-950/80 p-3 rounded-2xl border border-yellow-400/30 shadow-inner">
                      🇦🇲 {currentExercise.translationArm}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 4 Options (a, b, c, d) */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
                {currentExercise.options.map((opt, idx) => {
                  const letters = ['a', 'b', 'c', 'd'];
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentExercise.correctOptionIndex;

                  let btnStyle = 'bg-indigo-950/80 text-white border-2 border-indigo-700/70 hover:bg-indigo-800 hover:border-yellow-400/60';

                  if (selectedOption !== null) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-600 text-white border-2 border-emerald-300 font-black shadow-md';
                    } else if (isSelected && !isCorrect) {
                      btnStyle = 'bg-rose-600 text-white border-2 border-rose-300 font-black opacity-90 shadow-md';
                    } else {
                      btnStyle = 'bg-indigo-950/40 text-indigo-400 border-indigo-900 opacity-50';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      id={`opt-btn-${idx}`}
                      disabled={turnState !== 'answering_question' || selectedOption !== null}
                      onClick={() => handleAnswerQuestion(idx)}
                      className={`p-3.5 rounded-xl border text-left text-sm font-bold transition-all flex items-center justify-between shadow ${btnStyle} ${
                        turnState !== 'answering_question' ? 'opacity-80' : 'active:scale-98'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs opacity-75">{letters[idx]})</span>
                        <span>{opt}</span>
                      </div>
                      {selectedOption !== null && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-white stroke-[2.5]" />
                      )}
                      {selectedOption !== null && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-white stroke-[2.5]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation if answered */}
              {showExplanation && (
                <div className="mt-4 p-3.5 rounded-2xl bg-indigo-950/90 border border-yellow-400/40 text-xs text-yellow-100 w-full space-y-1">
                  <p className="text-yellow-200 font-bold">💡 Կանոն: {currentExercise.explanation.arm}</p>
                  <p className="text-indigo-300 italic text-[11px]">🇪🇸 {currentExercise.explanation.es}</p>
                </div>
              )}
            </div>

            {/* Word Board (APROXIMADAMENTE) + Keyboard */}
            <WordBoard
              revealedLetters={revealedLetters}
              guessedLetters={guessedLetters}
              onGuessLetter={handleGuessLetter}
              onGuessWholeWord={handleGuessWholeWord}
              canGuess={turnState === 'can_guess_letter'}
              freeLetterMode={freeLetterMode}
            />
          </div>

          {/* Right Column (4 cols): Wheel + Spin Button + Tip Card */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-indigo-900/70 border-2 border-indigo-400/30 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col items-center justify-center">
              <div className="w-full text-center mb-2">
                <div className="inline-block bg-yellow-400 text-indigo-950 font-black text-xs px-3 py-1 rounded-full mb-1 shadow-sm">
                  ՀՐԱՇՔՆԵՐԻ ԹԱՓԱՆԻՎ
                </div>
                <h3 className="text-lg font-black text-white">
                  Պտտեք և բացեք հարցը
                </h3>
                <p className="text-xs text-yellow-200">
                  Առանց բանկրոտի • Միավորներ և բոնուսներ
                </p>
              </div>

              {/* The Spinning Wheel Canvas */}
              <Wheel
                onSectorSelected={handleSectorSelected}
                isSpinning={isSpinning}
                setIsSpinning={setIsSpinning}
                disabled={turnState === 'answering_question' || turnState === 'can_guess_letter' || wordGuessed}
              />

              {/* Wheel Legend info */}
              <div className="w-full mt-3 pt-4 border-t border-indigo-700/50 grid grid-cols-3 gap-2.5 text-center text-xs">
                <div className="p-2 rounded-xl bg-indigo-950/80 border border-indigo-600/40">
                  <span className="text-[10px] text-yellow-300 uppercase block font-semibold">Սեկտոր +</span>
                  <strong className="text-emerald-400 text-xs font-bold">Բացել տառ</strong>
                </div>
                <div className="p-2 rounded-xl bg-indigo-950/80 border border-indigo-600/40">
                  <span className="text-[10px] text-yellow-300 uppercase block font-semibold">Սեկտոր x2</span>
                  <strong className="text-pink-400 text-xs font-bold">Կրկնապատկում</strong>
                </div>
                <div className="p-2 rounded-xl bg-indigo-950/80 border border-indigo-600/40">
                  <span className="text-[10px] text-yellow-300 uppercase block font-semibold">Սեկտոր 🎁</span>
                  <strong className="text-yellow-400 text-xs font-bold">+1000 Բոնուս</strong>
                </div>
              </div>
            </div>

            {/* Meaning & Tip Card */}
            <div className="bg-indigo-900/80 p-5 rounded-2xl border-2 border-indigo-400/30 text-center shadow-lg">
              <p className="text-sm text-yellow-200 font-medium italic">
                «Aproximadamente» նշանակում է <strong className="text-white not-italic font-black">«մոտավորապես / գրեթե»</strong> (ռուսերեն՝ <em>«примерно, приблизительно»</em>):
              </p>
            </div>
          </div>
        </div>

        {/* Win Banner / Dialog if Word Completed */}
        {wordGuessed && (
          <div className="p-8 rounded-3xl bg-indigo-900 border-4 border-yellow-400 text-center shadow-[0_0_50px_rgba(234,179,8,0.3)] space-y-4 my-4">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-yellow-400 text-indigo-950 text-4xl mb-1 animate-bounce shadow-lg">
              🏆
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-yellow-300 tracking-tight">
              ՀԱՂԹԱՆԱԿ! ԳԼԽԱՎՈՐ ԲԱՌԸ ԲԱՑՎԵՑ!
            </h2>
            <div className="text-xl sm:text-2xl font-mono font-black tracking-widest text-indigo-950 bg-white inline-block px-8 py-3 rounded-2xl shadow-xl border-2 border-yellow-400">
              A P R O X I M A D A M E N T E
            </div>
            <p className="text-base text-yellow-100 max-w-xl mx-auto leading-relaxed">
              <strong>Aproximadamente</strong> նշանակում է <em className="text-yellow-300 font-bold">«մոտավորապես / գրեթե»</em> (ռուսերեն՝ <em>«примерно, приблизительно»</em>):
              Ձեր հավաքած ընդհանուր միավորները՝ <span className="text-yellow-300 font-black text-xl">{score}</span>:
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <button
                onClick={resetGame}
                className="px-6 py-3.5 rounded-2xl font-black text-sm bg-yellow-400 hover:bg-yellow-300 text-indigo-950 transition border-b-4 border-yellow-600 shadow-xl flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Խաղալ Կրկին (Играть снова)</span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Grammar Guide Modal */}
      <AnimatePresence>
        {showGrammarModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-950/85 backdrop-blur-md overflow-y-auto">
            <div className="w-full max-w-3xl relative">
              <button
                onClick={() => setShowGrammarModal(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-indigo-950 text-yellow-300 hover:text-white border border-yellow-400/40 shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>
              <GrammarGuide />
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="mt-auto border-t-2 border-indigo-900 bg-indigo-950 py-4 text-center text-xs text-indigo-300">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="font-medium">
            «Հրաշքների Դաշտ» Իսպաներեն Քերականություն (Pretérito Perfecto / Indefinido / Imperfecto)
          </div>
          <div className="flex items-center gap-3">
            <span>Գլխավոր բառ՝ <strong className="text-yellow-300">aproximadamente</strong></span>
            <span>•</span>
            <span>50 Ուսումնական Հարցեր</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

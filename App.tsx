import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { UserSelection } from './components/UserSelection';
import { WordDisplay } from './components/WordDisplay';
import { VirtualKeyboard } from './components/VirtualKeyboard';
import { UnicornDecoration } from './components/UnicornDecoration';
import { soundService } from './services/soundService';
import { UserProfile } from './types';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [levelIndex, setLevelIndex] = useState(0);
  const [typedSoFar, setTypedSoFar] = useState("");
  const [isError, setIsError] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);

  // Reset game state when user changes
  const handleUserSelect = (user: UserProfile) => {
    setCurrentUser(user);
    setLevelIndex(0);
    setTypedSoFar("");
    setShowWinModal(false);
    soundService.playSuccess(); // Feedback sound
  };

  const handleBackToMenu = () => {
    setCurrentUser(null);
  };

  const currentLevel = currentUser ? currentUser.levels[levelIndex] : null;
  const targetWord = currentLevel ? currentLevel.word : "";
  const nextLetter = targetWord ? targetWord[typedSoFar.length] : "";

  const handleKeyPress = useCallback((key: string) => {
    if (!currentUser || showWinModal || !targetWord) return;

    const upperKey = key.toUpperCase();

    if (upperKey === nextLetter) {
      // Correct!
      const newTyped = typedSoFar + upperKey;
      setTypedSoFar(newTyped);
      soundService.playSuccess();
      setIsError(false);

      // Check win condition
      if (newTyped.length === targetWord.length) {
        handleLevelComplete();
      }
    } else {
      // Wrong!
      setIsError(true);
      soundService.playError();
      setTimeout(() => setIsError(false), 500);
    }
  }, [nextLetter, typedSoFar, targetWord, showWinModal, currentUser]);

  const handleLevelComplete = () => {
    soundService.playWin();
    setShowWinModal(true);
    
    // Confetti explosion
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff5c96', '#ffd700', '#38bdf8']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff5c96', '#ffd700', '#38bdf8']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const nextLevel = () => {
    if (!currentUser) return;
    setShowWinModal(false);
    setTypedSoFar("");
    setLevelIndex((prev) => (prev + 1) % currentUser.levels.length);
  };

  // Physical keyboard listener
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      // Allow only A-Z letters
      if (/^[a-zA-Z]$/.test(e.key)) {
        handleKeyPress(e.key);
      }
    };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [handleKeyPress]);

  // If no user selected, show selection screen
  if (!currentUser || !currentLevel) {
    return <UserSelection onSelect={handleUserSelect} />;
  }

  // Dynamic Theme Colors based on user
  const themeColors = {
    pink: "from-pink-50 via-purple-50 to-pink-100",
    purple: "from-purple-50 via-indigo-50 to-purple-100",
    sky: "from-sky-50 via-blue-50 to-cyan-100"
  };
  const bgGradient = themeColors[currentUser.themeColor as keyof typeof themeColors] || themeColors.pink;
  const headerTextColor = currentUser.themeColor === 'sky' ? 'text-sky-500' : (currentUser.themeColor === 'purple' ? 'text-purple-500' : 'text-unicorn-500');

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgGradient} text-gray-800 flex flex-col overflow-hidden transition-colors duration-500`}>
      
      {/* Header */}
      <header className="p-4 flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
           <button onClick={handleBackToMenu} className="mr-2 p-2 bg-white/50 rounded-full hover:bg-white transition">
             🔙
           </button>
           <UnicornDecoration className={`w-10 h-10 ${headerTextColor}`} />
           <div className="hidden sm:block">
             <h1 className={`text-2xl font-bold ${headerTextColor}`}>Magiczne Literki</h1>
             <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">{currentUser.name}</span>
           </div>
        </div>
        <div className={`px-4 py-2 bg-white rounded-full shadow-sm ${headerTextColor} font-bold`}>
          Słowo {levelIndex + 1}
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-grow flex flex-col items-center justify-between pb-0 sm:pb-4 relative z-0">
        
        {/* Decorative background elements */}
        <div className="absolute top-20 left-10 text-6xl opacity-20 pointer-events-none animate-bounce" style={{ animationDuration: '3s' }}>☁️</div>
        <div className="absolute top-40 right-10 text-6xl opacity-20 pointer-events-none animate-bounce" style={{ animationDuration: '4s' }}>🌈</div>

        <div className="flex-grow flex items-center w-full">
           <WordDisplay 
             word={currentLevel.word}
             typedSoFar={typedSoFar}
             imageUrl={currentLevel.imageUrl}
             isError={isError}
           />
        </div>

        <div className="w-full z-20">
          <VirtualKeyboard 
            onKeyPress={handleKeyPress}
            nextLetter={nextLetter}
          />
        </div>
      </main>

      {/* Win Modal Overlay */}
      {showWinModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className={`bg-white rounded-[2rem] p-8 max-w-md w-full text-center shadow-2xl border-8 ${currentUser.themeColor === 'sky' ? 'border-sky-200' : (currentUser.themeColor === 'purple' ? 'border-purple-200' : 'border-unicorn-200')} transform animate-bounce-short`}>
            <div className="text-6xl mb-4">
               {currentUser.avatarEmoji} 🎉 {currentUser.avatarEmoji}
            </div>
            <h2 className={`text-4xl font-bold ${headerTextColor} mb-2`}>Brawo!</h2>
            <p className="text-xl text-gray-500 mb-8">Udało Ci się napisać {targetWord}!</p>
            
            <button
              onClick={nextLevel}
              className={`w-full py-4 text-white rounded-xl text-2xl font-bold shadow-lg transform transition hover:scale-105 active:scale-95 ${currentUser.themeColor === 'sky' ? 'bg-sky-500 hover:bg-sky-600' : (currentUser.themeColor === 'purple' ? 'bg-purple-500 hover:bg-purple-600' : 'bg-unicorn-500 hover:bg-unicorn-600')}`}
            >
              Następne Słowo ▶
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
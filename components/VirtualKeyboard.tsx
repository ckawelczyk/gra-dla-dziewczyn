import React from 'react';
import { KEYBOARD_ROWS } from '../constants';

interface VirtualKeyboardProps {
  onKeyPress: (key: string) => void;
  nextLetter: string; // The letter the child needs to type next
}

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ onKeyPress, nextLetter }) => {
  return (
    <div className="w-full max-w-4xl mx-auto p-2 sm:p-4 bg-white/50 rounded-t-3xl backdrop-blur-md shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
      <div className="flex flex-col gap-2 sm:gap-3 select-none">
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-1 sm:gap-2">
            {row.map((key) => {
              const isTarget = key === nextLetter;
              
              return (
                <button
                  key={key}
                  onClick={() => onKeyPress(key)}
                  className={`
                    relative
                    h-12 w-8 sm:h-16 sm:w-12 md:h-16 md:w-16 lg:w-20
                    rounded-lg sm:rounded-xl font-bold text-lg sm:text-2xl transition-all duration-200
                    active:scale-95 touch-manipulation
                    shadow-md border-b-4
                    ${isTarget 
                      ? 'bg-unicorn-500 border-unicorn-700 text-white animate-bounce-short z-10 scale-110' 
                      : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                    }
                  `}
                >
                  {key}
                  {isTarget && (
                    <span className="absolute -top-2 -right-2 flex h-4 w-4">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-unicorn-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-unicorn-500"></span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="text-center mt-4 text-unicorn-400 text-sm sm:text-base font-semibold opacity-80">
        Naciśnij podświetloną literkę!
      </div>
    </div>
  );
};
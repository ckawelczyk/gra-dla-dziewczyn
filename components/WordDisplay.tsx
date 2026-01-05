import React, { useState, useEffect, useRef } from 'react';

interface WordDisplayProps {
  word: string;
  typedSoFar: string; // e.g., "TA"
  imageUrl: string;
  isError: boolean;
}

export const WordDisplay: React.FC<WordDisplayProps> = ({ word, typedSoFar, imageUrl, isError }) => {
  const letters = word.split('');
  const [imgSrc, setImgSrc] = useState(imageUrl);
  const [hasImageError, setHasImageError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reset state when the word/level changes
  useEffect(() => {
    setImgSrc(imageUrl);
    setHasImageError(false);
  }, [imageUrl]);

  const handleImageError = () => {
    setHasImageError(true);
  };

  const handleContainerClick = () => {
    if (hasImageError && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setImgSrc(objectUrl);
      setHasImageError(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 w-full max-w-lg mx-auto p-4">
      {/* Photo Frame */}
      <div 
        className={`relative p-2 bg-white rounded-3xl shadow-xl border-4 cursor-pointer transition-transform active:scale-95 ${isError ? 'border-red-400 animate-wiggle' : 'border-unicorn-300'}`}
        onClick={handleContainerClick}
        title={hasImageError ? "Kliknij, aby dodać zdjęcie" : ""}
      >
        <div className="w-64 h-64 sm:w-80 sm:h-80 overflow-hidden rounded-2xl bg-gray-100 relative group">
          {!hasImageError ? (
            <img 
              src={imgSrc} 
              alt={word} 
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 p-4 border-2 border-dashed border-gray-300 rounded-2xl">
              <span className="text-4xl mb-2">📷</span>
              <span className="text-sm font-bold text-center">Brak zdjęcia "{word}"</span>
              <span className="text-xs text-center mt-1 text-unicorn-400">Kliknij by dodać</span>
            </div>
          )}
          
          {/* Label on photo */}
          <div className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm p-2 text-center">
            <h2 className="text-3xl font-bold text-unicorn-600 tracking-wider">{word}</h2>
          </div>
          
          {/* Hidden File Input */}
          <input 
            type="file" 
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>
        {/* Decorative Stars */}
        <div className="absolute -top-4 -right-4 text-4xl">✨</div>
        <div className="absolute -bottom-4 -left-4 text-4xl">🦄</div>
      </div>

      {/* Letter Slots */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mt-8">
        {letters.map((letter, index) => {
          const isTyped = index < typedSoFar.length;
          // Current letter to type is the first one that isn't typed yet
          const isCurrent = index === typedSoFar.length; 
          
          let bgColor = 'bg-white';
          let borderColor = 'border-unicorn-200';
          let textColor = 'text-gray-400';

          if (isTyped) {
            bgColor = 'bg-green-100';
            borderColor = 'border-green-400';
            textColor = 'text-green-600';
          } else if (isCurrent) {
            borderColor = 'border-unicorn-500';
            bgColor = 'bg-unicorn-50 animate-pulse';
          }

          return (
            <div 
              key={index}
              className={`
                w-12 h-16 sm:w-16 sm:h-20 
                flex items-center justify-center 
                border-b-8 rounded-lg 
                text-4xl sm:text-5xl font-bold 
                transition-all duration-300
                ${bgColor} ${borderColor} ${textColor}
              `}
            >
              {isTyped ? letter : ''}
            </div>
          );
        })}
      </div>
    </div>
  );
};
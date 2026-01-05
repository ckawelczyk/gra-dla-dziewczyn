import React from 'react';
import { PROFILES } from '../constants';
import { UserProfile } from '../types';
import { UnicornDecoration } from './UnicornDecoration';

interface UserSelectionProps {
  onSelect: (profile: UserProfile) => void;
}

export const UserSelection: React.FC<UserSelectionProps> = ({ onSelect }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center p-4">
      <div className="absolute top-10 left-10 animate-bounce-short">
         <UnicornDecoration className="w-16 h-16 text-pink-400" />
      </div>
      <div className="absolute bottom-10 right-10 animate-wiggle">
         <UnicornDecoration className="w-20 h-20 text-purple-400 transform scale-x-[-1]" />
      </div>

      <h1 className="text-4xl sm:text-5xl font-bold text-unicorn-600 mb-12 text-center drop-shadow-sm">
        Kto teraz gra?
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-4xl">
        {PROFILES.map((profile) => {
          // Tailwind safelist issues: mapping colors dynamically sometimes requires inline styles or full class names.
          // We'll use style objects for dynamic colors to be safe.
          
          let colorClass = "bg-white";
          let borderClass = "border-gray-200";
          let shadowColor = "shadow-gray-200";

          if (profile.themeColor === 'pink') {
             colorClass = "bg-pink-100 hover:bg-pink-200";
             borderClass = "border-pink-400";
             shadowColor = "shadow-pink-200";
          } else if (profile.themeColor === 'purple') {
             colorClass = "bg-purple-100 hover:bg-purple-200";
             borderClass = "border-purple-400";
             shadowColor = "shadow-purple-200";
          } else if (profile.themeColor === 'sky') {
             colorClass = "bg-sky-100 hover:bg-sky-200";
             borderClass = "border-sky-400";
             shadowColor = "shadow-sky-200";
          }

          return (
            <button
              key={profile.id}
              onClick={() => onSelect(profile)}
              className={`
                flex flex-col items-center justify-center p-8 
                rounded-3xl border-b-8 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 active:scale-95 active:translate-y-0
                shadow-2xl ${shadowColor}
                ${colorClass} ${borderClass}
              `}
            >
              <div className="text-7xl mb-4 filter drop-shadow-md animate-bounce-short" style={{ animationDelay: `${Math.random()}s` }}>
                {profile.avatarEmoji}
              </div>
              <span className="text-3xl font-bold text-gray-700 tracking-wide">
                {profile.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
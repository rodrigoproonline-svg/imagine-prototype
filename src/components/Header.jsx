import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../state/AppContext.jsx';

const tabs = [
  { id: 'home', label: 'Criar', views: ['home', 'video'] },
  { id: 'history', label: 'Meus Vídeos', views: ['history'] }
];

export default function Header() {
  const { currentView, navigate } = useAppContext();

  return (
    <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-white/60 px-4 py-2 shadow-lg backdrop-blur">
          <span className="font-display text-xl font-semibold uppercase tracking-[0.4em] text-smokeBlack">IMAGINE ✨</span>
        </div>
        <p className="hidden text-sm font-light text-smokeBlack/60 sm:block">
          Experimente a criação de vídeos guiados por IA em segundos.
        </p>
      </div>
      <nav className="relative flex gap-2 rounded-full bg-white/60 p-2 shadow-lg backdrop-blur">
        {tabs.map((tab) => {
          const isActive = tab.views.includes(currentView);
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate(tab.id)}
              className={`relative min-w-[120px] rounded-full px-6 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-softViolet ${
                isActive
                  ? 'text-offWhite'
                  : 'text-smokeBlack/70 hover:text-smokeBlack'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              {isActive && (
                <motion.span
                  layoutId="active-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-[linear-gradient(135deg,#3A4C8C,#7A5DA9_40%,#E16C38_90%)] shadow-glow"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}

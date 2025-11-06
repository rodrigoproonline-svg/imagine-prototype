import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider, useAppContext } from './state/AppContext.jsx';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import VideoPage from './pages/VideoPage.jsx';
import History from './pages/History.jsx';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
};

function AppShell() {
  const { currentView } = useAppContext();

  return (
    <div className="relative min-h-screen bg-offWhite text-smokeBlack">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#F9F9F9,rgba(58,76,140,0.08))]"></div>
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(135deg,#3A4C8C,#7A5DA9_40%,#E16C38_90%)] opacity-30"></div>
      <div className="relative z-10 flex min-h-screen flex-col px-6 pb-12 pt-10 sm:px-12 lg:px-20">
        <Header />
        <main className="mt-10 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="h-full"
            >
              {currentView === 'home' && <Home />}
              {currentView === 'video' && <VideoPage />}
              {currentView === 'history' && <History />}
            </motion.div>
          </AnimatePresence>
        </main>
        <footer className="mt-12 text-center text-sm text-smokeBlack/70">
          Criado por <span className="font-semibold">Be You</span> • Powered by IA
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export { pageVariants };

import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button.jsx';
import VideoCard from '../components/VideoCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useAppContext, loadingPhrases } from '../state/AppContext.jsx';

export default function VideoPage() {
  const {
    currentPrompt,
    currentVideo,
    isGenerating,
    error,
    generateVariant,
    retryGeneration,
    toggleLike,
    toggleSave,
    navigate
  } = useAppContext();
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (!isGenerating) return undefined;
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % loadingPhrases.length);
    }, 750);
    return () => clearInterval(interval);
  }, [isGenerating]);

  useEffect(() => {
    if (!isGenerating) {
      setPhraseIndex(0);
    }
  }, [isGenerating]);

  const formattedDate = useMemo(() => {
    if (!currentVideo?.createdAt) return '';
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(currentVideo.createdAt));
  }, [currentVideo]);

  if (!isGenerating && !currentVideo && !error) {
    return (
      <EmptyState
        title="Nada por aqui ainda"
        description="Crie seu primeiro vídeo e acompanhe o resultado nesta tela."
        actionLabel="Criar primeiro vídeo"
        onAction={() => navigate('home')}
      />
    );
  }

  return (
    <section className="mx-auto max-w-5xl space-y-8">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-smokeBlack/50">Seu vídeo personalizado</p>
        <h2 className="font-display text-4xl font-semibold leading-tight text-smokeBlack sm:text-5xl">
          {currentVideo?.prompt || currentPrompt || 'Gerando vídeo...'}
        </h2>
      </header>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <p className="text-red-800">{error.message}</p>
          <div className="mt-4">
            <Button variant="secondary" onClick={retryGeneration}>
              Tentar Novamente
            </Button>
          </div>
        </div>
      )}

      {isGenerating ? (
        <motion.div
          key="loading"
          className="space-y-6 rounded-3xl bg-white/70 p-8 shadow-lg backdrop-blur-md"
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        >
          <div className="aspect-video w-full overflow-hidden rounded-2xl bg-white/70">
            <div className="h-full w-full shimmer rounded-2xl" aria-hidden="true" />
          </div>
          <div role="status" aria-live="polite" className="space-y-2">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-smokeBlack/40">Gerando vídeo</p>
            <p className="text-lg font-light text-smokeBlack/80">{loadingPhrases[phraseIndex]}</p>
          </div>
        </motion.div>
      ) : (
        currentVideo && (
          <motion.div
            key={currentVideo.id}
            className="space-y-8 rounded-3xl bg-white/80 p-8 shadow-lg backdrop-blur-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <VideoCard
              thumbnail={currentVideo.thumbnail}
              prompt={currentVideo.prompt}
              duration={currentVideo.duration}
              likes={currentVideo.likes}
              liked={currentVideo.liked}
              saved={currentVideo.saved}
              showActions={false}
            />
            <div className="flex flex-col gap-3 rounded-2xl bg-offWhite/70 p-6 text-sm text-smokeBlack/70 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="font-medium text-smokeBlack">Status</p>
                <p>Gerado em {formattedDate}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  variant={currentVideo.liked ? 'primary' : 'secondary'}
                  onClick={() => toggleLike(currentVideo.id)}
                  ariaLabel="Curtir vídeo"
                >
                  ❤️ {currentVideo.likes}
                </Button>
                <Button
                  variant={currentVideo.saved ? 'primary' : 'secondary'}
                  onClick={() => toggleSave(currentVideo.id)}
                  ariaLabel="Salvar vídeo"
                >
                  💾 {currentVideo.saved ? 'Salvo' : 'Salvar'}
                </Button>
                <Button variant="secondary" onClick={generateVariant} ariaLabel="Gerar outra versão">
                  🔁 Gerar outra versão
                </Button>
                <Button variant="ghost" onClick={() => navigate('home')} ariaLabel="Criar novo tema">
                  🎯 Novo tema
                </Button>
              </div>
            </div>
          </motion.div>
        )
      )}
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import VideoCard from '../components/VideoCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useAppContext } from '../state/AppContext.jsx';

export default function History() {
  const { videos, openVideo, navigate } = useAppContext();

  if (videos.length === 0) {
    return (
      <EmptyState
        title="Sem vídeos ainda"
        description="Toda geração ficará salva aqui para você revisitar quando quiser."
        actionLabel="Criar primeiro vídeo"
        onAction={() => navigate('home')}
      />
    );
  }

  return (
    <section className="mx-auto max-w-6xl">
      <header className="mb-8 space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-smokeBlack/50">Histórico</p>
        <h2 className="font-display text-4xl font-semibold text-smokeBlack">Meus vídeos</h2>
        <p className="max-w-3xl text-base font-light leading-relaxed text-smokeBlack/70">
          Uma galeria das suas criações. Clique em qualquer cartão para revisitar, salvar ou gerar novas versões.
        </p>
      </header>
      {/* TODO: Carregar vídeos do Supabase e aplicar paginação se necessário */}
      <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {videos.map((video) => (
          <motion.div
            key={video.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <VideoCard
              thumbnail={video.thumbnail}
              prompt={video.prompt}
              duration={video.duration}
              likes={video.likes}
              liked={video.liked}
              saved={video.saved}
              onClick={() => openVideo(video.id)}
              showActions
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

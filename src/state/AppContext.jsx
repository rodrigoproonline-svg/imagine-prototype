import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

export const loadingPhrases = [
  'Desenhando os pixels do seu aprendizado...',
  'Consultando os sábios da IA...',
  'Quase lá, ajustando os últimos detalhes...',
  'Seu vídeo está nascendo... 🎬'
];

function createThumbnailFromPrompt(prompt) {
  const safeText = encodeURIComponent(prompt.slice(0, 32) || 'Imagine');
  return `https://placehold.co/800x450/3A4C8C/FFFFFF/png?text=${safeText}`;
}

export function AppProvider({ children }) {
  const [currentView, setCurrentView] = useState('home');
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [currentVideo, setCurrentVideo] = useState(null);
  const [videos, setVideos] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useCallback((view) => {
    setCurrentView(view);
  }, []);

  const persistVideo = useCallback((video) => {
    setVideos((prev) => [video, ...prev]);
    setCurrentVideo(video);
  }, []);

  const generateVideo = useCallback(
    async (prompt) => {
      const trimmed = prompt.trim();
      if (!trimmed) return;

      setCurrentPrompt(trimmed);
      setIsGenerating(true);
      setError(null);
      setCurrentView('video');

      try {
        // CUSTOM: Simulação de geração com atraso artificial
        await new Promise((resolve) => setTimeout(resolve, 3000));

        // TODO: Substituir simulação por chamada ao webhook do Make
        // const resp = await fetch('https://hook.make.com/SEU_ID', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ prompt: trimmed, userId: 'mock-user' })
        // });
        // const data = await resp.json(); // { video_url, thumbnail_url, duration }

        const newVideo = {
          id: Date.now(),
          prompt: trimmed,
          thumbnail: createThumbnailFromPrompt(trimmed),
          url: '#', // TODO: trocar por link real da API de vídeo
          duration: '1:23',
          createdAt: new Date().toISOString(),
          likes: 0,
          liked: false,
          saved: false
        };

        // TODO: Persistir no Supabase após geração
        persistVideo(newVideo);
        setIsGenerating(false);
      } catch (err) {
        console.error(err);
        setError({ message: 'Não foi possível gerar o vídeo. Tente novamente.', type: 'generation' });
        setIsGenerating(false);
      }
    },
    [persistVideo]
  );

  const retryGeneration = useCallback(() => {
    if (!currentPrompt) return;
    generateVideo(currentPrompt);
  }, [currentPrompt, generateVideo]);

  const generateVariant = useCallback(() => {
    if (!currentPrompt) return;
    const basePrompt = currentPrompt.split(' — versão')[0].trim();
    const relatedCount = videos.filter((video) => video.prompt.startsWith(basePrompt)).length;
    const variantPrompt = `${basePrompt} — versão ${relatedCount + 1}`;
    generateVideo(variantPrompt);
  }, [currentPrompt, generateVideo, videos]);

  const toggleLike = useCallback((videoId) => {
    setVideos((prev) =>
      prev.map((video) => {
        if (video.id !== videoId) return video;
        const liked = !video.liked;
        return {
          ...video,
          liked,
          likes: liked ? video.likes + 1 : Math.max(0, video.likes - 1)
        };
      })
    );
    setCurrentVideo((prev) => {
      if (!prev || prev.id !== videoId) return prev;
      const liked = !prev.liked;
      return {
        ...prev,
        liked,
        likes: liked ? prev.likes + 1 : Math.max(0, prev.likes - 1)
      };
    });
  }, []);

  const toggleSave = useCallback((videoId) => {
    setVideos((prev) =>
      prev.map((video) =>
        video.id === videoId
          ? { ...video, saved: !video.saved }
          : video
      )
    );
    setCurrentVideo((prev) =>
      prev && prev.id === videoId
        ? { ...prev, saved: !prev.saved }
        : prev
    );
    // TODO: Atualizar status de saved no Supabase
  }, []);

  const openVideo = useCallback(
    (videoId) => {
      if (!videoId) {
        setCurrentView('home');
        return;
      }
      setCurrentVideo((prev) => {
        if (prev && prev.id === videoId) {
          return prev;
        }
        const found = videos.find((video) => video.id === videoId);
        if (found) {
          setCurrentPrompt(found.prompt);
        }
        return found || prev;
      });
      setIsGenerating(false);
      setError(null);
      setCurrentView('video');
    },
    [videos]
  );

  const value = useMemo(
    () => ({
      currentView,
      currentPrompt,
      currentVideo,
      videos,
      isGenerating,
      error,
      navigate,
      generateVideo,
      generateVariant,
      retryGeneration,
      toggleLike,
      toggleSave,
      openVideo,
      setError
    }),
    [
      currentView,
      currentPrompt,
      currentVideo,
      videos,
      isGenerating,
      error,
      navigate,
      generateVideo,
      generateVariant,
      retryGeneration,
      toggleLike,
      toggleSave,
      openVideo
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext deve ser usado dentro de AppProvider');
  }
  return context;
}
